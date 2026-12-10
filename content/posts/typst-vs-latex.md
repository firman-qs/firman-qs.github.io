+++
date = '2026-12-05'
draft = false
title = "Typst vs. LaTeX: My Experience So Far"
description = "Why Typst's nicer syntax and Lilaq have won me over in places, while LaTeX still feels more natural for complex mathematics and academic writing."
tags = ["typst", "latex", "writing", "physics"]
math = false
+++

TLDR: My first impression of Typst matched everyone else’s. The source files are clean, writing prose feels natural, and very little punctuation sits between the thoughts and the PDF. Coming from LaTeX, that immediacy makes the appeal easy to understand.
Extended use, however, complicates that view. Dense mathematics remains cumbersome, and I still reach for TikZ whenever I need diagrams. Splitting a project across multiple files proves unexpectedly awkward, and I have come to miss the rigid predictability of LaTeX’s standard document classes. Even so, Typst has Lilaq, a plotting library I genuinely enjoy using. I remain invested enough to keep working in Typst, yet reluctant to call it a strict upgrade over LaTeX.
More unexpectedly, I am no longer convinced that terse syntax is always an advantage. In practice, I often prefer typing out an explicit LaTeX command over its compressed Typst counterpart.

## Shorter syntax isn't always better

Consider section headings. LaTeX requires explicit commands.

```latex
\section{Results}
\subsection{Electric field}
```

Typst reduces this to lightweight symbols.

```typst
= Results
== Electric field
```

By any superficial metric, Typst has the advantage here—fewer keystrokes, less visual clutter, and faster drafting. Even so, I still prefer `\section{}` and `\subsection{}`, and the reason goes beyond muscle memory.

Explicit words anchor the document's architecture. Scanning a source file and seeing `\section{Results}` immediately signals the structure of a formal paper. Seeing `= Results` evokes a Markdown README or quick notes in Obsidian. Both compile to identical typography, yet the former frames the work as a manuscript while the latter feels like scratchpad text.

LaTeX’s standard document classes reinforce that framing. A single declaration provides a complete academic baseline with numbered sections, balanced margins, a title block, and justified serif type.

```latex
\documentclass{article}
\begin{document}
\title{Electric Field Measurements}
\maketitle
\section{Results}
...
\end{document}
```

A blank Typst file offers no such scaffolding. Section numbering, title formatting, and paragraph indentation remain absent until you configure them explicitly or import an external template.

```typst
#set page(paper: "a4", margin: 1in)
#set text(font: "New Computer Modern", size: 11pt)
#set par(justify: true, first-line-indent: 1.5em)
#set heading(numbering: "1.1")

#align(center, text(17pt)[*Electric Field Measurements*])

= Results
...
```

Styling in Typst is undeniably cleaner than wrestling with brittle LaTeX packages. Still, I have little desire to design a layout every time I start a draft; I prefer sensible defaults that stay out of the way.

Similar friction emerges once a project grows large enough to span multiple files. In LaTeX, you place your packages and macros in a central preamble, include chapters via `\input`, and the compiler treats the entire project as a single continuous scope.

```latex
% main.tex
\documentclass{report}
\newcommand{\Efield}{\mathbf{E}}
\begin{document}
  \input{chapters/chapter1}
\end{document}

% chapters/chapter1.tex
% \Efield is available without any local import
The measured field is $\Efield$.
```

Typst treats each file as an isolated module. Custom mathematical macros defined in a central file remain invisible to individual chapters unless you explicitly `#import` that shared file at the top of every subdocument.

```typst
// preamble.typ
#let Efield = $bold(E)$

// main.typ
#include "chapters/chapter1.typ"

// chapters/chapter1.typ
// Required in every chapter file that uses these macros
#import "../preamble.typ": *

The measured field is #Efield.
```

Users have repeatedly requested global imports akin to `\usepackage` on GitHub and the Typst forums, and the developers have consistently declined because global state compromises module isolation. From a software engineering standpoint, that decision is entirely sound. When drafting a multi-chapter paper, however, those mandatory imports serve as a constant reminder that I am managing software dependencies while trying to write prose.

## Dense mathematics, numbering friction, and Lilaq

Mathematics is where Typst’s promise of simpler syntax begins to break down. For brief inline expressions, typing `1/x` instead of `\frac{1}{x}` with auto-scaling parentheses is genuinely pleasant.
Once you move into multi-line derivations or heavily subscripted physics expressions, however, that brevity stops saving time. LaTeX relies on explicit braces to make grouping unambiguous. Typst assigns semantic weight to whitespace and multi-letter identifiers, forcing you to manage quotation marks and extra parentheses to keep variables from merging. Writing `f_i(x)`, for instance, places the entire `i(x)` into the subscript unless you insert a space, as in `f_i (x)`.

In LaTeX, braces keep grouping explicit across multi-line equations.

```latex
\begin{align}
  E_{\text{kin}} &= \frac{1}{2} m v^2 \\
  \nabla \times \mathbf{E} &= -\frac{\partial \mathbf{B}}{\partial t}
\end{align}
```

In Typst, the same lines require careful delimiting.

```typst
$
  E_"kin" &= 1/2 m v^2 \
  nabla times bold(E) &= -(diff bold(B)) / (diff t)
$
```

The Typst source is shorter, yet far less forgiving. Omitting the quotes around `"kin"` triggers an unknown variable error, while dropping the parentheses around `(diff bold(B))` or `(diff t)` splits the fraction in the wrong place.

Equation numbering introduces a different kind of friction, and it remains one of the most frequent complaints among writers migrating from LaTeX. With `amsmath`, numbering equations by section—such as `(1.1)` and `(1.2)`—takes a single declaration in LaTeX, and selectively suppressing numbers on individual derivation steps is built directly into the environment.

```latex
\numberwithin{equation}{section} % One line for (1.1), (1.2)...

\begin{align}
  a &= b + c \label{eq:first} \\
  d &= e + f \nonumber % Easily skip numbering on this line
\end{align}
```

Typst leaves equations unnumbered by default. Enabling section-coupled `(1.1)` numbering requires more than setting a format string, since the equation counter does not automatically track headings. You must write a custom numbering function that queries the heading counter alongside a `#show` rule to reset the equation counter at every top-level section.

```typst
// Required just to achieve standard (1.1) section numbering
#show heading.where(level: 1): it => {
  counter(math.equation).update(0)
  it
}
#set math.equation(numbering: (..nums) => {
  let section = counter(heading).get().first()
  numbering("(1.1)", section, ..nums)
})
```

Furthermore, a multi-line `$...$` block in Typst receives only a single number for the entire group. Numbering individual lines of a derivation, omitting a number on an intermediate step, or toggling numbering locally forces you to wrap expressions in verbose `#math.equation(block: true, numbering: none, ...)` calls or rely on third-party packages to replicate behavior that `align` has provided natively for decades. When you are trying to hold a long derivation in your head, wrestling with boilerplate breaks concentration.

Diagrams present a similar obstacle. CeTZ is an impressive drawing package for a young ecosystem, yet I still reach for TikZ. Beyond syntax preferences, TikZ benefits from decades of accumulated solutions; nearly any specialized physics schematic or circuit layout already exists as a dedicated package or a battle-tested answer on TeX StackExchange.

Data visualization in Typst, however, is a different story. **Lilaq** is the primary reason I keep returning to the language. In physics writing, figures carry much of the explanatory weight—something I explored previously when plotting Fresnel equations in Python. Having a native plotting library inside Typst that feels cohesive and expressive makes a compelling case for the platform, enough to keep me invested despite its friction elsewhere.

## Eventually, the paper has to leave your editor

Those trade-offs remain manageable when writing notes for yourself. Once a manuscript needs to reach a co-author, an advisor, or a journal, the practical constraints shift.
Producing a clean PDF is only part of the work. You also have to account for who else will edit the source and what submission pipelines actually accept. Academic collaboration still revolves around Overleaf and LaTeX. Even where production workflows are idiosyncratic—*Nature*, for instance, accepts a combined Word or PDF file for initial review before converting LaTeX manuscripts into Word upon acceptance—established pipelines already exist for `.tex` files.
With Typst, a community template that replicates a journal's layout down to the pixel still leaves open whether a publisher's backend or arXiv can ingest `.typ` source files. Using Typst for a formal submission currently means taking on the conversion workarounds yourself. LaTeX is unwieldy, yet it remains the default infrastructure.

---

That leaves me with a mixed assessment, and I am comfortable with that. Neither tool needs to win outright. I can value LaTeX’s document structure, find Typst’s equation numbering and module imports frustrating, stay with TikZ for diagrams, and still be genuinely enthusiastic about Lilaq.
Typing fewer symbols certainly has its appeal. I simply did not expect to still feel more at home writing `\section{}`.
