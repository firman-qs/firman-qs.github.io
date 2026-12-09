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
