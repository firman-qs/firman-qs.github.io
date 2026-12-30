# Fieldnotes

Fieldnotes is the default Hugo theme. It builds the article contents, topic
pages, series navigation, and search index from the Markdown source.

```sh
hugo server
hugo --minify --panicOnWarning --destination /tmp/fieldnotes-build
```

The GitHub Pages workflow builds Fieldnotes with Hugo Extended. The previous
Modus theme, its submodule, and the site-specific overrides are available for
local preview. Initialize the submodule if it is missing in your checkout.

```sh
git submodule update --init themes/hugo-modus
hugo server --config legacy/modus/hugo.toml
```

## Publishing in English and Indonesian

Keep English posts in `content/en/posts/` and Bahasa Indonesia posts in
`content/id/posts/`. To pair two translations, give them the same relative
filename in their language directories. Use `slug` in front matter when the
public URL should differ from the filename.

Both language views list the full catalog. Hugo uses the preferred language
when a translation exists and otherwise serves the original Markdown in the
selected interface. The article label shows the prose language when it differs
from the interface language. Search, topics, and series link to pages in the
selected view. The header language switch stays on the corresponding page.

English routes start at `/posts/` and Indonesian routes at `/id/posts/`.
The existing root routes for Indonesian articles still work. The Indonesian
Euler–Lagrange article keeps its original URL because it has a separate
English translation. Fallback copies use the original article's canonical URL.

## Connecting articles

- Give sections Markdown headings to build the contents panel. Set
  `toc = false` to hide it for a short post.
- Use Markdown links for related arguments and references. For example,
  `[Least squares](/posts/optimization-least-squares/)`.
- Add `tags` for discoverability and `series` for an ordered group of posts.
  Use publication dates to order entries in a series. Related articles are
  suggested from shared tags and series.
- Set `math = true` on pages that use TeX delimiters. Only those pages load
  MathJax.
- Local figure shortcodes continue to use the shared responsive image partial.
  For diagrams with labels, add `display="40"` to set a preferred width
  of 40 times the article font size. Size it so its labels read about as
  large as the prose. The image can scroll within its frame on narrow
  screens, and it links to the original.
  See [content shortcodes](tufte-content.md) for their Markdown syntax.

## Reading controls

The Appearance menu in the masthead controls color, article text size, and
page width. Settings and saved articles live in the reader’s browser. Saved
articles appear in the main menu. The article toolbar has a permanent link
and a print action. Hide removes the desktop contents rail, and the contents
button beside the title opens it again with a **move to sidebar** action.

Displayed equations align to the left. Syntax highlighting follows the
reader's Light or Dark setting using the Modus Operandi and Vivendi Chroma
palettes. Margin notes and Markdown footnotes sit next to their references
in Standard width on large screens. Wide width keeps sidenotes inline and Markdown footnotes at the end.

Header search downloads the small title-and-description index when the reader
types. The full-text index is fetched on the search results page. Article
links and expandable menus work without JavaScript.
