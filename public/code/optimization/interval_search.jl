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
