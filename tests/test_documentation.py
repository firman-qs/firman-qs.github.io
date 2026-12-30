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
        for name in ("content", "layouts", "static", "themes", "legacy"):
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
            target = cls.site / "content" / "en" / name
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_text(body)
        for mode, flags in (
            ("production", []),
            ("preview", ["--buildDrafts"]),
            ("modus", ["--config", "legacy/modus/hugo.toml"]),
        ):
            result = subprocess.run(
                ["hugo", "--panicOnWarning", "--source", str(cls.site), "--cacheDir", str(cls.site / "cache"), "--destination", str(cls.site / mode), *flags],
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

        old_url = stylesheet(self.html("", "modus"))
        css = self.site / "static/css/custom.css"
        original = css.read_text()
        try:
            css.write_text(original + "\nbody { font-family: serif; }\n")
            destination = self.site / "font-cache-check"
            subprocess.run(
                ["hugo", "--panicOnWarning", "--source", str(self.site),
                 "--config", "legacy/modus/hugo.toml", "--cacheDir", str(self.site / "cache"),
                 "--destination", str(destination)], check=True, capture_output=True,
            )
            for page in ("index.html", "cv/index.html", "posts/lol-license/index.html"):
                new_url = stylesheet((destination / page).read_text())
                self.assertNotEqual(old_url, new_url, page)
        finally:
            css.write_text(original)

    def test_modus_static_assets_are_versioned_and_rss_head_is_valid(self):
        home = self.html("", "modus")
        self.assertNotIn('rel=""alternate""', home)
        self.assertRegex(home, r'rel="alternate"\s+type="application/rss\+xml"')
        for asset in ("js/theme.js", "js/toc.js", "js/notebook.js"):
            self.assertRegex(home, rf'{re.escape(asset)}\?v=[0-9a-f]{{12}}')
        projects = self.html("projects", "modus")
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

    def test_modus_math_engine_and_font_packages_use_the_same_pinned_release(self):
        post = self.html("posts/what-maxwells-equations-mean", "modus")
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
        self.assertIn('<h1>Projects &amp; Publications</h1>', html)
        home = self.html("")
        self.assertNotIn('/projects/test-kit/v1/install/', home)
        self.assertIn('/posts/', home)

    def test_existing_indonesian_urls_and_optional_translations(self):
        english = self.html("posts/euler-lagrange-equation")
        indonesian = self.html("posts/euler-lagrange")
        self.assertIn('<html lang="en">', english)
        self.assertIn('<html lang="id">', indonesian)
        self.assertRegex(english, r'hreflang="id"[^>]+/posts/euler-lagrange/"')
        self.assertRegex(indonesian, r'hreflang="en"[^>]+/posts/euler-lagrange-equation/"')
        self.assertIn('class="article-translations dropdown"', english)
        for slug in ("kapan-data-dibuang", "menuliskan-hasil-pengukuran"):
            with self.subTest(slug=slug):
                fallback = self.html(f"posts/{slug}")
                self.assertIn('<html lang="en">', fallback)
                self.assertRegex(fallback, r'<article[^>]+lang="id"')
                self.assertNotIn('class="article-translations dropdown"', fallback)
                self.assertIn(f'href="/id/posts/{slug}/"', fallback)
                self.assertIn(f'href="/posts/{slug}/"', self.html("posts"))
                self.assertIn(f'href="/id/posts/{slug}/"', self.html("id/posts"))
                self.assertIn(f'href="https://firman-qs.github.io/id/posts/{slug}/"', fallback)
                self.assertNotRegex(fallback, r'<link rel="alternate" hreflang=')

    def test_both_catalogs_include_untranslated_articles_and_topics(self):
        english = self.html("posts/why-i-love-julia")
        fallback = self.html("id/posts/why-i-love-julia")
        self.assertIn('<html lang="id">', fallback)
        self.assertRegex(fallback, r'<article[^>]+lang="en"')
        self.assertIn('Bahasa artikel', fallback)
        self.assertIn('href="/id/posts/why-i-love-julia/"', english)
        self.assertIn('href="/posts/why-i-love-julia/"', fallback)
        self.assertIn('href="/id/posts/why-i-love-julia/"', self.html("id/posts"))
        for prefix in ("", "id/"):
            for page in (prefix, prefix + "tags"):
                self.assertIn(f'href="/{prefix}tags/measurement/"', self.html(page))
                self.assertIn(f'href="/{prefix}tags/error-analysis/"', self.html(page))
            entries = json.loads((self.site / "production" / prefix / "suggestions.json").read_text())
            self.assertEqual(sum("Euler" in entry["title"] for entry in entries), 1)
            self.assertTrue(any(entry["url"] == f"/{prefix}posts/why-i-love-julia/" for entry in entries))
            self.assertTrue(any(entry["url"] == f"/{prefix}posts/kapan-data-dibuang/" for entry in entries))
        self.assertIn('href="/id/posts/what-maxwells-equations-mean/"', self.html("id/posts/how-maxwell-fixed-amperes-law"))
        sitemap = (self.site / "production" / "id" / "sitemap.xml").read_text()
        self.assertNotIn('/id/posts/why-i-love-julia/', sitemap)
        self.assertIn('/id/posts/kapan-data-dibuang/', sitemap)

    def test_article_tools_and_lightweight_search_index(self):
        article = self.html("posts/euler-lagrange")
        self.assertNotIn("/blob/main/content/", article)
        self.assertNotIn("/commits/main/content/", article)
        self.assertIn("data-copy-link", article)
        self.assertIn("data-print", article)
        self.assertIn("data-hide-contents", article)
        self.assertIn("data-pin-contents", article)
        self.assertIn("displayAlign: 'left'", article)
        post = self.html("posts/fresnel-plot-py")
        self.assertIn('class="chroma"', post)
        self.assertNotIn('background-color:#0d1117', post)
        self.assertIn("data-bookmark", article)
        for mode in ("production", "preview"):
            entries = json.loads((self.site / mode / "suggestions.json").read_text())
            self.assertTrue(any(entry["lang"] == "id" and entry["url"] == "/posts/menuliskan-hasil-pengukuran/" for entry in entries))
            self.assertFalse(any(entry["title"] in ("Secret", "Child of Draft Kit", "A Field Guide to the Tufte Theme") for entry in entries))
            self.assertTrue(all("text" not in entry for entry in entries))

    def test_home_shows_fifteen_recent_posts_and_measurement_feature(self):
        for prefix in ("", "id/"):
            home = self.html(prefix)
            featured = home.split('class="featured"', 1)[1].split("</section>", 1)[0]
            recent = home.split('<section class="recent">', 1)[1].split("</section>", 1)[0]
            self.assertIn('href="/id/posts/menuliskan-hasil-pengukuran/"', featured)
            self.assertIn("<h1>Pengarden</h1>", home)
            self.assertEqual(recent.count("<li>"), 15)
            self.assertIn(f'class="header-projects" href="/{prefix}projects/"', home)
            self.assertNotIn("Elsewhere on this site", home)

    def test_article_figures_publish_dimensions_and_link_to_originals(self):
        post = self.html("posts/optimization-fibonacci-golden-section")
        self.assertIn('style="--figure-size: 68em"', post)
        self.assertIn('href="/images/optimization/interval-reduction.svg"', post)
        self.assertRegex(post, r'img[^>]+src="/images/optimization/interval-reduction.svg"[^>]+width="1100" height="1050"')
        fresnel = self.html("posts/fresnel-plot-py")
        self.assertIn('href="/images/fresnel/reflection-transmission.png"', fresnel)
        self.assertNotIn("raw.githubusercontent.com/firman-qs/fresnel-equation-plot-python", fresnel)

    def test_fieldnotes_loads_scripts_only_when_needed(self):
        home = self.html("")
        self.assertIn("data-appearance", home)
        self.assertRegex(home, r'/fieldnotes/interface\.min\.[0-9a-f]+\.js')
        self.assertNotIn("MathJax-script", home)
        self.assertNotIn("/fieldnotes/find.", home)
        self.assertRegex(home, r'/fieldnotes/site\.min\.[0-9a-f]+\.css')
        self.assertNotIn("MathJax-script", self.html("posts/lol-license"))
        self.assertIn("MathJax-script", self.html("posts/euler-lagrange"))
        self.assertIn('id="TableOfContents"', self.html("posts/euler-lagrange"))
        self.assertRegex(self.html("search"), r'/fieldnotes/find\.min\.[0-9a-f]+\.js')
        self.assertIn("/series/optimization/", self.html("posts/optimization-newton-quasi-newton"))


if __name__ == "__main__":
    unittest.main()
