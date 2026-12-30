# Writing wide content

Preview the feature specimen with `hugo server --buildDrafts`, then open `/posts/tufte-features/`. It is deliberately excluded from normal production builds.

Use a wide figure:

```text
{{< widefigure src="/images/example.png" alt="Describe the image" caption="Figure caption." >}}
```

Wrap a Markdown table or display equation:

```text
{{< wide label="Accessible name for this table or equation" caption="Optional explanatory caption." >}}
Your Markdown table or display maths goes here.
{{< /wide >}}
```

Place `{{< marginnote >}}Note text.{{< /marginnote >}}` directly after the sentence it annotates. It produces a numbered reference and a matching linked note, with a return link to the sentence. On desktop the note floats in the article margin without reserving a separate block of vertical space.

Above 1100px, wide blocks use the available article canvas while prose stays at most 40rem wide. The table of contents occupies the left rail, with its progress line on the right edge aligned to its heading. Titles span the full article canvas. On desktop, ordinary figure captions and sidenotes use the same right article margin that wide blocks expand into. Wide figure captions remain beneath their images. Smaller layouts keep all blocks within the viewport and let long tables and equations scroll locally. Documentation retains its separate navigation layout.


The comprehensive draft includes a subtitle, heading levels, lists, numbered sidenotes, a margin citation, an ordinary footnote, epigraphs, aligned equations, cases, matrices, regular and wide tables, three figure placements, numbered code and longer prose.

For regular captions, the built-in figure shortcode supports `title`, `caption`, `attr` and `attrlink`. The title is bold within the smaller caption scale. For `widefigure`, use `title`, `caption`, `attribution` and `source`. To place an image beside a sentence, use the inline `marginfigure` shortcode with the same fields plus `src` and `alt`. Use `epigraph` with optional `author` and `work` around quotation text. Source examples for every variant are in the draft.

The desktop frame is 77rem including page padding: a 10rem contents rail, a 3rem gap and a 58rem article canvas. The prose measure is at most 40rem, with a 2rem gap and a 16rem annotation margin. Header, wave divider, wide blocks and footer share the same right edge. The contents panel supports wheel, touch and keyboard link navigation while hiding the native scrollbar.

Desktop navigation now sits in a fixed 14rem left sidebar. The wave divider runs vertically along its right edge, with the pointer position mapped to the vertical axis. Below 1100px navigation returns to a compact header and the divider becomes horizontal. Between 1100px and 1439px annotations return to the reading flow to leave room for both navigation rails.

The contents panel now sits to the right of the full article/annotation canvas, with its progress line on the left. The navigation divider has a lighter stroke and a vertical opacity mask that fades the wave and axis at the top and bottom of the screen.


## Project gallery

Projects live in `content/en/projects/_index.md`, inside a `project-grid` shortcode. Each `project-entry` supports an optional image:

```text
{{< project-entry title="My project" kind="Software" url="https://example.com" image="/images/my-project.png" image_alt="A preview of my project" fit="contain" >}}
A short description and any Markdown links.
{{< /project-entry >}}
```

Omit `image` for an abstract line-field illustration. Optionally set `art="1"` through `art="6"` to choose the pattern. Omit `fit` to crop a custom image to the 16:10 frame; use `fit="contain"` to show the whole image. Images belong under `static/images/` and are referenced as `/images/...`.

The desktop navigation and main content now use matching 2rem gaps on either side of the divider. The homepage archive has no row separators; `/posts/` groups entries by publication year.

The navigation divider starts with a static sinusoidal shape. Click, drag, or use Enter/Space to add a travelling pulse; when it settles, the resting wave returns. Reduced-motion users keep the static shape. Desktop spacing is now 40px on either side of the divider. Homepage and yearly archive dates/titles share a 22px scale, 1.4 line height and compact rows, with full dates and underlined links.

Use `{{< theorem title="Divergence theorem" >}}` followed by Markdown and display math, then `{{< /theorem >}}`, for a thin bordered mathematical statement. Keep the shortcode on separate lines.

For reliable development rebuilds after editing inline shortcodes, run `hugo serve -D --disableFastRender`. A clean production build remains the final rendering check.
