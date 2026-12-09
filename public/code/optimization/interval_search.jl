# Assume a < b and a strictly unimodal objective on [a, b].
function golden_search(f, a, b; tol=1e-6)
    r = (sqrt(5) - 1) / 2
    x1, x2 = b - r*(b-a), a + r*(b-a)
    f1, f2 = f(x1), f(x2)
    while b - a > tol
        if f1 <= f2
            b = x2
            b - a <= tol && break
            x2, f2 = x1, f1
            x1 = b - r*(b-a)
            f1 = f(x1)
        else
            a = x1
            b - a <= tol && break
            x1, f1 = x2, f2
            x2 = a + r*(b-a)
            f2 = f(x2)
        end
    end
    return a, b
end

# n is the total evaluation budget; F[k+1] stores F_k.
function fibonacci_search(f, a, b, n; perturb_fraction=1e-6)
    F = ones(Int, n+1)          # F_0 = F_1 = 1
    for k in 2:n
        F[k+1] = F[k] + F[k-1]
    end
    L0 = b-a
    L(j) = F[n-j+1] / F[n+1] * L0
    x1, x2 = b-L(1), a+L(1)
    f1, f2 = f(x1), f(x2)
    c, fc = x1, f1
    for j in 1:n-2
        if f1 <= f2
            b = x2
            c, fc = x1, f1
            j == n-2 && break
            x2, f2 = x1, f1
            x1 = b-L(j+1)
            f1 = f(x1)
        else
            a = x1
            c, fc = x2, f2
            j == n-2 && break
            x1, f1 = x2, f2
            x2 = a+L(j+1)
            f2 = f(x2)
        end
    end
    epsilon = perturb_fraction * L(n-1)
    if fc <= f(c + epsilon)
        b = c + epsilon
    else
        a = c
    end
    return a, b
end
