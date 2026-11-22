+++
date = '2026-11-22'
draft = false
title = "Elm Is Released: Try My Electricity and Magnetism Virtual Lab"
description = "Try Elm's first public alpha release, a 3D virtual laboratory with five electricity and magnetism simulations for Windows and Linux."
tags = ["projects", "physics", "education", "electromagnetism"]
math = false
+++

My virtual laboratory, **Elm**, is now publicly available on [GitHub](https://github.com/firman-qs/elm). The first release, [v0.0.1-alpha](https://github.com/firman-qs/Elm/releases/tag/v0.0.1-alpha), includes downloads for **64-bit Windows and Linux**.

Elm is a 3D virtual laboratory for electricity and magnetism, built with Godot and C#. Its interface and experiment objectives are in Bahasa Indonesia.

{{< figure src="/images/elm/elm-simulations.png" link="/images/elm/elm-simulations.png" alt="Montage of Elm's five simulations: a parallel-plate capacitor, transformer, AC/DC generator, Van de Graaff generator, and Earth's magnetic field experiment." caption="Figure 1. Elm's five electricity and magnetism simulations. Click to view at full size." width="827" height="334" >}}

## Five simulations to explore

The lab includes:

- A parallel-plate capacitor.
- A transformer.
- An AC/DC generator.
- A Van de Graaff generator.
- Earth's magnetic field.

## Download and try Elm

Choose the archive for your operating system:

- [Download Elm for Windows, 64-bit](https://github.com/firman-qs/Elm/releases/download/v0.0.1-alpha/Elm-0.0.1-windows-x64.zip).
- [Download Elm for Linux, 64-bit](https://github.com/firman-qs/Elm/releases/download/v0.0.1-alpha/Elm-0.0.1-linux-amd64.zip).

Extract the archive and launch Elm from the extracted folder. Keep the accompanying files together.

This is an **alpha release**. If you try Elm for learning or teaching, I would welcome your feedback. You can [report an issue on GitHub](https://github.com/firman-qs/elm/issues), including your operating system, the simulation you were using, and the steps needed to reproduce the problem.

For release notes and available downloads, visit the [release page](https://github.com/firman-qs/Elm/releases/tag/v0.0.1-alpha). Check [all releases](https://github.com/firman-qs/elm/releases) for later versions.

## Run from source

If you would like to explore or work on the source code:

1. Install the [.NET edition of Godot 4.6](https://godotengine.org/download/archive/4.6-stable/) and the [.NET 9 SDK](https://dotnet.microsoft.com/download/dotnet/9.0).
2. Download or clone the [Elm repository](https://github.com/firman-qs/elm).
3. Import **project.godot** in the Godot project manager and open the project.
4. Press **F5** to run it.

The [README](https://github.com/firman-qs/Elm/blob/main/README.md#run-from-source) also explains the separate Python executable used by **Plot Data** and the local PDFs used by the **Help** and **Modul** buttons.

Elm's original work is available under the [MIT License](https://github.com/firman-qs/Elm/blob/main/LICENSE). Third-party components and assets retain their own terms; see the repository's [credits](https://github.com/firman-qs/Elm/blob/main/README.md#license-and-credits).

> this project documentation/blog release was written with the help of AI, see [github.com/firman-qs/elm](https://github.com/firman-qs/elm) directly for accurate information
