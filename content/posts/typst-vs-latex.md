+++
date = '2026-12-05'
draft = false
title = "Typst vs. LaTeX: My Experience So Far"
description = "Why Typst's nicer syntax and Lilaq have won me over in places, while LaTeX still feels more natural for complex mathematics and academic writing."
tags = ["typst", "latex", "writing", "physics"]
math = false
+++

My first reaction to Typst was quite positive: yeah, the syntax feels nicer. The source looks less crowded, ordinary text is pleasant to write, and the amount of punctuation between an idea and the page seems smaller. Coming from LaTeX, that is an appealing first impression. I can understand the excitement around it because I felt some of that excitement myself.

After using it, though, my opinion has become more complicated. Complex mathematical structures are still painful. I still prefer TikZ for diagrams. Working across multiple files has been frustrating, and I find myself appreciating the starting point that LaTeX's generic document classes provide. At the same time, Typst has Lilaq, a plotting library that I really love. These experiences have left me interested in Typst without feeling ready to call it a straightforward improvement over LaTeX.

What has surprised me most is that I am no longer sure that I always want the shortest syntax. Sometimes I feel more comfortable writing a longer LaTeX command than its much shorter Typst equivalent. There is something about the way LaTeX names the parts of a paper that agrees with how I think while writing. I have been trying to understand why that matters to me.

## Shorter syntax and the feeling of writing a paper

The simplest example is a heading. In LaTeX, I write:

~~~latex
\section{Results}
\subsection{Electric field}
~~~

In Typst, the corresponding markup is:

~~~typst
= Results
== Electric field
~~~

Looking at those examples, the attraction of Typst is obvious. There is less to type and less syntax surrounding the words. For quickly getting something onto the page, I like that. Yet I still find `\section{}` and `\subsection{}` more comfortable in a way that I cannot explain entirely by counting characters.

The words themselves help. When I read `\section{Results}`, the source explicitly tells me what part of the document I am writing. The command has a name that belongs to the organisation of a paper. I do not have to translate a symbol into that name in my head. The extra characters make the source more verbose, but the verbosity also carries information that I enjoy seeing.

Typst's equals signs [also create structural headings](https://typst.app/docs/reference/model/heading/), with levels that represent sections and subsections. I understand that. My preference is about how the notation feels while I am working. Typst's compact markup gives me the feeling of writing lightweight text; LaTeX's explicit commands give me the feeling of building a manuscript. Both can describe the same structure, but I respond to them differently.

Perhaps some of this is habit. I am willing to admit that familiarity can make an awkward language feel natural. Still, familiarity is part of the experience of using a tool. A notation that I already recognise immediately has value, even if another notation is shorter. Starting again with fewer characters does not automatically reduce the amount of thought I put into writing.

This is what I mean when I say that LaTeX feels as though it has a spirit inside it as a language for writing papers. That sounds a little sentimental, but it describes something real about my experience. Commands such as `\section`, `\subsection`, and the document class declaration make the source feel connected to a particular kind of writing. There is a vocabulary for the manuscript already waiting for me.

The document classes contribute to this feeling. For many ordinary documents, a generic LaTeX class gives me a starting point I find convincing. Choosing `article`, `report`, or `book` establishes a shape for the work. I can begin filling it with content and make adjustments as they become necessary. I appreciate having those decisions available before I start inventing my own arrangement.

With Typst, my reaction to the starting point is often just: meh. I can like the language and still feel less satisfied with the document I am starting from. The availability of templates is only part of that question. What I want is a starting point whose defaults I am happy to keep, so that writing does not immediately become a separate exercise in designing the document.

The same preference helps explain my frustration with multiple files. When I split a long document into chapters or sections, I want those files to feel like parts of one manuscript. I want to organise the writing without constantly changing how I think about the document. With Typst, that experience has been more painful than the simplicity of the initial syntax led me to expect.

There is a rationale behind Typst's [file-local imports and module design](https://github.com/typst/typst/issues/595). Keeping definitions explicit makes it easier to understand a file on its own, and shared definitions can be collected into a utility file that the chapters import. I can appreciate that organisation as a programming model. While writing a paper, however, I am often thinking about one document distributed across files. Moving between those two ways of thinking takes effort.

That is a cost of simplicity that I did not appreciate enough at the beginning. The visible markup can become simpler while the organisational decisions remain, or become more noticeable elsewhere. My experience of convenience depends on the whole writing process: the source I read, the defaults I inherit, and the effort of keeping the document together.

## Maths, diagrams, and the pleasure of Lilaq

Mathematics is where that broader question becomes especially important for me. Writing a short expression and writing a complicated mathematical structure are different experiences. A language can make the first feel elegant while the second still demands a great deal of attention.

Once an expression needs a particular arrangement, I am thinking about grouping, alignment, the relationships between its parts, and how it will read on the page. There is already plenty to keep in my head before the typesetting syntax enters the picture. When the source takes effort to organise as well, I feel that effort immediately. Typst has not made this part of mathematical writing as painless as I hoped it would.

I am certainly not remembering LaTeX as a system in which every complicated equation is easy. It has its own frustrations. But I judge a replacement against the problems I actually encounter, and complicated maths is one of those problems. The improvement in Typst's ordinary syntax has not carried over strongly enough here to settle the comparison for me.

Diagrams give me another reason to appreciate LaTeX. I still think TikZ is better for the diagram work I care about. It is a substantial part of what makes the LaTeX ecosystem useful to me. When I am deciding which environment I want to write in, the tools available for the figures belong in that decision alongside the syntax for the prose.

This is also why I am reluctant to treat every kind of figure as one category. My preference for TikZ does not stop me from loving plotting in Typst. [Lilaq](https://typst.app/universe/package/lilaq/) is the part of the experience that makes me enthusiastic again. I really like it, and that deserves as much space in the comparison as the things that frustrate me.

For physics writing, plotting is important enough to affect my opinion of the whole system. I have [written about plotting Fresnel equations in Python]({{< relref "/posts/fresnel-plot-py" >}}), and figures are a substantial part of communicating mathematical ideas. A plotting tool that I enjoy using gives me a reason to spend time in the environment around it. My positive reaction to Lilaq is therefore a meaningful reason for me to keep using Typst.

I also like that this leaves my opinion somewhat uneven. I do not need one system to win every part of the comparison. I can prefer LaTeX's document structure, find complex maths difficult in Typst, think TikZ is stronger for diagrams, and still be very happy that Lilaq exists. That is closer to how using these tools actually feels than a simple verdict about which language is better.

## The document eventually has to leave my editor

Academic support is another part of this comparison where I still find Typst lacking. For my own notes or a document whose final form I control, I can choose the tool according to my preferences. A paper intended for other people brings more requirements into the decision.

I have to think about the people who might need to edit the source, the template I am expected to use, and the format a submission or production system expects. A good-looking PDF is important, but the work around that PDF matters too. I want to know that the source can continue through the process without creating another conversion or maintenance task.

This is where LaTeX's established place in academic writing becomes valuable to me. It is a reasonable starting point for many of the mathematical documents I want to write. I do not have to be especially fond of every part of LaTeX to appreciate that practical advantage. A tool becomes more convenient when the surrounding workflow already has a place for it.

The requirements are also more complicated than a choice between accepting or rejecting a PDF. For example, [Nature's formatting guide](https://www.nature.com/nature/for-authors/formatting-guide) encourages a combined Word or PDF file for an initial submission, while describing conversion of TeX/LaTeX manuscripts to Word after acceptance. That is one journal's workflow, and it illustrates why the file used for the first submission does not tell me everything about what happens later.

I therefore cannot assume that producing the right appearance is enough. A [Typst template matching a journal's style](https://typst.app/universe/package/stellar-springer-nature/) can be useful, but a matching layout and an officially supported source format are separate questions. I would still need to check the requirements of the particular venue. The existence of a template does not make that check disappear.

There are also [production concerns around source processing and metadata](https://github.com/typst/typst/discussions/3799#discussioncomment-12211691) beyond the visible page. From the author's side, it is easy to concentrate on the document in front of me. For a paper to move through publication, the source may need to work within systems that have their own expectations. I feel more comfortable choosing a writing tool when I understand how it fits into that process.

None of this requires me to believe that Typst cannot be used in academia. My concern is how much I can take for granted when choosing it. At the moment, I feel that I need to investigate and arrange more things myself. That additional uncertainty belongs in the comparison, just as much as the pleasant syntax does.

For now, I remain interested in Typst, and Lilaq is a particularly good reason for that interest. But using it has also made me more aware of what I value in LaTeX: the explicit vocabulary, the reassuring starting point of a document class, the diagram tools, and the feeling that the language is built around the kind of paper I want to write.

I can enjoy typing fewer symbols and still feel more at home writing `\section{}`. That is probably the most honest description of my experience so far.
