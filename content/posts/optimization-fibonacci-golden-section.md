+++
title = "Optimization Series: Fibonacci and Golden-Section Search"
date = '2026-12-02T10:00:00+07:00'
draft = false
description = "Deriving interval reduction for one-dimensional unimodal minimization, with Fibonacci and golden-section searches implemented in Julia."
series = ["Optimization"]
tags = ["optimization", "mathematics", "numerical methods", "Julia"]
math = true
toc = true
+++

In [least squares](/posts/optimization-least-squares/), differentiation gave equations for the minimizing parameters. A general nonlinear objective need not be so convenient. Its derivative may be difficult to calculate, or the function may be available only as the output of a numerical model.

For a function of one variable, we can often locate a minimum by comparing function values and progressively shortening an interval that contains it. Fibonacci search and golden-section search do this without derivatives. Both arrange their trial points so that a value already calculated can be used in the next comparison. When function evaluations are expensive, this reuse is an important part of the method.

## Unimodality and interval elimination

Assume that a minimum $x_\star$ lies in a known interval $[a_0,b_0]$. We will use **strict unimodality**: the function decreases strictly to $x_\star$ and increases strictly beyond it, with either side possibly absent when the minimum is at an endpoint. No derivative is required.

This assumption is what permits us to discard part of the interval. Choose two interior points, $x_1\lt x_2$. If $f(x_1)\leq f(x_2)$, the minimum cannot lie strictly to the right of $x_2$. Otherwise both points would be on the decreasing side, requiring $f(x_1)>f(x_2)$. We may therefore retain the left-hand interval. The opposite comparison retains the right-hand interval.

{{< theorem title="Interval elimination" >}}
For a strictly unimodal function, the update at iteration $j$ is

$$
[a_j,b_j]=
\begin{cases}
[a_{j-1},x_2],&f(x_1)\leq f(x_2),\\
[x_1,b_{j-1}],&f(x_1)>f(x_2).
\end{cases}
$$
{{< /theorem >}}

If the values are equal, strict unimodality places the minimum between the two trial points. Retaining $[a_{j-1},x_2]$ is safe, although it is not the smallest possible interval in that special case.

Flat regions require more care. With only non-strict monotonicity, two equal values could lie on a plateau before a later decrease; equality alone would not justify this update. Likewise, numerical noise can reverse a comparison. The guarantees below assume reliable function values and the stated unimodality condition.

We use the following notation throughout:

- $n$ is the total number of function evaluations allocated to Fibonacci search.
- $j=1,2,\ldots$ counts interval reductions, rather than evaluations.
- $a_j,b_j$ are the boundaries after reduction $j$.
- $L_j=b_j-a_j$ is the remaining interval length; the interval itself is $[a_j,b_j]$.

Initially,

$$
\boxed{L_0=b_0-a_0.}
$$

We do not evaluate the endpoints. The first comparison costs two evaluations. Subsequent comparisons cost one each, provided that one interior point and its value can be retained.

## Placement of the trial points

Suppose the current interval has length $L_{j-1}$, and we want either outcome of the comparison to leave length $L_j$. Place the points symmetrically:

$$
\boxed{x_1=b_{j-1}-L_j,\qquad x_2=a_{j-1}+L_j.}
$$

The left retained interval has length $x_2-a_{j-1}=L_j$; the right one has length $b_{j-1}-x_1=L_j$. For two distinct, correctly ordered interior points, we need

$$
\frac12 L_{j-1}\lt L_j\lt L_{j-1}.
$$

Choosing $L_j$ close to half the current length seems attractive. But the comparison must also leave a point in a useful position for the next iteration. That additional requirement determines the Fibonacci and golden-section placements.

Suppose the comparison retains the left interval. The surviving interior point is the old $x_1$. At the next iteration, this point should occupy the right trial position in $[a_{j-1},x_2]$. Its distance from the left endpoint is

$$
x_1-a_{j-1}=L_{j-1}-L_j.
$$

The next right trial point must be at distance $L_{j+1}$ from that endpoint. Consequently,

$$
\boxed{L_{j-1}=L_j+L_{j+1}.}
$$

The same condition follows when the right interval is retained. This recurrence expresses the geometric requirement for reusing one function value. It holds for the nominal schedules of both methods; the terminal Fibonacci perturbation will be treated separately.

## Fibonacci search

Define the Fibonacci numbers by

$$
F_0=F_1=1,\qquad F_k=F_{k-1}+F_{k-2}\quad(k\geq2).
$$

Thus the sequence begins $1,1,2,3,5,8,13,\ldots$. This indexing matters: another common convention starts with $F_0=0$ and shifts every formula by one index.

With $n$ function evaluations available, choose the nominal interval lengths

$$
\boxed{L_j=\frac{F_{n-j}}{F_n}L_0.}
$$

The Fibonacci identity immediately verifies the reuse condition:

$$
L_j+L_{j+1}
=\frac{F_{n-j}+F_{n-j-1}}{F_n}L_0
=\frac{F_{n-j+1}}{F_n}L_0=L_{j-1}.
$$

For the first comparison, the points are therefore

$$
x_1=a_0+\frac{F_{n-2}}{F_n}L_0,
\qquad
x_2=a_0+\frac{F_{n-1}}{F_n}L_0.
$$

After discarding an interval, retain the surviving point and its function value. The next length follows from the same formula; only the other trial point needs a new evaluation. The fractions change as the remaining budget decreases. Unlike golden-section search, Fibonacci search must know the evaluation budget before placing its first points.

### The last comparison

The nominal formula gives

$$
L_{n-2}=\frac{2}{F_n}L_0,
\qquad
L_{n-1}=\frac{1}{F_n}L_0.
$$

At $j=n-1$, the point-placement formula produces

$$
x_1=b_{n-2}-L_{n-1}
=a_{n-2}+L_{n-1}=x_2.
$$

Both proposed points coincide at the midpoint. One of them is already known, but evaluating the same point again gives no new information.

Let the known midpoint be $c$, and place the last trial at $c+\varepsilon$, where $\varepsilon>0$ is small enough to remain inside the interval. Compare $f(c)$ with $f(c+\varepsilon)$. The elimination rule leaves either

$$
[a_{n-2},c+\varepsilon]
\quad\text{or}\quad
[c,b_{n-2}].
$$

In exact arithmetic, their lengths are respectively $L_0/F_n+\varepsilon$ and $L_0/F_n$. Thus the actual final guarantee is

$$
\boxed{b_{n-1}-a_{n-1}\leq\frac{L_0}{F_n}+\varepsilon.}
$$

{{< marginnote >}}The formula $L_{n-1}=L_0/F_n$ describes the nominal limiting length. A positive terminal perturbation changes the worst-case final length. In floating-point arithmetic, the perturbation must also be large enough that $c+\varepsilon$ is distinguishable from $c$.{{< /marginnote >}}

There are $n-2$ ordinary reductions followed by this final comparison. The first reduction uses two evaluations, and each of the remaining $n-2$ reductions uses one: exactly $n$ evaluations for $n-1$ reductions.

For a desired final length $\delta$, choose $n$ and $\varepsilon$ so that $L_0/F_n+\varepsilon\leq\delta$. Specifying only $L_0/F_n\leq\delta$ neglects the terminal perturbation.

## Golden-section search

Instead of fixing an evaluation budget, suppose we want to use the same reduction factor at every iteration:

$$
L_j=rL_{j-1},\qquad 0\lt r\lt 1.
$$

Substitute this into the reuse condition:

$$
L_{j-1}=rL_{j-1}+r^2L_{j-1}.
$$

Since the interval has positive length,

$$
r^2+r-1=0.
$$

The admissible root is

$$
\boxed{r=\frac{\sqrt5-1}{2}=0.6180339887\ldots.}
$$

The other root is negative and cannot be an interval ratio. Repeated reduction now gives

$$
\boxed{L_j=r^jL_0.}
$$

The two interior points lie at fractions $1-r\approx0.382$ and $r\approx0.618$ of the current interval:

$$
x_1=a_{j-1}+(1-r)L_{j-1},
\qquad
x_2=a_{j-1}+rL_{j-1}.
$$

Because $1-r=r^2$, retaining either subinterval leaves one point exactly where the next comparison needs it. The geometry repeats at a smaller scale. There is no prescribed final iteration, so the search can continue until an interval-length tolerance is met.

Use the exact expression for $r$ in code. Replacing it with $0.618$ breaks the exact reuse identity and introduces a needless geometric error.

### Stopping at a prescribed interval length

To obtain $L_j\leq\delta$ for $0\lt \delta\lt L_0$, we require

$$
r^jL_0\leq\delta.
$$

Taking logarithms and remembering that $\log r\lt 0$ gives

$$
\boxed{j\geq\left\lceil\frac{\log(\delta/L_0)}{\log r}\right\rceil.}
$$

For $j\geq1$ reductions, this costs $j+1$ function evaluations if we stop before preparing an unused next trial. If we report the midpoint $\widehat x=(a_j+b_j)/2$, then

$$
|\widehat x-x_\star|\leq\frac{L_j}{2}.
$$

This is a bound on the location of the minimizer. It does not by itself bound the error in the objective value; that would require additional information about the function.

## Comparison of the interval lengths

Both nominal schedules satisfy the same recurrence. Their coefficients differ:

$$
\boxed{
L_j=
\begin{cases}
\displaystyle\frac{F_{n-j}}{F_n}L_0,&\text{Fibonacci search},\\[8pt]
r^jL_0,&\text{golden-section search}.
\end{cases}}
$$

The connection is more than a resemblance. For a fixed $j$, the ratio $F_{n-j}/F_n$ tends to $r^j$ as $n$ increases. Golden-section search is the constant-ratio limit of the finite-budget Fibonacci schedule.

For example, let $L_0=3$ and allow $n=6$ evaluations. Since $F_6=13$, the nominal Fibonacci lengths are

| Reduction $j$ | Fibonacci length | Golden-section length |
|---|---:|---:|
| 0 | $3$ | $3$ |
| 1 | $24/13\approx1.846154$ | $1.854102$ |
| 2 | $15/13\approx1.153846$ | $1.145898$ |
| 3 | $9/13\approx0.692308$ | $0.708204$ |
| 4 | $6/13\approx0.461538$ | $0.437694$ |
| 5 | $3/13\approx0.230769$ | $0.270510$ |

The final Fibonacci entry is nominal: its actual worst-case length includes $\varepsilon$. Both methods use six evaluations for five reductions. Fibonacci’s schedule gives the smaller final nominal interval here, while golden-section search permits us to decide during the computation whether to continue.

{{< widefigure src="/images/optimization/interval-reduction.svg" alt="Three stacked function plots for each search method, with trial values, crossed-out discarded intervals, and dimension lines for retained intervals" title="Interval elimination in successive comparisons." caption="Trial points are projected onto the objective curve. Crosses mark the discarded part of the current interval; the dimension line below gives the retained length. The first three comparisons are shown on a common x-scale." >}}

The comparison determines which end of the interval to remove. In the next panel, one of the previous trial points is reused. The changing Fibonacci ratios and the constant golden-section ratio give slightly different placements, but both retain the minimum. These panels show ordinary comparisons; the coincident-point issue arises only at the terminal Fibonacci step discussed earlier.

## Julia implementation

The following functions use only Julia’s standard functionality. Both return the final bracket and its midpoint; neither spends an additional evaluation on that midpoint. The Fibonacci implementation uses integer arithmetic to form its sequence, then converts the required ratios to floating point. It checks that new trial points remain distinct.

The parameter `perturb_fraction` sets $\varepsilon$ relative to the nominal final Fibonacci length. For example, `1e-6` means $\varepsilon=10^{-6}L_0/F_n$. This is an implementation choice, not a new definition of the Fibonacci schedule.

[Download the Julia source](/code/optimization/interval_search.jl).

```julia
# Both methods assume strict unimodality on the supplied interval.
# The returned midpoint is not evaluated.
function golden_search(f, a, b; tol=1e-6, maxiter=1000)
    a, b = Float64(a), Float64(b)
    isfinite(a) && isfinite(b) && a < b || error("Need finite a < b")
    tol > 0 && maxiter >= 1 || error("Need tol > 0 and maxiter >= 1")
    b - a <= tol && return (; a, b, midpoint=(a+b)/2,
                            iterations=0, evaluations=0, converged=true)
    r = (sqrt(5.0) - 1) / 2
    x1, x2 = b - r*(b-a), a + r*(b-a)
    f1, f2 = f(x1), f(x2)
    isfinite(f1) && isfinite(f2) || error("Nonfinite objective value")
    evaluations, j = 2, 0
    while j < maxiter
        left = f1 <= f2
        if left
            b = x2
        else
            a = x1
        end
        j += 1
        # Stop before spending an unnecessary evaluation.
        (b-a <= tol || j == maxiter) && break
        if left
            x2, f2 = x1, f1
            x1 = b - r*(b-a)
            a < x1 < x2 < b || error("Floating-point resolution exhausted")
            f1 = f(x1)
            isfinite(f1) || error("Nonfinite objective value")
        else
            x1, f1 = x2, f2
            x2 = a + r*(b-a)
            a < x1 < x2 < b || error("Floating-point resolution exhausted")
            f2 = f(x2)
            isfinite(f2) || error("Nonfinite objective value")
        end
        evaluations += 1
    end
    return (; a, b, midpoint=(a+b)/2, iterations=j,
            evaluations, converged=b-a <= tol)
end

function fibonacci_search(f, a, b, n::Integer; perturb_fraction=1e-6)
    n >= 3 || error("Need an evaluation budget n >= 3")
    0 < perturb_fraction < 1 || error("Need 0 < perturb_fraction < 1")
    a, b = Float64(a), Float64(b)
    isfinite(a) && isfinite(b) && a < b || error("Need finite a < b")
    L0 = b-a
    # F[k+1] stores F_k, with F_0 = F_1 = 1.
    F = fill(big(1), n+1)
    for k in 2:n
        F[k+1] = F[k] + F[k-1]
    end
    length_after(j) = Float64(F[n-j+1] / F[n+1]) * L0
    L1 = length_after(1)
    x1, x2 = b-L1, a+L1
    a < x1 < x2 < b || error("Floating-point resolution exhausted")
    f1, f2 = f(x1), f(x2)
    isfinite(f1) && isfinite(f2) || error("Nonfinite objective value")
    evaluations = 2
    c, fc = x1, f1
    for j in 1:n-2
        left = f1 <= f2
        if left
            b = x2
            c, fc = x1, f1
        else
            a = x1
            c, fc = x2, f2
        end
        j == n-2 && break
        Lj = length_after(j+1)
        if left
            x2, f2 = x1, f1
            x1 = b-Lj
            a < x1 < x2 < b || error("Floating-point resolution exhausted")
            f1 = f(x1)
            isfinite(f1) || error("Nonfinite objective value")
        else
            x1, f1 = x2, f2
            x2 = a+Lj
            a < x1 < x2 < b || error("Floating-point resolution exhausted")
            f2 = f(x2)
            isfinite(f2) || error("Nonfinite objective value")
        end
        evaluations += 1
    end
    # One evaluation remains. The retained point c is nominally
    # the midpoint of the current interval; sample just to its right.
    nominal_length = length_after(n-1)
    epsilon = perturb_fraction * nominal_length
    xp = c + epsilon
    c < xp < b || error("Perturbation is not resolvable; use a larger one")
    fp = f(xp)
    isfinite(fp) || error("Nonfinite objective value")
    evaluations += 1
    if fc <= fp
        b = xp
    else
        a = c
    end
    return (; a, b, midpoint=(a+b)/2, iterations=n-1,
            evaluations, nominal_length, epsilon)
end
```

### Example

Consider the nonlinear function

$$
f(x)=(x-1.3)^2+0.2e^x,\qquad 0\leq x\leq3.
$$

Its derivatives are

$$
f'(x)=2(x-1.3)+0.2e^x,
\qquad f''(x)=2+0.2e^x>0.
$$

The positive second derivative makes the function strictly convex. Since $f'(0)\lt 0$ and $f'(3)>0$, there is exactly one interior minimum, so the interval satisfies our search assumptions. We use the derivatives only to establish this fact; the search functions do not evaluate them.

Save the implementation as `interval_search.jl`, then run:

```julia
include("interval_search.jl")

f(x) = (x - 1.3)^2 + 0.2exp(x)

fib = fibonacci_search(f, 0, 3, 20)
gold = golden_search(f, 0, 3; tol=1e-4)

for (name, result) in (("Fibonacci", fib), ("Golden section", gold))
    println(name)
    println("  bracket: ", (result.a, result.b))
    println("  midpoint: ", result.midpoint)
    println("  evaluations: ", result.evaluations)
end
```

The results, rounded for display, are:

| Method | Final bracket | Midpoint | Evaluations |
|---|---|---:|---:|
| Fibonacci | $[1.02201718,\;1.02229125]$ | $1.02215421$ | 20 |
| Golden section | $[1.02206023,\;1.02213598]$ | $1.02209811$ | 23 |

These runs use different stopping requirements. Fibonacci spends a fixed budget; golden-section search continues until the interval is no longer than $10^{-4}$. The extra precision of the second bracket comes with three additional evaluations.

The function values do not need to approach zero. What matters is their ordering, which tells us which part of the interval can be discarded. The final bracket, rather than a small value of $f$, is the measure of progress in these methods.

For an objective with several local minima, neither method provides a global guarantee on an arbitrary initial interval. First identify an interval on which the unimodality assumption is justified. Once that interval is available, the choice is practical: Fibonacci search for a predetermined evaluation budget, or golden-section search for a search that can continue to a chosen tolerance.

**Reference:** Singiresu S. Rao, *Engineering Optimization: Theory and Practice*, 4th ed., Wiley, 2009.
