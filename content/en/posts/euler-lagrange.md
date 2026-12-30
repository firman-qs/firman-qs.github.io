+++
title = "Euler–Lagrange Equation"
date = "2023-12-11"
slug = "euler-lagrange-equation"
subtitle = "From varying a path to finding a stationary one"
description = "A derivation of the Euler–Lagrange equation using variations with fixed endpoints."
tags = ["classicalmechanics"]
math = true
+++

## The functional and its endpoints

Start with a functional $S$ defined by the integral

$$
S = \int_{x_1}^{x_2} f(y(x), y'(x), x)\,\mathrm{d}x.
\tag{1}
$$

The unknown curve $y(x)$ connects $(x_1,y_1)$ and $(x_2,y_2)$, so

$$
y(x_1)=y_1,\qquad y(x_2)=y_2.
\tag{2}
$$

Among the curves that satisfy (2), we seek one for which $S$ is stationary. The function $f$ has three arguments, but once we choose a curve, the integrand depends only on $x$.

## Varying the path

Compare the candidate curve $y$ with a nearby curve $Y$ by writing

$$
Y(x)=y(x)+\alpha\eta(x),
\tag{3}
$$

where $\alpha$ controls the size of the variation and $\eta$ gives its shape. Both curves must start and end at the same points,{{< marginnote >}}Varying the path leaves the endpoints fixed. This is what will make the boundary term vanish.{{< /marginnote >}} so $\eta(x_1)=\eta(x_2)=0$. One possible choice is $\eta(x)=(x-x_1)(x_2-x)$.

{{< widefigure src="/images/euler-lagrange/variations.svg" display="40" alt="Several curves connecting the same endpoints." title="Variations with fixed endpoints." caption="The candidate y(x) is compared with neighboring paths y(x) + αη(x)." >}}

## The stationarity condition

The functional along the varied path is now a function of $\alpha$.

$$
S(\alpha)=\int_{x_1}^{x_2}
 f(y+\alpha\eta, y'+\alpha\eta', x)\,\mathrm{d}x.
\tag{4}
$$

At $\alpha=0$ we recover the candidate $y$. If $y$ makes $S$ stationary, differentiating (4) at $\alpha=0$ gives

$$
0=\left.\frac{\mathrm{d}S}{\mathrm{d}\alpha}\right|_{\alpha=0}
 =\int_{x_1}^{x_2}\left(
 \frac{\partial f}{\partial y}\eta+
 \frac{\partial f}{\partial y'}\eta'\right)\mathrm{d}x.
\tag{5}
$$

This must hold for every smooth variation $\eta$ that vanishes at the endpoints.

## Integration by parts

Move the derivative off $\eta'$ in the second term of (5).

$$
\int_{x_1}^{x_2} \frac{\partial f}{\partial y'}\eta'\,\mathrm{d}x
=\left[\frac{\partial f}{\partial y'}\eta\right]_{x_1}^{x_2}
-\int_{x_1}^{x_2}\frac{\mathrm{d}}{\mathrm{d}x}
 \left(\frac{\partial f}{\partial y'}\right)\eta\,\mathrm{d}x.
\tag{6}
$$

The boundary term is zero because $\eta$ vanishes at both ends.

## The Euler–Lagrange equation

Substituting (6) into (5) yields

$$
\int_{x_1}^{x_2}\left(
 \frac{\partial f}{\partial y}-
 \frac{\mathrm{d}}{\mathrm{d}x}\frac{\partial f}{\partial y'}
 \right)\eta\,\mathrm{d}x=0.
$$

Because $\eta$ can be chosen freely in the interior, the coefficient multiplying it must vanish. This gives the Euler–Lagrange equation.

$$
\frac{\partial f}{\partial y}-
\frac{\mathrm{d}}{\mathrm{d}x}\left(\frac{\partial f}{\partial y'}\right)=0.
$$
