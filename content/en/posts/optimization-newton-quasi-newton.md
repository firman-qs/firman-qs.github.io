+++
title = "Optimization Series 3: Newton and Quasi-Newton Methods"
date = '2026-12-02T11:00:00+07:00'
draft = false
description = "Deriving Newton’s minimization step, its finite-difference approximation, and the connection to secant and BFGS updates, with Julia examples."
series = ["Optimization"]
tags = ["optimization", "mathematics", "numerical methods", "Julia"]
math = true
toc = true
+++

> *Originally presented during weekly sessions with the [CAH Geophysics](https://www.instagram.com/cah_geophysicsresearch/) research group.*

[Fibonacci and golden-section search](/posts/optimization-fibonacci-golden-section/) locate a minimum by comparing function values and retaining a smaller interval. Newton’s method uses more local information: the slope and curvature of the objective. When these derivatives describe the function well near a minimum, a few iterations can give an accurate result.

The starting point is a quadratic approximation. We first minimize that approximation, then repeat the calculation at the new point. Quasi-Newton methods replace some of the derivative information by an approximation. In one dimension, we can approximate the derivatives by finite differences; in several dimensions, quasi-Newton methods usually update an approximate Hessian using changes in the gradient. We will derive the one-dimensional formulas before making that connection.

## Newton’s method

Let $f(x)$ be a smooth function, and let $x_j$ be our current approximation to a minimizer. Here $j=0,1,2,\ldots$ counts optimization steps, starting from the supplied point $x_0$. Write a trial point as $x_j+p$, where $p$ is the proposed displacement.

Taylor expansion gives the local quadratic model

$$
m_j(p)=f(x_j)+f'(x_j)p+\frac12f''(x_j)p^2.
$$

The model agrees with the value, slope, and curvature of $f$ at $x_j$. Its derivative with respect to $p$ is

$$
m_j'(p)=f'(x_j)+f''(x_j)p.
$$

If $f''(x_j)>0$, this quadratic has a unique minimum. Setting its derivative to zero gives

$$
p_j=-\frac{f'(x_j)}{f''(x_j)}.
$$

{{< theorem title="Newton iteration" >}}
The full Newton step for one-dimensional minimization is

$$
\boxed{x_{j+1}=x_j-\frac{f'(x_j)}{f''(x_j)}.}
$$

Positive curvature makes this step the minimizer of the local quadratic model. It does not, by itself, guarantee that the full step decreases the original objective.
{{< /theorem >}}

{{< widefigure src="/images/optimization/newton-quadratic-model.svg" display="56" alt="Aligned diagrams of the quadratic objective model and the tangent to the derivative, giving the same Newton iterate" title="Geometric construction of a Newton step." caption="(a) The dashed quadratic model touches the original objective at the current iterate. Its minimum gives the next x-coordinate. The hollow point is the model minimum; the filled point below it is the original objective at that same x. (b) The same update is the zero of the tangent to the derivative. Both panels use the same objective and horizontal scale." >}}

The model minimum and the next iterate have the same horizontal coordinate, but generally different function values. We take the *location* of the model minimum as the new estimate, then construct a fresh model using the original function and its derivatives there. The lower panel shows why the same coordinate is obtained by applying Newton’s root method to the derivative. The figure uses a full Newton step; damping would place the next iterate partway along the proposed displacement.

There is another way to obtain the same formula. A differentiable function has zero derivative at an unconstrained interior minimum. Apply Newton’s root-finding method to $g(x)=f'(x)$:

$$
x_{j+1}=x_j-\frac{g(x_j)}{g'(x_j)}
=x_j-\frac{f'(x_j)}{f''(x_j)}.
$$

This interpretation also identifies a limitation. A zero of $f'$ is a stationary point, which may be a minimum, a maximum, or neither. Newton’s formula alone does not distinguish them. For example, applying it to $f(x)=-x^2$ takes any starting point to the maximum at $x=0$ in one step.

### Why curvature matters

For a quadratic objective

$$
f(x)=\frac12c(x-x_\star)^2+d,\qquad c>0,
$$

we have $f'(x)=c(x-x_\star)$ and $f''(x)=c$. Therefore

$$
x_{j+1}=x_j-\frac{c(x_j-x_\star)}{c}=x_\star.
$$

One full step gives the exact minimizer in exact arithmetic. This is not generally true for a nonlinear objective, but close to a smooth, nondegenerate minimum the quadratic model becomes increasingly accurate.

If $f''(x_j)=0$, the formula is undefined. If the curvature is small, the proposed step can be very large. Negative curvature means the quadratic model opens downward: its stationary point is a maximum, so minimizing that model is not a valid interpretation of the step.

## Local convergence

Suppose $f$ is sufficiently smooth near a minimum $x_\star$, with

$$
f'(x_\star)=0,\qquad f''(x_\star)>0.
$$

Let $e_j=x_j-x_\star$. Expanding the first and second derivatives about $x_\star$ gives

$$
f'(x_j)=f''(x_\star)e_j+\frac12f'''(x_\star)e_j^2+o(e_j^2),
$$

$$
f''(x_j)=f''(x_\star)+f'''(x_\star)e_j+o(e_j).
$$

Substitution into the Newton formula yields

$$
\boxed{e_{j+1}=\frac{f'''(x_\star)}{2f''(x_\star)}e_j^2+o(e_j^2).}
$$

The new error is of order $e_j^2$: Newton’s method has local quadratic convergence under these assumptions. Roughly speaking, once the iteration is sufficiently close, the number of correct digits can approximately double at each full step.

“Local” is essential. The expansion describes behavior near the minimum; it says nothing about whether a distant starting point will reach that neighborhood. Nor does it apply when the curvature vanishes at the solution. For $f(x)=x^4$, for example, Newton’s minimization iteration is $x_{j+1}=2x_j/3$, which converges only linearly.

## Damping the Newton step

A quadratic model may be accurate over a small neighborhood but poor at the point proposed by its full minimizer. A common remedy is to keep the Newton direction and shorten the displacement:

$$
x_{j+1}=x_j+\alpha_jp_j,\qquad 0\lt\alpha_j\leq1.
$$

When $f''(x_j)>0$ and $f'(x_j)\ne0$,

$$
f'(x_j)p_j=-\frac{[f'(x_j)]^2}{f''(x_j)}\lt0.
$$

Thus $p_j$ is a descent direction: a sufficiently small positive step decreases a smooth objective. Backtracking starts with $\alpha=1$ and repeatedly reduces it until an acceptance condition holds. We will use the Armijo condition,

$$
f(x_j+\alpha p_j)\leq f(x_j)+c_1\alpha f'(x_j)p_j,
\qquad 0\lt c_1\lt1.
$$

The right side requests a decrease proportional to the initial directional slope. A typical small choice is $c_1=10^{-4}$. Near a regular minimum, the full step is usually accepted, allowing the fast local convergence of Newton’s method.

Backtracking addresses a poor step length. It does not turn negative curvature into a suitable minimization model. More general algorithms modify the curvature, switch to a gradient direction, or use a trust region. The examples below assume positive curvature and a starting point from which the full Newton steps converge.

## Finite-difference quasi-Newton iteration

Analytic derivatives are not always available. A one-dimensional finite-difference quasi-Newton method replaces both derivatives by central differences. For a small positive spacing $h$,

$$
f'(x_j)\approx g_h(x_j)
=\frac{f(x_j+h)-f(x_j-h)}{2h},
$$

$$
f''(x_j)\approx c_h(x_j)
=\frac{f(x_j+h)-2f(x_j)+f(x_j-h)}{h^2}.
$$

Substituting these into the Newton step gives

{{< theorem title="Finite-difference Newton step" >}}
Using the three values $f(x_j-h)$, $f(x_j)$, and $f(x_j+h)$,

$$
\boxed{x_{j+1}=x_j-
\frac{h\,[f(x_j+h)-f(x_j-h)]}
{2[f(x_j+h)-2f(x_j)+f(x_j-h)]}.}
$$
{{< /theorem >}}

The formula is also the minimizer of the quadratic interpolant through those three equally spaced samples, provided that the interpolant has positive curvature. We have replaced the local Taylor model by one inferred from nearby function values.

The method needs no supplied derivatives, but its behavior depends on $h$. For a sufficiently smooth objective, central-difference truncation errors are of order $h^2$. Reducing $h$ initially improves the approximations. Eventually, however, subtraction of nearly equal floating-point values causes loss of precision, especially in the second difference.

A simple error model for the curvature estimate has the form

$$
\text{error}\approx C_1h^2+C_2\frac{u}{h^2},
$$

where $u$ represents the floating-point precision scale and the constants depend on the function. Balancing the two terms suggests $h$ of order $u^{1/4}$ after suitable scaling. This motivates a starting choice, not a universally optimal spacing. A noisy simulation or poorly scaled variable may require a much larger spacing.

Fixed derivative errors also limit the attainable accuracy. We should not expect the exact Newton method’s quadratic convergence to continue indefinitely with a fixed finite-difference spacing. Likewise, a small estimated slope is evidence about $g_h$, not a certificate that the exact derivative is equally small.

## Secant updates and the meaning of quasi-Newton

In much of optimization, “quasi-Newton” refers to updating curvature information from successive gradients. In one dimension, let

$$
s_j=x_{j+1}-x_j,\qquad y_j=f'(x_{j+1})-f'(x_j).
$$

The mean value theorem motivates a curvature estimate

$$
B_{j+1}=\frac{y_j}{s_j}.
$$

Using successive points directly gives the secant iteration applied to $f'$:

$$
x_{j+1}=x_j-
\frac{f'(x_j)(x_j-x_{j-1})}{f'(x_j)-f'(x_{j-1})}.
$$

Unlike the central-difference method, this version uses derivatives at previous iterates rather than sampling the objective on either side of the current point. It avoids explicit second derivatives, but it still needs first derivatives. The raw secant iteration is also a stationarity solver; a minimization algorithm needs safeguards for curvature and step acceptance.

### Several variables

For a vector of parameters $\vec{\mathbf x}$, Newton’s direction solves

$$
\mathcal H_f(\vec{\mathbf x}_j)\,\vec{\mathbf p}_j
=-\vec{\boldsymbol{\nabla}}f(\vec{\mathbf x}_j).
$$

Here $\mathcal H_f$ denotes the Hessian matrix. In practice we solve this linear system rather than explicitly computing a matrix inverse.

A quasi-Newton method replaces the Hessian by an approximation $B_j$, or maintains an approximation $H_j$ to its inverse. Define the vector differences

$$
\vec{\mathbf s}_j=\vec{\mathbf x}_{j+1}-\vec{\mathbf x}_j,
\qquad
\vec{\mathbf y}_j=\vec{\boldsymbol{\nabla}}f(\vec{\mathbf x}_{j+1})
-\vec{\boldsymbol{\nabla}}f(\vec{\mathbf x}_j).
$$

The analogue of the scalar secant relation is

$$
B_{j+1}\vec{\mathbf s}_j=\vec{\mathbf y}_j,
\qquad\text{or}\qquad
H_{j+1}\vec{\mathbf y}_j=\vec{\mathbf s}_j.
$$

In several dimensions this relation does not uniquely determine a matrix. BFGS supplies a particular symmetric update. In its inverse-Hessian form, with $\rho_j=1/(\vec{\mathbf y}_j^{\mathsf T}\vec{\mathbf s}_j)$,

{{< wide >}}
$$
H_{j+1}=
(I-\rho_j\vec{\mathbf s}_j\vec{\mathbf y}_j^{\mathsf T})H_j
(I-\rho_j\vec{\mathbf y}_j\vec{\mathbf s}_j^{\mathsf T})
+\rho_j\vec{\mathbf s}_j\vec{\mathbf s}_j^{\mathsf T}.
$$
{{< /wide >}}

If $H_j$ is positive definite and $\vec{\mathbf y}_j^{\mathsf T}\vec{\mathbf s}_j>0$, the update preserves positive definiteness. The resulting direction $-H_j\vec{\boldsymbol{\nabla}}f$ is then a descent direction away from stationarity. Suitable line searches, commonly using Wolfe conditions, help enforce the curvature condition. Armijo decrease alone does not guarantee it.

The central-difference formula and BFGS both approximate curvature, but they obtain that information differently. The Julia example below implements exact-derivative Newton and the one-dimensional finite-difference version; it is not a BFGS implementation.

## Julia implementation

The code follows the full-step formulas directly. Assume a smooth objective, positive curvature, and a suitable starting point. The first function uses analytic derivatives; the second estimates the slope and curvature from three function values. Both stop when the slope is sufficiently small and return the minimizing coordinate.

Backtracking was discussed above to explain how a full step can be shortened when necessary. It is omitted here so that the Newton update remains visible.

[Download the Julia source](/code/optimization/newton_methods.jl).

```julia
# Assume a smooth objective, positive curvature, and a suitable starting point.
function newton_search(df, d2f, x; tol=1e-8)
    while abs(df(x)) > tol
        x -= df(x) / d2f(x)
    end
    return x
end

function fd_newton_search(f, x; h=1e-4, tol=1e-7)
    while true
        fm, fx, fp = f(x-h), f(x), f(x+h)
        g = (fp-fm) / (2h)
        abs(g) <= tol && return x
        curvature = (fp-2fx+fm) / h^2
        x -= g / curvature
    end
end
```

### Example

Use the objective from the previous post,

$$
f(x)=(x-1.3)^2+0.2e^x.
$$

Its first two derivatives are

$$
f'(x)=2(x-1.3)+0.2e^x,
\qquad f''(x)=2+0.2e^x>0.
$$

The function is strictly convex on the real line and has a unique minimizer. Starting at $x_0=3$, run:

```julia
include("newton_methods.jl")

f(x) = (x-1.3)^2 + 0.2exp(x)
df(x) = 2(x-1.3) + 0.2exp(x)
d2f(x) = 2 + 0.2exp(x)

exact = newton_search(df, d2f, 3.0)
numerical = fd_newton_search(f, 3.0)

println(exact)
println(numerical)

# Check against the analytic derivative for this example.
println("Exact-derivative residual: ", abs(df(exact)))
println("Finite-difference residual: ", abs(df(numerical)))
```

Both methods give $x_\star\approx1.02209808$. The finite-difference run uses a looser slope tolerance because numerical differentiation introduces its own error. The analytic residual check is possible here because we know the derivative; for a black-box objective, that independent check would not be available.

To see the first Newton step explicitly,

$$
f'(3)\approx7.41710738,\qquad f''(3)\approx6.01710738,
$$

so

$$
x_1=3-\frac{7.41710738}{6.01710738}\approx1.76733006.
$$

Further steps refine the approximation as the local quadratic model becomes more accurate. Unlike interval elimination, these iterations do not provide a guaranteed interval containing the minimum. Their progress is assessed through stationarity, objective decrease, and the validity of the local curvature model.

A small step alone is not a sufficient stopping test. It could mean convergence, but it could also result from a failed line search or floating-point stagnation. This is why the examples stop on the slope rather than on the step length alone.

## Choosing a method

Newton’s method is useful when accurate first and second derivatives are available and the cost of using them is justified. A finite-difference version can be convenient for a smooth scalar function when analytic differentiation is inconvenient, though it introduces a spacing choice and sensitivity to numerical noise. For larger parameter vectors, quasi-Newton updates such as BFGS avoid repeatedly constructing the full Hessian while retaining information about curvature.

The interval methods remain useful when derivatives are unreliable and a unimodal bracket is available. Newton and quasi-Newton methods use stronger local information and can converge much faster near a regular minimum, but their step selection and stopping tests need corresponding care.

For interactive examples of other methods in this series, my [Geophysical Inversion Lab](https://github.com/firman-qs/geophysical-inversion-lab) explores least squares, gradient descent, conjugate gradients, and differential evolution. The repository includes the source and [desktop downloads](https://github.com/firman-qs/geophysical-inversion-lab/releases).

**Reference:** Singiresu S. Rao, *Engineering Optimization: Theory and Practice*, 4th ed., Wiley, 2009.
