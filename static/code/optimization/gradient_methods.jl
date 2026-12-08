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
