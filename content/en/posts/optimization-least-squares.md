+++
title = "Optimization Series 1: Least Squares"
date = '2026-12-02T10:00:00+07:00'
draft = false
description = "Deriving the slope and intercept of a least-squares regression line, and showing why the solution is a minimum."
series = ["Optimization"]
tags = ["mathematics", "optimization", "linear regression", "least squares"]
math = true
toc = true
+++

> *Originally presented during weekly sessions with the [CAH Geophysics](https://www.instagram.com/cah_geophysicsresearch/) research group.*

Suppose a set of measurements suggests a linear relation between two quantities. Because of measurement error or variation in the data, the points generally do not lie exactly on a straight line. We would like to find a line that represents them as closely as possible.

The method of least squares defines this line by minimizing the sum of the squared differences between the measured values and the values predicted by the line. This post derives the slope and intercept, proves that they minimize the sum, and gives a numerical example. It is the first post in a series on optimization.

## The least-squares criterion

Suppose we have $n$ observations $(x_i,y_i)$ and want to fit

$$
\widehat y_i=ax_i+b,
$$

where $a$ is the slope, $b$ is the intercept, and the hat distinguishes a prediction from a measurement. The residual at point $i$ is

$$
r_i=y_i-\widehat y_i=y_i-ax_i-b.
$$

A residual is a vertical difference in the $(x,y)$ plot. Ordinary least squares treats the $x_i$ values as given and minimizes errors in $y$; it does not minimize perpendicular distances to the line. If uncertainty in $x$ matters, a different fitting model may be needed.

{{< figure src="/images/least-squares/residuals.svg" display="32" alt="Three observations, their least-squares line, and dashed vertical residuals" caption="Least squares minimizes the sum of the squared vertical residuals shown by the dashed segments." >}}

Adding the residuals themselves would be a poor measure of fit: positive and negative errors could cancel. Squaring prevents that cancellation and gives us the objective

$$
S(a,b)=\sum_{i=1}^{n}(y_i-ax_i-b)^2.
$$

We seek the parameters $a$ and $b$ that minimize $S$. Dividing by $n$ to obtain a mean squared error, or multiplying by $1/2$ to simplify derivatives, gives the same minimizer. Taking the square root also preserves the minimizer because the square-root function is increasing on nonnegative values.

Squaring also makes large residuals especially costly. As a result, a small number of outliers can substantially change the fitted line. Whether this criterion is appropriate depends on the errors we expect in the observations.

## The normal equations

The observations are fixed. Only $a$ and $b$ vary. By the chain rule,

$$
\frac{\partial S}{\partial a}
=-2\sum_{i=1}^{n}x_i(y_i-ax_i-b),
$$

and

$$
\frac{\partial S}{\partial b}
=-2\sum_{i=1}^{n}(y_i-ax_i-b).
$$

At a stationary point, both derivatives vanish. Rearranging gives the **normal equations**:

$$
\begin{aligned}
a\sum_{i=1}^{n}x_i^2+b\sum_{i=1}^{n}x_i
&=\sum_{i=1}^{n}x_i y_i,\\
a\sum_{i=1}^{n}x_i+nb
&=\sum_{i=1}^{n}y_i.
\end{aligned}
$$

These two equations determine the slope and intercept, provided the observations contain at least two distinct values of $x$.

## Determining the slope and intercept

Define the sample means

$$
\bar x=\frac{1}{n}\sum_{i=1}^{n}x_i,
\qquad
\bar y=\frac{1}{n}\sum_{i=1}^{n}y_i.
$$

Dividing the second normal equation by $n$ yields

$$
a\bar x+b=\bar y,
\qquad b=\bar y-a\bar x.
$$

Every least-squares line with a fitted intercept therefore passes through the mean point $(\bar x,\bar y)$. Substituting the expression for $b$ into the first normal equation,

$$
\begin{aligned}
a\sum_i x_i^2+(\bar y-a\bar x)\sum_i x_i
&=\sum_i x_i y_i,\\
a\left(\sum_i x_i^2-n\bar x^2\right)
&=\sum_i x_i y_i-n\bar x\bar y.
\end{aligned}
$$

The terms in parentheses can be written in centered form:

$$
\sum_i(x_i-\bar x)^2=\sum_i x_i^2-n\bar x^2,
$$

$$
\sum_i(x_i-\bar x)(y_i-\bar y)
=\sum_i x_i y_i-n\bar x\bar y.
$$

{{< theorem title="Least-squares regression line" >}}
For observations whose $x_i$ values are not all equal, the unique minimizing slope and intercept are

$$
\boxed{a_\star=
\frac{\sum_i(x_i-\bar x)(y_i-\bar y)}
{\sum_i(x_i-\bar x)^2},
\qquad b_\star=\bar y-a_\star\bar x.}
$$
{{< /theorem >}}

The numerator measures how $x$ and $y$ vary together. The denominator measures the spread in $x$. Their ratio is also the sample covariance divided by the sample variance of $x$, provided both use the same normalization.

If all $x_i$ are equal to some $x_0$, the denominator is zero. We cannot determine a unique slope: every pair satisfying $ax_0+b=\bar y$ gives the same best predictions at the observed input. The data contain no variation in $x$ from which to estimate a slope.

## Verification of the minimum

Setting derivatives to zero is not enough by itself. A stationary point could be a maximum or a saddle point. Here, we can verify the minimum directly.

Let $r_i^\star=y_i-a_\star x_i-b_\star$. The normal equations tell us that

$$
\sum_i r_i^\star=0,
\qquad \sum_i x_i r_i^\star=0.
$$

Now perturb the fitted parameters by $\Delta a$ and $\Delta b$. Expanding the objective gives

{{< wide >}}
$$
\begin{aligned}
S(a_\star+\Delta a,b_\star+\Delta b)
&=\sum_i\left(r_i^\star-\Delta a\,x_i-\Delta b\right)^2\\
&=S(a_\star,b_\star)
-2\Delta a\sum_i x_i r_i^\star
-2\Delta b\sum_i r_i^\star
+\sum_i(\Delta a\,x_i+\Delta b)^2\\
&=S(a_\star,b_\star)+\sum_i(\Delta a\,x_i+\Delta b)^2.
\end{aligned}
$$
{{< /wide >}}

The extra term cannot be negative, so no perturbation can lower the objective. This proves that the stationary solution is a global minimum.

If at least two inputs are distinct, the extra term is zero only when both parameter changes vanish: subtracting the conditions $\Delta a\,x_i+\Delta b=0$ at two distinct inputs forces $\Delta a=0$, then $\Delta b=0$. The minimum is therefore unique.

Thus $S$ is a convex quadratic function of the parameters, and it is strictly convex when the inputs are not all equal.

## Example

Take three observations: $(0,1)$, $(1,2)$, and $(2,2)$. Their means are $\bar x=1$ and $\bar y=5/3$. The centered sums are

$$
\sum_i(x_i-\bar x)^2=1+0+1=2,
$$

$$
\sum_i(x_i-\bar x)(y_i-\bar y)
=(-1)\left(-\frac23\right)+0+(1)\left(\frac13\right)=1.
$$

Hence

$$
a_\star=\frac12,
\qquad b_\star=\frac53-\frac12=\frac76,
$$

and the fitted line is $\widehat y=x/2+7/6$, as shown in the figure. Its residuals are $-1/6$, $1/3$, and $-1/6$. They sum to zero, and the squared-error objective is

$$
S_\star=\frac{1}{36}+\frac19+\frac{1}{36}=\frac16.
$$

The zero residual sum does not mean a perfect fit. It means that, after fitting the intercept, positive and negative residuals balance. A perfect fit would require every residual to vanish individually.

## Matrix formulation

The derivation can also be written in matrix form. Define

$$
X=\begin{pmatrix}x_1&1\\x_2&1\\\vdots&\vdots\\x_n&1\end{pmatrix},
\qquad
\vec{\boldsymbol{\theta}}=\begin{pmatrix}a\\b\end{pmatrix},
\qquad
\vec{\mathbf y}=\begin{pmatrix}y_1\\y_2\\\vdots\\y_n\end{pmatrix}.
$$

The objective becomes

$$
S(\vec{\boldsymbol{\theta}})
=\left\|\vec{\mathbf y}-X\vec{\boldsymbol{\theta}}\right\|_2^2.
$$

Its stationarity condition is

$$
X^{\mathsf T}X\vec{\boldsymbol{\theta}}_\star
=X^{\mathsf T}\vec{\mathbf y}.
$$

These are the same two normal equations we derived earlier. They also say that the residual vector is orthogonal to every column of $X$: the remaining error has no component along the directions in which the model can adjust its predictions.

When $X$ has full column rank, we can formally write the solution using $(X^{\mathsf T}X)^{-1}$. In numerical work, explicitly forming that inverse is unnecessary; QR factorization or singular-value decomposition is generally a better way to solve a least-squares problem. Forming $X^{\mathsf T}X$ can worsen conditioning, especially when model columns are nearly dependent.

The same equations apply to more general models. Any model that is linear in its unknown coefficients—including a polynomial with fixed powers of $x$—can be written this way. The appropriate basis functions form the columns of the design matrix.

The fitted line minimizes vertical squared errors in the observed data. Its coefficients are uniquely determined when the inputs are not all equal. The matrix formulation expresses the same calculation in a form that also applies to models with several unknown coefficients.

You can explore regression lines, squared residuals, and objective contours interactively in my [Geophysical Inversion Lab](https://github.com/firman-qs/geophysical-inversion-lab). The repository includes the source and [desktop downloads](https://github.com/firman-qs/geophysical-inversion-lab/releases).

**Reference:** Singiresu S. Rao, *Engineering Optimization: Theory and Practice*, 4th ed., Wiley, 2009.
