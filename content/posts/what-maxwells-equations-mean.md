+++
title = "What Do Maxwell’s Equations Actually Mean?"
date = '2026-12-08T10:00:00+07:00'
draft = false
description = "Reading Maxwell’s equations as statements about charge, flux, and circulation—and deriving their integral forms."
tags = ["physics", "electromagnetism", "Maxwell equations"]
math = true
toc = true
+++

Maxwell’s equations describe how electric and magnetic fields relate to charge, current, and each other. Their differential forms state what happens locally; their integral forms describe flux through surfaces and circulation around loops. Moving between the two makes their physical meaning clearer.

I use SI units and the microscopic equations, with charge density $\rho$ and current density $\vec{\mathbf{J}}$ representing total charge and current, including any bound contributions in matter. All integration surfaces and loops below are fixed in time.

## Two ways of looking at a field

The divergence of a vector field measures its local net outward flux per unit volume. A positive divergence means that a sufficiently small volume has more field leaving than entering. Curl measures local circulation: how strongly a field winds around a small oriented loop.

Those local quantities connect to extended regions through two theorems.

{{< theorem title="Divergence theorem" >}}
for a volume $V$ with closed boundary $\partial V$,

$$
\int_V \vec{\boldsymbol{\nabla}}\bullet\vec{\mathbf{F}}\,dV
=\oint_{\partial V}\vec{\mathbf{F}}\bullet d\vec{\mathbf{a}}.
$$

{{< /theorem >}}

{{< theorem title="Stokes’ theorem" >}}
for an open surface $S$ with boundary $C=\partial S$,

$$
\int_S(\vec{\boldsymbol{\nabla}}\times\vec{\mathbf{F}})\bullet d\vec{\mathbf{a}}
=\oint_C\vec{\mathbf{F}}\bullet d\vec{\boldsymbol{\ell}}.
$$
{{< /theorem >}}

The distinction between a closed surface and an open one matters. A closed surface encloses a volume. An open surface spans a loop. The first two Maxwell equations naturally use the former; the last two use the latter.{{< marginnote >}}On a closed surface, the normal points outward. On an open surface, the chosen normal and the direction around its boundary follow the right-hand rule. Keeping these orientations consistent is what makes the signs meaningful.{{< /marginnote >}}

## Gauss’s law: charge and electric flux

The local equation is

$$
\vec{\boldsymbol{\nabla}}\bullet\vec{\mathbf{E}}=\frac{\rho}{\varepsilon_0}.
$$

Electric charge is a source of electric flux. Positive charge contributes outward flux; negative charge contributes inward flux. Integrating over a volume and using the divergence theorem gives

$$
\begin{aligned}
\oint_{\partial V}\vec{\mathbf{E}}\bullet d\vec{\mathbf{a}}
&=\int_V\vec{\boldsymbol{\nabla}}\bullet\vec{\mathbf{E}}\,dV\\
&=\frac{1}{\varepsilon_0}\int_V\rho\,dV
=\frac{Q_{\mathrm{enc}}}{\varepsilon_0}.
\end{aligned}
$$

The net electric flux through a closed surface depends only on the net charge inside it. Charges outside can change the electric field at every point on that surface, but their contributions to the total flux cancel.

Zero enclosed charge therefore means zero *net flux*, not necessarily zero field. A uniform electric field passing through an empty box is a simple example: it enters through one side and leaves through another. Gauss’s law holds for any closed surface; choosing a highly symmetric one merely makes it useful for calculating the field.

## Gauss’s law for magnetism: no magnetic sources or sinks

The magnetic counterpart is

$$
\vec{\boldsymbol{\nabla}}\bullet\vec{\mathbf{B}}=0.
$$

Applying exactly the same theorem,

$$
\oint_{\partial V}\vec{\mathbf{B}}\bullet d\vec{\mathbf{a}}
=\int_V\vec{\boldsymbol{\nabla}}\bullet\vec{\mathbf{B}}\,dV=0.
$$

In classical electromagnetism without magnetic monopoles, a closed surface never encloses a net magnetic charge. Whatever magnetic flux enters must also leave.

This does not mean magnetic fields vanish or that they cannot vary in space. It means they have no local sources or sinks. The familiar field of a bar magnet continues through the magnet rather than beginning at one pole and ending at the other. More generally, magnetic field lines need not all be closed loops; the precise statement is that they do not begin or end at isolated magnetic charges in this theory.

## Faraday’s law: an electric field can circulate

Faraday’s law introduces time dependence:

$$
\vec{\boldsymbol{\nabla}}\times\vec{\mathbf{E}}=-\frac{\partial\vec{\mathbf{B}}}{\partial t}.
$$

A changing magnetic field is associated with a circulating electric field. This is a different aspect of the electric field from the source-and-sink behavior described by Gauss’s law. Integrating over a fixed surface gives

$$
\begin{aligned}
\oint_C\vec{\mathbf{E}}\bullet d\vec{\boldsymbol{\ell}}
&=\int_S(\vec{\boldsymbol{\nabla}}\times\vec{\mathbf{E}})\bullet d\vec{\mathbf{a}}\\
&=-\int_S\frac{\partial\vec{\mathbf{B}}}{\partial t}\bullet d\vec{\mathbf{a}}\\
&=-\frac{d}{dt}\int_S\vec{\mathbf{B}}\bullet d\vec{\mathbf{a}}.
\end{aligned}
$$

Defining magnetic flux as $\Phi_B=\int_S\vec{\mathbf{B}}\bullet d\vec{\mathbf{a}}$, we obtain

$$
\boxed{\oint_C\vec{\mathbf{E}}\bullet d\vec{\boldsymbol{\ell}}=-\frac{d\Phi_B}{dt}.}
$$

The left side is the induced electromotive force around a stationary loop. Despite the name, electromotive force is measured in volts: it is work per unit charge around the loop, not a mechanical force.

The minus sign expresses Lenz’s law. If a conducting loop responds with an induced current, the magnetic field associated with that current opposes the *change* in flux. It does not necessarily oppose the original magnetic field. If the original flux is decreasing, the induced response tends to sustain it.

No wire is required for Faraday’s law to hold. The electric field can circulate in empty space. A wire simply gives charges a path along which that field can drive a current. For a moving circuit, the emf must also include the magnetic force contribution $\vec{\mathbf{v}}\times\vec{\mathbf{B}}$; the fixed-loop derivation above deliberately avoids that extra complication.

## Ampère’s law—and the missing term

For steady currents, Ampère’s law takes the magnetostatic form

$$
\vec{\boldsymbol{\nabla}}\times\vec{\mathbf{B}}=\mu_0\vec{\mathbf{J}}.
$$

It says that steady current is associated with the circulation of the magnetic field. Stokes’ theorem turns it into

$$
\begin{aligned}
\oint_C\vec{\mathbf{B}}\bullet d\vec{\boldsymbol{\ell}}
&=\mu_0\int_S\vec{\mathbf{J}}\bullet d\vec{\mathbf{a}}\\
&=\mu_0 I_S.
\end{aligned}
$$

Here $I_S$ is the signed current through the spanning surface. For a long straight wire carrying steady current, symmetry gives $B(2\pi r)=\mu_0 I$, so the magnetic field circles the wire with magnitude $\mu_0 I/(2\pi r)$.

But this is not the complete electrodynamic equation. Maxwell’s correction is

$$
\boxed{\vec{\boldsymbol{\nabla}}\times\vec{\mathbf{B}}
=\mu_0\vec{\mathbf{J}}+\mu_0\varepsilon_0\frac{\partial\vec{\mathbf{E}}}{\partial t}.}
$$

For a fixed loop and surface, its integral form is

$$
\boxed{\oint_C\vec{\mathbf{B}}\bullet d\vec{\boldsymbol{\ell}}
=\mu_0 I_S+\mu_0\varepsilon_0\frac{d\Phi_E}{dt},}
$$

where $\Phi_E=\int_S\vec{\mathbf{E}}\bullet d\vec{\mathbf{a}}$. Both electric current and a changing electric field enter the magnetic circulation law. In magnetostatics the time derivative vanishes, recovering the earlier equation.

Why must that extra term be there? Taking the divergence of the uncorrected law forces $\vec{\boldsymbol{\nabla}}\bullet\vec{\mathbf{J}}=0$, which fails when charge accumulates. That inconsistency is the starting point of [the companion post on Maxwell’s correction](/posts/how-maxwell-fixed-amperes-law/).

## Reading the four equations together

The two divergence equations constrain electric and magnetic flux through closed surfaces. The two curl equations relate circulation to currents and time-dependent fields. Together, they describe both how fields respond to sources and how electric and magnetic fields participate in time-dependent electromagnetic behavior.

The differential and integral forms are two descriptions of the same laws, assuming the fields are sufficiently regular for the calculus used here. One zooms in on a point; the other accounts for a region. Learning to move between them makes the equations much easier to read as physical statements rather than four expressions to memorize.
