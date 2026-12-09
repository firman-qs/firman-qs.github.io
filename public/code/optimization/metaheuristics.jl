using Random

# Symmetric Gaussian proposals; proposals outside the box are rejected.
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

# DE/rand/1/bin, with all donors taken from the old generation.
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

# Inertia-weight PSO; personal and global records survive worse moves.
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

# Ant System for a complete, symmetric distance matrix.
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
