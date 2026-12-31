+++
title = "GitHub Is Not a Code Availability Statement"
date = '2026-12-31T07:12:56+07:00'
draft = false
description = "A criticism of public research repositories that advertise source code without actually providing it."
tags = ["programming", "research", "github", "open science"]
math = false
toc = false
+++

While browsing GitHub for implementations of scientific algorithms, I occasionally come across a rather peculiar kind of repository. It has a title, a description of the research, perhaps a figure or two from the associated paper, and a README containing a statement along the lines of:

> The source code is available upon reasonable request. Please contact the corresponding author.

And that is pretty much the entire repository.

I have no particular objection to that statement. In fact, I would have been perfectly happy to read it in the paper itself. What I find difficult to understand is why someone would go through the trouble of creating a public GitHub repository just to tell me that the source code is not publicly available. It seems that I have navigated to a platform built around version control, only to retrieve an email address.

## What is the repository for?

For those of us who write software, the distinction between public and private repositories is fairly straightforward. If I want to make my code accessible to others—and allow them to contribute to it—I can create a public repository. If I want to develop it privately, either alone or with selected collaborators, I can create a private one.

A public GitHub repository need not contain source code, of course. Documentation, lecture notes, datasets, technical specifications, and even collections of research papers can benefit from version control. There is also nothing wrong with maintaining public documentation for proprietary software, provided that the documentation serves an actual purpose.

The repository I am referring to, however, contains neither the implementation nor any substantial material beyond what is already presented in the paper. Its only apparent function is to redirect the reader to the author's inbox.
If the paper already states how to request the code, what information have we gained by visiting the repository? We have simply taken a slightly longer route to the same email address.

## Keeping the code private is not the problem

I do not believe that every researcher is obliged to make their software open source. There may be intellectual property considerations, institutional restrictions, commercial interests, or simply a personal decision not to distribute the implementation publicly. Even when none of these considerations applies, I can understand why someone might prefer to keep their code private. I am a software developer myself, and not every project I work on is public.

What I find particularly amusing is encountering this arrangement for relatively ordinary implementations of numerical methods. Consider, for example, a paper that describes an algorithm based on a least-squares formulation and whose mathematical development is sufficiently detailed. For a reader familiar with numerical programming, it may well be quicker to implement the method independently than to write an email, explain their research interests, and wait for a reply. Of course, implementing the same mathematical method is not equivalent to reproducing the author's exact implementation. Details such as initialization, discretization, convergence criteria, and parameter selection may substantially affect the numerical results. Thus, access to the original code can still be valuable even when the algorithm itself is straightforward.

But if the author prefers not to share it publicly, that is fine. There is no need for an empty repository to accompany the decision.

## Finally

Creating a repository in preparation for an upcoming software release is understandable. Reserving a URL or providing a place for interested readers to follow future developments serves a practical purpose. What is hard to justify, however, is creating a public repository solely to advertise an implementation that the author has decided to keep private. A GitHub link may look appealing in a publication or on an academic profile, particularly given the growing emphasis on open science in computational research. Yet there is little value in presenting a repository as a research resource when its entire content could have been accommodated in a footnote to the paper.

**If you want to publish your implementation, publish it. If you prefer to keep it private, keep it private. If you intend to distribute the source code upon request, a sentence in the paper will do perfectly well.**
