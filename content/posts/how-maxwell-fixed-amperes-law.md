+++
title = "How Maxwell Fixed Ampère’s Law?"
date = '2026-12-08T10:05:00+07:00'
draft = false
description = "Following charge conservation from a contradiction in Ampère’s law to displacement current and a charging capacitor."
tags = ["physics", "electromagnetism", "Maxwell equations"]
math = true
toc = true
+++

Ampère’s magnetostatic law relates magnetic circulation to electric current. It works for steady currents, but cannot describe charge accumulating on a capacitor plate. Taking its divergence reveals the restriction: the equation requires the current density to have zero divergence everywhere.

Charge conservation provides a way forward. Combined with Gauss’s law, it identifies a changing electric field as the missing contribution. The result is displacement current and the Ampère–Maxwell law.

I use SI units and total charge and current densities, $\rho$ and $\vec{\mathbf{J}}$. The surfaces and volumes in the derivation are fixed in time.

## A curl cannot have a nonzero divergence

Start with the uncorrected law,

$$
\vec{\boldsymbol{\nabla}}\times\vec{\mathbf{B}}=\mu_0\vec{\mathbf{J}}.
$$

The divergence of the curl of a sufficiently smooth vector field is identically zero. Taking the divergence of both sides therefore gives

$$
\begin{aligned}
\vec{\boldsymbol{\nabla}}\bullet(\vec{\boldsymbol{\nabla}}\times\vec{\mathbf{B}})
&=\mu_0\vec{\boldsymbol{\nabla}}\bullet\vec{\mathbf{J}},\\
0&=\mu_0\vec{\boldsymbol{\nabla}}\bullet\vec{\mathbf{J}}.
\end{aligned}
$$

So the equation requires $\vec{\boldsymbol{\nabla}}\bullet\vec{\mathbf{J}}=0$. This is consistent with steady currents. It is not consistent with arbitrary currents: if more charge enters a small region than leaves, its charge density increases.

A current may vary in time while still having zero divergence, so time dependence alone is not the precise contradiction. The problem is that the old law cannot accommodate local charge accumulation or depletion. It also omits the electric-field term required by the full electrodynamic theory.

## Turning charge conservation into an equation

{{< figure src="/images/maxwell/continuity.png" alt="Current flowing through a tube with a small volume element marked inside it" caption="Charge conservation relates the net outward current to the decrease of charge inside a fixed volume. Figure from my worked notes." >}}

For a fixed volume $V$, the net current flowing out through its boundary must equal the rate at which charge inside decreases:

$$
\oint_{\partial V}\vec{\mathbf{J}}\bullet d\vec{\mathbf{a}}
=-\frac{d}{dt}\int_V\rho\,dV.
$$

The normal points outward. The minus sign therefore has a direct interpretation: positive outward current reduces the enclosed charge.

Using the divergence theorem and moving the time derivative inside the fixed volume integral,

$$
\int_V\left(\vec{\boldsymbol{\nabla}}\bullet\vec{\mathbf{J}}
+\frac{\partial\rho}{\partial t}\right)dV=0.
$$

Because this holds for every such volume, the local statement is

$$
\boxed{\vec{\boldsymbol{\nabla}}\bullet\vec{\mathbf{J}}+\frac{\partial\rho}{\partial t}=0.}
$$

This is the continuity equation. Charge is not created or destroyed locally: its density changes because charge flows in or out. The uncorrected Ampère law forces its first term to vanish and consequently forces $\partial\rho/\partial t=0$.

## Asking what the missing term must do

Introduce an unknown correction $\vec{\mathbf{X}}$:

$$
\vec{\boldsymbol{\nabla}}\times\vec{\mathbf{B}}=\mu_0(\vec{\mathbf{J}}+\vec{\mathbf{X}}).
$$

To avoid the contradiction, it must satisfy

$$
\vec{\boldsymbol{\nabla}}\bullet\vec{\mathbf{X}}=-\vec{\boldsymbol{\nabla}}\bullet\vec{\mathbf{J}}
=\frac{\partial\rho}{\partial t}.
$$

Gauss’s law supplies a way to express the right side in terms of the electric field:

$$
\rho=\varepsilon_0\vec{\boldsymbol{\nabla}}\bullet\vec{\mathbf{E}}.
$$

For sufficiently regular fields, spatial and time derivatives commute. Thus

$$
\begin{aligned}
\frac{\partial\rho}{\partial t}
&=\varepsilon_0\frac{\partial}{\partial t}(\vec{\boldsymbol{\nabla}}\bullet\vec{\mathbf{E}})\\
&=\vec{\boldsymbol{\nabla}}\bullet\left(\varepsilon_0\frac{\partial\vec{\mathbf{E}}}{\partial t}\right).
\end{aligned}
$$

We have found a correction with exactly the required divergence:{{< marginnote >}}Charge conservation constrains the divergence of the correction, not its entire vector form. Adding any divergence-free field to this candidate would pass the same test. This argument establishes consistency and motivates Maxwell’s term; it does not uniquely derive the full electromagnetic theory from charge conservation alone.{{< /marginnote >}}

$$
\boxed{\vec{\mathbf{J}}_{\mathrm d}=\varepsilon_0\frac{\partial\vec{\mathbf{E}}}{\partial t}.}
$$

This is the displacement-current density. Substituting it gives the Ampère–Maxwell law,

$$
\boxed{\vec{\boldsymbol{\nabla}}\times\vec{\mathbf{B}}
=\mu_0\vec{\mathbf{J}}+\mu_0\varepsilon_0\frac{\partial\vec{\mathbf{E}}}{\partial t}.}
$$



As a check, take the divergence again. The right-hand side becomes

$$
\mu_0\left(\vec{\boldsymbol{\nabla}}\bullet\vec{\mathbf{J}}
+\varepsilon_0\frac{\partial}{\partial t}\vec{\boldsymbol{\nabla}}\bullet\vec{\mathbf{E}}\right)
=\mu_0\left(\vec{\boldsymbol{\nabla}}\bullet\vec{\mathbf{J}}+\frac{\partial\rho}{\partial t}\right)=0.
$$

The corrected law is compatible with charge conservation even when the local charge density changes.

## From a local correction to a loop law

Integrate over a fixed surface $S$, bounded by the oriented loop $C$. Stokes’ theorem gives

{{< wide >}}

$$
\oint_C\vec{\mathbf{B}}\bullet d\vec{\boldsymbol{\ell}}
=\int_S(\vec{\boldsymbol{\nabla}}\times\vec{\mathbf{B}})\bullet d\vec{\mathbf{a}}
=\mu_0\int_S\vec{\mathbf{J}}\bullet d\vec{\mathbf{a}}
+\mu_0\varepsilon_0\frac{d}{dt}\int_S\vec{\mathbf{E}}\bullet d\vec{\mathbf{a}}
=\mu_0\left(I_S+\varepsilon_0\frac{d\Phi_E}{dt}\right).
$$

{{< /wide >}}

The displacement current through the surface is $I_{\mathrm d}=\varepsilon_0\,d\Phi_E/dt$. It has units of amperes, but it need not represent charged particles crossing that surface. In a vacuum gap, a changing electric field contributes even though no conduction charge travels across the gap.

In matter, a common macroscopic version uses $\vec{\mathbf{H}}$, free current, and $\partial\vec{\mathbf{D}}/\partial t$. That is a different bookkeeping convention. Here the $\vec{\mathbf{E}},\vec{\mathbf{B}}$ equations retain total charge and current explicitly.

## The charging capacitor: one loop, two surfaces

Imagine a parallel-plate capacitor being charged through wires. Draw a loop around one wire. A flat surface spanning that loop cuts through the wire and intercepts conduction current. Another surface with the same boundary can bulge outward and pass through the capacitor gap, avoiding the wire entirely.

The magnetic circulation around the boundary cannot depend on our choice of an imaginary spanning surface. Yet the old law would count a current through the first surface and no conduction current through the second.

For an ideal capacitor with plate area $A$, vacuum between the plates, and negligible fringing, the gap field has magnitude

$$
E=\frac{Q}{\varepsilon_0 A}.
$$

With consistent orientations, the gap flux is $\Phi_E=EA=Q/\varepsilon_0$. Therefore

$$
I_{\mathrm d}=\varepsilon_0\frac{d\Phi_E}{dt}
=\frac{dQ}{dt}=I.
$$

The gap contains no conduction current, but its changing electric flux supplies the missing contribution. In the usual quasistatic idealization, the conduction current in the wire and displacement current across the gap give the same magnetic circulation.

More generally, surface independence follows directly from the corrected equation. The effective current density has zero divergence:

$$
\vec{\boldsymbol{\nabla}}\bullet(\vec{\mathbf{J}}+\vec{\mathbf{J}}_{\mathrm d})=0.
$$

Join two spanning surfaces along their common boundary, reversing the orientation of one to form a closed surface. The divergence theorem then says the net effective current through that closed surface is zero. Consequently, both original surfaces give the same total contribution. The capacitor illustrates a general consistency condition rather than an isolated trick.

## What the correction changes

Maxwell’s addition lets current flow and charge accumulation coexist in a consistent field equation. It also places a time derivative of the electric field alongside current in the law for magnetic circulation, just as Faraday’s law connects electric circulation to a changing magnetic field.

In a source-free vacuum, that pair of time-dependent curl equations leads to electromagnetic waves with speed $1/\sqrt{\mu_0\varepsilon_0}$. That is a further consequence, rather than a premise of the charge-conservation argument here.

For the physical interpretation and integral forms of the other equations, see [What Do Maxwell’s Equations Actually Mean?](/posts/what-maxwells-equations-mean/).
