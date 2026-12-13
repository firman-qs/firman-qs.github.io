"""Build-level checks for documentation routing and draft isolation.

Run with: python3 -m unittest discover -s tests -v
"""
from pathlib import Path
import shutil
import json
import re
import subprocess
import tempfile
import unittest


ROOT = Path(__file__).resolve().parents[1]


class DocumentationTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.temp = tempfile.TemporaryDirectory()
        cls.site = Path(cls.temp.name) / "site"
        cls.site.mkdir()
        for name in ("content", "layouts", "static", "themes"):
            shutil.copytree(ROOT / name, cls.site / name, ignore=shutil.ignore_patterns(".git"))
        shutil.copy2(ROOT / "hugo.toml", cls.site)
        fixtures = {
            "projects/test-kit/_index.md": '---\ntitle: Test Kit\n---\n',
            "projects/test-kit/v1/_index.md": '---\ntitle: v1\nweight: 10\n---\nVersion one.\n',
            "projects/test-kit/v1/install.md": '---\ntitle: Install\nweight: 10\n---\n## Requirements\nInstall here.\n',
            "projects/test-kit/v1/guides/_index.md": '---\ntitle: Guides\nweight: 20\n---\n',
            "projects/test-kit/v1/guides/usage.md": '---\ntitle: Usage\nweight: 10\n---\n## Run\nUse it.\n',
            "projects/test-kit/v2/_index.md": '---\ntitle: v2\nweight: 20\n---\n',
            "projects/test-kit/v2/install.md": '---\ntitle: Install v2\n---\n',
            "projects/test-kit/v2/secret.md": '---\ntitle: Secret\ndraft: true\n---\n',
            "projects/draft-kit/_index.md": '---\ntitle: Draft Kit\ndraft: true\n---\n',
            "projects/draft-kit/child.md": '---\ntitle: Child of Draft Kit\n---\n',
        }
        for name, body in fixtures.items():
            target = cls.site / "content" / name
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_text(body)
        for mode, flags in (("production", []), ("preview", ["--buildDrafts"])):
            result = subprocess.run(
                ["hugo", "--panicOnWarning", "--source", str(cls.site), "--destination", str(cls.site / mode), *flags],
                capture_output=True, text=True,
            )
            if result.returncode:
                raise RuntimeError(result.stdout + result.stderr)

    @classmethod
    def tearDownClass(cls):
        cls.temp.cleanup()

    def html(self, path, mode="production"):
        return (self.site / mode / path / "index.html").read_text()

    def test_search_indexes_public_content_and_individual_projects(self):
        for mode in ("production", "preview"):
            entries = json.loads((self.site / mode / "index.json").read_text())
            self.assertTrue(any(e["title"] == "Ferron" and e["url"].endswith("/projects/#ferron") for e in entries))
            self.assertTrue(any("Fibonacci" in e["title"] for e in entries))
            self.assertFalse(any(e["title"] in ("Secret", "Child of Draft Kit", "A Field Guide to the Tufte Theme") for e in entries))
            self.assertIn('id="ferron"', self.html("projects", mode))

    def test_font_stylesheet_changes_get_a_new_url_on_every_page(self):
        def stylesheet(html):
            return re.search(r'href="([^"]*/css/reading-[0-9a-f]+\.min\.[^"]+\.css)"', html).group(1)

        old_url = stylesheet(self.html(""))
        css = self.site / "static/css/custom.css"
        original = css.read_text()
        try:
            css.write_text(original + "\nbody { font-family: serif; }\n")
            destination = self.site / "font-cache-check"
            subprocess.run(
                ["hugo", "--panicOnWarning", "--source", str(self.site),
                 "--destination", str(destination)], check=True, capture_output=True,
            )
            for page in ("index.html", "cv/index.html", "posts/lol-license/index.html"):
                new_url = stylesheet((destination / page).read_text())
                self.assertNotEqual(old_url, new_url, page)
        finally:
            css.write_text(original)

    def test_static_assets_are_versioned_and_rss_head_is_valid(self):
        home = self.html("")
        self.assertNotIn('rel=""alternate""', home)
        self.assertRegex(home, r'rel="alternate"\s+type="application/rss\+xml"')
        for asset in ("js/theme.js", "js/toc.js", "js/notebook.js"):
            self.assertRegex(home, rf'{re.escape(asset)}\?v=[0-9a-f]{{12}}')
        projects = self.html("projects")
        self.assertRegex(projects, r'js/docs\.js\?v=[0-9a-f]{12}')
        self.assertRegex(home, r'/css/reading-[0-9a-f]+\.min\.[0-9a-f]+\.css')
        self.assertNotIn('href="/css/custom.css', home)
        # Only the selected family's fonts are preloaded, before CSS is parsed.
        self.assertIn("dataset.typography === 'iwona'", home)
        self.assertIn('/fonts/eb-garamond/roman.woff2', home)
        self.assertIn('/fonts/iwona/regular.woff2', home)
        css = (self.site / "static/css/custom.css").read_text()
        self.assertIn('font-family: "Source Code Pro"', css)

    def test_project_and_figure_images_are_optimized_and_mathjax_is_scoped(self):
        projects = self.html("projects")
        self.assertNotIn("MathJax-script", projects)
        self.assertNotIn("MathJax-script", self.html(""))
        self.assertIn('srcset="/images/projects/geophysical-inversion-lab', projects)
        self.assertIn('decoding="async"', projects)
        self.assertIn('fetchpriority="high"', projects)
        self.assertIn('loading="lazy"', projects)
        # Opaque 16:10 cards skip the occluded SVG pattern, while transparent/non-16:10 cards keep it.
        self.assertIn('/images/projects/field-5.svg', projects)
        self.assertNotIn('/images/projects/field-2.svg', projects)

        post = self.html("posts/griffiths-electrostatics-questions")
        self.assertIn("MathJax-script", post)
        self.assertRegex(post, r'src="/images/griffiths-electrostatics/capacitor-problem_hu_[^"]+\.webp"')
        self.assertIn('href="/images/griffiths-electrostatics/capacitor-problem.webp"', post)

    def test_math_engine_and_font_packages_use_the_same_pinned_release(self):
        post = self.html("posts/what-maxwells-equations-mean")
        version = re.search(r'mathjax@([0-9.]+)/tex-mml-chtml.js', post).group(1)
        typography = (self.site / "static/js/typography.js").read_text()
        self.assertIn(f'-font@{version}', typography)
        self.assertIn(f'-extension@{version}', typography)

    def test_nested_markdown_automatically_uses_docs_navigation(self):
        html = self.html("projects/test-kit/v1/guides/usage")
        self.assertIn('aria-label="Documentation navigation"', html)
        self.assertIn('href="/projects/test-kit/v1/install/"', html)
        self.assertIn('href="/projects/test-kit/v1/guides/usage/" aria-current="page"', html)
        self.assertIn('aria-label="Breadcrumbs"', html)
        self.assertIn('href="#run"', html)
        self.assertNotIn('href="/projects/test-kit/v2/install/"', html)

    def test_version_links_and_reading_order(self):
        html = self.html("projects/test-kit/v1/install")
        self.assertIn('href="/projects/test-kit/v2/"', html)
        self.assertIn('rel="next" href="/projects/test-kit/v1/guides/usage/"', html)
        html = self.html("projects/test-kit/v1/guides/usage")
        self.assertIn('rel="prev" href="/projects/test-kit/v1/install/"', html)

    def test_drafts_are_not_linked_in_production(self):
        self.assertNotIn('/projects/test-kit/v2/secret/', self.html("projects/test-kit/v2"))
        self.assertIn('/projects/test-kit/v2/secret/', self.html("projects/test-kit/v2", "preview"))
        self.assertFalse((self.site / "production/projects/example-lab").exists())
        self.assertTrue((self.site / "preview/projects/example-lab/v1/getting-started/index.html").exists())
        for name in ("index.html", "index.xml", "sitemap.xml", "projects/index.html"):
            self.assertNotIn('example-lab', (self.site / "production" / name).read_text())

    def test_projects_listing_preserves_content_and_docs_stay_out_of_posts(self):
        html = self.html("projects")
        self.assertIn('https://github.com/firman-qs/elm', html)
        self.assertIn('href="/projects/test-kit/"', html)
        self.assertEqual(html.count('>Projects &amp; Publications</a>'), 1)
        home = self.html("")
        self.assertNotIn('/projects/test-kit/v1/install/', home)
        self.assertIn('/posts/', home)


if __name__ == "__main__":
    unittest.main()
