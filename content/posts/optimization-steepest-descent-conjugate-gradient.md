+++
title = "Optimization Series: Steepest Descent and Conjugate Gradients"
date = '2026-12-09T00:00:00+07:00'
draft = false
description = "The gradient, steepest-ascent theorems and proofs, exact line searches, and Fletcher–Reeves conjugate gradients, with contour diagrams and Julia implementations."
series = ["Optimization"]
tags = ["optimization", "mathematics", "numerical methods", "Julia"]
math = true
toc = true
+++

For a function of several variables, minimizing along a line is only part of the problem. We must also choose the direction of that line. The gradient gives a natural first choice: move opposite to the direction in which the function increases most rapidly.

This leads to steepest descent. Conjugate gradients modifies that direction using information from the previous step. On a positive-definite quadratic, the modification produces directions that do not undo the minimization already achieved along earlier directions.

We begin with the gradient and its geometric properties, prove the relevant results, and then derive the two algorithms. The Julia examples distinguish exact quadratic searches from nonlinear searches with numerical line minimization.

## The gradient and the directional derivative

Let $f:\mathbb R^n\to\mathbb R$ be differentiable. Write the design point as $X=(x_1,\ldots,x_n)^{\mathsf T}$. At iteration $i$, $X_i$ is the current point, $S_i$ is the search direction, and $\lambda_i^\ast$ is the step selected by an exact line minimization. The notation $\nabla f_i$ means $\nabla f(X_i)$; it is a vector, whereas $f_i=f(X_i)$ is a scalar. We start with $X_1$, and use other indices for individual vector components when necessary.

The gradient is the column vector

$$
\nabla f(\mathbf X)
=\begin{pmatrix}\partial f/\partial x_1\\\partial f/\partial x_2\\\vdots\\\partial f/\partial x_n\end{pmatrix}.
$$

Differentiability means that, for a small displacement $\mathbf h$,

$$
f(\mathbf X+\mathbf h)
=f(\mathbf X)+\nabla f^{\mathsf T}\mathbf h
+o(\|\mathbf h\|).
$$

Choose a unit vector $\mathbf u$ and set $\mathbf h=s\mathbf u$. The rate of change per unit distance in that direction is

$$
D_{\mathbf u}f(\mathbf X)
=\left.\frac{d}{ds}f(\mathbf X+s\mathbf u)\right|_{s=0}
=\nabla f^{\mathsf T}\mathbf u
=\nabla f\bullet\mathbf u.
$$

We can also obtain this result directly from the differential of $f$. If the displacement has components $dx_1,\ldots,dx_n$, its Euclidean length is

$$
ds=\sqrt{(dx_1)^2+\cdots+(dx_n)^2}.
$$

The differential of the function is

$$
df=\sum_{k=1}^n\frac{\partial f}{\partial x_k}\,dx_k.
$$

Writing $d\mathbf X=\mathbf u\,ds$ gives $dx_k=u_k\,ds$ and therefore

$$
\frac{df}{ds}=\sum_{k=1}^n\frac{\partial f}{\partial x_k}u_k
=\nabla f^{\mathsf T}\mathbf u.
$$

Here $df$ is the first-order differential, not the exact change over a finite displacement. The distinction matters when a direction is followed for more than an infinitesimal distance.

Normalizing the direction matters. Without a length constraint, multiplying a direction by a large number also multiplies its directional derivative; there would be no finite “steepest” choice.

{{< theorem title="Steepest ascent" >}}
At a point where $\nabla f\ne\mathbf0$, the unit direction of greatest first-order increase, measured in the Euclidean norm, is

$$
\mathbf u_{\mathrm{asc}}=\frac{\nabla f}{\|\nabla f\|}.
$$

The unit direction of steepest descent is its negative.
{{< /theorem >}}

**Proof.** The directional derivative is the dot product of the gradient and the unit direction. If $\theta$ is the angle between these two vectors, the dot-product identity gives

$$
\boxed{\frac{df}{ds}
=\nabla f^{\mathsf T}\mathbf u
=\|\nabla f\|\,\|\mathbf u\|\cos\theta.}
$$

The quantities $\|\nabla f\|$ and $\|\mathbf u\|$ are the lengths of the gradient and direction vectors at the point under consideration. We have fixed the point, so the gradient and its length are fixed. Also, $\mathbf u$ is a unit vector, so $\|\mathbf u\|=1$. The only factor we can change by choosing a direction is $\cos\theta$.

Its largest value is $1$, attained at $\theta=0^\circ$. The unit vector then points in the same direction as the gradient, and the rate of increase is $\|\nabla f\|$. This proves that the gradient direction is the direction of steepest ascent.

Its smallest value is $-1$, attained at $\theta=180^\circ$. The unit vector then points opposite to the gradient, and the rate of change is $-\|\nabla f\|$. This is the greatest first-order decrease per unit distance, which proves the corresponding steepest-descent statement. $\square$

The same equation describes the intermediate directions. An acute angle with the gradient gives a positive directional derivative, so a short positive move is uphill. An obtuse angle gives a negative derivative, so the move is downhill. At $\theta=90^\circ$, the first-order change is zero. This does not say that a finite move leaves the function unchanged: second- and higher-order terms may still change its value.

{{< theorem title="Maximum rate of change" >}}
The maximum directional derivative over unit Euclidean directions is the gradient magnitude:

$$
\max_{\|\mathbf u\|=1}D_{\mathbf u}f
=\|\nabla f\|.
$$
{{< /theorem >}}

**Proof.** Evaluate the preceding expression in the maximizing direction. Since $\theta=0^\circ$ and $\|\mathbf u\|=1$,

$$
\left.\frac{df}{ds}\right|_{\max}
=\|\nabla f\|\,(1)\cos0^\circ
=\|\nabla f\|.
$$

No other unit direction gives a larger value, since $\cos\theta\leq1$. If $\nabla f=0$, the directional derivative is zero for every direction; the maximum is still its magnitude, zero, but there is no unique direction of greatest increase. $\square$

These are local statements. A direction that gives the greatest initial decrease need not give the best finite step. Nor does a zero gradient alone prove that a point is a minimum: it may be a maximum or a saddle point.

### Level curves and scaling

Along a differentiable curve lying on a level surface $f(\mathbf X)=c$, the function value is constant. If $\mathbf t$ is tangent to that curve, then

$$
\nabla f^{\mathsf T}\mathbf t=0.
$$

Thus a nonzero gradient is normal to a smooth level surface. In two dimensions, this gives the familiar picture of a gradient crossing contour lines at right angles.

{{< figure src="/images/optimization/gradient-contours.svg" alt="Elliptical level curves with ascent and descent arrows normal to a contour at a selected point" caption="The gradient is normal to a contour and points toward increasing function values. The opposite arrow gives steepest descent. Arrow lengths are normalized for display. The contours belong to the two-variable quadratic worked out below." >}}

“Steepest” also depends on how distance is measured. The theorem above uses the Euclidean norm in the chosen coordinates. Changing the relative scale of the variables changes that geometry. This is one reason that poorly scaled variables can make ordinary steepest descent inefficient.

At a new point, the gradient must be evaluated again. Its components generally change, so the direction that was steepest at the old point need not be steepest at the new one. If we continuously follow the gradient using infinitesimal displacements, the path will generally curve as the local directions change. A practical algorithm follows straight search segments instead, recomputing the direction between them.

### Evaluating the gradient

When analytic partial derivatives are unavailable, we can approximate them by finite differences. With $\mathbf e_k$ the $k$th coordinate unit vector,

$$
\frac{\partial f}{\partial x_k}\approx
\frac{f(\mathbf X+h_k\mathbf e_k)-f(\mathbf X)}{h_k}
$$

is a forward difference, while

$$
\frac{\partial f}{\partial x_k}\approx
\frac{f(\mathbf X+h_k\mathbf e_k)-f(\mathbf X-h_k\mathbf e_k)}{2h_k}
$$

is a central difference. For a smooth function, the truncation errors are respectively $O(h_k)$ and $O(h_k^2)$. Forward differences require $n$ extra objective evaluations when the base value is already known; central differences require $2n$.

A very small spacing amplifies round-off and simulation noise; a large spacing gives a poor local approximation. At a nondifferentiable point, a difference quotient does not manufacture an ordinary gradient. Such problems require methods suited to their structure. Automatic differentiation is another option when the computational model supports it; the examples below use analytic gradients so that differentiation error does not obscure the algorithms.

For example, take the quadratic used later in the post,

$$
f(x_1,x_2)=x_1-x_2+2x_1^2+2x_1x_2+x_2^2.
$$

Its analytic gradient is

$$
\nabla f(\mathbf X)
=\begin{pmatrix}1+4x_1+2x_2\\-1+2x_1+2x_2\end{pmatrix}.
$$

At the origin, the forward-difference estimates with a common spacing $h$ are

$$
\frac{f(h,0)-f(0,0)}h=1+2h,
\qquad
\frac{f(0,h)-f(0,0)}h=-1+h.
$$

The errors are proportional to $h$. Central differences, by contrast, give exactly $1$ and $-1$ in exact arithmetic for this quadratic: the even powers cancel in the numerator. This exact cancellation is a property of quadratics, not a general promise for nonlinear functions.

## Minimization along a direction

At iteration $i$, choose a nonzero direction $\mathbf S_i$ and define

$$
\phi_i(\lambda)=f(\mathbf X_i+\lambda\mathbf S_i).
$$

To write this in components, let $x_{ik}$ and $s_{ik}$ be the $k$th components of $X_i$ and $S_i$. On the search line,

$$
x_k=x_{ik}+\lambda s_{ik},
\qquad \frac{dx_k}{d\lambda}=s_{ik}.
$$

Therefore the chain rule is a sum over the coordinates:

$$
\frac{df}{d\lambda}
=\sum_{k=1}^n\frac{\partial f}{\partial x_k}\frac{dx_k}{d\lambda}
=\sum_{k=1}^n\frac{\partial f}{\partial x_k}s_{ik}.
$$

The partial derivatives in this sum are evaluated at the point $X_i+\lambda S_i$, not necessarily at the starting point. The direction components are fixed during this line search. Recognizing the sum as a dot product gives the compact vector expression below.

The chain rule gives

$$
\phi_i'(\lambda)
=\nabla f(\mathbf X_i+\lambda\mathbf S_i)^{\mathsf T}\mathbf S_i.
$$

After an exact line search with an interior minimizer $\lambda_i^\ast$, the new gradient therefore satisfies

$$
\boxed{\nabla f_{i+1}^{\mathsf T}\mathbf S_i=0.}
$$

The derivative with respect to the line parameter vanishes because the line minimum is an interior point of a differentiable scalar function. Geometrically, the search line has reached a point where its direction is tangent to a level surface: it has no component along the new gradient. This is a stationarity condition along one line, not in the entire design space.

This says the gradient at the new point is orthogonal to the direction just searched. It does not usually vanish: there may still be a downhill direction perpendicular to the previous search line.

Notice that $\lambda$ is not necessarily distance. Along the line,

$$
\frac{d\mathbf X}{d\lambda}=\mathbf S_i,
\qquad
\frac{ds}{d\lambda}=\|\mathbf S_i\|.
$$

Only a unit search direction makes the line parameter equal to distance. The formula $\phi_i'=\nabla f^{\mathsf T}\mathbf S_i$ remains valid without normalization.

There are consequently two separate decisions in a descent method: select $\mathbf S_i$, then select how far to travel along it. A negative initial slope justifies a short positive move; it does not specify the minimizing step length.

The one-dimensional methods discussed earlier can be applied to $\phi_i$ when their assumptions hold. In practice, a line search often seeks a sufficiently good step rather than an exact minimum.

## Steepest descent

Set the direction equal to the negative gradient:

$$
\mathbf S_i=-\nabla f_i,
\qquad
\boxed{\mathbf X_{i+1}=\mathbf X_i-\lambda_i^\ast\nabla f_i.}
$$

Whenever $\nabla f_i\ne\mathbf0$,

$$
\phi_i'(0)=-\|\nabla f_i\|^2\lt0.
$$

A sufficiently short positive step therefore decreases a differentiable objective. The direction is not normalized in the algorithm because its length can be absorbed into $\lambda_i^\ast$.

For exact line searches, the orthogonality condition becomes

$$
\nabla f_{i+1}^{\mathsf T}\nabla f_i=0.
$$

Successive nonzero steepest-descent directions are consequently perpendicular. This explains the zigzag path often seen across a narrow valley. Each direction is best for the initial rate of decrease, yet a sequence of such directions can make slow progress along the valley.

The basic procedure is:

1. Choose $\mathbf X_1$ and a stopping tolerance. Evaluate $f$ and $\nabla f_1$.
2. If the gradient satisfies the stopping test, return the current point.
3. Set $\mathbf S_i=-\nabla f_i$.
4. Minimize $\phi_i(\lambda)=f(\mathbf X_i+\lambda\mathbf S_i)$ over the admissible positive step lengths, or find a step satisfying the chosen line-search conditions.
5. Form $\mathbf X_{i+1}=\mathbf X_i+\lambda_i^\ast\mathbf S_i$, evaluate its gradient, and repeat.

The function must remain defined along the trial steps. In a constrained problem, an arbitrary negative-gradient direction may leave the feasible set; the procedure here is for unconstrained minimization.

Even for $f(x)=x^2$, taking $p=-f'(x)=-2x$ with $\lambda=2$ gives $x_{\mathrm{new}}=-3x$ and multiplies the objective by nine. There is no contradiction with the steepest-descent theorem: the initial directional derivative is negative, but the step continues well past the minimum along that line.

### Exact steps for a quadratic

Consider

$$
f(\mathbf X)=\frac12\mathbf X^{\mathsf T}[A]\mathbf X
+\mathbf B^{\mathsf T}\mathbf X+c,
\qquad [A]=[A]^{\mathsf T}\succ0.
$$

The gradient is $\nabla f=[A]\mathbf X+\mathbf B$. Expanding along any direction gives

$$
\phi_i(\lambda)=f(\mathbf X_i)
+\lambda\nabla f_i^{\mathsf T}\mathbf S_i
+\frac12\lambda^2\mathbf S_i^{\mathsf T}[A]\mathbf S_i.
$$

Setting its derivative to zero yields

$$
\boxed{\lambda_i^\ast=-\frac{\nabla f_i^{\mathsf T}\mathbf S_i}
{\mathbf S_i^{\mathsf T}[A]\mathbf S_i}.}
$$

For steepest descent this reduces to

$$
\lambda_i^\ast=\frac{\nabla f_i^{\mathsf T}\nabla f_i}
{\nabla f_i^{\mathsf T}[A]\nabla f_i}.
$$

The denominator is positive. For this quadratic the line search is exact, so no separate scalar minimizer is needed.

### Decrease in the quadratic objective

Substitution of the exact steepest-descent step into the line model gives

$$
f(\mathbf X_{i+1})
=f(\mathbf X_i)
-\frac{(\nabla f_i^{\mathsf T}\nabla f_i)^2}
{2\nabla f_i^{\mathsf T}[A]\nabla f_i}.
$$

Unless the gradient is zero, the decrease is strictly positive. To understand its size, write $\mathbf e_i=\mathbf X_i-\mathbf X_\star$. Completing the square gives the objective error

$$
E_i=f(\mathbf X_i)-f(\mathbf X_\star)
=\frac12\mathbf e_i^{\mathsf T}[A]\mathbf e_i.
$$

Let $\lambda_{\min}$ and $\lambda_{\max}$ be the smallest and largest eigenvalues of $[A]$, and set $\kappa=\lambda_{\max}/\lambda_{\min}$. A useful, though non-sharp, estimate is

$$
\boxed{E_{i+1}\leq\left(1-\frac1\kappa\right)E_i.}
$$

**Derivation.** Since $\nabla f_i=[A]\mathbf e_i$,

$$
\nabla f_i^{\mathsf T}[A]\nabla f_i
\leq\lambda_{\max}\|\nabla f_i\|^2,
\qquad
\|\nabla f_i\|^2
=\mathbf e_i^{\mathsf T}[A]^2\mathbf e_i
\geq2\lambda_{\min}E_i.
$$

The exact decrease is therefore at least

$$
\frac{\|\nabla f_i\|^2}{2\lambda_{\max}}
\geq\frac{\lambda_{\min}}{\lambda_{\max}}E_i,
$$

which proves the estimate. $\square$

Large $\kappa$ means that curvature differs greatly between directions. The contours become elongated, and the guaranteed contraction can be close to one. A direction can therefore give the greatest local decrease while the resulting sequence still converges slowly.

### Stopping criteria

Three useful stopping tests check for a small change in objective, small gradient components, and a small displacement. In numerical code, their scales must be chosen deliberately. Representative forms are

$$
\frac{|f(\mathbf X_{i+1})-f(\mathbf X_i)|}
{\max(1,|f(\mathbf X_i)|)}\leq\varepsilon_f,
$$

$$
\|\nabla f_{i+1}\|_\infty
=\max_k\left|\frac{\partial f}{\partial x_k}(\mathbf X_{i+1})\right|
\leq\varepsilon_g,
$$

$$
\frac{\|\mathbf X_{i+1}-\mathbf X_i\|}
{\max(1,\|\mathbf X_i\|)}\leq\varepsilon_x.
$$

The denominators above avoid division by zero and express changes relative to the current scale when that scale exceeds one. Different units or characteristic magnitudes may call for different scaling.

The gradient is the direct first-order stationarity test. Small changes in function value or position can instead mean that the line search is making little progress. They should be interpreted alongside the gradient, iteration limit, and line-search status. Our Julia routines use the Euclidean gradient norm, so their tolerance is not numerically identical to a componentwise infinity-norm tolerance.

## Conjugate directions

For a positive-definite quadratic, ordinary perpendicularity is not the most useful relation between search directions. The curvature is described by $[A]$, so define **$[A]$-conjugacy** by

$$
\mathbf S_k^{\mathsf T}[A]\mathbf S_i=0
\quad(k\ne i).
$$

To see its effect, expand about a point using two directions. The quadratic contains a mixed term proportional to

$$
s\,t\,\mathbf S_k^{\mathsf T}[A]\mathbf S_i.
$$

Conjugacy removes this coupling. Changing the coordinate along one conjugate direction does not disturb the minimizing coordinate already chosen along another.

{{< theorem title="Finite termination on a quadratic" >}}
Let $[A]$ be symmetric positive definite. Sequential exact minimization along $n$ nonzero, mutually $[A]$-conjugate directions reaches the unique minimum of the quadratic in at most $n$ steps, in exact arithmetic.
{{< /theorem >}}

**Proof.** First, the directions are linearly independent. If $\sum_k c_k\mathbf S_k=\mathbf0$, multiply by $\mathbf S_\ell^{\mathsf T}[A]$. Conjugacy leaves

$$
c_\ell\mathbf S_\ell^{\mathsf T}[A]\mathbf S_\ell=0.
$$

Positive definiteness implies $c_\ell=0$ for every $\ell$, so the $n$ directions form a basis.

An exact search along $\mathbf S_k$ makes $\mathbf S_k^{\mathsf T}\nabla f=0$. A later displacement $\lambda\mathbf S_\ell$ changes the gradient by $\lambda [A]\mathbf S_\ell$, leaving the earlier condition unchanged because

$$
\mathbf S_k^{\mathsf T}(\nabla f+\lambda [A]\mathbf S_\ell)
=\mathbf S_k^{\mathsf T}\nabla f.
$$

After all directions have been searched, the gradient is orthogonal to a basis and hence is zero. The positive-definite quadratic has exactly one stationary point, its global minimum. $\square$

This is a finite-termination property for quadratics. It is not the same assertion as quadratic *local convergence* of Newton’s method, and it does not imply finite termination on a general nonlinear objective.

## The Fletcher–Reeves direction

Start with $\mathbf S_1=-\nabla f_1$. Rather than discarding the preceding direction, define

$$
\mathbf S_{i+1}=-\nabla f_{i+1}+\beta_{i+1}\mathbf S_i.
$$

On a quadratic, impose conjugacy with the previous direction:

$$
0=\mathbf S_{i+1}^{\mathsf T}[A]\mathbf S_i,
\qquad
\beta_{i+1}=
\frac{\nabla f_{i+1}^{\mathsf T}[A]\mathbf S_i}
{\mathbf S_i^{\mathsf T}[A]\mathbf S_i}.
$$

The quadratic gradient update is

$$
\nabla f_{i+1}-\nabla f_i=\lambda_i^\ast [A]\mathbf S_i.
$$

Substitute the direction formula into the conjugacy condition before solving for the coefficient:

$$
(-\nabla f_{i+1}+\beta_{i+1}\mathbf S_i)^{\mathsf T}[A]\mathbf S_i=0.
$$

The two terms are $-\nabla f_{i+1}^{\mathsf T}[A]S_i$ and $\beta_{i+1}S_i^{\mathsf T}[A]S_i$. The second denominator is positive because $[A]$ is positive definite and $S_i$ is nonzero. Thus there is a unique coefficient that makes the proposed new direction conjugate to the previous one.

For exact conjugate-gradient iteration, consecutive gradients are orthogonal. Using that identity in the numerator gives $\|\nabla f_{i+1}\|^2/\lambda_i^\ast$. Also, exact line search and the direction recurrence give

$$
\nabla f_i^{\mathsf T}\mathbf S_i
=-\|\nabla f_i\|^2,
\qquad
\mathbf S_i^{\mathsf T}[A]\mathbf S_i
=\frac{\|\nabla f_i\|^2}{\lambda_i^\ast}.
$$

The first identity follows by taking the dot product of $\nabla f_i$ with $S_i=-\nabla f_i+\beta_iS_{i-1}$. The previous exact line search makes $\nabla f_i^{\mathsf T}S_{i-1}=0$, so the term containing the old direction disappears. For $i=1$, the identity follows directly from $S_1=-\nabla f_1$. Combining it with the exact line-step formula gives the second identity. The common factor $1/\lambda_i^\ast$ then cancels between the numerator and denominator of the coefficient.

Therefore,

{{< theorem title="Fletcher–Reeves update" >}}
After the line search,

$$
\boxed{\beta_{i+1}=\frac{\|\nabla f_{i+1}\|^2}{\|\nabla f_i\|^2},
\qquad
\mathbf S_{i+1}=-\nabla f_{i+1}+\beta_{i+1}\mathbf S_i.}
$$

Stop if the gradient is zero; the coefficient is not to be evaluated with a zero denominator.
{{< /theorem >}}

### Why the earlier directions remain conjugate

The orthogonality used above can be justified inductively. Suppose the directions through $\mathbf S_i$ are mutually conjugate. Exact minimization along them leaves $\nabla f_{i+1}$ orthogonal to their span, by the proof of finite termination. Every earlier gradient belongs to that span ($\nabla f_1=-\mathbf S_1$), since for subsequent indices the direction recurrence can be rearranged as $\nabla f_k=-\mathbf S_k+\beta_k\mathbf S_{k-1}$. Thus the new gradient is orthogonal to every earlier gradient.

For $k\lt i$, use the gradient update to write

$$
\nabla f_{i+1}^{\mathsf T}[A]\mathbf S_k
=\frac{\nabla f_{i+1}^{\mathsf T}(\nabla f_{k+1}-\nabla f_k)}{\lambda_k^\ast}=0.
$$

Consequently, $-\nabla f_{i+1}+\beta_{i+1}\mathbf S_i$ is conjugate to every earlier direction; the chosen coefficient makes it conjugate to $\mathbf S_i$ as well. The first exact search supplies the base case. Induction establishes mutual conjugacy, and the preceding theorem gives termination in at most $n$ steps unless the minimum is reached sooner.

The stationarity condition is also the linear system $[A]\mathbf X=-\mathbf B$. This is why conjugate gradients is both a quadratic minimization method and a method for solving symmetric positive-definite linear systems.

### The complete iteration

With exact line minimization, the Fletcher–Reeves procedure is:

1. Choose $\mathbf X_1$, evaluate $\nabla f_1$, and stop if it is zero or sufficiently small.
2. Set $\mathbf S_1=-\nabla f_1$.
3. Find the minimizing step along $\mathbf S_i$ and form $\mathbf X_{i+1}=\mathbf X_i+\lambda_i^\ast\mathbf S_i$.
4. Evaluate $\nabla f_{i+1}$ and apply the stopping test **before** forming the next coefficient.
5. Compute $\beta_{i+1}=\|\nabla f_{i+1}\|^2/\|\nabla f_i\|^2$ and set $\mathbf S_{i+1}=-\nabla f_{i+1}+\beta_{i+1}\mathbf S_i$.
6. Increase $i$ and continue, with a restart when required by the implementation.

Only the previous direction and gradient are needed to form the next direction; the algorithm does not store a full set of conjugate vectors. Each iteration requires a gradient at the accepted new point and one line search; an inexact line search may evaluate additional trial gradients. For a quadratic, products with $[A]$ suffice; an explicit inverse of $[A]$ is unnecessary.

Powell’s conjugate-direction procedure organizes several line searches into a cycle before updating its directions. Fletcher–Reeves uses the newly calculated gradient to update a direction after each line search. Its short recurrence is the practical advantage, not a claim that it must outperform every other method on every objective.

## A two-variable example

Consider the quadratic function

$$
f(x_1,x_2)=x_1-x_2+2x_1^2+2x_1x_2+x_2^2.
$$

Here

$$
[A]=\begin{pmatrix}4&2\\2&2\end{pmatrix},
\qquad\mathbf B=\begin{pmatrix}1\\-1\end{pmatrix},
\qquad\mathbf X_\star=\begin{pmatrix}-1\\1.5\end{pmatrix}.
$$

The gradient is

$$
\nabla f(x_1,x_2)
=\begin{pmatrix}1+4x_1+2x_2\\-1+2x_1+2x_2\end{pmatrix}.
$$

At the origin, $f(0,0)=0$ and $\nabla f_1=(1,-1)^{\mathsf T}$. Both methods begin with $\mathbf S_1=(-1,1)^{\mathsf T}$.

### Steepest descent: first search

Along the first line, $(x_1,x_2)=(-\lambda,\lambda)$, so

$$
\phi_1(\lambda)=f(-\lambda,\lambda)=\lambda^2-2\lambda.
$$

Its derivative is $2\lambda-2$, giving $\lambda_1^\ast=1$. The first point is

$$
\mathbf X_2=\begin{pmatrix}-1\\1\end{pmatrix},
\qquad f(\mathbf X_2)=-1,
\qquad\nabla f_2=\begin{pmatrix}-1\\-1\end{pmatrix}.
$$

The gradient is not zero, so another search is needed.

### Steepest descent: second search

The direction is now $\mathbf S_2=(1,1)^{\mathsf T}$. Substitute $(x_1,x_2)=(-1+\lambda,1+\lambda)$:

$$
\phi_2(\lambda)=5\lambda^2-2\lambda-1.
$$

Thus $10\lambda-2=0$ gives $\lambda_2^\ast=1/5$, and

$$
\mathbf X_3=\begin{pmatrix}-0.8\\1.2\end{pmatrix},
\qquad f(\mathbf X_3)=-1.2,
\qquad\nabla f_3=\begin{pmatrix}0.2\\-0.2\end{pmatrix}.
$$

The direction has turned through a right angle, but the minimum has not been reached.

### Steepest descent: third search

Using $\mathbf S_3=(-0.2,0.2)^{\mathsf T}$,

$$
\phi_3(\lambda)=0.04\lambda^2-0.08\lambda-1.2.
$$

Its minimum occurs at $\lambda_3^\ast=1$. Hence

$$
\mathbf X_4=\begin{pmatrix}-1\\1.4\end{pmatrix},
\qquad f(\mathbf X_4)=-1.24,
\qquad\nabla f_4=\begin{pmatrix}-0.2\\-0.2\end{pmatrix}.
$$

The minimum value is $f(-1,1.5)=-1.25$. The successive objective errors are $1.25$, $0.25$, $0.05$, and $0.01$: for this particular starting point, each exact steepest-descent step reduces the error by a factor of $0.2$. It still does not terminate after the two steps suggested by the dimension alone; that finite-step result requires conjugate directions.

### Conjugate gradients: second search

The first search is the same as before, ending at $\mathbf X_2=(-1,1)^{\mathsf T}$. But the next direction is different. Since $\|\nabla f_1\|^2=\|\nabla f_2\|^2=2$,

$$
\beta_2=1,
\qquad
\mathbf S_2
=\begin{pmatrix}1\\1\end{pmatrix}
+\begin{pmatrix}-1\\1\end{pmatrix}
=\begin{pmatrix}0\\2\end{pmatrix}.
$$

We can verify the conjugacy directly:

$$
[A]\mathbf S_2=\begin{pmatrix}4\\4\end{pmatrix},
\qquad
\mathbf S_1^{\mathsf T}[A]\mathbf S_2
=(-1)(4)+(1)(4)=0.
$$

The ordinary dot product is $\mathbf S_1\bullet\mathbf S_2=2$, so conjugacy here is clearly different from perpendicularity.

The second search line is $(x_1,x_2)=(-1,1+2\lambda)$. Along it,

$$
\phi_2(\lambda)=4\lambda^2-2\lambda-1.
$$

Solving $8\lambda-2=0$ gives $\lambda_2^\ast=1/4$. Therefore

$$
\mathbf X_3=\begin{pmatrix}-1\\1.5\end{pmatrix},
\qquad f(\mathbf X_3)=-1.25,
\qquad\nabla f_3=\begin{pmatrix}0\\0\end{pmatrix}.
$$

The gradient test stops the calculation. There is no need for a third search: formally the next Fletcher–Reeves coefficient would be zero, but the new direction would also be zero and no further improvement is possible.

{{< widefigure src="/images/optimization/descent-conjugate-paths.svg" alt="Steepest-descent zigzag and two-step conjugate-gradient trajectory on identical quadratic contours" title="Exact line searches on the same quadratic." caption="Both panels start at the origin and use identical contours and coordinate scales. The left panel shows the first eight steepest-descent steps; the right reaches the minimum in two conjugate-gradient steps. The initial point is labelled $X_1$ in both panels." >}}

The advantage here is not that conjugate gradients finds a steeper direction. It retains curvature information through conjugacy, so the second search preserves what the first search accomplished.

## Nonlinear objectives and line searches

For a general smooth objective, Fletcher–Reeves uses the same coefficient, but there is no single fixed matrix $[A]$. The directions are not generally exactly conjugate, and the finite-termination theorem no longer applies.

An inexact line search should control both objective decrease and the slope along the search direction. The **strong Wolfe conditions** are

$$
\phi(\lambda)\leq\phi(0)+c_1\lambda\phi'(0),
\qquad
|\phi'(\lambda)|\leq c_2|\phi'(0)|,
$$

with $0\lt c_1\lt c_2\lt1$. For the Fletcher–Reeves implementation below we use $c_2=0.4\lt1/2$, the stricter range associated with its descent-direction guarantee under the usual exact-arithmetic assumptions. Armijo decrease alone does not provide the curvature control needed for that argument.

Round-off and inaccurate searches can degrade the accumulated direction. Restarting periodically with $\mathbf S=-\nabla f$ limits that accumulation. The nonlinear code below restarts every $n+1$ steps by default, and also restarts if the computed direction ceases to be downhill.

The exact-arithmetic proof cannot simply be applied to computed directions. An error in a gradient or line minimizer enters the next coefficient and is carried into the new direction through $\beta_{i+1}\mathbf S_i$. Over many steps, the stored direction may lose its conjugacy with earlier ones. This is particularly noticeable for ill-conditioned problems. More than $n$ computed steps on an $n$-variable quadratic therefore do not contradict the exact-arithmetic theorem.

A restart explicitly discards that accumulated direction:

$$
\mathbf S_{i+1}=-\nabla f_{i+1},
$$

rather than using the recurrence for that step. It may sacrifice useful information as well as remove errors, so a restart period is an algorithmic choice, not a theorem that every $n+1$ steps is universally best. The code also checks the sign of $\nabla f_i^{\mathsf T}\mathbf S_i$ before searching and resets to the negative gradient if that sign is nonnegative.

We stop on a small gradient norm. Small changes in position or objective may be useful secondary tests, but can also indicate stagnation. For a nonconvex objective, a small gradient indicates approximate stationarity, not a proof of a global minimum.

## Julia code

In the Julia source, `x`, `g`, `p`, and `alpha` represent $X_i$, $\nabla f_i$, $S_i$, and the accepted step length, respectively. The internal counter `k` counts completed steps from zero: `history[1]` holds $X_1$, `history[2]` holds $X_2$, and so on. These implementation names do not change the one-based mathematical indexing. A numerically accepted Wolfe step is an approximation, so it need not equal the exact $\lambda_i^\ast$.

The first routine is specifically for a symmetric positive-definite quadratic and uses its analytic line minimizer. The second pair of routines handles nonlinear functions using a strong Wolfe search: trial lengths are expanded until a suitable interval is found, then a bisection-based zoom seeks an acceptable step. Search failure raises an error; hitting the iteration limit returns `converged=false`.

Only Julia’s standard `LinearAlgebra` library is needed. The code assumes finite, smooth objectives and valid gradients at all trial points. It does not handle domain constraints or noisy evaluations.

[Download the Julia source](/code/optimization/gradient_methods.jl).

```julia
using LinearAlgebra

# Exact line searches on a symmetric positive-definite quadratic.
function quadratic_search(A, b, x0; method=:cg, tol=1e-10, maxiter=1000)
    method in (:sd, :cg) || error("method must be :sd or :cg")
    tol > 0 && maxiter >= 0 || error("Invalid stopping parameters")
    A = Matrix{Float64}(A)
    issymmetric(A) && isposdef(A) || error("A must be symmetric positive definite")
    b, x = Float64.(b), Float64.(x0)
    size(A, 1) == length(b) == length(x) || error("Dimension mismatch")
    g = A*x + b
    p = -g
    history = [copy(x)]
    for k in 0:maxiter
        norm(g) <= tol && return (; x, iterations=k, converged=true, history)
        k == maxiter && return (; x, iterations=k, converged=false, history)
        Ap = A*p
        alpha = -dot(g,p) / dot(p,Ap)
        x += alpha*p
        # Recompute the true gradient for the stopping test.
        gnew = A*x + b
        push!(history, copy(x))
        beta = method == :cg ? dot(gnew,gnew)/dot(g,g) : 0.0
        p = -gnew + beta*p
        g = gnew
    end
end

# Strong Wolfe search: expansion followed by bisection zoom.
# phi(alpha) = f(x + alpha*p), with phi'(alpha) = dot(grad, p).
function strong_wolfe(f, grad, x, p, fx, g;
                      c1=1e-4, c2=0.4, maxexpand=30, maxzoom=60)
    0 < c1 < c2 < 0.5 || error("Use 0 < c1 < c2 < 1/2 for this FR solver")
    slope0 = dot(g,p)
    slope0 < 0 || error("Need a descent direction")
    function sample(alpha)
        z = x + alpha*p
        value, gz = f(z), grad(z)
        isfinite(value) && all(isfinite,gz) || error("Nonfinite line-search data")
        return (; alpha, value, gz, slope=dot(gz,p))
    end
    function zoom(lo, hi, flo)
        for _ in 1:maxzoom
            alpha = (lo+hi)/2
            (alpha == lo || alpha == hi) && error("Line-search stagnation")
            t = sample(alpha)
            if t.value > fx + c1*alpha*slope0 || t.value >= flo
                hi = alpha
            else
                abs(t.slope) <= -c2*slope0 && return t
                t.slope*(hi-lo) >= 0 && (hi = lo)
                lo, flo = alpha, t.value
            end
        end
        error("Zoom did not satisfy strong Wolfe conditions")
    end
    previous, fprevious, alpha = 0.0, fx, 1.0
    for k in 1:maxexpand
        t = sample(alpha)
        if t.value > fx + c1*alpha*slope0 || (k > 1 && t.value >= fprevious)
            return zoom(previous, alpha, fprevious)
        end
        abs(t.slope) <= -c2*slope0 && return t
        t.slope >= 0 && return zoom(alpha, previous, t.value)
        previous, fprevious = alpha, t.value
        alpha *= 2
    end
    error("Could not bracket a Wolfe step")
end

# Nonlinear steepest descent or Fletcher-Reeves, with periodic restarts.
function gradient_search(f, grad, x0; method=:fr, gtol=1e-6,
                         maxiter=10000, restart_every=length(x0)+1)
    method in (:sd,:fr) || error("method must be :sd or :fr")
    gtol > 0 && maxiter >= 0 && restart_every >= 1 || error("Invalid settings")
    x = Float64.(x0)
    fx, g = f(x), grad(x)
    isfinite(fx) && all(isfinite,g) || error("Nonfinite initial data")
    p = -g
    history = [copy(x)]
    for k in 0:maxiter
        norm(g) <= gtol && return (; x, fx, iterations=k, converged=true, history)
        k == maxiter && return (; x, fx, iterations=k, converged=false, history)
        # Restart if rounding or accumulated error spoils descent.
        dot(g,p) >= 0 && (p = -g)
        t = strong_wolfe(f, grad, x, p, fx, g)
        x += t.alpha*p
        gnew = t.gz
        beta = method == :fr ? dot(gnew,gnew)/dot(g,g) : 0.0
        (k+1) % restart_every == 0 && (beta = 0.0)
        p = -gnew + beta*p
        fx, g = t.value, gnew
        push!(history, copy(x))
    end
end
```

### Running the quadratic example

```julia
include("gradient_methods.jl")

A = [4.0 2.0; 2.0 2.0]
b = [1.0, -1.0]
x0 = zeros(2)

sd = quadratic_search(A, b, x0; method=:sd)
cg = quadratic_search(A, b, x0; method=:cg)

println("Steepest descent: ", sd.x, "; steps = ", sd.iterations)
println("Conjugate gradient: ", cg.x, "; steps = ", cg.iterations)
println("Direct linear solve: ", -(A \ b))
```

With the default gradient tolerance $10^{-10}$, this gives 30 steepest-descent steps and two conjugate-gradient steps. Both reach $(-1,1.5)$ to the requested accuracy. The two-step result belongs to this quadratic with exact line minimization; it is not a general iteration bound for the nonlinear routine.

### A nonlinear example

The Rosenbrock function has a curved valley:

$$
f(x_1,x_2)=100(x_2-x_1^2)^2+(1-x_1)^2.
$$

Its global minimum is zero at $(1,1)$, since both squared terms vanish there. Starting at $(-1.2,1)$:

```julia
f(x) = 100(x[2]-x[1]^2)^2 + (1-x[1])^2
grad(x) = [-400x[1]*(x[2]-x[1]^2) + 2(x[1]-1),
            200(x[2]-x[1]^2)]

sd = gradient_search(f, grad, [-1.2, 1.0]; method=:sd, gtol=1e-5)
fr = gradient_search(f, grad, [-1.2, 1.0]; method=:fr, gtol=1e-5)

for (name, result) in (("Steepest descent", sd), ("Fletcher–Reeves", fr))
    println(name, ": x = ", result.x,
            ", f = ", result.fx, ", steps = ", result.iterations,
            ", converged = ", result.converged)
end
```

In a test run, steepest descent required 317 steps and restarted Fletcher–Reeves required 47. Both satisfied the gradient tolerance and approached $(1,1)$. These counts depend on the line-search constants, restart policy, starting point, and floating-point arithmetic; they illustrate this implementation rather than rank the methods for every problem.

The distinction between the methods is now precise. Steepest descent chooses the greatest local decrease per unit Euclidean distance. Conjugate gradients combines the new negative gradient with the preceding search direction. On a positive-definite quadratic with exact searches, that combination produces conjugate directions and finite termination. On nonlinear problems, line searches and restarts are essential parts of the algorithm rather than consequences of the quadratic theorem.

**Reference:** Singiresu S. Rao, *Engineering Optimization: Theory and Practice*, 4th ed., Wiley, 2009.
