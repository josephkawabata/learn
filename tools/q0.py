import sympy as sp
from lib import *

# Every course needs this group, so each exercise is tagged with all of them.
# The first exercise in each category is the original g0-1 .. g0-12 item.
# Later calls add more versions of that same kind of question.
ALL = "348 365 366 468 457 450"
g = 0
CAT_FRAC = "Fractions and order of operations"
CAT_PCT = "Percent change"
CAT_EXP = "Exponents and roots"
CAT_LOG = "Logarithms and exponential equations"
CAT_QUAD = "Quadratic equations"
CAT_SYS = "Systems of two linear equations"
CAT_INEQ = "Absolute-value and linear inequalities"
CAT_FUN = "Functions (composition and inverses)"
CAT_SLOPE = "Slope and lines"
CAT_TRIG = "Unit circle and basic trig"
CAT_SERIES = "Arithmetic and geometric series"
CAT_ANN = "Present value and annuities"

# Fractions, with order of operations (powers and products before sums).
val = sp.Rational(2, 3) + sp.Rational(3, 4) * sp.Rational(2, 5) - sp.Rational(1, 2)**2
num(g, ALL, r"Evaluate $\dfrac{2}{3}+\dfrac{3}{4}\times\dfrac{2}{5}-\left(\dfrac{1}{2}\right)^{2}$, using the usual order of operations. A fraction is fine.",
    val, sol=r"Powers and products come first: $\left(\frac12\right)^2=\frac14$ and $\frac34\cdot\frac25=\frac{3}{10}$. Then $\frac23+\frac{3}{10}-\frac14=\frac{43}{60}$.",
    cat=CAT_FRAC)

# Percent change. A rise of 10% and a fall of 10% do not cancel.
start = 4000
final = start * sp.Rational(11, 10) * sp.Rational(9, 10)
pct = (final - start) / start * 100
num(g, ALL, r"A salary of $4000$ rises by $10\%$ and then falls by $10\%$. What is the percent change from the original salary? Enter a negative number if it fell.",
    pct, sol=r"After the rise the salary is $4000\times 1.1=4400$. After the fall it is $4400\times 0.9=3960$. The percent change is $100(3960-4000)/4000=-1$. Equal percent moves up and down do not cancel.",
    cat=CAT_PCT)

# Exponent rules and roots.
x = sp.symbols("x", positive=True)
simplified = sp.simplify(sp.sqrt(48) * x**5 / (sp.sqrt(3) * x**2))
expr(g, ALL, r"Simplify $\dfrac{\sqrt{48}\,x^{5}}{\sqrt{3}\,x^{2}}$ for $x>0$. Enter an expression in $x$.",
     simplified, ["x"],
     sol=r"$\sqrt{48}/\sqrt{3}=\sqrt{16}=4$ and $x^{5}/x^{2}=x^{3}$, so the product is $4x^{3}$.",
     cat=CAT_EXP)

# Logarithm rules, then exponentiate to finish the equation.
log_eq = sp.log(2 * x) - sp.log(5) - sp.log(3)
root = sp.solve(log_eq, x)[0]
num(g, ALL, r"Solve $\ln(2x)-\ln(5)=\ln(3)$. Enter $x$. A fraction is fine.",
    root, sol=r"The difference rule gives $\ln(2x/5)=\ln 3$, so $2x/5=3$ and $x=15/2$. Exponentiating both sides is the same step. The solution is positive, so both logarithms are defined.",
    cat=CAT_LOG)

# Quadratic formula. Also factors as (2x+1)(x-3).
u = sp.symbols("u")
roots = sorted(sp.solve(2 * u**2 - 5 * u - 3, u), key=float)
mat(g, ALL, r"Solve $2x^{2}-5x-3=0$. Enter the roots in increasing order as a row of two numbers. Fractions are fine.",
    sp.Matrix([[roots[0], roots[1]]]),
    sol=r"The discriminant is $25+24=49$, so $x=(5\pm 7)/4$. The roots are $-\frac12$ and $3$. It also factors as $(2x+1)(x-3)$.",
    cat=CAT_QUAD)

# Two-equation linear system.
y = sp.symbols("y")
sol = sp.solve([2 * x + 3 * y - 1, x - y - 2], [x, y])
mat(g, ALL, r"Solve $2x+3y=1$ and $x-y=2$. Enter $(x,y)$ as a column vector. Fractions are fine.",
    sp.Matrix([sol[x], sol[y]]),
    sol=r"From the second equation, $x=y+2$. Substitute: $2(y+2)+3y=1$, so $5y=-3$. Thus $y=-\frac35$ and $x=\frac75$.",
    cat=CAT_SYS)

# Absolute-value inequality, rewritten as two linear inequalities.
t = sp.symbols("t")
interval = sp.solveset(sp.Abs(2 * t - 3) <= 5, t, domain=sp.Reals)
mat(g, ALL, r"Solve $|2x-3|\le 5$ by rewriting it as two linear inequalities. Enter the lower and upper endpoints of the solution interval, in that order.",
    sp.Matrix([[interval.inf, interval.sup]]),
    sol=r"$-5\le 2x-3\le 5$. Add $3$: $-2\le 2x\le 8$. Divide by $2$: $-1\le x\le 4$.",
    cat=CAT_INEQ)

# Domain, composition, and inverse of f(g(x)) = sqrt(x+4).
inner = sp.symbols("s", nonnegative=True)
inverse = sp.solve(sp.sqrt(x + 4) - inner, x)[0].subs(inner, x)
expr(g, ALL, r"Let $f(x)=\sqrt{x}$, defined for $x\ge 0$, and $g(x)=x+4$. Find a formula for $(f\circ g)^{-1}(x)$.",
     sp.simplify(inverse), ["x"],
     sol=r"Compose first: $(f\circ g)(x)=\sqrt{x+4}$, which needs $x+4\ge 0$. Set $y=\sqrt{x+4}$ and square both sides to get $x=y^{2}-4$. The inverse formula is $x^{2}-4$.",
     cat=CAT_FUN)

# Slope, and the line through the two points.
x1, y1, x2, y2 = 1, -2, 4, 5
slope = sp.Rational(y2 - y1, x2 - x1)
num(g, ALL, r"A line passes through $(1,-2)$ and $(4,5)$. Find its slope. A fraction is fine.",
    slope, sol=r"Slope is $\dfrac{5-(-2)}{4-1}=\dfrac{7}{3}$. The line is $y+2=\dfrac{7}{3}(x-1)$.",
    cat=CAT_SLOPE)

# Unit circle, a reference triangle (SOH-CAH-TOA), and the Pythagorean identity.
num(g, ALL, r"Find $\cos\dfrac{2\pi}{3}$. Use the $\pi/3$ reference triangle with opposite $\sqrt{3}$, adjacent $1$ and hypotenuse $2$, and keep the quadrant sign.",
    sp.cos(2 * sp.pi / 3),
    sol=r"SOH-CAH-TOA on that triangle gives $\cos(\pi/3)=\frac12$. Quadrant II makes cosine negative, so $\cos(2\pi/3)=-\frac12$. Check the identity: $\left(-\frac12\right)^{2}+\left(\frac{\sqrt{3}}{2}\right)^{2}=1$.",
    cat=CAT_TRIG)

# Arithmetic series.
k = sp.symbols("k", integer=True)
series_sum = sp.summation(5 + 3 * k, (k, 0, 19))
num(g, ALL, r"Find the sum $5+8+11+\cdots+62$.",
    series_sum, sol=r"The difference is $3$, and $(62-5)/3+1=20$ terms. $S=\dfrac{20}{2}(5+62)=670$.",
    cat=CAT_SERIES)

# Geometric series as the present value of an annuity.
rate = sp.Rational(5, 100)
years = 4
payment = 500
pv = payment * (1 - (1 + rate)**(-years)) / rate
num(g, ALL, r"An annuity pays $500$ at the end of each year for $4$ years. The interest rate is $5\%$ per year. Find the present value. Give $2$ decimals.",
    pv, dp=2, show=f"{float(pv):.2f}",
    sol=r"This is a geometric series with first term $500/1.05$ and ratio $1/1.05$. The sum is $500\dfrac{1-1.05^{-4}}{0.05}\approx 1772.98$.",
    cat=CAT_ANN)


def add_fraction(a, b, c, d, e, f, p, q, how="times", sign="-"):
    """a/b ± (c/d how e/f) - (p/q)^2, with how in {times, div}."""
    left = sp.Rational(a, b)
    power = sp.Rational(p, q)**2
    if how == "times":
        mid = sp.Rational(c, d) * sp.Rational(e, f)
        mid_tex = rf"\dfrac{{{c}}}{{{d}}}\times\dfrac{{{e}}}{{{f}}}"
        mid_step = rf"\frac{{{c}}}{{{d}}}\cdot\frac{{{e}}}{{{f}}}={sp.latex(mid)}"
    else:
        mid = sp.Rational(c, d) / sp.Rational(e, f)
        mid_tex = rf"\dfrac{{{c}}}{{{d}}}\div\dfrac{{{e}}}{{{f}}}"
        mid_step = rf"\frac{{{c}}}{{{d}}}\div\frac{{{e}}}{{{f}}}={sp.latex(mid)}"
    if sign == "+":
        val = left + mid - power
        sign_tex = "+"
    else:
        val = left - mid - power
        sign_tex = "-"
    assert sp.simplify(val - (left + (mid if sign == "+" else -mid) - power)) == 0
    prompt = (rf"Evaluate $\dfrac{{{a}}}{{{b}}}{sign_tex}{mid_tex}-\left(\dfrac{{{p}}}{{{q}}}\right)^{{2}}$, "
              r"using the usual order of operations. A fraction is fine.")
    sol = (rf"Powers and products come first: $\left(\frac{{{p}}}{{{q}}}\right)^2={sp.latex(power)}$ and ${mid_step}$. "
           rf"Then the expression equals ${sp.latex(val)}$.")
    num(g, ALL, prompt, val, sol=sol, cat=CAT_FRAC)


def add_percent(amount, first, second):
    """Two successive percent changes. first and second are signed percents."""
    r1 = 1 + sp.Rational(first, 100)
    r2 = 1 + sp.Rational(second, 100)
    final_amt = amount * r1 * r2
    pct_change = (final_amt - amount) / amount * 100
    assert sp.simplify(pct_change - 100 * ((r1 * r2) - 1)) == 0
    def word(p):
        return ("rises", abs(p)) if p > 0 else ("falls", abs(p))
    w1, n1 = word(first)
    w2, n2 = word(second)
    dp = None if sp.Integer(1) == sp.Rational(pct_change).q else 2
    decimals = "" if dp is None else " Give 2 decimals."
    prompt = (rf"A salary of ${amount}$ {w1} by ${n1}\%$ and then {w2} by ${n2}\%$. "
              rf"What is the percent change from the original salary? Enter a negative number if it fell.{decimals}")
    sol = (rf"The factors are ${sp.latex(r1)}$ and ${sp.latex(r2)}$, so the salary becomes "
           rf"${amount}\times{sp.latex(r1)}\times{sp.latex(r2)}={sp.latex(final_amt)}$. "
           rf"The percent change is $100\left({sp.latex(final_amt)}-{amount}\right)/{amount}={sp.latex(pct_change)}$.")
    show = None if dp is None else f"{float(pct_change):.2f}"
    num(g, ALL, prompt, pct_change, dp=dp, show=show, sol=sol, cat=CAT_PCT)


def add_power(radical_num, radical_den, num_exp, den_exp):
    coeff = sp.simplify(sp.sqrt(radical_num) / sp.sqrt(radical_den))
    result = sp.simplify(coeff * x**(num_exp - den_exp))
    assert result.free_symbols <= {x}
    # Recompute from the written expression, not from the simplified pieces alone.
    direct = sp.simplify(sp.sqrt(radical_num) * x**num_exp / (sp.sqrt(radical_den) * x**den_exp))
    assert sp.simplify(direct - result) == 0
    def pow_tex(n):
        return "x" if n == 1 else rf"x^{{{n}}}"
    prompt = (rf"Simplify $\dfrac{{\sqrt{{{radical_num}}}\, {pow_tex(num_exp)}}}{{\sqrt{{{radical_den}}}\, {pow_tex(den_exp)}}}$ "
              r"for $x>0$. Enter an expression in $x$.")
    sol = (rf"$\sqrt{{{radical_num}}}/\sqrt{{{radical_den}}}={sp.latex(coeff)}$ and "
           rf"${pow_tex(num_exp)}/{pow_tex(den_exp)}={pow_tex(num_exp - den_exp)}$, so the product is ${sp.latex(result)}$.")
    expr(g, ALL, prompt, result, ["x"], sol=sol, cat=CAT_EXP)


def add_log_diff(a, b, c):
    """ln(a x) - ln(b) = ln(c), with a x / b = c."""
    root = sp.Rational(b * c, a)
    assert root > 0
    assert sp.simplify(sp.log(a * root) - sp.log(b) - sp.log(c)) == 0
    ax = "x" if a == 1 else f"{a}x"
    prompt = rf"Solve $\ln({ax})-\ln({b})=\ln({c})$. Enter $x$. A fraction is fine."
    sol = (rf"The difference rule gives $\ln({ax}/{b})=\ln {c}$, so ${ax}/{b}={c}$ and $x={sp.latex(root)}$. "
           r"Exponentiating both sides is the same step.")
    num(g, ALL, prompt, root, sol=sol, cat=CAT_LOG)


def add_log_sum(a, b, c):
    """ln(a x) + ln(b) = ln(c) ⇒ a b x = c."""
    root = sp.Rational(c, a * b)
    assert root > 0
    assert sp.simplify(sp.log(a * root) + sp.log(b) - sp.log(c)) == 0
    ax = "x" if a == 1 else f"{a}x"
    prompt = rf"Solve $\ln({ax})+\ln({b})=\ln({c})$. Enter $x$. A fraction is fine."
    sol = (rf"The sum rule gives $\ln({a * b}x)=\ln {c}$, so ${a * b}x={c}$ and $x={sp.latex(root)}$.")
    num(g, ALL, prompt, root, sol=sol, cat=CAT_LOG)


def add_quadratic(poly):
    found = sorted(sp.solve(poly, u), key=float)
    assert len(found) == 2
    for r in found:
        assert sp.simplify(poly.subs(u, r)) == 0
    A = sp.Poly(poly, u).coeffs()
    disc = sp.discriminant(poly, u)
    pretty = sp.latex(poly).replace("u", "x") + "=0"
    prompt = rf"Solve ${pretty}$. Enter the roots in increasing order as a row of two numbers. Fractions are fine."
    sol = (rf"The discriminant is ${sp.latex(disc)}$. "
           rf"The roots are ${sp.latex(found[0])}$ and ${sp.latex(found[1])}$.")
    mat(g, ALL, prompt, sp.Matrix([[found[0], found[1]]]), sol=sol, cat=CAT_QUAD)
    assert len(A) == 3


def add_system(a1, b1, c1, a2, b2, c2):
    xx, yy = sp.symbols("xx yy")
    found = sp.solve([a1 * xx + b1 * yy - c1, a2 * xx + b2 * yy - c2], [xx, yy])
    assert found[xx] * a1 + found[yy] * b1 == c1
    assert found[xx] * a2 + found[yy] * b2 == c2
    def term(coef, var):
        if coef == 1:
            return var
        if coef == -1:
            return "-" + var
        return f"{coef}{var}"
    def eq(a, b, c):
        left = term(a, "x")
        if b < 0:
            left += term(b, "y")
        else:
            left += "+" + term(b, "y")
        return left + f"={c}"
    prompt = (rf"Solve ${eq(a1, b1, c1)}$ and ${eq(a2, b2, c2)}$. "
              r"Enter $(x,y)$ as a column vector. Fractions are fine.")
    sol = (rf"Solving the system gives $x={sp.latex(found[xx])}$ and $y={sp.latex(found[yy])}$. "
           rf"Both original equations hold at that point.")
    mat(g, ALL, prompt, sp.Matrix([found[xx], found[yy]]), sol=sol, cat=CAT_SYS)


def add_inequality(a, b, c):
    iv = sp.solveset(sp.Abs(a * t + b) <= c, t, domain=sp.Reals)
    lo, hi = sp.simplify(iv.inf), sp.simplify(iv.sup)
    assert lo.is_finite and hi.is_finite and lo < hi
    assert sp.Abs(a * lo + b) == c and sp.Abs(a * hi + b) == c
    inside = (lo + hi) / 2
    assert sp.Abs(a * inside + b) <= c
    expr_tex = sp.latex(a * t + b).replace("t", "x")
    prompt = (rf"Solve $|{expr_tex}|\le {c}$ by rewriting it as two linear inequalities. "
              r"Enter the lower and upper endpoints of the solution interval, in that order.")
    sol = (rf"$-{c}\le {expr_tex}\le {c}$. "
           rf"Solving those linear inequalities gives ${sp.latex(lo)}\le x\le {sp.latex(hi)}$.")
    mat(g, ALL, prompt, sp.Matrix([[lo, hi]]), sol=sol, cat=CAT_INEQ)


def add_inverse(scale, shift):
    """f(x)=sqrt(x), g(x)=scale*x+shift. Inverse of the composition is (x^2-shift)/scale."""
    formula = sp.simplify((x**2 - shift) / scale)
    composed = sp.simplify(sp.sqrt(scale * formula + shift))
    assert composed == x
    scale_tex = "" if scale == 1 else (f"{scale}" if scale > 0 else f"({scale})")
    if scale == 1:
        g_tex = "x" if shift >= 0 else f"x{shift}"
        g_tex = "x+" + str(shift) if shift > 0 else ("x" if shift == 0 else "x" + str(shift))
    else:
        g_tex = scale_tex + "x" + (f"+{shift}" if shift > 0 else (str(shift) if shift < 0 else ""))
    prompt = (rf"Let $f(x)=\sqrt{{x}}$, defined for $x\ge 0$, and $g(x)={g_tex}$. "
              r"Find a formula for $(f\circ g)^{-1}(x)$.")
    inside = sp.latex(scale * x + shift)
    sol = (rf"Compose first: $(f\circ g)(x)=\sqrt{{{inside}}}$, which needs ${inside}\ge 0$. "
           rf"Set $y=\sqrt{{{inside}}}$ and square both sides. The inverse formula is ${sp.latex(formula)}$.")
    expr(g, ALL, prompt, formula, ["x"], sol=sol, cat=CAT_FUN)


def add_slope(px1, py1, px2, py2):
    assert px1 != px2
    value = sp.Rational(py2 - py1, px2 - px1)
    prompt = (rf"A line passes through $({px1},{py1})$ and $({px2},{py2})$. Find its slope. A fraction is fine.")
    sol = (rf"Slope is $\dfrac{{{py2}-({py1})}}{{{px2}-({px1})}}={sp.latex(value)}$.")
    num(g, ALL, prompt, value, sol=sol, cat=CAT_SLOPE)


def add_trig(fn, numer, denom, ref, opp, adj, hyp, quadrant, sign_note):
    angle = numer * sp.pi / denom
    value = sp.simplify(getattr(sp, fn)(angle))
    # Identity: sin^2 + cos^2 = 1 at this angle.
    assert sp.simplify(sp.sin(angle)**2 + sp.cos(angle)**2 - 1) == 0
    name = rf"\{fn}\dfrac{{{numer}\pi}}{{{denom}}}"
    prompt = (rf"Find ${name}$. Use the ${ref}$ reference triangle with opposite ${opp}$, adjacent ${adj}$ and hypotenuse ${hyp}$, "
              r"and keep the quadrant sign.")
    ratio = rf"\{fn}({ref})"
    sol = (rf"SOH-CAH-TOA on that triangle gives the reference value. {sign_note} "
           rf"So ${name}={sp.latex(value)}$. "
           rf"Check the identity: $\sin^2+\cos^2=1$ at this angle.")
    num(g, ALL, prompt, value, sol=sol, cat=CAT_TRIG)


def add_series(first, diff, last):
    n = (last - first) // diff + 1
    assert n > 1 and (last - first) % diff == 0
    total = sp.Integer(n) * (first + last) / 2
    kk = sp.symbols("kk", integer=True)
    assert sp.summation(first + diff * kk, (kk, 0, n - 1)) == total
    if diff > 0:
        prompt = rf"Find the sum ${first}+{first + diff}+{first + 2 * diff}+\cdots+{last}$."
    else:
        prompt = rf"Find the sum ${first}+{first + diff}+{first + 2 * diff}+\cdots+{last}$."
    sol = (rf"The difference is ${diff}$, and $({last}-{first})/{diff}+1={n}$ terms. "
           rf"$S=\dfrac{{{n}}}{{2}}({first}+{last})={sp.latex(total)}$.")
    num(g, ALL, prompt, total, sol=sol, cat=CAT_SERIES)


def add_annuity(pay, n_years, rate_percent):
    r = sp.Rational(rate_percent, 100)
    value = pay * (1 - (1 + r)**(-n_years)) / r
    first_term = pay / (1 + r)
    ratio = 1 / (1 + r)
    geometric = first_term * (1 - ratio**n_years) / (1 - ratio)
    assert sp.simplify(value - geometric) == 0
    shown = f"{float(value):.2f}"
    growth = f"{1 + rate_percent/100:g}"
    rate_dec = f"{rate_percent/100:g}"
    prompt = (rf"An annuity pays ${pay}$ at the end of each year for ${n_years}$ years. "
              rf"The interest rate is ${rate_percent}\%$ per year. Find the present value. Give $2$ decimals.")
    sol = (rf"This is a geometric series with first term ${pay}/{growth}$ and ratio $1/{growth}$. "
           rf"The sum is ${pay}\dfrac{{1-{growth}^{{-{n_years}}}}}{{{rate_dec}}}\approx {shown}$.")
    num(g, ALL, prompt, value, dp=2, show=shown, sol=sol, cat=CAT_ANN)


# Five more of each kind. The originals above stay g0-1 through g0-12.
add_fraction(3, 4, 2, 5, 1, 2, 1, 3, "times", "-")
add_fraction(5, 6, 3, 4, 2, 3, 1, 2, "div", "-")
add_fraction(7, 8, 1, 2, 3, 5, 2, 3, "times", "+")
add_fraction(4, 5, 2, 3, 5, 6, 1, 4, "div", "+")
add_fraction(1, 3, 5, 6, 3, 10, 3, 2, "times", "-")

add_percent(250, 20, -20)
add_percent(800, -15, 15)
add_percent(1500, 8, 5)
add_percent(60, -25, 40)
add_percent(2000, 25, -20)

add_power(18, 2, 4, 1)
add_power(50, 2, 6, 2)
add_power(12, 3, 3, 7)
add_power(12, 75, 6, 2)
add_power(32, 2, 2, 5)

add_log_diff(3, 4, 2)
add_log_diff(5, 2, 6)
add_log_diff(4, 3, 8)
add_log_diff(1, 6, 3)
add_log_sum(2, 4, 40)

add_quadratic(sp.expand((2 * u - 1) * (u + 4)))
add_quadratic(sp.expand((u - 3) * (u + 5)))
add_quadratic(sp.expand((3 * u + 2) * (u - 2)))
add_quadratic(sp.expand((u + 1) * (2 * u + 3)))
add_quadratic(sp.expand((2 * u - 3) * (u - 4)))

add_system(1, 1, -1, 2, -1, 7)       # x=2, y=-3
add_system(3, 1, -1, 1, 1, 3)        # x=-2, y=5
add_system(1, -2, 2, 2, 1, 9)        # x=4, y=1
add_system(2, 2, 2, 1, -1, 2)        # x=3/2, y=-1/2
add_system(1, -1, -1, 2, 1, -8)      # x=-3, y=-2

add_inequality(1, -2, 5)
add_inequality(3, 6, 9)
add_inequality(2, 1, 7)
add_inequality(4, -8, 4)
add_inequality(-2, 4, 6)

add_inverse(1, 1)
add_inverse(1, 9)
add_inverse(1, -2)
add_inverse(2, 0)
add_inverse(3, 3)

add_slope(0, 2, 3, 8)
add_slope(5, 1, 1, 9)
add_slope(-2, -4, 4, 5)
add_slope(2, 3, 7, 3)
add_slope(8, -2, 2, 1)

add_trig("sin", 2, 3, r"\pi/3", r"\sqrt{3}", "1", "2", "II",
         r"Quadrant II makes sine positive, so the reference value $\sqrt{3}/2$ keeps its sign.")
add_trig("cos", 3, 4, r"\pi/4", "1", "1", r"\sqrt{2}", "II",
         r"Quadrant II makes cosine negative, so $\cos(\pi/4)=\sqrt{2}/2$ becomes negative.")
add_trig("sin", 5, 6, r"\pi/6", "1", r"\sqrt{3}", "2", "II",
         r"Quadrant II makes sine positive, so $\sin(\pi/6)=1/2$ keeps its sign.")
add_trig("cos", 5, 6, r"\pi/6", "1", r"\sqrt{3}", "2", "II",
         r"Quadrant II makes cosine negative, so $\cos(\pi/6)=\sqrt{3}/2$ becomes negative.")
add_trig("sin", 4, 3, r"\pi/3", r"\sqrt{3}", "1", "2", "III",
         r"Quadrant III makes sine negative, so $\sin(\pi/3)=\sqrt{3}/2$ becomes negative.")

add_series(3, 4, 43)
add_series(2, 5, 47)
add_series(10, 6, 70)
add_series(20, -3, 2)
add_series(1, 3, 100)

add_annuity(200, 5, 4)
add_annuity(1000, 3, 6)
add_annuity(750, 6, 8)
add_annuity(100, 10, 5)
add_annuity(400, 7, 3)


def _check_bank():
    hs = [q for q in QUESTIONS if q["g"] == 0]
    order = [CAT_FRAC, CAT_PCT, CAT_EXP, CAT_LOG, CAT_QUAD, CAT_SYS, CAT_INEQ, CAT_FUN, CAT_SLOPE, CAT_TRIG, CAT_SERIES, CAT_ANN]
    by_cat = {name: [] for name in order}
    for q in hs:
        assert q["cat"] in by_cat, q["id"]
        assert q["tags"] == ["348", "365", "366", "468", "457", "450"]
        by_cat[q["cat"]].append(q)
    originals = ["g0-1", "g0-2", "g0-3", "g0-4", "g0-5", "g0-6", "g0-7", "g0-8", "g0-9", "g0-10", "g0-11", "g0-12"]
    for name, oid in zip(order, originals):
        assert len(by_cat[name]) >= 5, (name, len(by_cat[name]))
        assert by_cat[name][0]["id"] == oid
    assert hs[0]["answer"] == float(sp.Rational(43, 60))
    assert hs[1]["answer"] == -1.0
    assert hs[2]["answer"] == "4*x^3"
    assert hs[3]["answer"] == 7.5
    assert hs[4]["answer"] == [[-0.5, 3.0]]
    assert abs(hs[5]["answer"][0][0] - 1.4) < 1e-12 and abs(hs[5]["answer"][1][0] + 0.6) < 1e-12
    assert hs[6]["answer"] == [[-1.0, 4.0]]
    assert hs[7]["answer"] == "x^2 - 4"
    assert abs(hs[8]["answer"] - float(sp.Rational(7, 3))) < 1e-12
    assert hs[9]["answer"] == -0.5
    assert hs[10]["answer"] == 670.0
    assert abs(hs[11]["answer"] - float(pv)) < 1e-9
    ids = [q["id"] for q in hs]
    assert ids[:12] == originals
    assert len(ids) == len(set(ids))


_check_bank()
