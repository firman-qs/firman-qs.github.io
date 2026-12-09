using LinearAlgebra

# Assume A is symmetric positive definite.
function quadratic_search(A, B, X; method=:cg, tol=1e-10)
    g = A*X + B
    S = -g
    while norm(g) > tol
        lambda = -dot(g, S) / dot(S, A*S)
        X = X + lambda*S
        gnew = A*X + B
        beta = method == :cg ? dot(gnew, gnew) / dot(g, g) : 0.0
        S = -gnew + beta*S
        g = gnew
    end
    return X
end

# Strong Wolfe line search; assume a suitable step exists.
function strong_wolfe(f, grad, X, S; c1=1e-4, c2=0.4)
    phi(t) = f(X + t*S)
    slope(t) = dot(grad(X + t*S), S)
    f0, d0 = phi(0), slope(0)
    function zoom(lo, hi)
        while true
            t = (lo+hi)/2
            if phi(t) > f0+c1*t*d0 || phi(t) >= phi(lo)
                hi = t
            else
                abs(slope(t)) <= -c2*d0 && return t
                slope(t)*(hi-lo) >= 0 && (hi = lo)
                lo = t
            end
        end
    end
    previous, t = 0.0, 1.0
    while true
        if phi(t) > f0+c1*t*d0 || (previous > 0 && phi(t) >= phi(previous))
            return zoom(previous, t)
        end
        abs(slope(t)) <= -c2*d0 && return t
        slope(t) >= 0 && return zoom(t, previous)
        previous, t = t, 2t
    end
end

# Assume smooth f, an accurate gradient, and successful line searches.
function gradient_search(f, grad, X; method=:fr, tol=1e-5)
    g = grad(X)
    S = -g
    i = 1
    while norm(g) > tol
        lambda = strong_wolfe(f, grad, X, S)
        X = X + lambda*S
        gnew = grad(X)
        beta = method == :fr ? dot(gnew, gnew) / dot(g, g) : 0.0
        i % (length(X)+1) == 0 && (beta = 0.0)  # Periodic restart.
        S = -gnew + beta*S
        g = gnew
        i += 1
    end
    return X
end
