+++
date = '2026-12-05'
draft = false
title = "Typst vs. LaTeX: My Experience So Far"
description = "Why Typst's nicer syntax and Lilaq have won me over in places, while LaTeX still feels more natural for complex mathematics and academic writing."
tags = ["typst", "latex", "writing", "physics"]
math = false
+++

My first reaction to Typst was pretty much the same as everyone else’s: *oh, this syntax is actually nice.* The source file looks cleaner, writing normal paragraphs feels pleasant, and there’s way less punctuation sitting between your thoughts and the PDF. Coming from LaTeX, that’s a huge relief. I totally get the hype because I felt it too.

After actually using it for a while, though, my feelings have gotten a lot more mixed. Complex math is still a headache. I still reach for TikZ when I need diagrams. Splitting a project across multiple files has been surprisingly annoying, and I’ve realized I actually miss LaTeX’s boring old document classes. At the same time, Typst has Lilaq, a plotting library I genuinely love. So I’m stuck in a weird middle ground—interested enough to keep using Typst, nowhere near ready to call it a strict upgrade over LaTeX.

The weirdest part? I’m no longer sure I even want the shortest syntax. Sometimes I’d rather type out a clunky LaTeX command than its sleek Typst equivalent.

## Shorter syntax isn't always better

Take headings. In LaTeX, you write:

```latex
\section{Results}
\subsection{Electric field}
```

In Typst, it’s just:

```typst
= Results
== Electric field
```

On paper, Typst wins easily. Fewer characters, less visual clutter. Great for getting words down fast. Yet I still prefer `\section{}` and `\subsection{}`, and it’s not just muscle memory.

Having the actual word there helps. When I scan a LaTeX file and see `\section{Results}`, my brain immediately registers the structure of a paper. With `= Results`, it feels like I’m writing a Markdown README or taking quick notes in Obsidian. Both produce the exact same heading, sure, but one puts me in "writing a manuscript" mode and the other doesn't.

LaTeX’s generic document classes play a big role here, too. In LaTeX, one line gives you a full academic starting point—numbered sections, margins, title layout, and justified serif text:

```latex
\documentclass{article}
\begin{document}
\title{Electric Field Measurements}
\maketitle
\section{Results}
...
\end{document}
```

With Typst, a blank file starts as a bare canvas. You don't get section numbering, a title block, or paragraph indentation unless you explicitly configure them (or hunt down a template):

```typst
#set page(paper: "a4", margin: 1in)
#set text(font: "New Computer Modern", size: 11pt)
#set par(justify: true, first-line-indent: 1.5em)
#set heading(numbering: "1.1")

#align(center, text(17pt)[*Electric Field Measurements*])

= Results
...
```

Yes, styling in Typst is way cleaner than fighting with LaTeX packages. But I don't *want* to design a document every time I start writing one. I just want sensible defaults I can ignore.

That same friction shows up when a project gets big enough to split into multiple files. In LaTeX, you dump your macros and packages in a preamble, throw `\input{chapter1}` into `main.tex`, and everything just works as one continuous document:

```latex
% main.tex
\documentclass{report}
\newcommand{\Efield}{\mathbf{E}}
\begin{document}
  \input{chapters/chapter1}
\end{document}

% chapters/chapter1.tex
% \Efield just works here without importing anything
The measured field is $\Efield$.
```

Typst treats every file like an isolated programming module. If you define custom math macros in one file, your chapter files can’t see them unless you explicitly `#import` a shared utility file at the top of every single chapter:

```typst
// preamble.typ
#let Efield = $bold(E)$

// main.typ
#include "chapters/chapter1.typ"

// chapters/chapter1.typ
// You MUST import this in every chapter file that uses it
#import "../preamble.typ": *

The measured field is #Efield.
```

People have brought this up on GitHub and the Typst forums asking for global imports like LaTeX's `\usepackage`, and the Typst devs pushed back because global state breaks the module system. As a programming model, that makes total sense. As someone just trying to write a multi-chapter paper, it’s a constant reminder that I’m coding a document instead of just writing one.

## Complex math, silly numbering quirks, and the joy of Lilaq

Math is where the "simpler syntax" pitch really starts to crack for me. Typst is fantastic for quick inline equations—typing `1/x` instead of `\frac{1}{x}` and getting auto-scaling parentheses feels great.

The problem is that once you move past basic expressions into messy, multi-line derivations or heavily subscripted physics equations, the syntax stops saving you time. In LaTeX, explicit braces make grouping unambiguous. In Typst, spaces and multi-letter names have special meaning, so you end up juggling quotes and extra parentheses just to stop the compiler from misinterpreting your variables—like how typing `f_i(x)` accidentally puts the entire `i(x)` into the subscript unless you remember to add a space (`f_i (x)`):

**LaTeX:**

```latex
\begin{align}
  E_{\text{kin}} &= \frac{1}{2} m v^2 \\
  \nabla \times \mathbf{E} &= -\frac{\partial \mathbf{B}}{\partial t}
\end{align}
```

**Typst:**

```typst
$
  E_"kin" &= 1/2 m v^2 \
  nabla times bold(E) &= -(diff bold(B)) / (diff t)
$
```

Typst's version is shorter, sure. But if you forget the quotes around `"kin"`, Typst throws an error because it thinks `kin` is an unknown variable. If you forget the parentheses around `(diff bold(B))` or `(diff t)`, the fraction splits in the wrong place.

And then there’s the genuinely silly problem of **equation numbering**, which is one of the most common complaints I see from people coming over from LaTeX.

In LaTeX, numbering equations by section—like `(1.1)`, `(1.2)`—is a single line with `amsmath`. Numbering specific lines in a derivation, or turning numbering off for just one equation, is built right into the workflow:

**LaTeX:**

```latex
\numberwithin{equation}{section} % One line for (1.1), (1.2)...

\begin{align}
  a &= b + c \label{eq:first} \\
  d &= e + f \nonumber % Easily skip numbering on this line
\end{align}
```

In Typst, equations aren't numbered at all by default. Worse, if you want standard section-based `(1.1)` numbering, you can't just write `#set math.equation(numbering: "(1.1)")`—Typst doesn't automatically link that to your headings. You have to write a custom numbering function that manually queries the heading counter, *and* write a `#show` rule to manually reset the equation counter every time a new section starts:

**Typst:**

```typst
// You actually have to write this just to get (1.1) numbering
#show heading.where(level: 1): it => {
  counter(math.equation).update(0)
  it
}
#set math.equation(numbering: (..nums) => {
  let section = counter(heading).get().first()
  numbering("(1.1)", section, ..nums)
})
```

On top of that, a multi-line `$ ... $` block in Typst only gets **one** number for the entire block. If you want to number individual lines of a derivation, skip a line like `\nonumber`, or toggle numbering for a single equation without breaking the rest of the document, you either have to wrap equations in verbose `#math.equation(block: true, numbering: none, ...)` calls or pull in a third-party package just to replicate what LaTeX’s `align` has done out of the box for decades. When you're already trying to keep a complicated derivation straight in your head, fighting those quirks gets old fast.

Diagrams are another sticking point. I know Typst has CeTZ, and it’s impressive for how young it is, but I still prefer TikZ. It’s not just the syntax—it’s the sheer size of the ecosystem. If I need a specific physics diagram or a weird circuit layout, someone on TeX StackExchange probably solved it in TikZ ten years ago, or there’s already a dedicated package for it.

That said, I don't want to lump all figures together, because plotting in Typst is a completely different story. **Lilaq** is the one thing that keeps pulling me back to Typst. If you write physics papers, plotting isn't an afterthought—I’ve written before about plotting Fresnel equations in Python, and good figures do half the heavy lifting when you’re explaining an idea. Having a native plotting library in Typst that actually feels good to use is a massive plus. It’s honestly good enough to keep me invested in the whole ecosystem, even with my other complaints.

## Eventually, the paper has to leave your editor

All of the above is fine if I’m just writing notes for myself. The moment a document has to go to a co-author, an advisor, or a journal, the calculus changes completely.

A nice-looking PDF isn't the whole job. You have to think about who else needs to edit the source file and what the submission pipeline actually accepts. Most people in academia still live in Overleaf and LaTeX. Even when a journal’s workflow is messy—for example, *Nature* lets you submit a combined Word or PDF file initially, then converts LaTeX manuscripts to Word after acceptance—there is still a well-trodden path for `.tex` files.

With Typst, even if you find a community template that mimics a journal's layout pixel-for-pixel, that doesn't mean the publisher's backend or arXiv knows what to do with your `.typ` source. Choosing Typst for a real submission right now means signing up to do extra legwork and figure out workarounds yourself. LaTeX is clunky, but it has the massive advantage of just being the default infrastructure.

---

So I’m left with a pretty uneven verdict, which I think is fine. I don’t need one tool to win at everything. I can think LaTeX has better structure, find complex math, equation numbering, and multi-file projects annoying in Typst, stick with TikZ for diagrams, and still be genuinely excited about Lilaq.

I like typing fewer symbols, sure. I just didn't expect to still feel more at home typing `\section{}`.
