+++
title = "A Field Guide to the Tufte Theme"
subtitle = "Typography, mathematics, figures, and the space between them"
date = '2026-12-08'
draft = true
math = true
description = "A comprehensive draft specimen of prose, sidenotes, citations, equations, figures, tables, and code."
+++

This draft is a reading specimen for my website. It follows the range of examples in the [Hugo-Tufte demonstration](https://foxihd.github.io/hugo-foxx/en/test/tufte-features/), with original text and figures from my own projects. It is deliberately long enough to test an actual reading experience: how the margins behave beside a derivation, whether captions feel attached to their images, and how small details hold together over several screens. **This page is not published.**

The contents panel belongs to the left rail, with a progress line on its right. Prose occupies the central reading measure. Sidenotes and captions use the margin to its right, and selected figures, tables, and equations expand across that article canvas. On a phone those relationships become a single column, with local scrolling for material that needs it.

## Typography and reading rhythm

### Ordinary prose

A physics notebook is rarely made of prose alone. A paragraph introduces a question, a diagram establishes the geometry, and a short calculation makes the argument precise. The typography should support those transitions without making every change of content feel like the beginning of another document. This paragraph is intentionally ordinary: its job is to show the basic texture of the page before the mathematics begins.

There is room here for **strong emphasis**, *a quieter change of voice*, and a [link to the projects page]({{< relref "/projects" >}}). Inline code such as `hugo server --buildDrafts` has a different texture, but should still belong comfortably to the sentence. Punctuation matters too: “curly quotation marks”, an em dash—a small pause—and an ellipsis… all make useful tests of a reading font. Values such as 1.25, 2.50, and 10.75 show how numerals sit among words.

### Heading hierarchy

The second-level headings divide the main argument. Third-level headings introduce smaller stages within it. Neither should compete with the page title, and the subtitle should read as an invitation to the article rather than another section label.

#### A fourth-level heading

Occasionally a worked solution needs one further division. This smaller heading should remain distinct from the paragraph while keeping the same typographic family. The line length below it should agree with the prose elsewhere on the page.

### Lists within an argument

For a useful sketch, I usually want three things:

- A coordinate system that makes the symmetry visible.
- Labels that agree with the symbols in the derivation.
- Enough surrounding text to explain what the drawing leaves out.

A calculation has a different sequence:

1. State the physical assumptions.
2. Choose the surface or path of integration.
3. Carry out the calculation and check its limiting behaviour.

These lists test indentation, wrapping, and the spacing between adjacent items. They are followed by prose so that the transition back to ordinary reading is visible.

## Notes, citations, and epigraphs

### A numbered sidenote

A sidenote should tell the reader exactly which statement it belongs to. For an ideal parallel-plate capacitor, we neglect edge effects.{{< marginnote >}}The approximation is most useful well away from the plate edges, when the plate separation is small compared with their lateral dimensions. The superscript beside the sentence and this note share a number; either link lets you move between them.{{< /marginnote >}} That assumption gives us a uniform field in each homogeneous dielectric layer. The note adds a qualification without taking over the main argument.

This next paragraph gives the note enough room beside the prose. It also shows why a margin is useful: the reader can continue through the calculation or pause to examine the assumptions. A reference marker should remain visible at the relevant point in the sentence, rather than appearing as an unexplained annotation somewhere lower on the page.

### A citation in the margin

The distinction between free and bound charge is central to treating dielectric materials.{{< marginnote >}}David J. Griffiths, *Introduction to Electrodynamics*, Chapter 4, “Electric Fields in Matter”. This is a source citation rather than a quotation. The capacitor figures below come from my own worked notes.{{< /marginnote >}} This specimen uses a bibliographic note to show how an author name, an italic book title, and a chapter reference fit into the same small type as an explanatory note.

For comparison, an ordinary endnote is also useful when a reference is too long for the margin.[^specimen] The page therefore demonstrates both kinds of annotation. They serve different reading needs and should remain distinguishable when the page is printed or viewed on a small screen.

### An epigraph with mathematics

{{< epigraph author="Specimen text" work="An original line for this theme demonstration" >}}
A field becomes easier to understand when its geometry is allowed to speak: $\nabla\cdot\mathbf B=0$ is a compact statement with a spatial meaning.
{{< /epigraph >}}

This is an original epigraph written for the demonstration, not a quotation attributed to a physicist. It tests italic text, a display of attribution, and an inline equation inside a quotation environment.

## Mathematics

### Inline and display

Inline expressions should flow naturally through a sentence: $e^{i\pi}+1=0$, $\sqrt{-1}=i$, and $a_2=3$ provide short tests of superscripts, radicals, and subscripts. A slightly longer expression, $\mathbf D=\varepsilon_0\mathbf E+\mathbf P$, introduces vectors and Greek letters without requiring a display of its own.

A displayed equation creates a deliberate pause:

$$
\nabla\cdot\mathbf D=\rho_{\mathrm{free}},
\qquad
\oint_{\mathcal S}\mathbf D\cdot\mathrm d\mathbf a=Q_{\mathrm{free,enc}}.
$$

The sentence after a display matters as much as the sentence before it. It shows whether the equation has acquired too much vertical space and whether the reader can return to the prose without losing the rhythm of the page.

### Aligned derivation

For two dielectric layers of equal thickness $a$, let the relative permittivities be $2$ and $3/2$. With a downward field and an upward $z$ axis, the potential difference can be written as a short sequence:

$$
\begin{aligned}
\Delta V
&=-\int_0^{2a}\mathbf E(z)\cdot\hat{\mathbf z}\,\mathrm dz\\
&=\int_0^a\frac{2\sigma}{3\varepsilon_0}\,\mathrm dz
+\int_a^{2a}\frac{\sigma}{2\varepsilon_0}\,\mathrm dz\\
&=\frac{2\sigma a}{3\varepsilon_0}+\frac{\sigma a}{2\varepsilon_0}\\
&=\boxed{\frac{7\sigma a}{6\varepsilon_0}}.
\end{aligned}
$$

Here the equals signs share an alignment point, the integration limits retain their hierarchy, and the final result is boxed. These are all details that can look comfortable in a wide editor and become awkward in a narrow browser window.

### Cases and matrices

A piecewise field tests tall braces and textual conditions:

$$
\mathbf E(z)=
\begin{cases}
-\dfrac{2\sigma}{3\varepsilon_0}\hat{\mathbf z},&0\lt z\lt a,\\[6pt]
-\dfrac{\sigma}{2\varepsilon_0}\hat{\mathbf z},&a\lt z\lt 2a.
\end{cases}
$$

A coordinate rotation provides a different kind of structure:

$$
\begin{pmatrix}x'\\y'\\z'\end{pmatrix} = \begin{pmatrix}
\cos\theta&-\sin\theta&0\\
\sin\theta&\cos\theta&0\\
0&0&1
\end{pmatrix}
\begin{pmatrix}x\\y\\z\end{pmatrix}.
$$

### A wide equation

Some equations carry more information than the prose measure can hold. This block expands into the article margin. A long expression remains scrollable locally on mobile, while the contents rail stays separate on desktop.

{{< wide label="Wide electromagnetic energy equation" caption="Poynting's theorem: stored energy, outward energy flow, and work done on matter." >}}
$$
\underbrace{\frac{\partial}{\partial t}\int_V\left(\frac{\varepsilon_0}{2}|\mathbf E|^2+\frac{1}{2\mu_0}|\mathbf B|^2\right)\,\mathrm dV}_{\text{rate of change of field energy}}
+\underbrace{\oint_{\partial V}\left(\frac{1}{\mu_0}\mathbf E\times\mathbf B\right)\cdot\hat{\mathbf n}\,\mathrm da}_{\text{outward energy flow}}
=-\underbrace{\int_V\mathbf J\cdot\mathbf E\,\mathrm dV}_{\text{power delivered to matter}}.
$$
{{< /wide >}}

## Figures and captions

### A regular figure with a margin caption

The first figure uses the same measure as the prose. Its caption has a short bold title, supporting text in a smaller size, and an attribution link. On desktop the caption moves into the right margin; on smaller screens it follows the image.

{{< figure src="/images/griffiths-electrostatics/two-layer-capacitor.webp" display="35" alt="Two dielectric layers between parallel capacitor plates, with an upward z axis." title="Figure 1. Two layers, one capacitor." caption="The coordinate system used in my electrostatics notes. Each dielectric occupies a thickness a." attr="Source: my worked notes" attrlink="/posts/griffiths-electrostatics-questions/" >}}

The diagram supplies information that would take several sentences to describe. The lower plate defines the origin, the interface separates the layers, and the upper plate sets the other boundary. A caption should help the reader identify those relationships without repeating the entire discussion.

### A figure inside the margin

A smaller drawing can sit beside the prose when it supports a local point rather than the whole section.{{< marginfigure src="/images/griffiths-electrostatics/displacement-pillbox.webp" alt="A Gaussian pillbox crossing the upper capacitor plate." title="Figure 2. A Gaussian pillbox." caption="A small construction beside the argument." attribution="Source: my worked notes" source="/posts/griffiths-electrostatics-questions/" >}} In this example, the Gaussian surface links the free charge on a conducting plate to the displacement field in the adjacent dielectric. The image is intentionally secondary: it should be available without forcing the reader to leave the paragraph.

The following prose gives this small figure enough context to be useful. The curved surface contributes no flux when the field runs parallel to it. One flat face lies inside the conductor, where the electrostatic field is zero. The remaining face samples the field in the dielectric. Together these observations explain why this particular integration surface makes the calculation short.

A margin image also tests the balance of the page. Its caption should remain readable at a smaller scale, its attribution should still be a usable link, and the next full-width block should begin below it. On a phone the image returns to the ordinary reading flow instead of being squeezed into a narrow strip beside the text.

### A full-width figure

The next figure expands across both the prose and its annotation margin. The caption belongs below this image because the image already occupies the space that a margin caption would use.

{{< widefigure src="/images/atlas/atlas-features.png" display="88" alt="ATLAS learning tools showing assessment, concept mastery, and tutoring." title="Figure 3. A wider view of ATLAS." caption="An interface screenshot needs enough room for its labels to remain useful. Click the image to inspect it at full size." attribution="Source: ATLAS release post" source="/posts/atlas-release/" >}}

After a wide figure, the text returns to its usual measure. This return is part of the demonstration: the page should make room for visual information and then quietly recover the reading column without leaving a large unexplained gap.

## Tables

### A compact table

A small table can remain within the prose measure. The cells use restrained horizontal rules, rather than a grid around every number.

| Quantity | Symbol | SI unit |
| :--- | :---: | :--- |
| Electric field | $\mathbf E$ | volt per metre |
| Electric displacement | $\mathbf D$ | coulomb per square metre |
| Polarisation | $\mathbf P$ | coulomb per square metre |

### A wide comparison table

More columns need a wider canvas. The values below are idealised expressions from the two-layer capacitor example, not measured data. The table also tests mathematics inside cells and the alignment of numbers against descriptive text.

{{< wide label="Comparison of the two dielectric layers" caption="Table 1. Equal layer thicknesses and a uniform free charge density on the plates." >}}
| Layer | Relative permittivity | Thickness | Displacement magnitude | Electric field magnitude | Polarisation magnitude |
| :--- | ---: | :--- | :--- | :--- | :--- |
| Upper dielectric | 2 | $a$ | $\sigma$ | $\sigma/(2\varepsilon_0)$ | $\sigma/2$ |
| Lower dielectric | 1.5 | $a$ | $\sigma$ | $2\sigma/(3\varepsilon_0)$ | $\sigma/3$ |
{{< /wide >}}

## Quotations and code

### A quotation with two paragraphs

> A good diagram does more than decorate the page. It establishes a shared geometry between the writer and the reader, so that the symbols that follow have somewhere to live.
>
> A good caption completes that relationship. It identifies what matters in the figure and gives the reader a way back into the argument.

This quotation is original specimen prose. It tests a blockquote containing more than one paragraph, including the spacing between those paragraphs and the return to body text afterward.

### Code without line numbers

A short Python example gives the syntax colours a practical job:

```python
import numpy as np

sigma = 1.0
epsilon_0 = 8.8541878128e-12
z = np.linspace(0, 2, 500)
field = np.where(z < 1, 2 * sigma / (3 * epsilon_0), sigma / (2 * epsilon_0))
print(f"Maximum field: {field.max():.3e} V/m")
```

### Code with line numbers

This second block tests numbered lines, comments, strings, indentation, and the horizontal scrolling of a deliberately long line.

```go {linenos=table,linenostart=20}
package main

import "fmt"

func displacement(charge, area float64) float64 {
    // A deliberately long comment: choose a Gaussian surface whose symmetry agrees with the field before reducing the flux integral to a product of field magnitude and area.
    return charge / area
}

func main() {
    fmt.Printf("Displacement magnitude: %.3f C/m²\n", displacement(2, 4))
}
```

### A wide code block

Longer examples can expand into the annotation margin just like a figure or equation. This numbered block compares two ideal dielectric layers without squeezing the expressions into the prose column. On mobile, the code scrolls inside its own block.

{{< wide label="Wide numbered Python code" caption="A wider code example with a compact line-number gutter. Values are illustrative." >}}
```python {linenos=table}
from dataclasses import dataclass

@dataclass
class DielectricLayer:
    name: str
    relative_permittivity: float
    thickness: float

layers = [DielectricLayer("upper", 2.0, 0.01), DielectricLayer("lower", 1.5, 0.01)]
sigma, epsilon_0 = 1e-9, 8.8541878128e-12

for layer in layers:
    field = sigma / (epsilon_0 * layer.relative_permittivity)
    voltage = field * layer.thickness
    print(f"{layer.name:>5}: E = {field:8.3f} V/m, potential contribution = {voltage:7.4f} V")
```
{{< /wide >}}

### The source beside the result

The source of a short mathematical environment should be readable as code, with the rendered expression clearly distinguished from it:

```latex
\begin{aligned}
\mathbf D &= \varepsilon_0\mathbf E + \mathbf P \\
\mathbf E &= \frac{\mathbf D}{\varepsilon_0\varepsilon_r}.
\end{aligned}
```

$$
\begin{aligned}
\mathbf D &= \varepsilon_0\mathbf E + \mathbf P\\
\mathbf E &= \frac{\mathbf D}{\varepsilon_0\varepsilon_r}.
\end{aligned}
$$

## A longer passage for reading

It is easy to judge a theme by a title and the first paragraph. It is harder to judge what happens after several screens of reading. A page for physics notes has to carry an argument through changing forms: ordinary language, symbolic statements, drawings, and comparisons. If those forms all demand the same visual attention, the reader has to keep deciding where to look. A quieter arrangement gives the argument a chance to establish its own hierarchy.

Imagine returning to the capacitor problem after a few weeks away. The symbols may be familiar, but the choices behind them may no longer be obvious. Why does the displacement field stay the same across the interface? Which charge belongs in the Gaussian surface? Why do two layers of equal thickness contribute different amounts to the potential difference? A useful page makes it possible to reconstruct those choices, not simply recognise the final result.

The margin offers one place to keep those reminders. It can hold a qualification about the approximation, a citation to a fuller treatment, or a small sketch of a construction. The main text should still remain intelligible when the reader passes over a note. Conversely, someone who follows the reference should be able to return to the precise sentence that led them away. This is why visible markers and return links matter as much as the colour or size of the annotation.

Wide material asks a different question of the layout. An interface screenshot or a long equation sometimes needs the space that a paragraph does not. Giving it more room should not permanently widen every sentence that follows. The page should feel like a continuous document with an occasional change of scale, rather than a collection of unrelated panels. This final passage tests that continuity after all the examples above.

### Small-screen and print checks

On a phone, the contents panel collapses above the article. Notes and margin figures join the text, captions follow their images, and wide tables and equations keep their own scrolling regions. The page itself should stay within the viewport. In print, decorative controls disappear, the paper becomes white, and annotations return to the flow so they remain visible.

[^specimen]: This is an ordinary Markdown footnote. It demonstrates endnote text and its return link. The historical and scientific references in the margin are illustrative citations; this page is a theme specimen rather than a new physics article.
