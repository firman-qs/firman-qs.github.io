# Damped Newton iteration. The oracle returns (f, first derivative,
# second derivative); the derivatives may be numerical approximations.
function damped_newton(f, oracle, x0; gtol=1e-8, maxiter=100,
                       maxbacktrack=50, c1=1e-4)
    gtol > 0 && maxiter >= 0 || error("Invalid stopping parameters")
    maxbacktrack >= 0 && 0 < c1 < 1 || error("Invalid line-search parameters")
    x = Float64(x0)
    isfinite(x) || error("Need a finite starting point")
    for k in 0:maxiter
        fx, g, curvature = oracle(x)
        all(isfinite, (fx, g, curvature)) || error("Nonfinite model data")
        # This teaching implementation requires positive local curvature.
        curvature > 0 || error("Nonpositive curvature; choose another start or model")
        abs(g) <= gtol && return (; x, fx, iterations=k,
                                  converged=true, reason=:small_gradient)
        k == maxiter && return (; x, fx, iterations=k,
                                converged=false, reason=:iteration_limit)
        p = -g / curvature
        isfinite(p) && g*p < 0 || error("No usable descent direction")
        alpha = 1.0
        accepted = false
        trial = x
        for _ in 0:maxbacktrack
            trial = x + alpha*p
            trial == x && return (; x, fx, iterations=k,
                                   converged=false, reason=:stagnation)
            ft = f(trial)
            if isfinite(ft) && ft <= fx + c1*alpha*g*p
                accepted = true
                break
            end
            alpha /= 2
        end
        accepted || return (; x, fx, iterations=k,
                             converged=false, reason=:line_search_failed)
        x = trial
    end
end

function newton_search(f, df, d2f, x0; kwargs...)
    oracle(x) = (f(x), df(x), d2f(x))
    damped_newton(f, oracle, x0; kwargs...)
end

# One-dimensional finite-difference quasi-Newton method.
function fd_newton_search(f, x0;
                          hrel=eps(Float64)^(1/4), kwargs...)
    hrel > 0 && isfinite(hrel) || error("Need a finite positive hrel")
    function oracle(x)
        h = hrel * max(1.0, abs(x))
        x-h < x < x+h || error("Difference points are not distinguishable")
        fm, fx, fp = f(x-h), f(x), f(x+h)
        g = (fp-fm) / (2h)
        curvature = (fp-2fx+fm) / h^2
        return fx, g, curvature
    end
    damped_newton(f, oracle, x0; kwargs...)
end
