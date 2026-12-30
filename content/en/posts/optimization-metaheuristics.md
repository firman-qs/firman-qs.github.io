+++
title = "Optimization Series 5: by Metaheuristic"
date = '2026-12-02T12:00:00+07:00'
draft = false
description = "Simulated annealing, differential evolution, particle swarm optimization, and ant colony optimization: their equations, search mechanisms, limitations, and essential Julia implementations."
series = ["Optimization"]
tags = ["optimization", "mathematics", "metaheuristics", "Julia"]
math = true
toc = true
+++

> *Originally presented during weekly sessions with the [CAH Geophysics](https://www.instagram.com/cah_geophysicsresearch/) research group.*

TLDR: The methods discussed so far make fairly specific use of a function’s structure. A derivative tells Newton’s method where its local quadratic model is stationary. A gradient gives steepest descent a direction. Unimodality lets Fibonacci and golden-section search discard an interval without losing its minimum.
Now suppose the function has several minima, its derivatives are inconvenient to obtain, and we cannot justify unimodality over the region of interest. We can still evaluate a proposed solution, but the evaluation may tell us very little about a distant part of the search space. How should we decide what to try next?

A metaheuristic supplies a search strategy for such a situation. It generates candidates, evaluates them, and uses some combination of memory and randomness to decide where the search should continue. The objective is still the same mathematical object. What changes is the way we obtain and use information about it.

We will examine four methods: **simulated annealing**, **differential evolution**, **particle swarm optimization**, and **ant colony optimization**. Their familiar physical and biological descriptions are useful introductions, but the algorithms become clearer when we write down their actual rules. Accepting a worse point, adding a difference vector, remembering a successful position, and reinforcing an edge are four quite different operations.

## The problem and the search budget

For the first three methods, consider a bounded continuous problem,

$$
\min_{\mathbf x\in\Omega} f(\mathbf x),
\qquad
\Omega=\{\mathbf x\in\mathbb R^d:\ell_j\leq x_j\leq u_j,\ j=1,\ldots,d\}.
$$

Here $d$ is the number of unknowns and $[\ell_j,u_j]$ is the allowed range of coordinate $j$. A candidate is a complete vector, not an individual coordinate. Evaluating $f$ assigns that vector a cost; throughout this post, **smaller is better**.

The box bounds matter. They determine where an initial population is sampled, what counts as a feasible proposal, and the scale on which a displacement is large or small. If one variable ranges from $10^{-6}$ to $10^{-3}$ and another from $10^3$ to $10^6$, a common additive step size is unlikely to serve both well. One useful preliminary transformation is

$$
z_j=\frac{x_j-\ell_j}{u_j-\ell_j},\qquad 0\leq z_j\leq1.
$$

We can then search in $\mathbf z$ and convert back to $\mathbf x$ before evaluating the physical model. Logarithmic coordinates may be more suitable for positive parameters spanning several orders of magnitude. Such a transformation changes the geometry of the search; it should be chosen deliberately.

For ant colony optimization, we will instead use a discrete problem: finding a short tour through a set of cities. Its feasible solutions are permutations, so we must construct a valid sequence rather than move a real vector through a box.

### What does “global search” promise?

A method may be designed to explore several basins of attraction without guaranteeing that a finite run finds the lowest one. This distinction is essential. Calling an algorithm a global optimizer describes its intended search behavior; it does not provide a certificate of global optimality for an arbitrary function.

A finite sample cannot rule out an unseen narrow valley elsewhere in the domain. Convergence results require assumptions about the landscape, proposal mechanism, parameter schedule, and time allowed. Even a theorem about infinitely many iterations need not supply a useful finite evaluation budget.

We will therefore distinguish the **current solution** from the **best solution found so far**. The former may become worse as a method explores. The latter is an archive: it changes only when a better feasible candidate is evaluated. Plotting both can reveal behavior that a single decreasing curve conceals.{{< marginnote >}}A best-so-far curve cannot increase by definition. Its smooth appearance does not prove that the search has converged or that the final answer is globally optimal.{{< /marginnote >}}

## Simulated annealing

A purely greedy random search is easy to describe. Perturb the current point; accept the perturbation if it improves the objective; otherwise stay where you are. Within a basin this can work well. The difficulty is crossing a region of higher cost to reach a better basin.

Simulated annealing changes the acceptance rule. It sometimes accepts a worse candidate, with a probability controlled by a positive parameter called the **temperature**. At high temperature, substantial increases can be accepted. As the temperature falls, the search becomes more reluctant to move uphill.

### The acceptance rule

Let the current point be $\mathbf x$, propose a new point $\mathbf y$, and define

$$
\Delta f=f(\mathbf y)-f(\mathbf x).
$$

For a symmetric proposal mechanism, the Metropolis acceptance probability is

{{< theorem title="Annealing acceptance rule" >}}
At temperature $T>0$, accept the candidate with probability

$$
\boxed{A(\mathbf x,\mathbf y;T)
=\min\{1,e^{-\Delta f/T}\}
=\begin{cases}
1,&\Delta f\leq0,\\
e^{-\Delta f/T},&\Delta f>0.
\end{cases}}
$$
{{< /theorem >}}

A downhill move is always accepted. For an uphill move, draw $U$ uniformly from $[0,1)$ and accept if $U\lt e^{-\Delta f/T}$. If the candidate is rejected, the current point remains unchanged; the next proposal starts from the same point.

For example, an increase of $\Delta f=2$ is accepted with probability $e^{-1}\approx0.368$ when $T=2$, but only $e^{-10}\approx0.0000454$ when $T=0.2$. Neither temperature changes which point is better. Temperature changes our willingness to accept a temporary loss.

Only the ratio $\Delta f/T$ enters the exponential. If the objective is multiplied by 100, keeping the same temperature schedule makes the search much less willing to move uphill. To preserve the same acceptance probabilities, multiply the temperatures by 100 as well. Temperature has the same effective units as the objective.

{{< widefigure src="/images/optimization/annealing-acceptance.svg" display="55" alt="Uphill acceptance probability versus objective increase, at temperatures 0.2, 1, and 3" title="The same uphill move at different temperatures." caption="Each curve is exp(−Δf/T) for Δf ≥ 0. Every downhill move is accepted. Temperature changes the probability of accepting an increase, not the objective itself." >}}

### Why an exponential?

At a fixed temperature, assign states weights proportional to

$$
\pi_T(\mathbf x)\propto e^{-f(\mathbf x)/T}.
$$

For a finite state space, the normalizing constant is a sum; for a bounded continuous domain, it is an integral. The ratio of two weights is

$$
\frac{\pi_T(\mathbf y)}{\pi_T(\mathbf x)}
=e^{-[f(\mathbf y)-f(\mathbf x)]/T}.
$$

For symmetric proposals, $q(\mathbf y\mid\mathbf x)=q(\mathbf x\mid\mathbf y)$, the acceptance rule satisfies detailed balance:

$$
\pi_T(\mathbf x)q(\mathbf y\mid\mathbf x)A(\mathbf x,\mathbf y)
=\pi_T(\mathbf y)q(\mathbf x\mid\mathbf y)A(\mathbf y,\mathbf x).
$$

To check this for an uphill move, substitute $A(\mathbf x,\mathbf y)=e^{-\Delta f/T}$ and $A(\mathbf y,\mathbf x)=1$. The exponential exactly converts the weight of $\mathbf x$ into that of $\mathbf y$. This explains the rule without requiring us to compute the normalizing constant.

With suitable connectivity and regularity assumptions, the fixed-temperature chain has this distribution as its equilibrium distribution. An annealing run changes temperature, however, and does not automatically reach equilibrium at each stage. A stationary-distribution argument explains a component of the method; it is not by itself a convergence proof for a finite cooling run.

For nonsymmetric proposals, the corresponding Metropolis–Hastings ratio also includes $q(\mathbf x\mid\mathbf y)/q(\mathbf y\mid\mathbf x)$. We will use symmetric Gaussian displacements and reject proposals outside the box, which avoids introducing a biased clipping step into this argument.

### Cooling and the proposal distance

A practical schedule is geometric:

$$
T_k=T_0\alpha^k,\qquad 0\lt \alpha\lt 1.
$$

At each temperature we make several proposals before cooling again. A smaller $\alpha$ cools more quickly; a value closer to one leaves more time for uphill transitions. The temperature schedule and the number of proposals per temperature must be considered together.

Logarithmically slow schedules, roughly of the form $T_k=C/\log(k+k_0)$, arise in global-convergence theory under appropriate assumptions. The constant must be large enough relative to relevant energy barriers, and the proposal mechanism must permit movement between states. These results do not imply that an arbitrary geometric schedule will reach a global minimum.

Temperature and proposal distance are separate choices. A large temperature does little good if proposals cannot reach a useful neighboring region. Conversely, enormous random jumps can spend almost every trial outside the feasible domain or in unpromising regions. One can change the proposal scale during cooling, but the minimal example below keeps it fixed so that the acceptance mechanism is easy to identify.

A possible initial calibration is to choose a representative uphill increase $\delta$ and a desired initial acceptance probability $p_0$. Solving $p_0=e^{-\delta/T_0}$ gives

$$
T_0=-\frac{\delta}{\log p_0}.
$$

This does not determine a universally correct temperature. It ties the initial scale to observed objective differences instead of choosing a number without regard to the problem.

### Essential Julia code

The inputs are valid bounds, a feasible initial point, and a deterministic objective. Every level uses a fixed number of attempted moves. An out-of-bounds proposal is rejected and consumes a proposal attempt but no function evaluation. The function returns the best point encountered, because the final current point can be worse.

```julia
using Random

function anneal(f, x, lower, upper; T0=2.0, cooling=0.95,
                levels=180, moves=100, step=0.5)
    x = copy(x)
    fx = f(x)
    best, fbest = copy(x), fx
    T = T0
    for _ in 1:levels
        for _ in 1:moves
            y = x + step*randn(length(x))
            all(lower .<= y .<= upper) || continue
            fy = f(y)
            if fy <= fx || rand() < exp(-(fy-fx)/T)
                x, fx = y, fy
                if fx < fbest
                    best, fbest = copy(x), fx
                end
            end
        end
        T *= cooling
    end
    return best, fbest
end
```

The comparison with a random number is the only change needed to allow uphill motion. The separate best-point record preserves a useful answer while the current point explores.

## Differential evolution

Annealing moves one current point. Differential evolution maintains a population

$$
P^t=\{\mathbf x_1^t,\ldots,\mathbf x_{N_P}^t\}.
$$

Each member is a complete solution. To propose a competitor for one member, DE uses the displacement between other members of the population. The population therefore supplies both candidate locations and a changing scale for the perturbations.

We will derive **DE/rand/1/bin**: a random base vector, one difference vector, and binomial crossover.

### Mutation: a displacement taken from the population

For a target $\mathbf x_i^t$, choose three distinct indices $a,b,c$, all different from $i$. Form the mutant vector

$$
\boxed{\mathbf v_i^t=\mathbf x_a^t+F(\mathbf x_b^t-\mathbf x_c^t).}
$$

The difference $\mathbf x_b^t-\mathbf x_c^t$ is a displacement. Multiplying it by $F>0$ changes its length, and adding it to $\mathbf x_a^t$ places the proposal relative to a base point. This operation uses no derivative of $f$. The word “differential” refers to differences between population members.

For instance, let

$$
\mathbf x_a=(1,1)^{\mathsf T},\quad
\mathbf x_b=(3,2)^{\mathsf T},\quad
\mathbf x_c=(1,3)^{\mathsf T},\quad F=\tfrac12.
$$

Then

$$
\mathbf x_b-\mathbf x_c=(2,-1)^{\mathsf T},\qquad
\mathbf v=(2,0.5)^{\mathsf T}.
$$

The difference vector is not a direction of guaranteed improvement. The objective has not yet been evaluated at $\mathbf v$. DE obtains its selection pressure later, when it compares the completed trial with its target.

{{< widefigure src="/images/optimization/de-mutation.svg" display="53" alt="Vector diagram showing the difference between donors b and c, and its scaled translation from base a to mutant v" title="A differential mutation is a translated difference vector." caption="The displacement from c = (1,3) to b = (3,2) is (2,−1). Scaling by F = 1/2 and applying it at a = (1,1) gives v = (2,0.5). The mutant is evaluated only after crossover has formed the trial." >}}

When the population spans a broad region, difference vectors can be large. When its members cluster, differences tend to shrink. This provides a useful automatic adjustment of scale, but also a failure mechanism: a collapsed population produces little new variation even if the common location is not optimal.

### Crossover: the trial is not necessarily the mutant

Draw independent uniform numbers $r_j$ and one forced coordinate $j_{\mathrm{rand}}\in\{1,\ldots,d\}$. The trial vector is

$$
\boxed{u_{i,j}^t=
\begin{cases}
v_{i,j}^t,&r_j\lt C_r\ \text{or}\ j=j_{\mathrm{rand}},\\
x_{i,j}^t,&\text{otherwise}.
\end{cases}}
$$

The crossover probability $C_r\in[0,1]$ determines how many coordinates tend to come from the mutant. The forced coordinate ensures at least one mutant coordinate is used, even if every random comparison fails. It does not guarantee that the numerical trial differs from the target: the selected mutant coordinate could happen to have the same value.

At $C_r=1$, the trial is the entire mutant. At $C_r=0$, only the forced coordinate is inherited from it. More generally, the expected number of inherited mutant coordinates is

$$
1+(d-1)C_r.
$$

One coordinate is forced; each of the remaining $d-1$ coordinates is selected independently with probability $C_r$. This is a useful way to interpret a crossover setting in different dimensions.

Coordinatewise crossover treats the chosen axes specially. Rotating the coordinate system can change its behavior, even though the objective represents the same geometric landscape. The mutation formula and the crossover rule should therefore not be treated as a single rotation-invariant operation.

### Selection: one target, one competitor

The trial competes only with its corresponding target:

$$
\boxed{\mathbf x_i^{t+1}=
\begin{cases}
\mathbf u_i^t,&f(\mathbf u_i^t)\leq f(\mathbf x_i^t),\\
\mathbf x_i^t,&\text{otherwise}.
\end{cases}}
$$

Thus, for deterministic evaluations,

$$
f(\mathbf x_i^{t+1})\leq f(\mathbf x_i^t).
$$

Each population slot is nonworsening. Consequently, the best population cost is nonincreasing as well. This simple observation is an exact property of greedy DE selection; it is not a proof that the population reaches the global minimum.

A mutant can lie outside the bounds. Our example clips its coordinates into the box before crossover. This is a boundary-handling choice, not input validation. Clipping can accumulate proposals on boundary faces and change the distribution of displacements. Reflection, resampling, and problem-specific repair produce different search behavior.

### Generations and parameter choices

All donors in the code come from the old population $P^t$. Accepted trials are stored separately until the whole generation is complete. If accepted trials were used immediately as donors for later targets, we would obtain a different, asynchronous update scheme.

The main settings are $N_P$, $F$, and $C_r$. Population size trades coverage against the cost of a generation. A large $F$ produces stronger displacements, while a small one concentrates proposals nearer the base points. Crossover controls how much of each mutant is tested together. Their effects depend on each other and on the objective; choosing a large population does not compensate automatically for poor coordinate scaling or an unsuitable mutation rule.

Other strategies change the base or the number of differences. For example,

$$
\mathbf v_i=\mathbf x_{\mathrm{best}}+
F(\mathbf x_a-\mathbf x_b)+F(\mathbf x_c-\mathbf x_e)
$$

is a best-based, two-difference mutation. Using the current best provides a stronger common bias, which may accelerate improvement or draw the population too quickly into one basin. There is no need to introduce a new biological story: the change is visible directly in the vector formula.

### Essential Julia code

Assume $N_P\geq4$, valid box bounds, and a population budget small enough to evaluate. The two arrays `X` and `nextX` keep the generational update explicit. The code replaces whole vectors rather than modifying their coordinates in place, so the shallow population copy does not alter the old donors.

```julia
function differential_evolution(f, lower, upper; NP=40, generations=300,
                                F=0.7, Cr=0.9)
    d = length(lower)
    X = [lower + rand(d).*(upper-lower) for _ in 1:NP]
    values = f.(X)
    for _ in 1:generations
        nextX, nextvalues = copy(X), copy(values)
        for i in 1:NP
            pool = filter(j -> j != i, 1:NP)
            a, b, c = shuffle(pool)[1:3]
            v = clamp.(X[a] + F*(X[b]-X[c]), lower, upper)
            forced = rand(1:d)
            u = [rand() < Cr || j == forced ? v[j] : X[i][j] for j in 1:d]
            fu = f(u)
            if fu <= values[i]
                nextX[i], nextvalues[i] = u, fu
            end
        end
        X, values = nextX, nextvalues
    end
    i = argmin(values)
    return X[i], values[i]
end
```

Initialization uses $N_P$ function evaluations. Each generation then uses another $N_P$, because every target receives one evaluated trial. After $G$ generations, the budget is $N_P(G+1)$. This accounting will matter when comparing DE with annealing or a swarm.

## Particle swarm optimization

PSO also maintains a population, but its memory is different. Particle $i$ has a current position $\mathbf x_i^t$, a velocity $\mathbf v_i^t$, and its best previously visited position $\mathbf p_i^t$. The swarm also remembers the best position found by any particle, $\mathbf g^t$.

The symbol $\mathbf g$ here denotes a stored position, not a gradient. No derivatives are used.

### The velocity update

In inertia-weight PSO,

{{< wide >}}
$$
\boxed{
\begin{aligned}
\mathbf v_i^{t+1}
&=w\mathbf v_i^t
+c_1\mathbf r_{1,i}^t\odot(\mathbf p_i^t-\mathbf x_i^t)
+c_2\mathbf r_{2,i}^t\odot(\mathbf g^t-\mathbf x_i^t),\\
\mathbf x_i^{t+1}&=\mathbf x_i^t+\mathbf v_i^{t+1}.
\end{aligned}}
$$
{{< /wide >}}

The symbol $\odot$ means componentwise multiplication. Each entry of each random vector is independently uniform on $[0,1)$; new random vectors are drawn for each particle and each iteration.

There are three contributions. The inertia term $w\mathbf v_i^t$ continues the previous motion. The personal term points toward a location that this particle has already found useful. The social term points toward the best location reported by the swarm. The coefficients $c_1,c_2>0$ control the strengths of the last two influences.

Unlike DE, PSO does not first test a proposal and reject it if it is worse. A particle moves to the new position and evaluates it. Its **memory** changes only if the new point improves its previous record:

$$
\mathbf p_i^{t+1}=
\begin{cases}
\mathbf x_i^{t+1},&f(\mathbf x_i^{t+1})\lt f(\mathbf p_i^t),\\
\mathbf p_i^t,&\text{otherwise}.
\end{cases}
$$

Then $\mathbf g^{t+1}$ is the best of the personal records. Current positions may become worse while personal and global best costs never increase.

### One particle, one step

Suppose

$$
\mathbf x=(1,1)^{\mathsf T},\quad
\mathbf v=(0.4,0)^{\mathsf T},\quad
\mathbf p=(0,2)^{\mathsf T},\quad
\mathbf g=(2,3)^{\mathsf T}.
$$

Take $w=0.5$, $c_1=c_2=1$, and, for this illustration, $\mathbf r_1=\mathbf r_2=(0.5,0.5)^{\mathsf T}$. Then

$$
\mathbf v_{\mathrm{new}}
=(0.2,0)^{\mathsf T}+(-0.5,0.5)^{\mathsf T}+(0.5,1)^{\mathsf T}
=(0.2,1.5)^{\mathsf T},
$$

and $\mathbf x_{\mathrm{new}}=(1.2,2.5)^{\mathsf T}$. The particle does not jump directly to either remembered point. Its velocity combines the three influences and may carry it past a remembered location.

{{< widefigure src="/images/optimization/pso-step.svg" display="53" alt="Head-to-tail addition of inertia, personal, and social displacement vectors, from position (1,1) to (1.2,2.5)" title="The PSO velocity is a sum of displacements." caption="Thin guide lines locate the remembered points p and g. The three labelled arrows are added head to tail: inertia (0.2,0), personal (−0.5,0.5), and social (0.5,1). Their sum moves x to the new point; the guide lines themselves are not travelled paths." >}}

### Motion can converge without solving the problem

If all particles share the same current position and personal and global records, the two attraction terms vanish. If their velocities have also decayed, nothing moves. This can happen at a global minimum, at a local minimum, or at a point that is not stationary at all.

We can examine a simplified stability model to separate motion from optimization. Freeze the personal and global records at the same scalar point $p$, and replace the random attraction coefficients by a constant total $\phi>0$. With $e_t=x_t-p$,

$$
v_{t+1}=wv_t-\phi e_t,\qquad e_{t+1}=e_t+v_{t+1}.
$$

Eliminating the velocity, using $v_t=e_t-e_{t-1}$, gives

$$
e_{t+1}=(1+w-\phi)e_t-we_{t-1}.
$$

Its characteristic polynomial is

$$
\lambda^2-(1+w-\phi)\lambda+w=0.
$$

For this fixed, deterministic model, the conditions $|w|\lt 1$ and $0\lt \phi\lt 2(1+w)$ place both roots inside the unit circle. One way to see the bounds is to apply the quadratic unit-circle conditions: $1-w>0$, $1+w>0$, $\phi>0$, and $2+2w-\phi>0$.

These are conditions for decay of displacement toward an already fixed attractor. They are not a global-optimality result, and replacing random coefficients by their means does not turn this calculation into a complete stochastic PSO stability analysis. The calculation is useful precisely because it identifies what it does explain: oscillation, damping, and possible divergence of a simplified motion rule.

A larger inertia weight tends to preserve travel for longer. Stronger attraction can accelerate movement toward records but can also cause overshoot. Different communication topologies replace the single global record with neighborhood records; this slows the spread of one discovery and can preserve distinct search regions. The simple code uses global-best communication and fixed coefficients.

### Essential Julia code

Assume valid bounds and a deterministic objective. Positions are clipped to the box after moving; the calculated velocities are retained. This simple boundary rule changes the motion near a face of the box. The code updates the global record only after all particles have moved, so every particle in one generation sees the same $\mathbf g^t$.

```julia
function particle_swarm(f, lower, upper; NP=40, generations=300,
                        w=0.7, c1=1.5, c2=1.5)
    d = length(lower)
    X = [lower + rand(d).*(upper-lower) for _ in 1:NP]
    V = [zeros(d) for _ in 1:NP]
    P, values = deepcopy(X), f.(X)
    g = copy(P[argmin(values)])
    for _ in 1:generations
        for i in 1:NP
            V[i] = w*V[i] + c1*rand(d).*(P[i]-X[i]) + c2*rand(d).*(g-X[i])
            X[i] = clamp.(X[i]+V[i], lower, upper)
            fx = f(X[i])
            if fx < values[i]
                P[i], values[i] = copy(X[i]), fx
            end
        end
        g = copy(P[argmin(values)])
    end
    return g, minimum(values)
end
```

With $N_P$ initial evaluations and $G$ generations, this implementation also uses $N_P(G+1)$ evaluations. Its bookkeeping differs from DE, but the evaluation counts can be matched exactly for a controlled experiment.

## Ant colony optimization

For a travelling-salesman problem, a candidate solution is an ordering of cities followed by a return to the start. Adding a real-valued displacement to that ordering would not generally produce another valid tour. Ant colony optimization instead builds the ordering one decision at a time.

The information shared by the ants is a set of nonnegative edge weights called **pheromones**. A pheromone value is a numerical memory associated with a possible decision. It is neither the distance of the edge nor the objective value of a complete tour.

### Constructing a feasible tour

Let $D_{ij}>0$ be the distance between distinct cities $i$ and $j$. For a closed tour $s=(s_1,\ldots,s_n,s_1)$, the objective is

$$
L(s)=\sum_{k=1}^{n}D_{s_k,s_{k+1}}.
$$

At city $i$, ant $k$ may select only an unvisited city in its feasible set $J_i^k$. Let $\tau_{ij}^t$ be the current pheromone and $\eta_{ij}=1/D_{ij}$ a local preference for short edges. A common transition rule is

$$
\boxed{P_{ij}^k(t)=
\frac{(\tau_{ij}^t)^{\alpha}\eta_{ij}^{\beta}}
{\displaystyle\sum_{u\in J_i^k}(\tau_{iu}^t)^{\alpha}\eta_{iu}^{\beta}},
\qquad j\in J_i^k.}
$$

For an already visited city, the probability is zero. The denominator normalizes the available weights, so their probabilities sum to one. After choosing a city we remove it from the feasible set. Returning to the starting city is postponed until every city has been visited.

The parameter $\alpha$ controls sensitivity to pheromone; $\beta$ controls sensitivity to the distance heuristic. Our implementation uses $\alpha=1$. If all pheromones are initially equal, the first decisions are driven only by the distance heuristic. If $\beta=0$ as well, the available cities are initially equally likely.

For a concrete decision, suppose the three available distances are $(1,2,3)$, the corresponding pheromones are $(1,2,1)$, and $\beta=2$. Their unnormalized weights are

$$
1,\qquad \frac{2}{2^2}=\frac12,\qquad \frac{1}{3^2}=\frac19.
$$

The sum is $29/18$, giving probabilities

$$
\left(\frac{18}{29},\frac9{29},\frac2{29}\right)
\approx(0.621,0.310,0.069).
$$

The shortest edge is favored, but it is not selected deterministically. A locally short edge can lead to an expensive complete tour. The distance heuristic guides construction; the quality of the whole tour determines the subsequent reinforcement.

{{< widefigure src="/images/optimization/aco-choice.svg" display="48" alt="Three available edges from city i, labelled with distance, pheromone, and normalized selection probability" title="One probabilistic decision while constructing a tour." caption="With α = 1 and β = 2, each edge receives weight τ/d². Only unvisited cities participate in the normalization. The line thickness indicates selection probability, not a route already taken; a complete tour requires further decisions and a return edge." >}}

### Evaporation and reinforcement

Once all ants have completed their tours, the basic Ant System update is

$$
\boxed{\tau_{ij}^{t+1}
=(1-\rho)\tau_{ij}^t+\sum_{k=1}^{N_A}\Delta\tau_{ij}^k,}
$$

where $0\lt \rho\lt 1$ is the evaporation fraction and

$$
\Delta\tau_{ij}^k=
\begin{cases}
Q/L_k,&\text{if ant }k\text{ used edge }(i,j),\\
0,&\text{otherwise}.
\end{cases}
$$

Here $Q>0$ sets the deposition scale and $L_k$ is the total tour length. A shorter tour deposits more pheromone on every edge it used. An edge is reinforced because it participated in a good complete solution, not simply because its own distance was small.

If no ant reinforces an edge for $m$ generations, its pheromone becomes $(1-\rho)^m$ times its earlier value. This is how old information fades. Without evaporation, early deposits can remain influential indefinitely; with very rapid evaporation, the search may forget useful information too quickly.

A simple numerical update makes the roles visible. If $\tau_{ij}=2$, $\rho=0.25$, and two tours of lengths 10 and 20 use this edge with $Q=1$, then

$$
\tau_{ij}^{\mathrm{new}}=0.75(2)+\frac1{10}+\frac1{20}=1.65.
$$

The edge was reinforced, yet its total pheromone decreased because evaporation removed more than the new tours deposited. Reinforcement and net growth are not synonymous.

### Reinforcement can also cause stagnation

A fortunate early tour may receive enough reinforcement to dominate future construction. More ants then reuse its edges, reinforcing them again. Positive feedback is useful when it concentrates effort on good decisions, but can suppress alternatives too soon.

Several established variants change this update. Ant Colony System includes local updates during construction and a more selective global reinforcement. Max–Min Ant System bounds trail strengths and typically reinforces a selected best tour. These are distinct algorithms, not interchangeable names for the basic all-ant update used here.

A positive pheromone floor can help keep alternatives selectable. If every complete feasible tour has a conditional probability bounded below by a fixed $p>0$ at each construction, then the probability of missing a particular optimal tour in $m$ constructions is at most

$$
(1-p)^m\longrightarrow0.
$$

Independence is not required for this bound if the same lower bound holds conditional on the entire search history. But merely keeping pheromones positive at every finite time does not establish a uniform positive bound: probabilities may still tend to zero. Nor does an eventual-discovery argument provide a practical runtime estimate when $p$ is extremely small.

### Essential Julia code

Assume a complete symmetric distance matrix with positive off-diagonal entries. The diagonal can be zero because a city is excluded from its own feasible set. Each constructed tour visits every city once, then closes the loop. Since the problem is symmetric, deposits are added to both orientations of an edge.

```julia
function ant_colony(D; ants=30, generations=150, beta=2.0, rho=0.3, Q=1.0)
    n = size(D, 1)
    tau = ones(n, n)
    best, bestlength = Int[], Inf
    for _ in 1:generations
        deposit = zeros(n, n)
        for _ in 1:ants
            tour = [rand(1:n)]
            remaining = setdiff(1:n, tour)
            while !isempty(remaining)
                i = last(tour)
                weights = [tau[i,j] / D[i,j]^beta for j in remaining]
                k = searchsortedfirst(cumsum(weights), rand()*sum(weights))
                push!(tour, remaining[k])
                deleteat!(remaining, k)
            end
            push!(tour, first(tour))
            L = sum(D[tour[k],tour[k+1]] for k in 1:n)
            if L < bestlength
                best, bestlength = copy(tour), L
            end
            for k in 1:n
                i, j = tour[k], tour[k+1]
                deposit[i,j] += Q/L
                deposit[j,i] += Q/L
            end
        end
        tau = (1-rho)*tau + deposit
    end
    return best, bestlength
end
```

`searchsortedfirst` implements roulette-wheel sampling: cumulative weights divide an interval into pieces, and a uniform draw selects one piece in proportion to its width. The deposition array accumulates contributions from all ants before pheromones change. Ants in the same generation therefore use the same pheromone matrix.

The returned tour includes the starting city again at the end. That final edge belongs in both the length calculation and the pheromone deposit. Omitting it solves a path problem rather than the closed-tour problem stated above.

## Running the examples

All four functions are available in [one Julia file](/code/optimization/metaheuristics.jl). They use only the standard `Random` library. Save it as `metaheuristics.jl` beside your script. The examples assume valid inputs; their purpose is to show the search rules without surrounding them with validation and error-reporting code.

For a continuous example, use the two-dimensional Rastrigin function,

$$
f(\mathbf x)=10d+\sum_{j=1}^{d}\left[x_j^2-10\cos(2\pi x_j)\right],
\qquad d=2.
$$

It has many local minima. Nevertheless, its global minimum is known: rewriting each summand as $x_j^2+10[1-\cos(2\pi x_j)]$ shows it is nonnegative. The origin makes every term zero, so $f(\mathbf0)=0$ is a global minimum. Knowing the solution lets us check the examples; the algorithms do not use that knowledge in their updates.

```julia
include("metaheuristics.jl")
Random.seed!(42)

rastrigin(x) = 10length(x) + sum(x.^2 - 10cos.(2pi*x))
lower, upper = fill(-5.12, 2), fill(5.12, 2)

x_sa, f_sa = anneal(rastrigin, [3.0, 3.0], lower, upper)
x_de, f_de = differential_evolution(rastrigin, lower, upper)
x_pso, f_pso = particle_swarm(rastrigin, lower, upper)

println("Annealing: ", x_sa, "; f = ", f_sa)
println("DE: ", x_de, "; f = ", f_de)
println("PSO: ", x_pso, "; f = ", f_pso)
```

The seed makes this example reproducible in a fixed Julia environment. It does not remove the methods’ dependence on random choices, and resetting the seed before different algorithms does not make their samples or computational effort equivalent.

The default annealing run makes 18,000 proposal attempts plus the initial evaluation; out-of-bounds proposals reduce its actual evaluation count. DE and PSO each use 12,040 evaluations. These are demonstrations of the methods, not an equal-budget performance ranking. Annealing’s best point can also remain slightly displaced from the exact minimizer because it samples finitely many continuous proposals with a fixed scale.

For ACO, put four cities at the corners of a unit square. Adjacent cities are distance one apart and diagonally opposite cities are distance $\sqrt2$ apart:

```julia
D = [0.0     1.0     sqrt(2) 1.0;
     1.0     0.0     1.0     sqrt(2);
     sqrt(2) 1.0     0.0     1.0;
     1.0     sqrt(2) 1.0     0.0]

tour, L = ant_colony(D)
println("Tour: ", tour)
println("Length: ", L)
```

The perimeter tour has length 4. A tour containing the two diagonals has length $2+2\sqrt2>4$, so the perimeter is optimal. Cyclic shifts and reversal describe the same geometric tour. The returned ordering need not start at city 1, and comparing its array directly with one preferred ordering would be a poor correctness test.

## What the four methods have in common—and what they do differently

All four alternate between generating solutions and evaluating their quality. Their important differences concern the information retained and the way it influences the next candidates.

{{< wide >}}
| Method | Information retained | How the next candidate is obtained | How worse candidates are treated |
|---|---|---|---|
| Simulated annealing | Current point, temperature, best-so-far record | Random neighboring proposal | May become the current point, with temperature-dependent probability |
| Differential evolution | A population and its costs | Population differences followed by crossover | Loses its one-to-one competition with the target |
| Particle swarm | Positions, velocities, personal records, global record | A sum of inertial and attraction displacements | May be visited; records retain earlier better positions |
| Ant System | Edge pheromones and a best-tour record | Successive probabilistic choices among feasible items | Tours contribute according to quality; pheromones also evaporate |
{{< /wide >}}

The distinction between exploration and exploitation is useful, provided we connect it to these actual rules. Annealing controls uphill acceptance through temperature. DE obtains variation from population spread. PSO balances continued travel against attraction to records. ACO balances past reinforcement against heuristic information, probabilistic choices, and evaporation.

None of these mechanisms automatically preserves useful exploration forever. Annealing can freeze too quickly. DE can lose its difference vectors through population collapse. PSO can concentrate around an unhelpful record. ACO can reinforce one set of edges until alternatives become negligible. The failure modes follow from the same equations that make the methods effective.

### Comparing methods fairly

An iteration is not a common unit of work. One DE generation evaluates $N_P$ trials; one PSO generation evaluates $N_P$ particle positions; one ACO generation constructs and scores $N_A$ complete tours; one annealing move may require just one new evaluation. Report the evaluation budget, population size, and any local-search cost before comparing iteration counts.

A meaningful numerical comparison uses several independent runs. Record the best objective against evaluation count, a success criterion when a reference optimum is known, and a distribution of final results. The median describes a typical run; spread and poor outcomes show reliability. A single especially good run demonstrates possibility, not consistency.

Objective scaling also affects the methods differently. DE’s deterministic comparison is unchanged by multiplying every cost by a positive constant. PSO’s record comparisons are unchanged as well. Annealing requires the temperature scale to change with the objective. In ACO, changing tour lengths changes $Q/L$ deposits relative to the initial pheromone; an equivalent scaling requires corresponding changes in the deposition or pheromone scale. These are consequences of the formulas, not merely implementation details.

If the objective is noisy, a lucky low evaluation can become a persistent record. DE may retain an inferior candidate; PSO may repeatedly pull particles toward it; annealing’s acceptance difference may be dominated by observation error. Repeated evaluations or statistical comparisons may then be necessary. The short codes above assume deterministic evaluations so that we can study the algorithms without that additional layer.

## Returning to an inverse problem

In a geophysical inverse problem, the candidate vector might contain layer resistivities and thicknesses. The forward model predicts observations $\mathbf F(\mathbf m)$ from model parameters $\mathbf m$. One possible objective is

$$
\Phi(\mathbf m)=
\|W_d[\mathbf F(\mathbf m)-\mathbf d_{\mathrm{obs}}]\|_2^2
+\lambda\|L(\mathbf m-\mathbf m_{\mathrm{ref}})\|_2^2.
$$

The first term measures data misfit, scaled by $W_d$. The second penalizes a chosen kind of departure from a reference model; $L$ defines that departure and $\lambda\geq0$ controls its weight. The optimizer receives the resulting scalar cost.

Changing from a gradient method to a metaheuristic does not resolve nonuniqueness. Two very different models may fit the data equally well. A smaller numerical objective also need not mean a more plausible geological interpretation if the parameterization, uncertainty model, or regularization is unsuitable.

For continuous model parameters, annealing, DE, and PSO provide direct ways to propose alternative models. A discrete ACO formulation could instead build a sequence of categorical geological choices, but it would require an explicit graph and a feasible construction rule. Our travelling-salesman code is not a continuous inversion solver; the representation is part of the method.

A useful workflow can combine searches. A population method may identify several promising basins; a local derivative-based method can then refine selected candidates. Include the evaluations used by that refinement when reporting the total budget. The point of the combination is to use different information at different stages, rather than ask one search rule to do everything.

My [Geophysical Inversion Lab](https://github.com/firman-qs/geophysical-inversion-lab) includes interactive examples of differential evolution, least squares, and gradient methods. You can use its search paths and convergence plots to connect these updates with the methods developed earlier in this series. [Desktop downloads](https://github.com/firman-qs/geophysical-inversion-lab/releases) are available in the repository.

The physical and biological analogies have done their job once the updates make sense. For an actual problem, the decisive questions are mathematical: what constitutes a feasible candidate, what information is remembered, how new candidates are sampled, and what evidence supports the final answer?

**Reference:** Ke-Lin Du and M. N. S. Swamy, *Search and Optimization by Metaheuristics: Techniques and Algorithms Inspired by Nature*, Birkhäuser/Springer, 2016.
