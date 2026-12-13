+++
title = "Why I Love Julia"
date = '2026-12-13T14:21:00+07:00'
draft = false
description = "A personal look at Julia's mathematical expressiveness, multiple dispatch, numerical performance, and composability, with comparisons to Python and MATLAB."
tags = ["julia", "programming", "scientific computing", "numerical methods"]
math = true
toc = true
+++

For most of the computational problems I encounter in physics, I do not need to build a particularly complex piece of software. I need to evaluate a mathematical model, solve a system of equations, analyze experimental data, or implement a numerical method. For applications with more demanding systems-level performance requirements, or when building a larger general-purpose application, I would usually prefer C++ or Rust. This is not because Julia is incapable of high-performance computing; it is a matter of what I want from a language for a particular kind of work. Here, I am more interested in the sort of scientific computing for which one would typically reach for Python or MATLAB.

One of the things I appreciate about a programming language for scientific computing is how little it gets in the way of the problem I am trying to solve. If I have an equation written on paper, I would like to express it in code without changing the way I think about the equation. If I want to modify a numerical method, I would like to modify the method itself rather than work around the limitations of the language. And if the problem becomes computationally expensive, I would prefer not to have to rewrite everything.

This is largely why I love Julia. It has much of the mathematical expressiveness that makes MATLAB pleasant to use, the flexibility that makes Python useful outside numerical computing, and a rather interesting approach to defining what a mathematical operation actually means. The last of these is, I think, the most interesting part of the language.

## The two-language problem

In February 2012, the creators of Julia published a rather ambitious article titled [*Why We Created Julia*](https://julialang.org/blog/2012/02/why-we-created-julia/). They wanted a language that combined the convenience of interactive numerical computing with efficient execution, without forcing programmers to give up generic programming in the process.

Consider how scientific software is commonly developed in Python. We can write a program using NumPy and SciPy, perform matrix operations, solve differential equations, and optimize a mathematical model without writing any low-level code. This works remarkably well as long as the computationally expensive parts of the program can be expressed in terms of operations that those libraries already provide.

The situation becomes somewhat different when we want to implement our own numerical algorithm. A loop that is mathematically straightforward may be expensive when executed repeatedly by CPython. Depending on the problem, we might reorganize the computation into array operations, use Numba, or implement the expensive part in a compiled extension. MATLAB, meanwhile, provides optimized built-in functions and a JIT execution engine.

There is nothing inherently wrong with this architecture. Much of the scientific software we rely on today is built this way. However, there can be a considerable difference between the code that is convenient to write and the code that is convenient for the computer to execute. For a researcher developing an algorithm rather than merely using an existing one, that difference matters.

Julia approaches the problem by making efficient, user-defined numerical functions an ordinary part of the language. Its compiler can infer types and generate specialized machine code for them, even when the programmer has not explicitly annotated the arguments. The objective is not to eliminate compiled libraries—Julia itself makes use of libraries such as BLAS and LAPACK—but to reduce the need to leave the language when the computation becomes more demanding.

## Mathematics looks like mathematics

Suppose we have a linear inverse problem,

$$
\mathbf{d}=\mathbf{G}\mathbf{m}+\boldsymbol{\varepsilon},
$$

where $\mathbf{d}$ is the observed data, $\mathbf{G}$ is the forward operator, $\mathbf{m}$ is the model parameter vector, and $\boldsymbol{\varepsilon}$ represents the discrepancy between the observations and the linear model. The ordinary least-squares estimate is obtained by minimizing

$$
\hat{\mathbf{m}}=\underset{\mathbf{m}}{\operatorname{argmin}}\;\lVert\mathbf{G}\mathbf{m}-\mathbf{d}\rVert_2^2.
$$

For a simple example, let us fit the model $y=a+bx$ to four observations. In Julia, we can write the following.

```julia
x = [0., 1., 2., 3.]
d = [1., 3., 4., 7.]

G = [ones(length(x)) x]
m̂ = G \ d
```

The result is approximately $\hat{a}=0.9$ and $\hat{b}=1.9$. The backslash operator solves the linear least-squares problem for this rectangular matrix. There is no need to explicitly construct the inverse of $\mathbf{G}^{\mathsf{T}}\mathbf{G}$, which can also be undesirable from a numerical point of view.

For comparison, here is the same calculation using Python and NumPy.

```python
import numpy as np

x = np.array([0., 1., 2., 3.])
d = np.array([1., 3., 4., 7.])

G = np.column_stack((np.ones(len(x)), x))
m_hat = np.linalg.lstsq(G, d, rcond=None)[0]
```

And in MATLAB:

```matlab
x = [0; 1; 2; 3];
d = [1; 3; 4; 7];

G = [ones(length(x), 1), x];
m_hat = G \ d;
```

All three implementations solve the same mathematical problem, although their underlying routines need not be identical. MATLAB deserves particular credit here: its matrix notation is one of the things Julia gets right as well.

What I like about Julia is that this notation is not confined to a specialized numerical toolbox. Matrix multiplication is written as `A * B`, a matrix can be constructed as `[1 2; 3 4]`, and `A'` represents the adjoint (the transpose for a real matrix). These expressions are part of the ordinary language in which we also define new algorithms and data types.

Julia also supports Unicode identifiers, including Greek letters, subscripts, and various mathematical symbols. For instance, the apparent resistivity in a magnetotelluric sounding can be expressed as

$$
\rho_a=\frac{\lvert Z\rvert^2}{\omega\mu},
$$

where $Z=E/H$ is the complex impedance in SI units for the relevant electric and magnetic field components, $\omega$ is the angular frequency, and $\mu$ is the magnetic permeability used in the apparent-resistivity convention (usually $\mu_0$). A scalar implementation is almost a direct transcription of the equation.

```julia
ρₐ(Z, ω, μ) = abs2(Z) / (ω * μ)
```

We can enter `ρ` in the Julia REPL by typing `\rho` followed by Tab. There are similar completions for `\omega`, `\mu`, and many other characters. Python also supports many Unicode identifiers, of course; Julia's LaTeX-like input makes this particularly convenient for numerical work.

This is a matter of taste, and I would not insist on Greek letters in every program. A descriptive name such as `apparent_resistivity` may be better in a public API. But when developing an algorithm alongside a mathematical derivation, keeping the notation consistent between paper and code is rather nice.

### Julia is particularly nice on presentation slides

I also like Julia for a reason that has very little to do with execution speed: its syntax looks good on a slide. When explaining a numerical method, I want to be able to put the mathematical expression and its implementation next to each other. The less time I have to spend explaining programming syntax, the more time I can spend explaining the actual method.

Consider, for instance, a gradient descent iteration for a linear inverse problem. If we define the objective function as

$$
\Phi(\mathbf{m})=\frac{1}{2}\lVert\mathbf{G}\mathbf{m}-\mathbf{d}\rVert_2^2,
$$

its gradient and the corresponding update are

$$
\begin{aligned}
\nabla\Phi(\mathbf{m})&=\mathbf{G}^{\mathsf{T}}(\mathbf{G}\mathbf{m}-\mathbf{d}),\\[4pt]
\mathbf{m}_{k+1}&=\mathbf{m}_k-\alpha\nabla\Phi(\mathbf{m}_k),
\end{aligned}
$$

where the model and data are real-valued and $\alpha$ is the step size. In Julia, both expressions fit comfortably on a slide.

```julia
∇Φ(m, G, d) = G' * (G*m - d)

step(m, G, d, α) = m - α * ∇Φ(m, G, d)
```

Here is the same implementation in Python, assuming that the arguments are NumPy arrays where appropriate.

```python
def grad_phi(m, G, d):
    return G.T @ (G @ m - d)

def step(m, G, d, alpha):
    return m - alpha * grad_phi(m, G, d)
```

And in MATLAB, using anonymous functions:

```matlab
grad_phi = @(m,G,d) G' * (G*m - d);
step = @(m,G,d,alpha) m - alpha * grad_phi(m,G,d);
```

All three are perfectly readable. MATLAB is particularly close to Julia in its treatment of matrix operations. Nevertheless, I find Julia's combination of mathematical identifiers, ordinary multiplication, and short function definitions especially pleasant for teaching. The notation on the slide is almost the notation in the program. Moreover, these are actual function definitions, not pseudocode written solely to make an algorithm look presentable.

There is no need to force every program to resemble a mathematical manuscript. In longer programs, descriptive names are often preferable to single-letter symbols. But for a slide explaining gradient descent, I find `∇Φ` considerably more useful than a longer name: the audience already knows what it means from the equation above.

## Not having to be afraid of for loops

There is a distinction worth making between vectorization as a convenient way of expressing mathematics and vectorization as a requirement for obtaining acceptable performance.

Consider the logistic map,

$$
x_{n+1}=r x_n(1-x_n).
$$

Suppose we want to compute the sum of the first $N$ iterates of this map, starting from $x_0$. Since each iterate depends on the preceding one, the natural implementation is a loop.

In Python:

```python
def orbit_sum(x, r, n):
    s = 0.0
    for _ in range(n):
        x = r * x * (1 - x)
        s += x
    return s
```

In Julia:

```julia
function orbit_sum(x, r, n)
    s = zero(x)
    for _ in 1:n
        x = r * x * (1 - x)
        s += x
    end
    return s
end
```

And in MATLAB:

```matlab
function s = orbit_sum(x, r, n)
    s = 0;
    for k = 1:n
        x = r * x * (1 - x);
        s = s + x;
    end
end
```

The Julia and Python implementations are almost equally straightforward. The interesting difference is what happens during execution. With ordinary floating-point arguments, Julia can specialize its function for those argument types and compile the loop to efficient native code. CPython normally executes the Python loop through its interpreter, incurring substantially more overhead per iteration. MATLAB's JIT can optimize loops too; it would be incorrect to assume that MATLAB loops are necessarily slow.

Python users can also obtain compiled performance for this particular function with Numba:

```python
from numba import njit

orbit_sum_fast = njit(orbit_sum)
```

This is a perfectly good solution. What I appreciate about Julia is that I do not need to introduce a separate compilation mechanism or restrict the function to a separate numerical subset of the language merely to obtain this kind of optimization. I can write a loop because a loop is the clearest representation of the algorithm.

For anyone interested in comparing the implementations, the Julia version can be benchmarked using `BenchmarkTools.jl`:

```julia
using BenchmarkTools

x₀, r, n = 0.2, 2.9, 1_000_000
orbit_sum(x₀, r, n)  # Warm-up
@btime orbit_sum($x₀, $r, $n)
```

The Python implementation can be measured with `timeit`, and the Numba implementation should likewise be warmed up before measuring its steady-state execution time.

```python
from timeit import repeat

args = (0.2, 2.9, 1_000_000)
orbit_sum_fast(*args)  # Warm-up

print(min(repeat(lambda: orbit_sum(*args), number=1, repeat=5)))
print(min(repeat(lambda: orbit_sum_fast(*args), number=1, repeat=5)))
```

MATLAB's `timeit` can be used to measure the corresponding MATLAB implementation. I deliberately leave out a table of execution times: the results depend on the machine, compiler, versions, and measurement protocol. Cold-start latency should also be measured separately if the intended application consists of short-lived programs. In this example, the choice $r=2.9$ avoids using a chaotic orbit whose later iterates might differ substantially because of small floating-point differences.

Julia does not make every loop fast by magic. Type instability, unnecessary memory allocation, inefficient memory access, and poorly chosen algorithms can still cause performance problems. The important distinction is that ordinary Julia code gives us access to a compiler capable of optimizing the numerical work we write ourselves.

## The little dot that does quite a lot

Of course, not every computation needs an explicit loop. Suppose we want to evaluate the function

$$
f(x)=\sin(x)^2+\cos(x)^2
$$

at a million points. In Julia, we might start with a scalar function and then apply it element by element.

```julia
f(x) = sin(x)^2 + cos(x)^2

x = range(0.0, 2π; length=1_000_000)
y = f.(x)
```

The dot in `f.(x)` is the broadcasting syntax. It works with user-defined functions, not only a predefined collection of vectorized numerical operations. A more explicit expression is also possible:

```julia
y = sin.(x).^2 .+ cos.(x).^2
```

Or, if `y` has already been allocated:

```julia
@. y = sin(x)^2 + cos(x)^2
```

The macro inserts the broadcasting dots, including the dot on the assignment, so the result can be written into the existing destination.

Equivalent array expressions in NumPy and MATLAB are quite readable too.

```python
y = np.sin(x)**2 + np.cos(x)**2
```

```matlab
y = sin(x).^2 + cos(x).^2;
```

What distinguishes Julia's dot notation is its fusion semantics. Nested broadcast operations are combined into one traversal rather than requiring an intermediate array for each operation. The Julia compiler can evaluate the sine, cosine, powers, and addition for one element before moving on to the next. For large arrays, avoiding temporary allocations can be as important as reducing the arithmetic work itself.

NumPy can avoid some temporaries with explicit output buffers, and tools such as NumExpr or JAX can fuse suitable expressions. MATLAB also has execution optimizations, so one should not infer the exact number of allocations from its syntax alone. Julia's appealing property is that fusion is expressed directly through a consistent language-level mechanism. It is described in detail in Steven G. Johnson's article [*More Dots: Syntactic Loop Fusion in Julia*](https://julialang.org/blog/2017/01/moredots/).

The example has a small mathematical joke, of course: we know the answer is one for every real input. In floating-point arithmetic, the computed result may differ slightly from one due to rounding. The purpose here is to illustrate the way several operations compose, not to propose an efficient algorithm for constructing an array of ones.

## A bit of functional programming

Another feature I particularly like is the pipe operator, `|>`. Julia is not a purely functional language, and I do not write all my Julia code in a functional style. Nevertheless, being able to pass functions around, compose them, and chain operations together is convenient for the sort of data analysis we often do in physics.

Suppose we want to calculate the root mean square (RMS) of $N$ electric field samples,

$$
E_{\mathrm{rms}}=\sqrt{\frac{1}{N}\sum_{i=1}^{N}\lvert E_i\rvert^2}.
$$

For a nonempty collection of samples, we can write the calculation in the usual nested form.

```julia
using Statistics

E = [0.0, 2.0, 0.0, -2.0]
E_rms = sqrt(mean(abs2.(E)))
```

I can also write it as a sequence of transformations:

```julia
E_rms = E |> (x -> abs2.(x)) |> mean |> sqrt
```

The result in both cases is $\sqrt{2}\approx1.4142$, in the same units as the samples. The pipe operator passes the result of one expression to the function on its right. In other words, `x |> f |> g` is equivalent to `g(f(x))`. Instead of reading nested function calls from the inside out, I can follow the data from left to right: square the magnitudes, take the mean, and finally take the square root.

We could write the same calculation in NumPy and MATLAB, respectively, as

```python
E_rms = np.sqrt(np.mean(np.abs(E)**2))
```

```matlab
E_rms = sqrt(mean(abs(E).^2));
```

Neither expression is difficult to read. The advantage of a pipeline becomes more apparent as additional transformations are introduced, especially when they are conceptually distinct stages of the analysis. Python and MATLAB can of course use intermediate variables or helper functions to obtain similarly readable code; what I enjoy is having the pipeline notation available directly in Julia.

Julia also has a function composition operator, `∘` (entered with `\circ` followed by Tab). Whereas a pipe applies a function to a value, composition constructs a function that we can apply later.

```julia
rms_composed = sqrt ∘ mean ∘ (x -> abs2.(x))
rms_composed(E)
```

The rightmost function is evaluated first, so the composition is read in the same order as the mathematical notation $f\circ g$. This is particularly useful when a transformation is to be reused on several datasets. We can also express the same RMS calculation more economically without creating an intermediate array of squared magnitudes:

```julia
rms(E) = mean(abs2, E) |> sqrt
```

The two approaches illustrate a distinction worth remembering: chaining functions is a way of expressing a computation, not a guarantee of loop fusion or the absence of allocations. I use the style when it makes the flow of a calculation easier to follow, and use an explicit loop or an intermediate variable when that is clearer.

## Multiple dispatch: the part I find most interesting

In mathematics, a function is often understood in terms of what it does to the objects it receives. Multiplication, for instance, means different things when applied to two scalars, a scalar and a vector, or two matrices. We use the same symbol because these operations share a mathematical interpretation, despite having different implementations.

Julia organizes functions in a similar way. A function can have several methods, and the language selects an applicable method using the types of all its positional arguments. This mechanism is called *multiple dispatch*.

As a simple example, consider two types of models for a subsurface property: a homogeneous medium and a two-layer medium. We also distinguish between a point observation and an interval observation. For simplicity, the predicted quantity is just the local or interval-averaged property, not the response of an actual geophysical instrument. Assume that each interval has positive length.

```julia
struct Homogeneous{T}
    value::T
end

struct TwoLayer{T}
    upper::T
    lower::T
    interface::T
end

struct Point{T}
    z::T
end

struct Interval{T}
    z₁::T
    z₂::T
end

predict(m::Homogeneous, obs::Point) = m.value
predict(m::Homogeneous, obs::Interval) = m.value

function predict(m::TwoLayer, obs::Point)
    obs.z < m.interface ? m.upper : m.lower
end

function predict(m::TwoLayer, obs::Interval)
    L = obs.z₂ - obs.z₁
    L > 0 || throw(ArgumentError("Invalid interval"))
    L₁ = clamp(m.interface - obs.z₁, zero(L), L)
    L₂ = L - L₁
    return (L₁ * m.upper + L₂ * m.lower) / L
end
```

We have a single function, `predict`, with four methods. We can now write

```julia
m = TwoLayer(100.0, 50.0, 10.0)

predict(m, Point(5.0))            # 100.0
predict(m, Point(15.0))           # 50.0
predict(m, Interval(5.0, 15.0))   # 75.0
```

The last prediction averages equal lengths of the two layers. Neither the user of the function nor the caller needs to choose a method name corresponding to the combination of model and observation. The types already provide that information.

In conventional object-oriented Python, one might attach `predict` to the model object and then inspect the type of the observation inside that method. Python also offers `functools.singledispatch` and third-party multiple-dispatch libraries. MATLAB supports object-oriented method dispatch and operator overloading. Multiple dispatch is therefore not a capability exclusive to Julia.

The difference is how thoroughly it is incorporated into Julia's design. Arithmetic, numerical functions, array operations, and many package interfaces are built around generic functions with extensible methods. Users are encouraged to define new methods for their own types instead of creating an entirely separate set of operations.

That also means the authors of a model type and an observation type need not anticipate every combination in advance. A third package can provide the method that connects them. This openness is particularly useful when the mathematical objects we work with are continually being extended.

There is a responsibility that comes with it: extending a function owned by another package for argument types that we do not own can introduce conflicts, a practice known in Julia as *type piracy*. Method ambiguities are possible as well. Multiple dispatch is a powerful way of organizing code, not an excuse to define arbitrary behavior for everything.

## What if a number is more than a floating-point number?

The usefulness of multiple dispatch becomes clearer when we stop treating a number as synonymous with a `Float64`.

Suppose we define the function

$$
f(x)=x^2+2x+1.
$$

In Julia, the implementation is simply

```julia
f(x) = x^2 + 2x + 1
```

There is no type annotation on `x`. Nevertheless, the compiler can specialize the function when it is called with an integer, a floating-point number, or another supported numeric type.

```julia
f(2)             # 9
f(0.5)           # 2.25
f(1//2)          # 9//4
f(1 + 2im)       # 0 + 8im
f(big"0.5")      # BigFloat result
```

The expression `1//2` constructs a rational number, allowing the third calculation to be performed exactly. The last calculation uses arbitrary-precision floating-point arithmetic. This does not mean floating-point arithmetic becomes exact, nor does it make Julia the only language with rational or high-precision numbers. Python has `fractions.Fraction` and `decimal.Decimal`, for example, and MATLAB supports extended numerical representations through tools such as Symbolic Math Toolbox.

The point is that the same function can work with all of them in Julia, provided that the operations used in the function have appropriate methods for the supplied types. This is what makes generic numerical code interesting: the mathematical operation can remain unchanged even when the representation of the numbers changes.

### Numbers with physical units and uncertainties

A useful example for experimental physics is the calculation of density,

$$
\rho=\frac{m}{V}.
$$

If the mass and volume are obtained from independent measurements with standard uncertainties, first-order propagation gives

$$
u_\rho=\sqrt{\left(\frac{u_m}{V}\right)^2+\left(\frac{m u_V}{V^2}\right)^2}.
$$

Consider the measurements $m=(10.0\pm0.1)\;\mathrm{g}$ and $V=(3.0\pm0.1)\;\mathrm{cm^3}$. We could calculate the density and its uncertainty separately, as in the equation above. Alternatively, we can use two Julia packages, `Measurements.jl` and `Unitful.jl`.

```julia
using Measurements, Unitful

ρ(m, V) = m / V

m = (10.0 ± 0.1) * u"g"
V = (3.0 ± 0.1) * u"cm^3"

ρ(m, V)
```

The result is approximately

$$
\rho=(3.33\pm0.12)\;\mathrm{g/cm^3}.
$$

What is particularly satisfying about this example is the function `ρ`. It has no knowledge of units or uncertainty propagation. The package-defined numeric types and their arithmetic methods carry the additional information. The same function still works if we pass two plain numbers to it.

The uncertainty here is obtained through linear propagation, not through a general probabilistic simulation. `Measurements.jl` can also track functional correlations arising from reuse of the same uncertain quantity. `Unitful.jl`, meanwhile, can check dimensional compatibility and perform unit conversions. Neither package removes the need to establish appropriate physical assumptions or to account for systematic uncertainties in the original measurements.

Python has analogous packages, including Pint and uncertainties. Their existence is a useful reminder that the underlying idea is not exclusive to Julia. What makes the Julia example interesting is how naturally these extensions fit into the generic arithmetic used throughout its scientific ecosystem.

### Differentiation without rewriting the objective function

In inverse problems and numerical optimization, we frequently need derivatives of a function. Consider the Rosenbrock objective,

$$
\Phi(\mathbf{m})=(1-m_1)^2+100(m_2-m_1^2)^2.
$$

We could derive its gradient by hand,

$$
\nabla\Phi=\begin{bmatrix}
-2(1-m_1)-400m_1(m_2-m_1^2)\\
200(m_2-m_1^2)
\end{bmatrix},
$$

or use automatic differentiation to obtain the gradient directly from our implementation.

```julia
using ForwardDiff

Φ(m) = (1 - m[1])^2 + 100(m[2] - m[1]^2)^2

m = [0.0, 1.0]
∇Φ = ForwardDiff.gradient(Φ, m)    # [-2.0, 200.0]
H = ForwardDiff.hessian(Φ, m)
```

`ForwardDiff.jl` uses dual numbers to propagate derivative information through the operations performed by `Φ`. In the simplest scalar case, a dual number has the form $x+\epsilon$, where $\epsilon^2=0$. For a sufficiently smooth function,

$$
f(x+\epsilon)=f(x)+f'(x)\epsilon.
$$

The coefficient of $\epsilon$ gives the derivative. The implementation generalizes this idea to multivariate functions and higher-order derivatives. It does not approximate the derivative by selecting a finite step size as in finite differences, although floating-point rounding still applies.

Python can express the same calculation quite elegantly using JAX:

```python
import jax
import jax.numpy as jnp


def phi(m):
    return (1 - m[0])**2 + 100 * (m[1] - m[0]**2)**2

m = jnp.array([0., 1.])
grad = jax.grad(phi)(m)
hess = jax.hessian(phi)(m)
```

JAX uses tracing and transformations of supported operations; it is an excellent tool in its own right. MATLAB provides automatic differentiation through facilities such as `dlarray` and `dlgradient`.

What I appreciate about the Julia example is the continuity with the earlier examples. The function `Φ` is written in ordinary Julia arithmetic. ForwardDiff supplies a different numeric representation, and the arithmetic methods propagate its derivative information. This works only when the operations support the relevant numeric types; hard-coded `Float64` buffers, unsupported operations, or external compiled routines can prevent differentiation. But the principle encourages us to write functions that do not unnecessarily constrain their inputs.

## Composability matters more than the number of packages

Having access to a large number of packages is useful, but there is another question worth asking: how easily can those packages be used together?

Scientific problems rarely respect the boundaries between software libraries. A forward model may involve solving differential equations, an inverse problem may require automatic differentiation and optimization, and the uncertainty analysis may involve statistical sampling. Ideally, we would like to describe those parts independently and then combine them without rewriting the forward model for each task.

This is a recurring design principle in the [SciML ecosystem](https://sciml.ai/). Consider a simple initial-value problem describing exponential decay,

$$
\frac{du}{dt}=-ku,\qquad u(0)=1.
$$

With `OrdinaryDiffEq.jl`, we can define the problem separately from its numerical solution.

```julia
using OrdinaryDiffEq

f(u, k, t) = -k * u
problem = ODEProblem(f, 1.0, (0.0, 10.0), 0.5)

solution = solve(problem, Tsit5(); reltol=1e-8, abstol=1e-10)
solution(2.0)  # Approximately exp(-1)
```

The differential equation, initial condition, time interval, and model parameter belong to the problem definition. The numerical method and error tolerances belong to the solver call. If we later encounter a stiff problem, we can select an appropriate stiff solver without necessarily changing the representation of the model. This separation also makes it easier for other tools in the ecosystem to work with the problem.

SciPy's `solve_ivp` provides a similar separation between model and method; MATLAB's family of ODE solvers also makes it easy to try different numerical schemes. The larger appeal of SciML is the effort to provide common interfaces across many kinds of numerical problems, not the mere existence of an ODE solver. Depending on the algorithms and packages involved, a model can be incorporated into parameter estimation, sensitivity analysis, or other higher-level workflows.

Other examples of this ecosystem include `Optim.jl` and `Optimization.jl` for optimization, `JuMP.jl` for mathematical programming, `Turing.jl` for probabilistic programming, and `Makie.jl` for visualization. Python has a larger ecosystem in many areas; the appeal here is the possibility of sharing useful abstractions between packages rather than treating each package as a self-contained environment.

## A language that lets me inspect the computation

When using a numerical library, I sometimes want to know which method is actually being called. Perhaps a matrix factorization behaves differently from what I expect, or I want to see how the library implements a numerical method before adapting it to a slightly different problem.

Julia provides some particularly useful interactive tools for this purpose.

```julia
using LinearAlgebra, InteractiveUtils

A = [2.0 1.0; 1.0 3.0]
b = [1.0, 2.0]

@which A \ b
@code_warntype A \ b
```

The first macro identifies the selected method and its source location. The second displays information about the compiler's inferred types, which is especially useful when investigating type instability. Other tools, such as `@code_llvm` and `@code_native`, let us examine the generated code at lower levels.

Python has introspection tools, and MATLAB has excellent debugging and profiling facilities. What is particularly enjoyable in Julia is being able to move between an interactive mathematical expression, the method selected for its argument types, and the compiler's representation of that method. Much of the numerical ecosystem is itself implemented in Julia, so reading the implementation frequently involves the same language as the one used to call it. Of course, some computations eventually enter external libraries, and some library code is considerably more complicated than its public interface suggests.

The language is pleasant for interactive experimentation too. The REPL has help and package-management modes, and packages such as `Revise.jl` allow many changes to source files to be incorporated into a running session. This is useful when experimenting with numerical algorithms without repeatedly restarting the entire program.

## Reproducibility is part of the workflow

A scientific calculation is not particularly useful if nobody can reproduce it. Even if we provide the source code, changes to a library or one of its dependencies may change the way the calculation behaves.

Julia has an integrated package manager with project-specific environments. To create an environment for the examples in this article, one could run the following from a terminal inside a new project directory.

```bash
julia --project=.
```

Then, in the Julia REPL:

```julia
using Pkg
Pkg.add(["BenchmarkTools", "Measurements", "Unitful",
         "ForwardDiff", "OrdinaryDiffEq"])
```

Two important files will be created in the project directory: `Project.toml`, which describes the project's direct dependencies and any declared compatibility constraints, and `Manifest.toml`, which records the resolved dependency graph. If we share both files with someone else, they can activate the environment and restore its recorded package versions.

```bash
julia --project=. -e 'using Pkg; Pkg.instantiate()'
```

Python has comparable tooling, such as virtual environments, conda, uv, and lockfiles; MATLAB has project and dependency-management facilities. Julia's advantage for me is that project environments and dependency resolution are part of the standard workflow rather than something I need to assemble myself from several competing tools.

A manifest is not a complete guarantee of reproducibility. We should still record the Julia version, input data, random seeds, relevant hardware and numerical settings, and any external dependencies. Different architectures, BLAS configurations, and parallel execution strategies can also produce slightly different numerical results. Nevertheless, an environment that is easy to share makes one important part of reproducibility much less troublesome.

## Things I do not love about Julia

It would be misleading to discuss the appeal of Julia without discussing the parts that can be frustrating.

The most obvious one is latency. Julia can be very fast once a function has been compiled, but the first call may involve compilation, and loading or precompiling a large package environment can take a noticeable amount of time. This is a genuine disadvantage when the task is a small script that runs only once. Compilation caches and precompilation help, but do not eliminate it. For an interactive research session or a long simulation, the cost may be amortized; for a short command-line utility, it may dominate the execution time.

There are also situations in which achieving good performance requires understanding the language rather well. For instance, a collection with a concrete element type allows the compiler to make assumptions that may not be possible for a collection containing arbitrary objects. An unnecessary allocation inside a frequently called function may become expensive. Julia makes efficient implementations accessible, but numerical performance remains a subject one has to learn.

Its ecosystem is another consideration. Python is difficult to compete with in general-purpose machine learning, existing scientific integrations, and the sheer availability of software and examples. MATLAB has decades of mature engineering toolboxes, integrated applications, and widely used facilities such as Simulink. Julia has impressive packages of its own, but the quality and maturity of the available tooling vary considerably across disciplines. In some cases, the best library for a particular problem simply exists in another language.

Julia also has its share of conventions that require adjustment. Arrays normally start at index one, as in MATLAB, rather than zero as in Python. An exclamation mark in a function name, as in `sort!`, conventionally indicates mutation of an argument, but the language does not enforce that convention. Broadcasting with dots, distinguishing `==` from approximate equality using `≈`, and remembering that `A'` conjugates complex elements are all details worth learning before trusting a numerical result.

None of these points makes Julia unsuitable for scientific computing. They do, however, influence the choice of language for a particular project. It is perfectly reasonable to continue using a working Python or MATLAB implementation when there is little scientific benefit in migrating it.

## Why Julia, then?

Several motivations recur in the community accounts collected in [*Why We Use Julia, 10 Years Later*](https://julialang.org/blog/2022/02/10years/) and discussions such as [*Why Julia — A Manifesto*](https://discourse.julialang.org/t/why-julia-a-manifesto/106404): the freedom to implement numerical methods directly, the ability to combine libraries, the pleasure of mathematical syntax, and the opportunity to inspect or contribute to the software one uses. These accounts come largely from people already interested in Julia, so they are not evidence that every scientist would prefer it. They do, however, give a useful picture of why the language inspires such enthusiasm among its users.

For the kinds of problems I am interested in—physics, numerical modeling, inversion, and optimization—the distinction between using an algorithm and developing one is quite important. I want to be able to start with a simple mathematical expression, investigate the assumptions behind it, change the algorithm when necessary, and eventually run it on a larger problem. Julia makes that progression feel remarkably natural.

If all I need to do is fit a straight line, the choice between Julia, Python, and MATLAB hardly matters. The more interesting case is when the straight line becomes a nonlinear forward model, the parameters acquire uncertainties or units, the objective needs to be differentiated, and the solver has to be modified. I like having a language in which these changes do not necessarily require a completely different way of writing the original mathematical model.

That is why I love Julia. I would rather spend my time thinking about the mathematics than translating it into a form that my programming language is willing to compute efficiently.

## Further reading

- Bezanson, J., Karpinski, S., Shah, V. B., & Edelman, A. (2012). [*Why We Created Julia*](https://julialang.org/blog/2012/02/why-we-created-julia/).
- Julia community (2022). [*Why We Use Julia, 10 Years Later*](https://julialang.org/blog/2022/02/10years/).
- Julia documentation: [Methods](https://docs.julialang.org/en/v1/manual/methods/), [Functions, composition, piping, and broadcasting](https://docs.julialang.org/en/v1/manual/functions/), [Linear Algebra](https://docs.julialang.org/en/v1/stdlib/LinearAlgebra/), [Performance Tips](https://docs.julialang.org/en/v1/manual/performance-tips/), [Workflow Tips](https://docs.julialang.org/en/v1/manual/workflow-tips/).
- Julia Discourse (2023). [*Why Julia — A Manifesto*](https://discourse.julialang.org/t/why-julia-a-manifesto/106404).
- [ForwardDiff.jl: How ForwardDiff Works](https://juliadiff.org/ForwardDiff.jl/stable/dev/how_it_works/) and [Limitations](https://juliadiff.org/ForwardDiff.jl/stable/user/limitations/).
- [Measurements.jl documentation](https://juliaphysics.github.io/Measurements.jl/stable/usage/) and [Unitful.jl documentation](https://juliaphysics.github.io/Unitful.jl/stable/).
- [SciML: Getting Started with Differential Equations in Julia](https://docs.sciml.ai/DiffEqDocs/stable/getting_started/).
- [Pkg.jl: Working with Environments](https://pkgdocs.julialang.org/v1/environments/) and [BenchmarkTools.jl manual](https://juliaci.github.io/BenchmarkTools.jl/stable/manual/).
- Numerical comparison references: [NumPy `linalg.lstsq`](https://numpy.org/doc/stable/reference/generated/numpy.linalg.lstsq.html) and [MATLAB `mldivide`](https://www.mathworks.com/help/matlab/ref/double.mldivide.html).
