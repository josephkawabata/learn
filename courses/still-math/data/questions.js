window.STILLMATH = {
 "groups": [
  {
   "id": 0,
   "title": "High school fundamentals",
   "core": [
    "Fraction and percent arithmetic, including percent change",
    "Order of operations",
    "Exponent rules and roots",
    "Logarithm rules and solving exponential equations",
    "Factoring and the quadratic formula",
    "Linear systems of two equations",
    "Linear and absolute-value inequalities",
    "Functions: domain, composition and inverses",
    "Slope and the equation of a line",
    "Unit-circle values, SOH-CAH-TOA, and $\\sin^2\\theta+\\cos^2\\theta=1$",
    "Arithmetic and geometric series, including annuity sums"
   ],
   "forget": "Synthetic division, conic-section forms, and memorizing obscure trig identities."
  },
  {
   "id": 1,
   "title": "Calculus and Taylor expansions",
   "core": [
    "Derivatives and basic integrals: polynomials, $e^x$, $\\ln x$, $1/x$",
    "Chain, product and quotient rules",
    "First and second order Taylor expansions",
    "Partial derivatives, gradients and Hessians, such as for $(y-X\\beta)'(y-X\\beta)$",
    "The delta method",
    "Reading log and semi-log coefficients"
   ],
   "forget": "Trig substitution, long partial fractions, repeated integration by parts."
  },
  {
   "id": 2,
   "title": "Linear algebra",
   "core": [
    "Multiply and invert $2\\times2$ and $3\\times3$ matrices; trace and determinant",
    "Transpose and inverse rules",
    "Symmetric, idempotent and positive definite matrices",
    "Projection matrices $P=X(X'X)^{-1}X'$ and $M=I-P$",
    "Derivatives of $a'x$ and $x'Ax$",
    "Basic eigenvalues (ridge, AR roots) and the Kronecker product"
   ],
   "forget": "Big hand row reductions and $4\\times4$ cofactor expansions."
  },
  {
   "id": 3,
   "title": "Probability",
   "core": [
    "$E$, $\\mathrm{Var}$ and $\\mathrm{Cov}$ of linear combinations",
    "Conditional expectation and iterated expectations",
    "Normal, lognormal, $\\chi^2$, $t$ and $F$ distributions",
    "The law of large numbers and the central limit theorem"
   ],
   "forget": "Combinatorics puzzles and long MGF calculations."
  },
  {
   "id": 4,
   "title": "Estimation and likelihood",
   "core": [
    "Derive a maximum likelihood estimator",
    "Fisher information and asymptotic variance",
    "Bias, variance and MSE",
    "Method of moments",
    "The delta method"
   ],
   "forget": "Long sufficiency proofs."
  },
  {
   "id": 5,
   "title": "Hypothesis testing and intervals",
   "core": [
    "$t$ tests, confidence intervals and $p$-values",
    "$F$ tests of joint restrictions",
    "The Wald, LR and LM tests",
    "One-way ANOVA"
   ],
   "forget": "Memorized critical value tables and power derivations."
  },
  {
   "id": 6,
   "title": "Matrix regression",
   "core": [
    "Derive $\\hat\\beta=(X'X)^{-1}X'y$",
    "$\\mathrm{Var}(\\hat\\beta\\mid X)=\\sigma^2(X'X)^{-1}$, $s^2$, unbiasedness and $R^2$",
    "Restricted least squares",
    "Frisch–Waugh–Lovell",
    "GLS and WLS",
    "Robust standard errors"
   ],
   "forget": "Long Gauss–Markov proofs and memorized heteroskedasticity test formulas."
  },
  {
   "id": 7,
   "title": "Endogeneity, IV and systems",
   "core": [
    "IV and 2SLS",
    "Attenuation bias from measurement error",
    "The order condition",
    "Reduced form and structural form"
   ],
   "forget": "Long SUR and 3SLS algebra."
  },
  {
   "id": 8,
   "title": "Panel data and limited dependent variables",
   "core": [
    "The fixed-effects within transformation",
    "Probit and logit likelihoods",
    "Marginal effects",
    "The limits of the linear probability model",
    "The ridge and lasso objectives"
   ],
   "forget": "Random-effects derivations and ML algorithm details beyond the ridge and lasso objective."
  },
  {
   "id": 9,
   "title": "Time series",
   "core": [
    "Log returns and weak stationarity",
    "The ACF of AR(1) and MA(1); stationarity and invertibility roots",
    "Random walks and unit roots; trend-stationary vs difference-stationary",
    "Simple forecasts and GARCH(1,1)",
    "The variance ratio and the idea of cointegration"
   ],
   "forget": "Spectral derivations and seasonal ARIMA notation."
  },
  {
   "id": 10,
   "title": "Numerical methods",
   "core": [
    "Absolute, relative, round-off and truncation error; big-O order",
    "Bisection, Newton and secant steps",
    "Gaussian elimination and LU on $3\\times3$ systems",
    "Interpolation and least squares fitting",
    "The trapezoid and Simpson rules",
    "Euler and RK4 steps"
   ],
   "forget": "Orthogonal polynomial recursions, Gaussian quadrature tables, Adams tables and PDE stencils."
  },
  {
   "id": 11,
   "title": "Optimization",
   "core": [
    "Set the gradient to zero",
    "Check the Hessian",
    "Take a Newton optimization step"
   ],
   "forget": "Line search and quasi-Newton variants."
  }
 ],
 "questions": [
  {
   "id": "g1-1",
   "g": 1,
   "tags": [
    "348",
    "365",
    "366",
    "450"
   ],
   "type": "expr",
   "prompt": "Find $\\dfrac{d}{dx}\\big[x^2\\ln x\\big]$.",
   "answer": "2*x*log(x) + x",
   "vars": [
    "x"
   ],
   "dom": [
    0.6,
    2.4
   ],
   "show": "2 x \\log{\\left(x \\right)} + x",
   "sol": "Product rule: $2x\\ln x + x^2\\cdot\\frac1x$."
  },
  {
   "id": "g1-2",
   "g": 1,
   "tags": [
    "348",
    "450"
   ],
   "type": "num",
   "prompt": "Evaluate $\\displaystyle\\int_1^{e}\\left(2x+\\frac1x\\right)dx$. Give an exact value or 3 decimals.",
   "answer": 7.38905609893065,
   "tol": 0.001,
   "show": "e^{2} \\approx 7.389",
   "sol": "Antiderivative $x^2+\\ln x$, evaluated from $1$ to $e$."
  },
  {
   "id": "g1-3",
   "g": 1,
   "tags": [
    "348",
    "468",
    "457",
    "450"
   ],
   "type": "expr",
   "prompt": "Write the second order Taylor expansion of $\\ln(1+x)$ around $x=0$ as a polynomial in $x$.",
   "answer": "-x^2/2 + x",
   "vars": [
    "x"
   ],
   "dom": [
    -0.9,
    1.5
   ],
   "show": "- \\frac{x^{2}}{2} + x",
   "sol": "$f(0)=0$, $f'(0)=1$, $f''(0)=-1$."
  },
  {
   "id": "g1-4",
   "g": 1,
   "tags": [
    "348",
    "365",
    "366"
   ],
   "type": "mat",
   "prompt": "Let $f(x,y)=x^2y+e^{xy}$. Find the gradient $\\nabla f(1,1)$ as a column vector. Entries may use $e$, for example <code>2+e</code>.",
   "rows": 2,
   "cols": 1,
   "answer": [
    [
     4.7182818284590455
    ],
    [
     3.718281828459045
    ]
   ],
   "tol": 0.0001,
   "labels": null,
   "show": "\\begin{bmatrix}4.7183\\\\3.7183\\end{bmatrix}",
   "sol": "$f_x=2xy+ye^{xy}$, $f_y=x^2+xe^{xy}$."
  },
  {
   "id": "g1-5",
   "g": 1,
   "tags": [
    "348",
    "366"
   ],
   "type": "mat",
   "prompt": "For the same $f(x,y)=x^2y+e^{xy}$, find the Hessian at $(1,0)$.",
   "rows": 2,
   "cols": 2,
   "answer": [
    [
     0.0,
     3.0
    ],
    [
     3.0,
     1.0
    ]
   ],
   "tol": 1e-06,
   "labels": null,
   "show": "\\begin{bmatrix}0&3\\\\3&1\\end{bmatrix}",
   "sol": "$f_{xx}=2y+y^2e^{xy}$, $f_{xy}=2x+e^{xy}+xye^{xy}$, $f_{yy}=x^2e^{xy}$."
  },
  {
   "id": "g1-6",
   "g": 1,
   "tags": [
    "365",
    "366"
   ],
   "type": "num",
   "prompt": "Let $S(b)=\\sum_{i=1}^{3}(y_i-bx_i)^2$ with $x=(1,2,3)$ and $y=(2,3,7)$. Find $S'(1)$.",
   "answer": -30.0,
   "tol": 2.9999999999999997e-05,
   "show": "-30",
   "sol": "$S'(b)=-2\\sum x_i(y_i-bx_i)$. This is the one-parameter version of $-2X'(y-X\\beta)$."
  },
  {
   "id": "g1-7",
   "g": 1,
   "tags": [
    "365",
    "366",
    "450"
   ],
   "type": "num",
   "prompt": "An estimator has mean $4$ and variance $0.25$. Use the delta method to approximate $\\mathrm{Var}(\\sqrt{\\hat\\theta})$. Give 5 decimals.",
   "answer": 0.015625,
   "tol": 1e-05,
   "show": "\\frac{1}{64} \\approx 0.01562",
   "sol": "$\\mathrm{Var}(g(\\hat\\theta))\\approx g'(\\theta)^2\\,\\mathrm{Var}(\\hat\\theta)$ with $g'(4)=\\frac14$."
  },
  {
   "id": "g1-8",
   "g": 1,
   "tags": [
    "365",
    "366"
   ],
   "type": "num",
   "prompt": "In $\\ln(\\text{wage})=1.5+0.08\\,\\text{educ}+u$, one more year of education changes the wage by exactly what percent? Give 2 decimals.",
   "answer": 8.328706767495863,
   "tol": 0.01,
   "show": "8.33",
   "sol": "Exact change: $100(e^{0.08}-1)$. The approximation $100\\times0.08$ is close but not exact."
  },
  {
   "id": "g1-9",
   "g": 1,
   "tags": [
    "365",
    "450"
   ],
   "type": "num",
   "prompt": "Evaluate $\\displaystyle\\int_0^\\infty x e^{-2x}\\,dx$.",
   "answer": 0.25,
   "tol": 1e-06,
   "show": "\\frac{1}{4}",
   "sol": "One integration by parts: $\\int_0^\\infty x e^{-\\lambda x}dx=1/\\lambda^2$."
  },
  {
   "id": "g2-1",
   "g": 2,
   "tags": [
    "348",
    "365",
    "366"
   ],
   "type": "mat",
   "prompt": "Find $A^{-1}$ for $A=\\begin{bmatrix}4&3\\\\2&2\\end{bmatrix}$. Fractions like <code>-3/2</code> are fine.",
   "rows": 2,
   "cols": 2,
   "answer": [
    [
     1.0,
     -1.5
    ],
    [
     -1.0,
     2.0
    ]
   ],
   "tol": 1e-06,
   "labels": null,
   "show": "\\begin{bmatrix}1&- \\frac{3}{2}\\\\-1&2\\end{bmatrix}",
   "sol": "$\\frac{1}{ad-bc}\\begin{bmatrix}d&-b\\\\-c&a\\end{bmatrix}$ with $\\det A=2$."
  },
  {
   "id": "g2-2",
   "g": 2,
   "tags": [
    "365",
    "366"
   ],
   "type": "num",
   "prompt": "A regression has $n=50$ observations and $k=4$ regressors (including the constant). Find $\\operatorname{tr}(M)$ where $M=I-X(X'X)^{-1}X'$.",
   "answer": 46.0,
   "tol": 4.6e-05,
   "show": "46",
   "sol": "$\\operatorname{tr}(P)=k$ so $\\operatorname{tr}(M)=n-k$."
  },
  {
   "id": "g2-3",
   "g": 2,
   "tags": [
    "365",
    "366"
   ],
   "type": "mat",
   "prompt": "Let $X=\\begin{bmatrix}1\\\\2\\end{bmatrix}$ (one regressor, $n=2$). Find $P=X(X'X)^{-1}X'$. Fractions are fine.",
   "rows": 2,
   "cols": 2,
   "answer": [
    [
     0.2,
     0.4
    ],
    [
     0.4,
     0.8
    ]
   ],
   "tol": 1e-06,
   "labels": null,
   "show": "\\begin{bmatrix}\\frac{1}{5}&\\frac{2}{5}\\\\\\frac{2}{5}&\\frac{4}{5}\\end{bmatrix}",
   "sol": "$X'X=5$, so $P=\\frac15XX'$."
  },
  {
   "id": "g2-4",
   "g": 2,
   "tags": [
    "365",
    "366",
    "450"
   ],
   "type": "mat",
   "prompt": "Let $A=\\begin{bmatrix}2&1\\\\1&3\\end{bmatrix}$. Find the gradient $\\dfrac{\\partial\\,(x'Ax)}{\\partial x}$ at $x=(1,2)'$ as a column vector.",
   "rows": 2,
   "cols": 1,
   "answer": [
    [
     8.0
    ],
    [
     14.0
    ]
   ],
   "tol": 1e-06,
   "labels": null,
   "show": "\\begin{bmatrix}8\\\\14\\end{bmatrix}",
   "sol": "$\\partial(x'Ax)/\\partial x=(A+A')x=2Ax$ for symmetric $A$."
  },
  {
   "id": "g2-5",
   "g": 2,
   "tags": [
    "365",
    "366"
   ],
   "type": "mat",
   "prompt": "For $X'X=\\begin{bmatrix}5&2\\\\2&2\\end{bmatrix}$ and ridge parameter $\\lambda=0.5$, find the two eigenvalues of $X'X+\\lambda I$. Enter them in increasing order.",
   "rows": 1,
   "cols": 2,
   "answer": [
    [
     1.5,
     6.5
    ]
   ],
   "tol": 1e-06,
   "labels": null,
   "show": "\\begin{bmatrix}\\frac{3}{2}&\\frac{13}{2}\\end{bmatrix}",
   "sol": "Eigenvalues of $X'X$ are $1$ and $6$. Adding $\\lambda I$ adds $\\lambda$ to each."
  },
  {
   "id": "g2-6",
   "g": 2,
   "tags": [
    "468",
    "457"
   ],
   "type": "num",
   "prompt": "The AR(2) model $y_t=0.5y_{t-1}+0.3y_{t-2}+\\varepsilon_t$ has companion matrix $\\begin{bmatrix}0.5&0.3\\\\1&0\\end{bmatrix}$. Find its larger eigenvalue to 4 decimals.",
   "answer": 0.8520797289396148,
   "tol": 0.0001,
   "show": "\\frac{1}{4} + \\frac{\\sqrt{145}}{20} \\approx 0.8521",
   "sol": "$\\lambda^2-0.5\\lambda-0.3=0$."
  },
  {
   "id": "g2-7",
   "g": 2,
   "tags": [
    "366"
   ],
   "type": "mat",
   "prompt": "Find the Kronecker product $A\\otimes b$ for $A=\\begin{bmatrix}1&2\\\\0&1\\end{bmatrix}$ and $b=\\begin{bmatrix}1\\\\2\\end{bmatrix}$ (a $4\\times2$ matrix).",
   "rows": 4,
   "cols": 2,
   "answer": [
    [
     1.0,
     2.0
    ],
    [
     2.0,
     4.0
    ],
    [
     0.0,
     1.0
    ],
    [
     0.0,
     2.0
    ]
   ],
   "tol": 1e-06,
   "labels": null,
   "show": "\\begin{bmatrix}1&2\\\\2&4\\\\0&1\\\\0&2\\end{bmatrix}",
   "sol": "Each entry $a_{ij}$ is replaced by the block $a_{ij}b$."
  },
  {
   "id": "g2-8",
   "g": 2,
   "tags": [
    "365",
    "366"
   ],
   "type": "choice",
   "prompt": "A symmetric idempotent matrix $M$ (such as a projection matrix) has which possible eigenvalues?",
   "options": [
    "Only $0$ and $1$",
    "Only $0$ and $-1$",
    "Any value in $[-1,1]$",
    "Only $1$"
   ],
   "answer": 0,
   "show": "Only $0$ and $1$",
   "sol": "If $Mv=\\lambda v$ then $\\lambda v=M^2v=\\lambda^2v$, so $\\lambda\\in\\{0,1\\}$."
  },
  {
   "id": "g2-9",
   "g": 2,
   "tags": [
    "365",
    "366"
   ],
   "type": "choice",
   "prompt": "For which $c$ is $\\begin{bmatrix}2&c\\\\c&2\\end{bmatrix}$ positive definite?",
   "options": [
    "$|c|<4$",
    "$|c|<2$",
    "$c<2$",
    "$c>0$"
   ],
   "answer": 1,
   "show": "$|c|<2$",
   "sol": "Positive definite needs $2>0$ and $\\det=4-c^2>0$."
  },
  {
   "id": "g3-1",
   "g": 3,
   "tags": [
    "365",
    "366",
    "450"
   ],
   "type": "num",
   "prompt": "$\\mathrm{Var}(X)=4$, $\\mathrm{Var}(Y)=9$ and $\\mathrm{Cov}(X,Y)=1$. Find $\\mathrm{Var}(2X-3Y)$.",
   "answer": 85.0,
   "tol": 8.499999999999999e-05,
   "show": "85",
   "sol": "$a^2\\mathrm{Var}X+b^2\\mathrm{Var}Y+2ab\\,\\mathrm{Cov}$ with $a=2$, $b=-3$."
  },
  {
   "id": "g3-2",
   "g": 3,
   "tags": [
    "365",
    "366",
    "450"
   ],
   "type": "num",
   "prompt": "$X$ and $Y$ have $\\mathrm{Var}(X)=1$, $\\mathrm{Var}(Y)=4$ and $\\mathrm{Cov}(X,Y)=0.5$. Find $\\mathrm{Cov}(X+Y,\\,X-Y)$.",
   "answer": -3.0,
   "tol": 3e-06,
   "show": "-3",
   "sol": "$\\mathrm{Var}X-\\mathrm{Var}Y$; the cross terms cancel."
  },
  {
   "id": "g3-3",
   "g": 3,
   "tags": [
    "365",
    "366",
    "450"
   ],
   "type": "num",
   "prompt": "$E[Y\\mid X]=2+3X$ and $E[X]=1$. Find $E[Y]$.",
   "answer": 5.0,
   "tol": 4.9999999999999996e-06,
   "show": "5",
   "sol": "Law of iterated expectations."
  },
  {
   "id": "g3-4",
   "g": 3,
   "tags": [
    "365",
    "366",
    "450"
   ],
   "type": "num",
   "prompt": "$E[Y\\mid X]=2+3X$, $\\mathrm{Var}(Y\\mid X)=4$ and $\\mathrm{Var}(X)=2$. Find $\\mathrm{Var}(Y)$.",
   "answer": 22.0,
   "tol": 2.2e-05,
   "show": "22",
   "sol": "$\\mathrm{Var}(Y)=E[\\mathrm{Var}(Y\\mid X)]+\\mathrm{Var}(E[Y\\mid X])=4+9\\cdot2$."
  },
  {
   "id": "g3-5",
   "g": 3,
   "tags": [
    "468",
    "457"
   ],
   "type": "num",
   "prompt": "If $\\ln X\\sim N(0.1,\\,0.04)$ (variance $0.04$), find $E[X]$ to 4 decimals.",
   "answer": 1.1274968515793757,
   "tol": 0.0001,
   "show": "1.1275",
   "sol": "$E[X]=\\exp(\\mu+\\sigma^2/2)$."
  },
  {
   "id": "g3-6",
   "g": 3,
   "tags": [
    "365",
    "450"
   ],
   "type": "num",
   "prompt": "$Z_1,\\dots,Z_5$ are iid $N(0,1)$. Find $\\mathrm{Var}\\left(\\sum_{i=1}^5Z_i^2\\right)$.",
   "answer": 10.0,
   "tol": 9.999999999999999e-06,
   "show": "10",
   "sol": "The sum is $\\chi^2_5$ and $\\mathrm{Var}(\\chi^2_k)=2k$."
  },
  {
   "id": "g3-7",
   "g": 3,
   "tags": [
    "365",
    "366",
    "450"
   ],
   "type": "num",
   "prompt": "$X_1,\\dots,X_{100}$ are iid with mean $10$ and standard deviation $2$. Use the CLT to approximate $P(\\bar X>10.4)$. Give 4 decimals.",
   "answer": 0.022750131948179098,
   "tol": 0.0001,
   "show": "0.0228",
   "sol": "$\\bar X\\approx N(10,\\,0.2^2)$, so $z=2$."
  },
  {
   "id": "g3-8",
   "g": 3,
   "tags": [
    "365",
    "450"
   ],
   "type": "num",
   "prompt": "$X\\sim N(5,\\,4)$ (variance $4$). Find $P(3<X<7)$ to 4 decimals.",
   "answer": 0.6826894921370859,
   "tol": 0.0001,
   "show": "0.6827",
   "sol": "That is $P(|Z|<1)$."
  },
  {
   "id": "g3-9",
   "g": 3,
   "tags": [
    "365",
    "366",
    "450"
   ],
   "type": "choice",
   "prompt": "Which statement about $F$ and $t$ distributions is correct?",
   "options": [
    "If $T\\sim t_n$ then $T^2\\sim F_{1,n}$",
    "If $T\\sim t_n$ then $T^2\\sim\\chi^2_n$",
    "$F_{1,n}$ is the square root of $t_n$",
    "$t_n$ has thinner tails than $N(0,1)$"
   ],
   "answer": 0,
   "show": "If $T\\sim t_n$ then $T^2\\sim F_{1,n}$",
   "sol": "$T=Z/\\sqrt{V/n}$, so $T^2=Z^2/(V/n)=\\chi^2_1/(\\chi^2_n/n)$."
  },
  {
   "id": "g4-1",
   "g": 4,
   "tags": [
    "365",
    "450"
   ],
   "type": "expr",
   "prompt": "$y_1,\\dots,y_n$ are iid exponential with density $\\lambda e^{-\\lambda y}$. Let $S=\\sum y_i$. Find the MLE $\\hat\\lambda$ in terms of $n$ and $S$.",
   "answer": "n/S",
   "vars": [
    "n",
    "S"
   ],
   "dom": [
    1,
    5
   ],
   "show": "\\frac{n}{S}",
   "sol": "$\\ell=n\\ln\\lambda-\\lambda S$, $\\ell'=n/\\lambda-S=0$."
  },
  {
   "id": "g4-2",
   "g": 4,
   "tags": [
    "450"
   ],
   "type": "num",
   "prompt": "$y_1,\\dots,y_n$ are iid $N(0,\\sigma^2)$ with known mean $0$. With $n=10$ and $\\sum y_i^2=35$, find the MLE of $\\sigma^2$.",
   "answer": 3.5,
   "tol": 3.5e-06,
   "show": "\\frac{7}{2}",
   "sol": "$\\hat\\sigma^2=\\frac1n\\sum y_i^2$."
  },
  {
   "id": "g4-3",
   "g": 4,
   "tags": [
    "365",
    "450"
   ],
   "type": "num",
   "prompt": "One Bernoulli($p$) observation has Fisher information $I(p)=\\dfrac{1}{p(1-p)}$. For $n=50$ observations at $p=0.2$, find the total information $nI(p)$.",
   "answer": 312.5,
   "tol": 0.0003125,
   "show": "\\frac{625}{2}",
   "sol": "$50/(0.2\\times0.8)$."
  },
  {
   "id": "g4-4",
   "g": 4,
   "tags": [
    "365",
    "450"
   ],
   "type": "num",
   "prompt": "For the same setup ($n=50$, $p=0.2$), find the asymptotic variance of $\\hat p$.",
   "answer": 0.0032,
   "tol": 0.0001,
   "show": "\\frac{2}{625} \\approx 0.0032",
   "sol": "$\\mathrm{Var}(\\hat p)\\approx[nI(p)]^{-1}=p(1-p)/n$."
  },
  {
   "id": "g4-5",
   "g": 4,
   "tags": [
    "365",
    "450"
   ],
   "type": "num",
   "prompt": "$y_i$ iid $N(\\mu,\\sigma^2)$ with $\\sigma^2=4$ and $n=10$. The MLE $\\hat\\sigma^2=\\frac1n\\sum(y_i-\\bar y)^2$ has $\\mathrm{Var}(\\hat\\sigma^2)=\\dfrac{2(n-1)\\sigma^4}{n^2}$. Find its MSE.",
   "answer": 3.04,
   "tol": 0.0001,
   "show": "3.0400",
   "sol": "Bias is $-\\sigma^2/n=-0.4$. MSE $=\\mathrm{Var}+\\mathrm{bias}^2=2.88+0.16$."
  },
  {
   "id": "g4-6",
   "g": 4,
   "tags": [
    "450"
   ],
   "type": "mat",
   "prompt": "Method of moments for Gamma($\\alpha$, rate $\\beta$), where $E[Y]=\\alpha/\\beta$ and $\\mathrm{Var}(Y)=\\alpha/\\beta^2$. The sample mean is $6$ and the sample variance is $12$. Enter $(\\hat\\alpha,\\ \\hat\\beta)$.",
   "rows": 1,
   "cols": 2,
   "answer": [
    [
     3.0,
     0.5
    ]
   ],
   "tol": 1e-06,
   "labels": null,
   "show": "\\begin{bmatrix}3.0&0.5\\end{bmatrix}",
   "sol": "$\\beta=\\text{mean}/\\text{var}$, $\\alpha=\\text{mean}^2/\\text{var}$."
  },
  {
   "id": "g4-7",
   "g": 4,
   "tags": [
    "365",
    "450"
   ],
   "type": "num",
   "prompt": "$\\hat\\lambda$ is the exponential MLE with $\\mathrm{Var}(\\hat\\lambda)\\approx\\lambda^2/n$. Use the delta method to find the approximate variance of $1/\\hat\\lambda$ when $\\lambda=2$ and $n=25$.",
   "answer": 0.01,
   "tol": 0.0001,
   "show": "\\frac{1}{100} \\approx 0.0100",
   "sol": "$g(\\lambda)=1/\\lambda$, $g'^2=\\lambda^{-4}$; so $\\lambda^{-4}\\cdot\\lambda^2/n=1/(n\\lambda^2)$."
  },
  {
   "id": "g4-8",
   "g": 4,
   "tags": [
    "450"
   ],
   "type": "num",
   "prompt": "The MLE of $\\sigma^2$ is $3.5$. What is the MLE of $\\sigma$? Give 4 decimals.",
   "answer": 1.8708286933869707,
   "tol": 0.0001,
   "show": "1.8708",
   "sol": "Invariance of the MLE."
  },
  {
   "id": "g4-9",
   "g": 4,
   "tags": [
    "366",
    "450"
   ],
   "type": "choice",
   "prompt": "Which statement about the MLE under standard regularity conditions is correct?",
   "options": [
    "Its variance is always smaller than any other estimator's",
    "It needs the data to be normal",
    "It is asymptotically normal with variance equal to the inverse Fisher information",
    "It is always unbiased in finite samples"
   ],
   "answer": 2,
   "show": "It is asymptotically normal with variance equal to the inverse Fisher information",
   "sol": "Asymptotic normality and efficiency are large-sample results."
  },
  {
   "id": "g5-1",
   "g": 5,
   "tags": [
    "365",
    "366"
   ],
   "type": "num",
   "prompt": "$\\hat\\beta=0.8$ with standard error $0.25$. Find the $t$ statistic for $H_0:\\beta=0.3$.",
   "answer": 2.0,
   "tol": 2e-06,
   "show": "2",
   "sol": "$t=(\\hat\\beta-\\beta_0)/\\mathrm{se}$."
  },
  {
   "id": "g5-2",
   "g": 5,
   "tags": [
    "365",
    "366",
    "450"
   ],
   "type": "mat",
   "prompt": "$\\hat\\beta=1.2$ with standard error $0.4$ and a large sample. Give the 95% confidence interval as (lower, upper), using $1.96$. Enter 3 decimals.",
   "rows": 1,
   "cols": 2,
   "answer": [
    [
     0.4159999999999999,
     1.984
    ]
   ],
   "tol": 0.001,
   "labels": null,
   "show": "\\begin{bmatrix}0.416&1.984\\end{bmatrix}",
   "sol": "$\\hat\\beta\\pm1.96\\,\\mathrm{se}$."
  },
  {
   "id": "g5-3",
   "g": 5,
   "tags": [
    "365",
    "366",
    "450"
   ],
   "type": "num",
   "prompt": "A model with $k=5$ parameters is fitted to $n=53$ observations. The unrestricted RSS is $100$. Imposing $q=2$ restrictions raises the RSS to $120$. Find the $F$ statistic to 3 decimals.",
   "answer": 4.8,
   "tol": 0.001,
   "show": "4.800",
   "sol": "$F=\\dfrac{(RSS_r-RSS_u)/q}{RSS_u/(n-k)}$."
  },
  {
   "id": "g5-4",
   "g": 5,
   "tags": [
    "365",
    "366",
    "468"
   ],
   "type": "num",
   "prompt": "A two-sided $z$ test gives $z=2.0$. Find the $p$-value to 4 decimals.",
   "answer": 0.04550026389635842,
   "tol": 0.0001,
   "show": "0.0455",
   "sol": "$2\\,[1-\\Phi(2)]$."
  },
  {
   "id": "g5-5",
   "g": 5,
   "tags": [
    "366",
    "468",
    "450"
   ],
   "type": "num",
   "prompt": "$\\hat\\beta=0.5$ with estimated variance $0.04$. Find the Wald statistic for $H_0:\\beta=0$.",
   "answer": 6.25,
   "tol": 6.2499999999999995e-06,
   "show": "6.25",
   "sol": "$W=(\\hat\\beta-\\beta_0)^2/\\widehat{\\mathrm{Var}}(\\hat\\beta)$, which is $\\chi^2_1$ under $H_0$."
  },
  {
   "id": "g5-6",
   "g": 5,
   "tags": [
    "366",
    "468",
    "450"
   ],
   "type": "num",
   "prompt": "The maximized log-likelihood is $-120.3$ unrestricted and $-123.1$ with one restriction. Find the $p$-value of the LR test to 4 decimals.",
   "answer": 0.017960477526078853,
   "tol": 0.0001,
   "show": "0.0180",
   "sol": "$LR=2(\\ell_u-\\ell_r)=5.6\\sim\\chi^2_1$."
  },
  {
   "id": "g5-7",
   "g": 5,
   "tags": [
    "450"
   ],
   "type": "num",
   "prompt": "One-way ANOVA with 3 groups of 4 observations. The group means are $5,\\ 7,\\ 9$ and the within-group sum of squares is $36$. Find $F$.",
   "answer": 4.0,
   "tol": 4e-06,
   "show": "4",
   "sol": "$SSB=4(4+0+4)=32$ with $2$ df; $SSW=36$ with $9$ df."
  },
  {
   "id": "g5-8",
   "g": 5,
   "tags": [
    "366",
    "468",
    "450"
   ],
   "type": "choice",
   "prompt": "Which test needs only the restricted model to be estimated?",
   "options": [
    "All three tests need both models",
    "The Wald test",
    "The LM (score) test",
    "The LR test"
   ],
   "answer": 2,
   "show": "The LM (score) test",
   "sol": "LM evaluates the score of the unrestricted likelihood at the restricted estimate."
  },
  {
   "id": "g5-9",
   "g": 5,
   "tags": [
    "365",
    "366",
    "450"
   ],
   "type": "choice",
   "prompt": "What does a $p$-value of $0.03$ mean?",
   "options": [
    "The estimate is wrong $3\\%$ of the time",
    "If $H_0$ were true, a statistic at least this extreme would occur with probability $0.03$",
    "$H_0$ is true with probability $0.03$",
    "The effect is real with probability $0.97$"
   ],
   "answer": 1,
   "show": "If $H_0$ were true, a statistic at least this extreme would occur with probability $0.03$",
   "sol": "A $p$-value is computed assuming $H_0$."
  },
  {
   "id": "g6-1",
   "g": 6,
   "tags": [
    "365",
    "366"
   ],
   "type": "mat",
   "prompt": "Data: $x=(0,1,2,3)$ and $y=(1,3,4,8)$. Fit $y=\\beta_0+\\beta_1x+u$ by OLS. Enter $(\\hat\\beta_0,\\ \\hat\\beta_1)'$ as a column. Decimals are fine.",
   "rows": 2,
   "cols": 1,
   "answer": [
    [
     0.6999999999999985
    ],
    [
     2.2000000000000006
    ]
   ],
   "tol": 0.001,
   "labels": null,
   "show": "\\begin{bmatrix}0.700\\\\2.200\\end{bmatrix}",
   "sol": "$\\hat\\beta=(X'X)^{-1}X'y$. Slope $=S_{xy}/S_{xx}=11/5$."
  },
  {
   "id": "g6-2",
   "g": 6,
   "tags": [
    "365",
    "366"
   ],
   "type": "num",
   "prompt": "For the same data ($x=(0,1,2,3)$, $y=(1,3,4,8)$), find $s^2=\\mathrm{RSS}/(n-k)$.",
   "answer": 0.9000000000000002,
   "tol": 0.001,
   "show": "0.900",
   "sol": "RSS $=1.8$ and $n-k=2$."
  },
  {
   "id": "g6-3",
   "g": 6,
   "tags": [
    "365",
    "366"
   ],
   "type": "num",
   "prompt": "For the same data find $R^2$ to 4 decimals.",
   "answer": 0.9307692307692308,
   "tol": 0.0001,
   "show": "0.9308",
   "sol": "$R^2=1-RSS/TSS$ with $TSS=26$."
  },
  {
   "id": "g6-4",
   "g": 6,
   "tags": [
    "365",
    "366"
   ],
   "type": "mat",
   "prompt": "$X'X=\\begin{bmatrix}4&6\\\\6&14\\end{bmatrix}$ and $\\sigma^2=2$. Find $\\mathrm{Var}(\\hat\\beta\\mid X)$. Decimals are fine.",
   "rows": 2,
   "cols": 2,
   "answer": [
    [
     1.4,
     -0.6
    ],
    [
     -0.6,
     0.4
    ]
   ],
   "tol": 0.001,
   "labels": null,
   "show": "\\begin{bmatrix}\\frac{7}{5}&- \\frac{3}{5}\\\\- \\frac{3}{5}&\\frac{2}{5}\\end{bmatrix}",
   "sol": "$\\sigma^2(X'X)^{-1}$ with $\\det(X'X)=20$."
  },
  {
   "id": "g6-5",
   "g": 6,
   "tags": [
    "365",
    "366"
   ],
   "type": "mat",
   "prompt": "Unrestricted $\\hat\\beta=(2,3)'$, $X'X=\\begin{bmatrix}1&0\\\\0&4\\end{bmatrix}$. Impose $\\beta_1+\\beta_2=4$ (that is $R=[1\\ 1]$, $r=4$). Find the restricted estimate $\\hat\\beta_R$ as a column. Decimals are fine.",
   "rows": 2,
   "cols": 1,
   "answer": [
    [
     1.2
    ],
    [
     2.8
    ]
   ],
   "tol": 0.001,
   "labels": null,
   "show": "\\begin{bmatrix}\\frac{6}{5}\\\\\\frac{14}{5}\\end{bmatrix}",
   "sol": "$\\hat\\beta_R=\\hat\\beta-(X'X)^{-1}R'[R(X'X)^{-1}R']^{-1}(R\\hat\\beta-r)$. The result satisfies $R\\hat\\beta_R=r$."
  },
  {
   "id": "g6-6",
   "g": 6,
   "tags": [
    "365",
    "366"
   ],
   "type": "num",
   "prompt": "A regression of $y=(1,2,9)$ on a constant and $x=(1,2,6)$. Use Frisch–Waugh–Lovell: regress demeaned $y$ on demeaned $x$. Find the slope to 4 decimals.",
   "answer": 1.6428571428571428,
   "tol": 0.0001,
   "show": "1.6429",
   "sol": "Demeaned $x=(-2,-1,3)$, $y=(-3,-2,5)$; slope $=23/14$."
  },
  {
   "id": "g6-7",
   "g": 6,
   "tags": [
    "366"
   ],
   "type": "num",
   "prompt": "The model is $y_i=\\beta x_i+\\varepsilon_i$ with $\\mathrm{Var}(\\varepsilon_i)=\\sigma^2x_i^2$. With $x=(1,2,4)$ and $y=(3,5,10)$, find the WLS (GLS) estimate of $\\beta$ to 4 decimals.",
   "answer": 2.6666666666666665,
   "tol": 0.0001,
   "show": "2.6667",
   "sol": "Divide by $x_i$: $y_i/x_i=\\beta+\\varepsilon_i/x_i$ has constant variance. So $\\hat\\beta$ is the mean of $y_i/x_i$."
  },
  {
   "id": "g6-8",
   "g": 6,
   "tags": [
    "365",
    "366",
    "468"
   ],
   "type": "num",
   "prompt": "Regression through the origin with $x=(1,2,3)$ and OLS residuals $e=(0.5,-1,0.5)$. Find the heteroskedasticity-robust (HC0) variance estimate of $\\hat\\beta$ to 5 decimals.",
   "answer": 0.03316326530612245,
   "tol": 1e-05,
   "show": "0.03316",
   "sol": "$\\widehat{\\mathrm{Var}}=\\dfrac{\\sum x_i^2e_i^2}{(\\sum x_i^2)^2}=6.5/196$."
  },
  {
   "id": "g6-9",
   "g": 6,
   "tags": [
    "365",
    "366"
   ],
   "type": "choice",
   "prompt": "Which assumption is needed for $\\hat\\beta_{OLS}$ to be unbiased?",
   "options": [
    "$\\varepsilon$ is normal",
    "$\\mathrm{Var}(\\varepsilon\\mid X)$ is constant",
    "$E[\\varepsilon\\mid X]=0$",
    "$\\mathrm{Cov}(\\varepsilon_i,\\varepsilon_j)=0$ for $i\\ne j$"
   ],
   "answer": 2,
   "show": "$E[\\varepsilon\\mid X]=0$",
   "sol": "$E[\\hat\\beta\\mid X]=\\beta+(X'X)^{-1}X'E[\\varepsilon\\mid X]$. Normality and homoskedasticity are not needed for unbiasedness."
  },
  {
   "id": "g6-10",
   "g": 6,
   "tags": [
    "365",
    "366"
   ],
   "type": "choice",
   "prompt": "Why does $s^2$ divide the RSS by $n-k$?",
   "options": [
    "Because it makes $R^2$ larger",
    "Because $\\hat\\beta$ has $k$ unknown entries, so it must be replaced by $k$ variances",
    "Because $n-k$ is always smaller than $n$",
    "Because $E[\\mathrm{RSS}]=\\sigma^2\\operatorname{tr}(M)=\\sigma^2(n-k)$"
   ],
   "answer": 3,
   "show": "Because $E[\\mathrm{RSS}]=\\sigma^2\\operatorname{tr}(M)=\\sigma^2(n-k)$",
   "sol": "$\\mathrm{RSS}=\\varepsilon'M\\varepsilon$, so $E[\\mathrm{RSS}]=\\sigma^2\\operatorname{tr}M$."
  },
  {
   "id": "g7-1",
   "g": 7,
   "tags": [
    "366"
   ],
   "type": "num",
   "prompt": "$\\mathrm{Cov}(z,y)=0.6$ and $\\mathrm{Cov}(z,x)=0.2$. Find the simple IV estimate of the slope.",
   "answer": 2.9999999999999996,
   "tol": 2.9999999999999992e-06,
   "show": "3",
   "sol": "$\\hat\\beta_{IV}=\\mathrm{Cov}(z,y)/\\mathrm{Cov}(z,x)$."
  },
  {
   "id": "g7-2",
   "g": 7,
   "tags": [
    "366"
   ],
   "type": "num",
   "prompt": "A binary instrument $z$. Mean $y$ is $10$ when $z=0$ and $12$ when $z=1$. Mean $x$ is $1$ when $z=0$ and $1.5$ when $z=1$. Find the Wald (IV) estimate.",
   "answer": 4.0,
   "tol": 4e-06,
   "show": "4",
   "sol": "Reduced form difference divided by first stage difference."
  },
  {
   "id": "g7-3",
   "g": 7,
   "tags": [
    "365",
    "366"
   ],
   "type": "num",
   "prompt": "The true regressor has variance $4$. It is measured with independent error of variance $1$. If the true slope is $2$, find $\\operatorname{plim}\\hat\\beta_{OLS}$ using the mismeasured regressor.",
   "answer": 1.6,
   "tol": 1.6e-06,
   "show": "1.6",
   "sol": "Attenuation factor $\\sigma^2_{x^*}/(\\sigma^2_{x^*}+\\sigma^2_w)=0.8$."
  },
  {
   "id": "g7-4",
   "g": 7,
   "tags": [
    "366"
   ],
   "type": "num",
   "prompt": "In $y=\\beta x+u$, $\\beta=1$, $\\mathrm{Cov}(x,u)=0.3$ and $\\mathrm{Var}(x)=1.5$. Find $\\operatorname{plim}\\hat\\beta_{OLS}$.",
   "answer": 1.2,
   "tol": 1.2e-06,
   "show": "1.2",
   "sol": "$\\operatorname{plim}\\hat\\beta=\\beta+\\mathrm{Cov}(x,u)/\\mathrm{Var}(x)$."
  },
  {
   "id": "g7-5",
   "g": 7,
   "tags": [
    "366"
   ],
   "type": "num",
   "prompt": "A structural equation has 2 endogenous regressors and 1 included exogenous variable. The system has 4 exogenous variables in total. By how many instruments is it overidentified? (Excluded exogenous minus included endogenous.)",
   "answer": 1.0,
   "tol": 1e-06,
   "show": "1",
   "sol": "Excluded exogenous $=4-1=3$; endogenous regressors $=2$."
  },
  {
   "id": "g7-6",
   "g": 7,
   "tags": [
    "366"
   ],
   "type": "num",
   "prompt": "Demand: $q=10-2p+u$. Supply: $q=1+p+v$. $u$ and $v$ have mean $0$. Find the expected equilibrium price $E[p]$ from the reduced form.",
   "answer": 3.0,
   "tol": 3e-06,
   "show": "3",
   "sol": "Set demand $=$ supply: $p=(9+u-v)/3$."
  },
  {
   "id": "g7-7",
   "g": 7,
   "tags": [
    "366"
   ],
   "type": "num",
   "prompt": "Same system, with $\\mathrm{Var}(u)=3$ and $u$, $v$ independent. Find $\\mathrm{Cov}(p,u)$. A nonzero value is why OLS on the demand equation is inconsistent.",
   "answer": 1.0,
   "tol": 1e-06,
   "show": "1",
   "sol": "$p=3+(u-v)/3$, so $\\mathrm{Cov}(p,u)=\\mathrm{Var}(u)/3$."
  },
  {
   "id": "g7-8",
   "g": 7,
   "tags": [
    "366"
   ],
   "type": "choice",
   "prompt": "A valid instrument $z$ for endogenous $x$ must satisfy:",
   "options": [
    "$\\mathrm{Cov}(z,x)\\neq0$ and $\\mathrm{Cov}(z,u)\\neq0$",
    "$\\mathrm{Cov}(z,x)=0$ and $\\mathrm{Cov}(z,u)\\neq0$",
    "$\\mathrm{Cov}(z,y)=0$",
    "$\\mathrm{Cov}(z,x)\\neq0$ and $\\mathrm{Cov}(z,u)=0$"
   ],
   "answer": 3,
   "show": "$\\mathrm{Cov}(z,x)\\neq0$ and $\\mathrm{Cov}(z,u)=0$",
   "sol": "Relevance and exogeneity."
  },
  {
   "id": "g8-1",
   "g": 8,
   "tags": [
    "366"
   ],
   "type": "num",
   "prompt": "Two people, three periods each. Person 1: $x=(1,2,3)$, $y=(2,3,7)$. Person 2: $x=(4,5,9)$, $y=(1,4,6)$. Find the fixed-effects slope to 4 decimals.",
   "answer": 1.0625,
   "tol": 0.0001,
   "show": "1.0625",
   "sol": "Demean within each person, then pool and regress $\\ddot y$ on $\\ddot x$."
  },
  {
   "id": "g8-2",
   "g": 8,
   "tags": [
    "366"
   ],
   "type": "num",
   "prompt": "A logit has $P(y=1\\mid x)=\\Lambda(0.5+0.8x)$ where $\\Lambda(z)=1/(1+e^{-z})$. Find $P(y=1\\mid x=1)$ to 4 decimals.",
   "answer": 0.7858349830425586,
   "tol": 0.0001,
   "show": "0.7858",
   "sol": "$\\Lambda(1.3)$."
  },
  {
   "id": "g8-3",
   "g": 8,
   "tags": [
    "366"
   ],
   "type": "num",
   "prompt": "Three observations with $y=(1,0,1)$ and fitted probabilities $p=(0.8,0.3,0.6)$. Find the log-likelihood $\\sum[y\\ln p+(1-y)\\ln(1-p)]$ to 4 decimals.",
   "answer": -1.0906441190189329,
   "tol": 0.0001,
   "show": "-1.0906",
   "sol": "$\\ln0.8+\\ln0.7+\\ln0.6$."
  },
  {
   "id": "g8-4",
   "g": 8,
   "tags": [
    "366"
   ],
   "type": "num",
   "prompt": "Logit coefficient on $x$ is $0.8$ and the fitted probability is $p=0.7858$ at the point of interest. Find the marginal effect $\\beta\\,p(1-p)$ to 4 decimals.",
   "answer": 0.134654688,
   "tol": 0.0001,
   "show": "0.1347",
   "sol": "For a logit, $\\partial P/\\partial x=\\beta\\,\\Lambda(z)(1-\\Lambda(z))$."
  },
  {
   "id": "g8-5",
   "g": 8,
   "tags": [
    "366"
   ],
   "type": "num",
   "prompt": "A probit has index $x'\\beta=0.4$ and coefficient $\\beta_x=0.5$. Find the marginal effect $\\phi(x'\\beta)\\,\\beta_x$ to 4 decimals.",
   "answer": 0.18413507015166167,
   "tol": 0.0001,
   "show": "0.1841",
   "sol": "$\\partial P/\\partial x=\\phi(x'\\beta)\\beta_x$."
  },
  {
   "id": "g8-6",
   "g": 8,
   "tags": [
    "366"
   ],
   "type": "choice",
   "prompt": "A key limit of the linear probability model is:",
   "options": [
    "It needs normal errors",
    "It always has $R^2=1$",
    "Fitted probabilities can lie outside $[0,1]$, and the errors are heteroskedastic by construction",
    "It cannot be estimated by OLS"
   ],
   "answer": 2,
   "show": "Fitted probabilities can lie outside $[0,1]$, and the errors are heteroskedastic by construction",
   "sol": "$\\mathrm{Var}(u\\mid x)=p(x)(1-p(x))$ varies with $x$."
  },
  {
   "id": "g8-7",
   "g": 8,
   "tags": [
    "366"
   ],
   "type": "num",
   "prompt": "Ridge in one variable: minimize $\\sum(y-\\beta x)^2+\\lambda\\beta^2$. With $\\sum x^2=10$, $\\sum xy=15$ and $\\lambda=5$, find $\\hat\\beta_{ridge}$.",
   "answer": 1.0,
   "tol": 1e-06,
   "show": "1",
   "sol": "$\\hat\\beta=\\dfrac{\\sum xy}{\\sum x^2+\\lambda}$."
  },
  {
   "id": "g8-8",
   "g": 8,
   "tags": [
    "366"
   ],
   "type": "choice",
   "prompt": "Which is the lasso objective?",
   "options": [
    "$\\sum(y_i-x_i'\\beta)^2-\\lambda\\sum_j|\\beta_j|$",
    "$\\sum(y_i-x_i'\\beta)^2+\\lambda\\sum_j|\\beta_j|$",
    "$\\sum|y_i-x_i'\\beta|+\\lambda\\sum_j\\beta_j^2$",
    "$\\sum(y_i-x_i'\\beta)^2+\\lambda\\sum_j\\beta_j^2$"
   ],
   "answer": 1,
   "show": "$\\sum(y_i-x_i'\\beta)^2+\\lambda\\sum_j|\\beta_j|$",
   "sol": "Lasso uses an $\\ell_1$ penalty. Ridge uses $\\ell_2$."
  },
  {
   "id": "g8-9",
   "g": 8,
   "tags": [
    "366"
   ],
   "type": "choice",
   "prompt": "Why can the fixed-effects estimator not estimate the coefficient of a time-invariant regressor?",
   "options": [
    "It has too few degrees of freedom",
    "The within transformation turns it into zero",
    "It is perfectly correlated with the error",
    "FE always drops the last regressor"
   ],
   "answer": 1,
   "show": "The within transformation turns it into zero",
   "sol": "$z_i-\\bar z_i=0$."
  },
  {
   "id": "g9-1",
   "g": 9,
   "tags": [
    "468",
    "457"
   ],
   "type": "num",
   "prompt": "A price rises from $100$ to $105$. Find the log return $\\ln(P_1/P_0)$ to 5 decimals.",
   "answer": 0.04879016416943204,
   "tol": 1e-05,
   "show": "0.04879",
   "sol": "Simple return is $5\\%$. The log return is slightly smaller."
  },
  {
   "id": "g9-2",
   "g": 9,
   "tags": [
    "468",
    "457"
   ],
   "type": "num",
   "prompt": "A stationary AR(1) $y_t=0.6\\,y_{t-1}+\\varepsilon_t$. Find the autocorrelation $\\rho(3)$.",
   "answer": 0.21599999999999997,
   "tol": 0.0001,
   "show": "0.2160",
   "sol": "$\\rho(h)=\\phi^h$."
  },
  {
   "id": "g9-3",
   "g": 9,
   "tags": [
    "468",
    "457"
   ],
   "type": "num",
   "prompt": "MA(1): $y_t=\\varepsilon_t+0.5\\,\\varepsilon_{t-1}$. Find $\\rho(1)$.",
   "answer": 0.4,
   "tol": 0.0001,
   "show": "0.4000",
   "sol": "$\\rho(1)=\\theta/(1+\\theta^2)$ and $\\rho(h)=0$ for $h\\ge2$."
  },
  {
   "id": "g9-4",
   "g": 9,
   "tags": [
    "468",
    "457"
   ],
   "type": "choice",
   "prompt": "Which AR(2) model $y_t=\\phi_1y_{t-1}+\\phi_2y_{t-2}+\\varepsilon_t$ is stationary?",
   "options": [
    "$\\phi_1=0.7,\\ \\phi_2=0.4$",
    "$\\phi_1=-0.5,\\ \\phi_2=-1.2$",
    "$\\phi_1=0.5,\\ \\phi_2=0.3$",
    "$\\phi_1=1,\\ \\phi_2=0$"
   ],
   "answer": 2,
   "show": "$\\phi_1=0.5,\\ \\phi_2=0.3$",
   "sol": "Stationarity: $\\phi_1+\\phi_2<1$, $\\phi_2-\\phi_1<1$ and $|\\phi_2|<1$."
  },
  {
   "id": "g9-5",
   "g": 9,
   "tags": [
    "468",
    "457"
   ],
   "type": "num",
   "prompt": "A random walk $y_t=y_{t-1}+\\varepsilon_t$ with $y_0=0$ and $\\mathrm{Var}(\\varepsilon_t)=0.04$. Find $\\mathrm{Var}(y_{25})$.",
   "answer": 1.0,
   "tol": 1e-06,
   "show": "1",
   "sol": "$\\mathrm{Var}(y_t)=t\\sigma^2$. It grows without bound."
  },
  {
   "id": "g9-6",
   "g": 9,
   "tags": [
    "468",
    "457"
   ],
   "type": "num",
   "prompt": "$y_t=2+0.6\\,y_{t-1}+\\varepsilon_t$ and $y_T=6$. Find the 2-step-ahead forecast $\\hat y_{T+2|T}$ to 4 decimals.",
   "answer": 5.359999999999999,
   "tol": 0.0001,
   "show": "5.3600",
   "sol": "$\\hat y_{T+1}=5.6$, $\\hat y_{T+2}=2+0.6(5.6)$. The long-run mean is $c/(1-\\phi)=5$."
  },
  {
   "id": "g9-7",
   "g": 9,
   "tags": [
    "468",
    "457"
   ],
   "type": "num",
   "prompt": "GARCH(1,1): $\\sigma^2_{t+1}=\\omega+\\alpha\\varepsilon_t^2+\\beta\\sigma_t^2$ with $\\omega=0.1$, $\\alpha=0.1$, $\\beta=0.8$, $\\varepsilon_t=2$ and $\\sigma^2_t=1.5$. Find $\\sigma^2_{t+1}$.",
   "answer": 1.7000000000000002,
   "tol": 0.0001,
   "show": "1.7000",
   "sol": "$0.1+0.1(4)+0.8(1.5)$."
  },
  {
   "id": "g9-8",
   "g": 9,
   "tags": [
    "468"
   ],
   "type": "num",
   "prompt": "For the same GARCH(1,1) ($\\omega=0.1$, $\\alpha=0.1$, $\\beta=0.8$), find the unconditional variance $\\omega/(1-\\alpha-\\beta)$.",
   "answer": 1.0000000000000002,
   "tol": 0.0001,
   "show": "1.0000",
   "sol": "Needs $\\alpha+\\beta<1$."
  },
  {
   "id": "g9-9",
   "g": 9,
   "tags": [
    "468"
   ],
   "type": "num",
   "prompt": "Stationary returns have first-order autocorrelation $\\rho_1=0.15$ and negligible higher-order autocorrelation. Find the variance ratio $VR(2)=\\mathrm{Var}(r_t+r_{t-1})/(2\\mathrm{Var}(r_t))$.",
   "answer": 1.15,
   "tol": 0.0001,
   "show": "1.1500",
   "sol": "$VR(2)=1+\\rho_1$. $VR=1$ under a random walk."
  },
  {
   "id": "g9-10",
   "g": 9,
   "tags": [
    "468",
    "457"
   ],
   "type": "choice",
   "prompt": "A series is difference-stationary (has a unit root). A one-time shock $\\varepsilon_t$ has what long-run effect on $y$?",
   "options": [
    "The effect doubles each period",
    "The effect dies out geometrically",
    "The effect is permanent",
    "The effect is zero because the mean is fixed"
   ],
   "answer": 2,
   "show": "The effect is permanent",
   "sol": "$y_t=y_0+\\sum\\varepsilon_s$ so shocks accumulate. A trend-stationary series returns to its trend."
  },
  {
   "id": "g9-11",
   "g": 9,
   "tags": [
    "468"
   ],
   "type": "choice",
   "prompt": "Two series $x_t,y_t$ are both $I(1)$. They are cointegrated if:",
   "options": [
    "some linear combination $y_t-\\beta x_t$ is $I(0)$",
    "their first differences are correlated",
    "both are stationary",
    "$y_t-\\beta x_t$ is $I(1)$ for every $\\beta$"
   ],
   "answer": 0,
   "show": "some linear combination $y_t-\\beta x_t$ is $I(0)$",
   "sol": "They share a common stochastic trend, so a combination is stationary."
  },
  {
   "id": "g10-1",
   "g": 10,
   "tags": [
    "348"
   ],
   "type": "num",
   "prompt": "A method has truncation error $O(h^2)$. The error is $0.08$ with $h=0.2$. Predict the error with $h=0.1$.",
   "answer": 0.02,
   "tol": 0.0001,
   "show": "0.0200",
   "sol": "Halving $h$ divides an $O(h^2)$ error by $4$."
  },
  {
   "id": "g10-2",
   "g": 10,
   "tags": [
    "348"
   ],
   "type": "num",
   "prompt": "How many bisection steps are needed to shrink an interval of length $1$ to length below $10^{-3}$?",
   "answer": 10.0,
   "tol": 9.999999999999999e-06,
   "show": "10",
   "sol": "Need $2^{-n}<10^{-3}$, so $n\\ge\\log_2 1000\\approx9.97$."
  },
  {
   "id": "g10-3",
   "g": 10,
   "tags": [
    "348"
   ],
   "type": "num",
   "prompt": "One Newton step for $f(x)=x^2-2$ from $x_0=1.5$. Find $x_1$ to 5 decimals.",
   "answer": 1.4166666666666667,
   "tol": 1e-05,
   "show": "\\frac{17}{12} \\approx 1.41667",
   "sol": "$x_1=x_0-f(x_0)/f'(x_0)=1.5-0.25/3$."
  },
  {
   "id": "g10-4",
   "g": 10,
   "tags": [
    "348"
   ],
   "type": "num",
   "prompt": "One secant step for $f(x)=x^2-2$ with $x_0=1$ and $x_1=2$. Find $x_2$ to 4 decimals.",
   "answer": 1.3333333333333335,
   "tol": 0.0001,
   "show": "\\frac{3002399751580331}{2251799813685248} \\approx 1.3333",
   "sol": "$x_2=x_1-f(x_1)\\dfrac{x_1-x_0}{f(x_1)-f(x_0)}$."
  },
  {
   "id": "g10-5",
   "g": 10,
   "tags": [
    "348",
    "365"
   ],
   "type": "mat",
   "prompt": "Find the unit lower triangular $L$ in the LU factorization (no pivoting) of $A=\\begin{bmatrix}2&1&1\\\\4&3&3\\\\8&7&9\\end{bmatrix}$.",
   "rows": 3,
   "cols": 3,
   "answer": [
    [
     1.0,
     0.0,
     0.0
    ],
    [
     2.0,
     1.0,
     0.0
    ],
    [
     4.0,
     3.0,
     1.0
    ]
   ],
   "tol": 1e-06,
   "labels": null,
   "show": "\\begin{bmatrix}1&0&0\\\\2&1&0\\\\4&3&1\\end{bmatrix}",
   "sol": "Multipliers: $l_{21}=2$, $l_{31}=4$, and then $l_{32}=3$."
  },
  {
   "id": "g10-6",
   "g": 10,
   "tags": [
    "348"
   ],
   "type": "mat",
   "prompt": "Solve $\\begin{bmatrix}1&1&1\\\\2&3&-1\\\\4&5&3\\end{bmatrix}x=\\begin{bmatrix}2\\\\9\\\\11\\end{bmatrix}$ by Gaussian elimination. Enter $x$ as a column.",
   "rows": 3,
   "cols": 1,
   "answer": [
    [
     1.0
    ],
    [
     2.0
    ],
    [
     -1.0
    ]
   ],
   "tol": 0.0001,
   "labels": null,
   "show": "\\begin{bmatrix}1\\\\2\\\\-1\\end{bmatrix}",
   "sol": "Eliminate below the pivots, then back-substitute."
  },
  {
   "id": "g10-7",
   "g": 10,
   "tags": [
    "348"
   ],
   "type": "expr",
   "prompt": "Find the quadratic that passes through $(0,1)$, $(1,3)$ and $(2,11)$.",
   "answer": "3*x^2 - x + 1",
   "vars": [
    "x"
   ],
   "dom": [
    -2,
    3
   ],
   "show": "3 x^{2} - x + 1",
   "sol": "Newton form: $1+2x+3x(x-1)$."
  },
  {
   "id": "g10-8",
   "g": 10,
   "tags": [
    "348",
    "365"
   ],
   "type": "mat",
   "prompt": "Fit a line $y=a+bx$ by least squares to $(0,1)$, $(1,2)$, $(2,2)$. Enter $(a,\\ b)$ as a row. Decimals are fine.",
   "rows": 1,
   "cols": 2,
   "answer": [
    [
     1.1666666666666659,
     0.5000000000000001
    ]
   ],
   "tol": 0.0001,
   "labels": null,
   "show": "\\begin{bmatrix}1.1667&0.5000\\end{bmatrix}",
   "sol": "Normal equations $X'X\\beta=X'y$."
  },
  {
   "id": "g10-9",
   "g": 10,
   "tags": [
    "348"
   ],
   "type": "num",
   "prompt": "Trapezoid rule with $n=4$ subintervals for $\\int_0^1\\frac{4}{1+x^2}dx$. Give 5 decimals.",
   "answer": 3.1311764705882354,
   "tol": 1e-05,
   "show": "3.13118",
   "sol": "$\\frac h2[f_0+2f_1+2f_2+2f_3+f_4]$ with $h=0.25$."
  },
  {
   "id": "g10-10",
   "g": 10,
   "tags": [
    "348"
   ],
   "type": "num",
   "prompt": "Simpson's rule with $n=4$ subintervals for $\\int_0^1\\frac{4}{1+x^2}dx$. Give 5 decimals.",
   "answer": 3.1415686274509804,
   "tol": 1e-05,
   "show": "3.14157",
   "sol": "$\\frac h3[f_0+4f_1+2f_2+4f_3+f_4]$."
  },
  {
   "id": "g10-11",
   "g": 10,
   "tags": [
    "348"
   ],
   "type": "num",
   "prompt": "Euler's method for $y'=y-t$, $y(0)=2$ with $h=0.5$. Find $y(1)$ (two steps).",
   "answer": 4.25,
   "tol": 0.0001,
   "show": "4.2500",
   "sol": "$y_1=2+0.5(2)=3$, $y_2=3+0.5(3-0.5)$."
  },
  {
   "id": "g10-12",
   "g": 10,
   "tags": [
    "348"
   ],
   "type": "num",
   "prompt": "One RK4 step for $y'=y$, $y(0)=1$ with $h=0.1$. Find $y_1$ to 6 decimals.",
   "answer": 1.1051708333333332,
   "tol": 1e-06,
   "show": "1.105171",
   "sol": "$k_1=1,\\ k_2=1.05,\\ k_3=1.0525,\\ k_4=1.10525$; $y_1=1+\\frac{0.1}{6}(k_1+2k_2+2k_3+k_4)$."
  },
  {
   "id": "g10-13",
   "g": 10,
   "tags": [
    "348"
   ],
   "type": "choice",
   "prompt": "For large $x$, computing $\\sqrt{x+1}-\\sqrt{x}$ directly loses accuracy because of cancellation. Which formula avoids this?",
   "options": [
    "$\\dfrac{1}{\\sqrt{x+1}+\\sqrt{x}}$",
    "$\\dfrac{1}{\\sqrt{x+1}-\\sqrt{x}}$",
    "$(\\sqrt{x+1}-\\sqrt{x})^2$",
    "$\\sqrt{x+1}\\cdot\\sqrt{x}$"
   ],
   "answer": 0,
   "show": "$\\dfrac{1}{\\sqrt{x+1}+\\sqrt{x}}$",
   "sol": "Multiply by the conjugate. This is round-off error from subtracting nearly equal numbers."
  },
  {
   "id": "g11-1",
   "g": 11,
   "tags": [
    "348",
    "365",
    "366"
   ],
   "type": "num",
   "prompt": "Minimize $f(x)=x^2-4x+7$. Find the minimizing $x$.",
   "answer": 2.0,
   "tol": 2e-06,
   "show": "2",
   "sol": "$f'(x)=2x-4=0$ and $f''=2>0$."
  },
  {
   "id": "g11-2",
   "g": 11,
   "tags": [
    "365",
    "366"
   ],
   "type": "mat",
   "prompt": "Find the stationary point $(x,y)$ of $f(x,y)=x^2+xy+y^2-3x$ and enter it as a row.",
   "rows": 1,
   "cols": 2,
   "answer": [
    [
     2.0,
     -1.0
    ]
   ],
   "tol": 1e-06,
   "labels": null,
   "show": "\\begin{bmatrix}2&-1\\end{bmatrix}",
   "sol": "$2x+y=3$ and $x+2y=0$. Hessian $\\begin{bmatrix}2&1\\\\1&2\\end{bmatrix}$ is positive definite, so it is a minimum."
  },
  {
   "id": "g11-3",
   "g": 11,
   "tags": [
    "365",
    "366"
   ],
   "type": "choice",
   "prompt": "The function $f(x,y)=x^2+4xy+y^2$ has a stationary point at the origin. It is:",
   "options": [
    "an inflection point in one variable only",
    "a minimum",
    "a maximum",
    "a saddle point"
   ],
   "answer": 3,
   "show": "a saddle point",
   "sol": "Hessian $\\begin{bmatrix}2&4\\\\4&2\\end{bmatrix}$ has eigenvalues $6$ and $-2$."
  },
  {
   "id": "g11-4",
   "g": 11,
   "tags": [
    "348",
    "366"
   ],
   "type": "num",
   "prompt": "Newton's method for minimizing $f(x)=e^x-2x$, starting at $x_0=1$. Find $x_1$ to 5 decimals.",
   "answer": 0.7357588823428847,
   "tol": 1e-05,
   "show": "- \\frac{-2 + e}{e} + 1 \\approx 0.73576",
   "sol": "$x_1=x_0-f'(x_0)/f''(x_0)=1-(e-2)/e$. The true minimizer is $\\ln2\\approx0.693$."
  },
  {
   "id": "g11-5",
   "g": 11,
   "tags": [
    "348",
    "366"
   ],
   "type": "mat",
   "prompt": "One Newton step for minimizing $f(x,y)=\\tfrac14x^4+y^2$ from $(2,1)'$. Enter the new point as a column. Decimals are fine.",
   "rows": 2,
   "cols": 1,
   "answer": [
    [
     1.3333333333333333
    ],
    [
     0.0
    ]
   ],
   "tol": 0.0001,
   "labels": null,
   "show": "\\begin{bmatrix}\\frac{4}{3}\\\\0\\end{bmatrix}",
   "sol": "$x_1=x_0-H^{-1}\\nabla f$ with $\\nabla f=(8,2)'$, $H=\\mathrm{diag}(12,2)$."
  },
  {
   "id": "g11-6",
   "g": 11,
   "tags": [
    "365",
    "366"
   ],
   "type": "num",
   "prompt": "Minimize $S(b)=\\sum(y_i-bx_i)^2$ for $x=(1,2,3)$ and $y=(2,3,7)$. Find the minimizer $\\hat b$ to 4 decimals.",
   "answer": 2.0714285714285716,
   "tol": 0.0001,
   "show": "2.0714",
   "sol": "$S'=-2\\sum x(y-bx)=0$ and $S''=2\\sum x^2>0$."
  },
  {
   "id": "g11-7",
   "g": 11,
   "tags": [
    "366",
    "450"
   ],
   "type": "num",
   "prompt": "Bernoulli log-likelihood $\\ell(p)=k\\ln p+(n-k)\\ln(1-p)$ with $n=10$ and $k=3$. Find $\\ell''(\\hat p)$ at the MLE, to 3 decimals.",
   "answer": -47.61904761904762,
   "tol": 0.001,
   "show": "-47.619",
   "sol": "$\\ell''=-k/p^2-(n-k)/(1-p)^2$ at $\\hat p=0.3$. The negative sign confirms a maximum."
  },
  {
   "id": "g11-8",
   "g": 11,
   "tags": [
    "366"
   ],
   "type": "choice",
   "prompt": "The ridge objective is $\\|y-X\\beta\\|^2+\\lambda\\|\\beta\\|^2$ with $\\lambda>0$. Its Hessian $2(X'X+\\lambda I)$ is:",
   "options": [
    "negative definite",
    "positive definite, so the stationary point is the unique minimizer",
    "indefinite",
    "only positive semidefinite"
   ],
   "answer": 1,
   "show": "positive definite, so the stationary point is the unique minimizer",
   "sol": "$X'X$ is positive semidefinite and $\\lambda I$ is positive definite."
  },
  {
   "id": "g0-1",
   "g": 0,
   "tags": [
    "348",
    "365",
    "366",
    "468",
    "457",
    "450"
   ],
   "type": "num",
   "prompt": "Evaluate $\\dfrac{2}{3}+\\dfrac{3}{4}\\times\\dfrac{2}{5}-\\left(\\dfrac{1}{2}\\right)^{2}$, using the usual order of operations. A fraction is fine.",
   "answer": 0.7166666666666667,
   "tol": 1e-06,
   "show": "\\frac{43}{60}",
   "sol": "Powers and products come first: $\\left(\\frac12\\right)^2=\\frac14$ and $\\frac34\\cdot\\frac25=\\frac{3}{10}$. Then $\\frac23+\\frac{3}{10}-\\frac14=\\frac{43}{60}$.",
   "cat": "Fractions and order of operations"
  },
  {
   "id": "g0-2",
   "g": 0,
   "tags": [
    "348",
    "365",
    "366",
    "468",
    "457",
    "450"
   ],
   "type": "num",
   "prompt": "A salary of $4000$ rises by $10\\%$ and then falls by $10\\%$. What is the percent change from the original salary? Enter a negative number if it fell.",
   "answer": -1.0,
   "tol": 1e-06,
   "show": "-1",
   "sol": "After the rise the salary is $4000\\times 1.1=4400$. After the fall it is $4400\\times 0.9=3960$. The percent change is $100(3960-4000)/4000=-1$. Equal percent moves up and down do not cancel.",
   "cat": "Percent change"
  },
  {
   "id": "g0-3",
   "g": 0,
   "tags": [
    "348",
    "365",
    "366",
    "468",
    "457",
    "450"
   ],
   "type": "expr",
   "prompt": "Simplify $\\dfrac{\\sqrt{48}\\,x^{5}}{\\sqrt{3}\\,x^{2}}$ for $x>0$. Enter an expression in $x$.",
   "answer": "4*x^3",
   "vars": [
    "x"
   ],
   "dom": [
    0.6,
    2.4
   ],
   "show": "4 x^{3}",
   "sol": "$\\sqrt{48}/\\sqrt{3}=\\sqrt{16}=4$ and $x^{5}/x^{2}=x^{3}$, so the product is $4x^{3}$.",
   "cat": "Exponents and roots"
  },
  {
   "id": "g0-4",
   "g": 0,
   "tags": [
    "348",
    "365",
    "366",
    "468",
    "457",
    "450"
   ],
   "type": "num",
   "prompt": "Solve $\\ln(2x)-\\ln(5)=\\ln(3)$. Enter $x$. A fraction is fine.",
   "answer": 7.5,
   "tol": 7.499999999999999e-06,
   "show": "\\frac{15}{2}",
   "sol": "The difference rule gives $\\ln(2x/5)=\\ln 3$, so $2x/5=3$ and $x=15/2$. Exponentiating both sides is the same step. The solution is positive, so both logarithms are defined.",
   "cat": "Logarithms and exponential equations"
  },
  {
   "id": "g0-5",
   "g": 0,
   "tags": [
    "348",
    "365",
    "366",
    "468",
    "457",
    "450"
   ],
   "type": "mat",
   "prompt": "Solve $2x^{2}-5x-3=0$. Enter the roots in increasing order as a row of two numbers. Fractions are fine.",
   "rows": 1,
   "cols": 2,
   "answer": [
    [
     -0.5,
     3.0
    ]
   ],
   "tol": 1e-06,
   "labels": null,
   "show": "\\begin{bmatrix}- \\frac{1}{2}&3\\end{bmatrix}",
   "sol": "The discriminant is $25+24=49$, so $x=(5\\pm 7)/4$. The roots are $-\\frac12$ and $3$. It also factors as $(2x+1)(x-3)$.",
   "cat": "Quadratic equations"
  },
  {
   "id": "g0-6",
   "g": 0,
   "tags": [
    "348",
    "365",
    "366",
    "468",
    "457",
    "450"
   ],
   "type": "mat",
   "prompt": "Solve $2x+3y=1$ and $x-y=2$. Enter $(x,y)$ as a column vector. Fractions are fine.",
   "rows": 2,
   "cols": 1,
   "answer": [
    [
     1.4
    ],
    [
     -0.6
    ]
   ],
   "tol": 1e-06,
   "labels": null,
   "show": "\\begin{bmatrix}\\frac{7}{5}\\\\- \\frac{3}{5}\\end{bmatrix}",
   "sol": "From the second equation, $x=y+2$. Substitute: $2(y+2)+3y=1$, so $5y=-3$. Thus $y=-\\frac35$ and $x=\\frac75$.",
   "cat": "Systems of two linear equations"
  },
  {
   "id": "g0-7",
   "g": 0,
   "tags": [
    "348",
    "365",
    "366",
    "468",
    "457",
    "450"
   ],
   "type": "mat",
   "prompt": "Solve $|2x-3|\\le 5$ by rewriting it as two linear inequalities. Enter the lower and upper endpoints of the solution interval, in that order.",
   "rows": 1,
   "cols": 2,
   "answer": [
    [
     -1.0,
     4.0
    ]
   ],
   "tol": 1e-06,
   "labels": null,
   "show": "\\begin{bmatrix}-1&4\\end{bmatrix}",
   "sol": "$-5\\le 2x-3\\le 5$. Add $3$: $-2\\le 2x\\le 8$. Divide by $2$: $-1\\le x\\le 4$.",
   "cat": "Absolute-value and linear inequalities"
  },
  {
   "id": "g0-8",
   "g": 0,
   "tags": [
    "348",
    "365",
    "366",
    "468",
    "457",
    "450"
   ],
   "type": "expr",
   "prompt": "Let $f(x)=\\sqrt{x}$, defined for $x\\ge 0$, and $g(x)=x+4$. Find a formula for $(f\\circ g)^{-1}(x)$.",
   "answer": "x^2 - 4",
   "vars": [
    "x"
   ],
   "dom": [
    0.6,
    2.4
   ],
   "show": "x^{2} - 4",
   "sol": "Compose first: $(f\\circ g)(x)=\\sqrt{x+4}$, which needs $x+4\\ge 0$. Set $y=\\sqrt{x+4}$ and square both sides to get $x=y^{2}-4$. The inverse formula is $x^{2}-4$.",
   "cat": "Functions (composition and inverses)"
  },
  {
   "id": "g0-9",
   "g": 0,
   "tags": [
    "348",
    "365",
    "366",
    "468",
    "457",
    "450"
   ],
   "type": "num",
   "prompt": "A line passes through $(1,-2)$ and $(4,5)$. Find its slope. A fraction is fine.",
   "answer": 2.3333333333333335,
   "tol": 2.3333333333333336e-06,
   "show": "\\frac{7}{3}",
   "sol": "Slope is $\\dfrac{5-(-2)}{4-1}=\\dfrac{7}{3}$. The line is $y+2=\\dfrac{7}{3}(x-1)$.",
   "cat": "Slope and lines"
  },
  {
   "id": "g0-10",
   "g": 0,
   "tags": [
    "348",
    "365",
    "366",
    "468",
    "457",
    "450"
   ],
   "type": "num",
   "prompt": "Find $\\cos\\dfrac{2\\pi}{3}$. Use the $\\pi/3$ reference triangle with opposite $\\sqrt{3}$, adjacent $1$ and hypotenuse $2$, and keep the quadrant sign.",
   "answer": -0.5,
   "tol": 1e-06,
   "show": "- \\frac{1}{2}",
   "sol": "SOH-CAH-TOA on that triangle gives $\\cos(\\pi/3)=\\frac12$. Quadrant II makes cosine negative, so $\\cos(2\\pi/3)=-\\frac12$. Check the identity: $\\left(-\\frac12\\right)^{2}+\\left(\\frac{\\sqrt{3}}{2}\\right)^{2}=1$.",
   "cat": "Unit circle and basic trig"
  },
  {
   "id": "g0-11",
   "g": 0,
   "tags": [
    "348",
    "365",
    "366",
    "468",
    "457",
    "450"
   ],
   "type": "num",
   "prompt": "Find the sum $5+8+11+\\cdots+62$.",
   "answer": 670.0,
   "tol": 0.00067,
   "show": "670",
   "sol": "The difference is $3$, and $(62-5)/3+1=20$ terms. $S=\\dfrac{20}{2}(5+62)=670$.",
   "cat": "Arithmetic and geometric series"
  },
  {
   "id": "g0-12",
   "g": 0,
   "tags": [
    "348",
    "365",
    "366",
    "468",
    "457",
    "450"
   ],
   "type": "num",
   "prompt": "An annuity pays $500$ at the end of each year for $4$ years. The interest rate is $5\\%$ per year. Find the present value. Give $2$ decimals.",
   "answer": 1772.97525208118,
   "tol": 0.01,
   "show": "1772.98",
   "sol": "This is a geometric series with first term $500/1.05$ and ratio $1/1.05$. The sum is $500\\dfrac{1-1.05^{-4}}{0.05}\\approx 1772.98$.",
   "cat": "Present value and annuities"
  },
  {
   "id": "g0-13",
   "g": 0,
   "tags": [
    "348",
    "365",
    "366",
    "468",
    "457",
    "450"
   ],
   "type": "num",
   "prompt": "Evaluate $\\dfrac{3}{4}-\\dfrac{2}{5}\\times\\dfrac{1}{2}-\\left(\\dfrac{1}{3}\\right)^{2}$, using the usual order of operations. A fraction is fine.",
   "answer": 0.4388888888888889,
   "tol": 1e-06,
   "show": "\\frac{79}{180}",
   "sol": "Powers and products come first: $\\left(\\frac{1}{3}\\right)^2=\\frac{1}{9}$ and $\\frac{2}{5}\\cdot\\frac{1}{2}=\\frac{1}{5}$. Then the expression equals $\\frac{79}{180}$.",
   "cat": "Fractions and order of operations"
  },
  {
   "id": "g0-14",
   "g": 0,
   "tags": [
    "348",
    "365",
    "366",
    "468",
    "457",
    "450"
   ],
   "type": "num",
   "prompt": "Evaluate $\\dfrac{5}{6}-\\dfrac{3}{4}\\div\\dfrac{2}{3}-\\left(\\dfrac{1}{2}\\right)^{2}$, using the usual order of operations. A fraction is fine.",
   "answer": -0.5416666666666666,
   "tol": 1e-06,
   "show": "- \\frac{13}{24}",
   "sol": "Powers and products come first: $\\left(\\frac{1}{2}\\right)^2=\\frac{1}{4}$ and $\\frac{3}{4}\\div\\frac{2}{3}=\\frac{9}{8}$. Then the expression equals $- \\frac{13}{24}$.",
   "cat": "Fractions and order of operations"
  },
  {
   "id": "g0-15",
   "g": 0,
   "tags": [
    "348",
    "365",
    "366",
    "468",
    "457",
    "450"
   ],
   "type": "num",
   "prompt": "Evaluate $\\dfrac{7}{8}+\\dfrac{1}{2}\\times\\dfrac{3}{5}-\\left(\\dfrac{2}{3}\\right)^{2}$, using the usual order of operations. A fraction is fine.",
   "answer": 0.7305555555555555,
   "tol": 1e-06,
   "show": "\\frac{263}{360}",
   "sol": "Powers and products come first: $\\left(\\frac{2}{3}\\right)^2=\\frac{4}{9}$ and $\\frac{1}{2}\\cdot\\frac{3}{5}=\\frac{3}{10}$. Then the expression equals $\\frac{263}{360}$.",
   "cat": "Fractions and order of operations"
  },
  {
   "id": "g0-16",
   "g": 0,
   "tags": [
    "348",
    "365",
    "366",
    "468",
    "457",
    "450"
   ],
   "type": "num",
   "prompt": "Evaluate $\\dfrac{4}{5}+\\dfrac{2}{3}\\div\\dfrac{5}{6}-\\left(\\dfrac{1}{4}\\right)^{2}$, using the usual order of operations. A fraction is fine.",
   "answer": 1.5375,
   "tol": 1.5375e-06,
   "show": "\\frac{123}{80}",
   "sol": "Powers and products come first: $\\left(\\frac{1}{4}\\right)^2=\\frac{1}{16}$ and $\\frac{2}{3}\\div\\frac{5}{6}=\\frac{4}{5}$. Then the expression equals $\\frac{123}{80}$.",
   "cat": "Fractions and order of operations"
  },
  {
   "id": "g0-17",
   "g": 0,
   "tags": [
    "348",
    "365",
    "366",
    "468",
    "457",
    "450"
   ],
   "type": "num",
   "prompt": "Evaluate $\\dfrac{1}{3}-\\dfrac{5}{6}\\times\\dfrac{3}{10}-\\left(\\dfrac{3}{2}\\right)^{2}$, using the usual order of operations. A fraction is fine.",
   "answer": -2.1666666666666665,
   "tol": 2.1666666666666665e-06,
   "show": "- \\frac{13}{6}",
   "sol": "Powers and products come first: $\\left(\\frac{3}{2}\\right)^2=\\frac{9}{4}$ and $\\frac{5}{6}\\cdot\\frac{3}{10}=\\frac{1}{4}$. Then the expression equals $- \\frac{13}{6}$.",
   "cat": "Fractions and order of operations"
  },
  {
   "id": "g0-18",
   "g": 0,
   "tags": [
    "348",
    "365",
    "366",
    "468",
    "457",
    "450"
   ],
   "type": "num",
   "prompt": "A salary of $250$ rises by $20\\%$ and then falls by $20\\%$. What is the percent change from the original salary? Enter a negative number if it fell.",
   "answer": -4.0,
   "tol": 4e-06,
   "show": "-4",
   "sol": "The factors are $\\frac{6}{5}$ and $\\frac{4}{5}$, so the salary becomes $250\\times\\frac{6}{5}\\times\\frac{4}{5}=240$. The percent change is $100\\left(240-250\\right)/250=-4$.",
   "cat": "Percent change"
  },
  {
   "id": "g0-19",
   "g": 0,
   "tags": [
    "348",
    "365",
    "366",
    "468",
    "457",
    "450"
   ],
   "type": "num",
   "prompt": "A salary of $800$ falls by $15\\%$ and then rises by $15\\%$. What is the percent change from the original salary? Enter a negative number if it fell. Give 2 decimals.",
   "answer": -2.25,
   "tol": 0.01,
   "show": "-2.25",
   "sol": "The factors are $\\frac{17}{20}$ and $\\frac{23}{20}$, so the salary becomes $800\\times\\frac{17}{20}\\times\\frac{23}{20}=782$. The percent change is $100\\left(782-800\\right)/800=- \\frac{9}{4}$.",
   "cat": "Percent change"
  },
  {
   "id": "g0-20",
   "g": 0,
   "tags": [
    "348",
    "365",
    "366",
    "468",
    "457",
    "450"
   ],
   "type": "num",
   "prompt": "A salary of $1500$ rises by $8\\%$ and then rises by $5\\%$. What is the percent change from the original salary? Enter a negative number if it fell. Give 2 decimals.",
   "answer": 13.4,
   "tol": 0.01,
   "show": "13.40",
   "sol": "The factors are $\\frac{27}{25}$ and $\\frac{21}{20}$, so the salary becomes $1500\\times\\frac{27}{25}\\times\\frac{21}{20}=1701$. The percent change is $100\\left(1701-1500\\right)/1500=\\frac{67}{5}$.",
   "cat": "Percent change"
  },
  {
   "id": "g0-21",
   "g": 0,
   "tags": [
    "348",
    "365",
    "366",
    "468",
    "457",
    "450"
   ],
   "type": "num",
   "prompt": "A salary of $60$ falls by $25\\%$ and then rises by $40\\%$. What is the percent change from the original salary? Enter a negative number if it fell.",
   "answer": 5.0,
   "tol": 4.9999999999999996e-06,
   "show": "5",
   "sol": "The factors are $\\frac{3}{4}$ and $\\frac{7}{5}$, so the salary becomes $60\\times\\frac{3}{4}\\times\\frac{7}{5}=63$. The percent change is $100\\left(63-60\\right)/60=5$.",
   "cat": "Percent change"
  },
  {
   "id": "g0-22",
   "g": 0,
   "tags": [
    "348",
    "365",
    "366",
    "468",
    "457",
    "450"
   ],
   "type": "num",
   "prompt": "A salary of $2000$ rises by $25\\%$ and then falls by $20\\%$. What is the percent change from the original salary? Enter a negative number if it fell.",
   "answer": 0.0,
   "tol": 1e-06,
   "show": "0",
   "sol": "The factors are $\\frac{5}{4}$ and $\\frac{4}{5}$, so the salary becomes $2000\\times\\frac{5}{4}\\times\\frac{4}{5}=2000$. The percent change is $100\\left(2000-2000\\right)/2000=0$.",
   "cat": "Percent change"
  },
  {
   "id": "g0-23",
   "g": 0,
   "tags": [
    "348",
    "365",
    "366",
    "468",
    "457",
    "450"
   ],
   "type": "expr",
   "prompt": "Simplify $\\dfrac{\\sqrt{18}\\, x^{4}}{\\sqrt{2}\\, x}$ for $x>0$. Enter an expression in $x$.",
   "answer": "3*x^3",
   "vars": [
    "x"
   ],
   "dom": [
    0.6,
    2.4
   ],
   "show": "3 x^{3}",
   "sol": "$\\sqrt{18}/\\sqrt{2}=3$ and $x^{4}/x=x^{3}$, so the product is $3 x^{3}$.",
   "cat": "Exponents and roots"
  },
  {
   "id": "g0-24",
   "g": 0,
   "tags": [
    "348",
    "365",
    "366",
    "468",
    "457",
    "450"
   ],
   "type": "expr",
   "prompt": "Simplify $\\dfrac{\\sqrt{50}\\, x^{6}}{\\sqrt{2}\\, x^{2}}$ for $x>0$. Enter an expression in $x$.",
   "answer": "5*x^4",
   "vars": [
    "x"
   ],
   "dom": [
    0.6,
    2.4
   ],
   "show": "5 x^{4}",
   "sol": "$\\sqrt{50}/\\sqrt{2}=5$ and $x^{6}/x^{2}=x^{4}$, so the product is $5 x^{4}$.",
   "cat": "Exponents and roots"
  },
  {
   "id": "g0-25",
   "g": 0,
   "tags": [
    "348",
    "365",
    "366",
    "468",
    "457",
    "450"
   ],
   "type": "expr",
   "prompt": "Simplify $\\dfrac{\\sqrt{12}\\, x^{3}}{\\sqrt{3}\\, x^{7}}$ for $x>0$. Enter an expression in $x$.",
   "answer": "2/x^4",
   "vars": [
    "x"
   ],
   "dom": [
    0.6,
    2.4
   ],
   "show": "\\frac{2}{x^{4}}",
   "sol": "$\\sqrt{12}/\\sqrt{3}=2$ and $x^{3}/x^{7}=x^{-4}$, so the product is $\\frac{2}{x^{4}}$.",
   "cat": "Exponents and roots"
  },
  {
   "id": "g0-26",
   "g": 0,
   "tags": [
    "348",
    "365",
    "366",
    "468",
    "457",
    "450"
   ],
   "type": "expr",
   "prompt": "Simplify $\\dfrac{\\sqrt{12}\\, x^{6}}{\\sqrt{75}\\, x^{2}}$ for $x>0$. Enter an expression in $x$.",
   "answer": "2*x^4/5",
   "vars": [
    "x"
   ],
   "dom": [
    0.6,
    2.4
   ],
   "show": "\\frac{2 x^{4}}{5}",
   "sol": "$\\sqrt{12}/\\sqrt{75}=\\frac{2}{5}$ and $x^{6}/x^{2}=x^{4}$, so the product is $\\frac{2 x^{4}}{5}$.",
   "cat": "Exponents and roots"
  },
  {
   "id": "g0-27",
   "g": 0,
   "tags": [
    "348",
    "365",
    "366",
    "468",
    "457",
    "450"
   ],
   "type": "expr",
   "prompt": "Simplify $\\dfrac{\\sqrt{32}\\, x^{2}}{\\sqrt{2}\\, x^{5}}$ for $x>0$. Enter an expression in $x$.",
   "answer": "4/x^3",
   "vars": [
    "x"
   ],
   "dom": [
    0.6,
    2.4
   ],
   "show": "\\frac{4}{x^{3}}",
   "sol": "$\\sqrt{32}/\\sqrt{2}=4$ and $x^{2}/x^{5}=x^{-3}$, so the product is $\\frac{4}{x^{3}}$.",
   "cat": "Exponents and roots"
  },
  {
   "id": "g0-28",
   "g": 0,
   "tags": [
    "348",
    "365",
    "366",
    "468",
    "457",
    "450"
   ],
   "type": "num",
   "prompt": "Solve $\\ln(3x)-\\ln(4)=\\ln(2)$. Enter $x$. A fraction is fine.",
   "answer": 2.6666666666666665,
   "tol": 2.6666666666666664e-06,
   "show": "\\frac{8}{3}",
   "sol": "The difference rule gives $\\ln(3x/4)=\\ln 2$, so $3x/4=2$ and $x=\\frac{8}{3}$. Exponentiating both sides is the same step.",
   "cat": "Logarithms and exponential equations"
  },
  {
   "id": "g0-29",
   "g": 0,
   "tags": [
    "348",
    "365",
    "366",
    "468",
    "457",
    "450"
   ],
   "type": "num",
   "prompt": "Solve $\\ln(5x)-\\ln(2)=\\ln(6)$. Enter $x$. A fraction is fine.",
   "answer": 2.4,
   "tol": 2.4e-06,
   "show": "\\frac{12}{5}",
   "sol": "The difference rule gives $\\ln(5x/2)=\\ln 6$, so $5x/2=6$ and $x=\\frac{12}{5}$. Exponentiating both sides is the same step.",
   "cat": "Logarithms and exponential equations"
  },
  {
   "id": "g0-30",
   "g": 0,
   "tags": [
    "348",
    "365",
    "366",
    "468",
    "457",
    "450"
   ],
   "type": "num",
   "prompt": "Solve $\\ln(4x)-\\ln(3)=\\ln(8)$. Enter $x$. A fraction is fine.",
   "answer": 6.0,
   "tol": 6e-06,
   "show": "6",
   "sol": "The difference rule gives $\\ln(4x/3)=\\ln 8$, so $4x/3=8$ and $x=6$. Exponentiating both sides is the same step.",
   "cat": "Logarithms and exponential equations"
  },
  {
   "id": "g0-31",
   "g": 0,
   "tags": [
    "348",
    "365",
    "366",
    "468",
    "457",
    "450"
   ],
   "type": "num",
   "prompt": "Solve $\\ln(x)-\\ln(6)=\\ln(3)$. Enter $x$. A fraction is fine.",
   "answer": 18.0,
   "tol": 1.8e-05,
   "show": "18",
   "sol": "The difference rule gives $\\ln(x/6)=\\ln 3$, so $x/6=3$ and $x=18$. Exponentiating both sides is the same step.",
   "cat": "Logarithms and exponential equations"
  },
  {
   "id": "g0-32",
   "g": 0,
   "tags": [
    "348",
    "365",
    "366",
    "468",
    "457",
    "450"
   ],
   "type": "num",
   "prompt": "Solve $\\ln(2x)+\\ln(4)=\\ln(40)$. Enter $x$. A fraction is fine.",
   "answer": 5.0,
   "tol": 4.9999999999999996e-06,
   "show": "5",
   "sol": "The sum rule gives $\\ln(8x)=\\ln 40$, so $8x=40$ and $x=5$.",
   "cat": "Logarithms and exponential equations"
  },
  {
   "id": "g0-33",
   "g": 0,
   "tags": [
    "348",
    "365",
    "366",
    "468",
    "457",
    "450"
   ],
   "type": "mat",
   "prompt": "Solve $2 x^{2} + 7 x - 4=0$. Enter the roots in increasing order as a row of two numbers. Fractions are fine.",
   "rows": 1,
   "cols": 2,
   "answer": [
    [
     -4.0,
     0.5
    ]
   ],
   "tol": 1e-06,
   "labels": null,
   "show": "\\begin{bmatrix}-4&\\frac{1}{2}\\end{bmatrix}",
   "sol": "The discriminant is $81$. The roots are $-4$ and $\\frac{1}{2}$.",
   "cat": "Quadratic equations"
  },
  {
   "id": "g0-34",
   "g": 0,
   "tags": [
    "348",
    "365",
    "366",
    "468",
    "457",
    "450"
   ],
   "type": "mat",
   "prompt": "Solve $x^{2} + 2 x - 15=0$. Enter the roots in increasing order as a row of two numbers. Fractions are fine.",
   "rows": 1,
   "cols": 2,
   "answer": [
    [
     -5.0,
     3.0
    ]
   ],
   "tol": 1e-06,
   "labels": null,
   "show": "\\begin{bmatrix}-5&3\\end{bmatrix}",
   "sol": "The discriminant is $64$. The roots are $-5$ and $3$.",
   "cat": "Quadratic equations"
  },
  {
   "id": "g0-35",
   "g": 0,
   "tags": [
    "348",
    "365",
    "366",
    "468",
    "457",
    "450"
   ],
   "type": "mat",
   "prompt": "Solve $3 x^{2} - 4 x - 4=0$. Enter the roots in increasing order as a row of two numbers. Fractions are fine.",
   "rows": 1,
   "cols": 2,
   "answer": [
    [
     -0.6666666666666666,
     2.0
    ]
   ],
   "tol": 1e-06,
   "labels": null,
   "show": "\\begin{bmatrix}- \\frac{2}{3}&2\\end{bmatrix}",
   "sol": "The discriminant is $64$. The roots are $- \\frac{2}{3}$ and $2$.",
   "cat": "Quadratic equations"
  },
  {
   "id": "g0-36",
   "g": 0,
   "tags": [
    "348",
    "365",
    "366",
    "468",
    "457",
    "450"
   ],
   "type": "mat",
   "prompt": "Solve $2 x^{2} + 5 x + 3=0$. Enter the roots in increasing order as a row of two numbers. Fractions are fine.",
   "rows": 1,
   "cols": 2,
   "answer": [
    [
     -1.5,
     -1.0
    ]
   ],
   "tol": 1e-06,
   "labels": null,
   "show": "\\begin{bmatrix}- \\frac{3}{2}&-1\\end{bmatrix}",
   "sol": "The discriminant is $1$. The roots are $- \\frac{3}{2}$ and $-1$.",
   "cat": "Quadratic equations"
  },
  {
   "id": "g0-37",
   "g": 0,
   "tags": [
    "348",
    "365",
    "366",
    "468",
    "457",
    "450"
   ],
   "type": "mat",
   "prompt": "Solve $2 x^{2} - 11 x + 12=0$. Enter the roots in increasing order as a row of two numbers. Fractions are fine.",
   "rows": 1,
   "cols": 2,
   "answer": [
    [
     1.5,
     4.0
    ]
   ],
   "tol": 1e-06,
   "labels": null,
   "show": "\\begin{bmatrix}\\frac{3}{2}&4\\end{bmatrix}",
   "sol": "The discriminant is $25$. The roots are $\\frac{3}{2}$ and $4$.",
   "cat": "Quadratic equations"
  },
  {
   "id": "g0-38",
   "g": 0,
   "tags": [
    "348",
    "365",
    "366",
    "468",
    "457",
    "450"
   ],
   "type": "mat",
   "prompt": "Solve $x+y=-1$ and $2x-y=7$. Enter $(x,y)$ as a column vector. Fractions are fine.",
   "rows": 2,
   "cols": 1,
   "answer": [
    [
     2.0
    ],
    [
     -3.0
    ]
   ],
   "tol": 1e-06,
   "labels": null,
   "show": "\\begin{bmatrix}2\\\\-3\\end{bmatrix}",
   "sol": "Solving the system gives $x=2$ and $y=-3$. Both original equations hold at that point.",
   "cat": "Systems of two linear equations"
  },
  {
   "id": "g0-39",
   "g": 0,
   "tags": [
    "348",
    "365",
    "366",
    "468",
    "457",
    "450"
   ],
   "type": "mat",
   "prompt": "Solve $3x+y=-1$ and $x+y=3$. Enter $(x,y)$ as a column vector. Fractions are fine.",
   "rows": 2,
   "cols": 1,
   "answer": [
    [
     -2.0
    ],
    [
     5.0
    ]
   ],
   "tol": 1e-06,
   "labels": null,
   "show": "\\begin{bmatrix}-2\\\\5\\end{bmatrix}",
   "sol": "Solving the system gives $x=-2$ and $y=5$. Both original equations hold at that point.",
   "cat": "Systems of two linear equations"
  },
  {
   "id": "g0-40",
   "g": 0,
   "tags": [
    "348",
    "365",
    "366",
    "468",
    "457",
    "450"
   ],
   "type": "mat",
   "prompt": "Solve $x-2y=2$ and $2x+y=9$. Enter $(x,y)$ as a column vector. Fractions are fine.",
   "rows": 2,
   "cols": 1,
   "answer": [
    [
     4.0
    ],
    [
     1.0
    ]
   ],
   "tol": 1e-06,
   "labels": null,
   "show": "\\begin{bmatrix}4\\\\1\\end{bmatrix}",
   "sol": "Solving the system gives $x=4$ and $y=1$. Both original equations hold at that point.",
   "cat": "Systems of two linear equations"
  },
  {
   "id": "g0-41",
   "g": 0,
   "tags": [
    "348",
    "365",
    "366",
    "468",
    "457",
    "450"
   ],
   "type": "mat",
   "prompt": "Solve $2x+2y=2$ and $x-y=2$. Enter $(x,y)$ as a column vector. Fractions are fine.",
   "rows": 2,
   "cols": 1,
   "answer": [
    [
     1.5
    ],
    [
     -0.5
    ]
   ],
   "tol": 1e-06,
   "labels": null,
   "show": "\\begin{bmatrix}\\frac{3}{2}\\\\- \\frac{1}{2}\\end{bmatrix}",
   "sol": "Solving the system gives $x=\\frac{3}{2}$ and $y=- \\frac{1}{2}$. Both original equations hold at that point.",
   "cat": "Systems of two linear equations"
  },
  {
   "id": "g0-42",
   "g": 0,
   "tags": [
    "348",
    "365",
    "366",
    "468",
    "457",
    "450"
   ],
   "type": "mat",
   "prompt": "Solve $x-y=-1$ and $2x+y=-8$. Enter $(x,y)$ as a column vector. Fractions are fine.",
   "rows": 2,
   "cols": 1,
   "answer": [
    [
     -3.0
    ],
    [
     -2.0
    ]
   ],
   "tol": 1e-06,
   "labels": null,
   "show": "\\begin{bmatrix}-3\\\\-2\\end{bmatrix}",
   "sol": "Solving the system gives $x=-3$ and $y=-2$. Both original equations hold at that point.",
   "cat": "Systems of two linear equations"
  },
  {
   "id": "g0-43",
   "g": 0,
   "tags": [
    "348",
    "365",
    "366",
    "468",
    "457",
    "450"
   ],
   "type": "mat",
   "prompt": "Solve $|x - 2|\\le 5$ by rewriting it as two linear inequalities. Enter the lower and upper endpoints of the solution interval, in that order.",
   "rows": 1,
   "cols": 2,
   "answer": [
    [
     -3.0,
     7.0
    ]
   ],
   "tol": 1e-06,
   "labels": null,
   "show": "\\begin{bmatrix}-3&7\\end{bmatrix}",
   "sol": "$-5\\le x - 2\\le 5$. Solving those linear inequalities gives $-3\\le x\\le 7$.",
   "cat": "Absolute-value and linear inequalities"
  },
  {
   "id": "g0-44",
   "g": 0,
   "tags": [
    "348",
    "365",
    "366",
    "468",
    "457",
    "450"
   ],
   "type": "mat",
   "prompt": "Solve $|3 x + 6|\\le 9$ by rewriting it as two linear inequalities. Enter the lower and upper endpoints of the solution interval, in that order.",
   "rows": 1,
   "cols": 2,
   "answer": [
    [
     -5.0,
     1.0
    ]
   ],
   "tol": 1e-06,
   "labels": null,
   "show": "\\begin{bmatrix}-5&1\\end{bmatrix}",
   "sol": "$-9\\le 3 x + 6\\le 9$. Solving those linear inequalities gives $-5\\le x\\le 1$.",
   "cat": "Absolute-value and linear inequalities"
  },
  {
   "id": "g0-45",
   "g": 0,
   "tags": [
    "348",
    "365",
    "366",
    "468",
    "457",
    "450"
   ],
   "type": "mat",
   "prompt": "Solve $|2 x + 1|\\le 7$ by rewriting it as two linear inequalities. Enter the lower and upper endpoints of the solution interval, in that order.",
   "rows": 1,
   "cols": 2,
   "answer": [
    [
     -4.0,
     3.0
    ]
   ],
   "tol": 1e-06,
   "labels": null,
   "show": "\\begin{bmatrix}-4&3\\end{bmatrix}",
   "sol": "$-7\\le 2 x + 1\\le 7$. Solving those linear inequalities gives $-4\\le x\\le 3$.",
   "cat": "Absolute-value and linear inequalities"
  },
  {
   "id": "g0-46",
   "g": 0,
   "tags": [
    "348",
    "365",
    "366",
    "468",
    "457",
    "450"
   ],
   "type": "mat",
   "prompt": "Solve $|4 x - 8|\\le 4$ by rewriting it as two linear inequalities. Enter the lower and upper endpoints of the solution interval, in that order.",
   "rows": 1,
   "cols": 2,
   "answer": [
    [
     1.0,
     3.0
    ]
   ],
   "tol": 1e-06,
   "labels": null,
   "show": "\\begin{bmatrix}1&3\\end{bmatrix}",
   "sol": "$-4\\le 4 x - 8\\le 4$. Solving those linear inequalities gives $1\\le x\\le 3$.",
   "cat": "Absolute-value and linear inequalities"
  },
  {
   "id": "g0-47",
   "g": 0,
   "tags": [
    "348",
    "365",
    "366",
    "468",
    "457",
    "450"
   ],
   "type": "mat",
   "prompt": "Solve $|4 - 2 x|\\le 6$ by rewriting it as two linear inequalities. Enter the lower and upper endpoints of the solution interval, in that order.",
   "rows": 1,
   "cols": 2,
   "answer": [
    [
     -1.0,
     5.0
    ]
   ],
   "tol": 1e-06,
   "labels": null,
   "show": "\\begin{bmatrix}-1&5\\end{bmatrix}",
   "sol": "$-6\\le 4 - 2 x\\le 6$. Solving those linear inequalities gives $-1\\le x\\le 5$.",
   "cat": "Absolute-value and linear inequalities"
  },
  {
   "id": "g0-48",
   "g": 0,
   "tags": [
    "348",
    "365",
    "366",
    "468",
    "457",
    "450"
   ],
   "type": "expr",
   "prompt": "Let $f(x)=\\sqrt{x}$, defined for $x\\ge 0$, and $g(x)=x+1$. Find a formula for $(f\\circ g)^{-1}(x)$.",
   "answer": "x^2 - 1",
   "vars": [
    "x"
   ],
   "dom": [
    0.6,
    2.4
   ],
   "show": "x^{2} - 1",
   "sol": "Compose first: $(f\\circ g)(x)=\\sqrt{x + 1}$, which needs $x + 1\\ge 0$. Set $y=\\sqrt{x + 1}$ and square both sides. The inverse formula is $x^{2} - 1$.",
   "cat": "Functions (composition and inverses)"
  },
  {
   "id": "g0-49",
   "g": 0,
   "tags": [
    "348",
    "365",
    "366",
    "468",
    "457",
    "450"
   ],
   "type": "expr",
   "prompt": "Let $f(x)=\\sqrt{x}$, defined for $x\\ge 0$, and $g(x)=x+9$. Find a formula for $(f\\circ g)^{-1}(x)$.",
   "answer": "x^2 - 9",
   "vars": [
    "x"
   ],
   "dom": [
    0.6,
    2.4
   ],
   "show": "x^{2} - 9",
   "sol": "Compose first: $(f\\circ g)(x)=\\sqrt{x + 9}$, which needs $x + 9\\ge 0$. Set $y=\\sqrt{x + 9}$ and square both sides. The inverse formula is $x^{2} - 9$.",
   "cat": "Functions (composition and inverses)"
  },
  {
   "id": "g0-50",
   "g": 0,
   "tags": [
    "348",
    "365",
    "366",
    "468",
    "457",
    "450"
   ],
   "type": "expr",
   "prompt": "Let $f(x)=\\sqrt{x}$, defined for $x\\ge 0$, and $g(x)=x-2$. Find a formula for $(f\\circ g)^{-1}(x)$.",
   "answer": "x^2 + 2",
   "vars": [
    "x"
   ],
   "dom": [
    0.6,
    2.4
   ],
   "show": "x^{2} + 2",
   "sol": "Compose first: $(f\\circ g)(x)=\\sqrt{x - 2}$, which needs $x - 2\\ge 0$. Set $y=\\sqrt{x - 2}$ and square both sides. The inverse formula is $x^{2} + 2$.",
   "cat": "Functions (composition and inverses)"
  },
  {
   "id": "g0-51",
   "g": 0,
   "tags": [
    "348",
    "365",
    "366",
    "468",
    "457",
    "450"
   ],
   "type": "expr",
   "prompt": "Let $f(x)=\\sqrt{x}$, defined for $x\\ge 0$, and $g(x)=2x$. Find a formula for $(f\\circ g)^{-1}(x)$.",
   "answer": "x^2/2",
   "vars": [
    "x"
   ],
   "dom": [
    0.6,
    2.4
   ],
   "show": "\\frac{x^{2}}{2}",
   "sol": "Compose first: $(f\\circ g)(x)=\\sqrt{2 x}$, which needs $2 x\\ge 0$. Set $y=\\sqrt{2 x}$ and square both sides. The inverse formula is $\\frac{x^{2}}{2}$.",
   "cat": "Functions (composition and inverses)"
  },
  {
   "id": "g0-52",
   "g": 0,
   "tags": [
    "348",
    "365",
    "366",
    "468",
    "457",
    "450"
   ],
   "type": "expr",
   "prompt": "Let $f(x)=\\sqrt{x}$, defined for $x\\ge 0$, and $g(x)=3x+3$. Find a formula for $(f\\circ g)^{-1}(x)$.",
   "answer": "x^2/3 - 1",
   "vars": [
    "x"
   ],
   "dom": [
    0.6,
    2.4
   ],
   "show": "\\frac{x^{2}}{3} - 1",
   "sol": "Compose first: $(f\\circ g)(x)=\\sqrt{3 x + 3}$, which needs $3 x + 3\\ge 0$. Set $y=\\sqrt{3 x + 3}$ and square both sides. The inverse formula is $\\frac{x^{2}}{3} - 1$.",
   "cat": "Functions (composition and inverses)"
  },
  {
   "id": "g0-53",
   "g": 0,
   "tags": [
    "348",
    "365",
    "366",
    "468",
    "457",
    "450"
   ],
   "type": "num",
   "prompt": "A line passes through $(0,2)$ and $(3,8)$. Find its slope. A fraction is fine.",
   "answer": 2.0,
   "tol": 2e-06,
   "show": "2",
   "sol": "Slope is $\\dfrac{8-(2)}{3-(0)}=2$.",
   "cat": "Slope and lines"
  },
  {
   "id": "g0-54",
   "g": 0,
   "tags": [
    "348",
    "365",
    "366",
    "468",
    "457",
    "450"
   ],
   "type": "num",
   "prompt": "A line passes through $(5,1)$ and $(1,9)$. Find its slope. A fraction is fine.",
   "answer": -2.0,
   "tol": 2e-06,
   "show": "-2",
   "sol": "Slope is $\\dfrac{9-(1)}{1-(5)}=-2$.",
   "cat": "Slope and lines"
  },
  {
   "id": "g0-55",
   "g": 0,
   "tags": [
    "348",
    "365",
    "366",
    "468",
    "457",
    "450"
   ],
   "type": "num",
   "prompt": "A line passes through $(-2,-4)$ and $(4,5)$. Find its slope. A fraction is fine.",
   "answer": 1.5,
   "tol": 1.5e-06,
   "show": "\\frac{3}{2}",
   "sol": "Slope is $\\dfrac{5-(-4)}{4-(-2)}=\\frac{3}{2}$.",
   "cat": "Slope and lines"
  },
  {
   "id": "g0-56",
   "g": 0,
   "tags": [
    "348",
    "365",
    "366",
    "468",
    "457",
    "450"
   ],
   "type": "num",
   "prompt": "A line passes through $(2,3)$ and $(7,3)$. Find its slope. A fraction is fine.",
   "answer": 0.0,
   "tol": 1e-06,
   "show": "0",
   "sol": "Slope is $\\dfrac{3-(3)}{7-(2)}=0$.",
   "cat": "Slope and lines"
  },
  {
   "id": "g0-57",
   "g": 0,
   "tags": [
    "348",
    "365",
    "366",
    "468",
    "457",
    "450"
   ],
   "type": "num",
   "prompt": "A line passes through $(8,-2)$ and $(2,1)$. Find its slope. A fraction is fine.",
   "answer": -0.5,
   "tol": 1e-06,
   "show": "- \\frac{1}{2}",
   "sol": "Slope is $\\dfrac{1-(-2)}{2-(8)}=- \\frac{1}{2}$.",
   "cat": "Slope and lines"
  },
  {
   "id": "g0-58",
   "g": 0,
   "tags": [
    "348",
    "365",
    "366",
    "468",
    "457",
    "450"
   ],
   "type": "num",
   "prompt": "Find $\\sin\\dfrac{2\\pi}{3}$. Use the $\\pi/3$ reference triangle with opposite $\\sqrt{3}$, adjacent $1$ and hypotenuse $2$, and keep the quadrant sign.",
   "answer": 0.8660254037844386,
   "tol": 1e-06,
   "show": "\\frac{\\sqrt{3}}{2} \\approx 0.8660",
   "sol": "SOH-CAH-TOA on that triangle gives the reference value. Quadrant II makes sine positive, so the reference value $\\sqrt{3}/2$ keeps its sign. So $\\sin\\dfrac{2\\pi}{3}=\\frac{\\sqrt{3}}{2}$. Check the identity: $\\sin^2+\\cos^2=1$ at this angle.",
   "cat": "Unit circle and basic trig"
  },
  {
   "id": "g0-59",
   "g": 0,
   "tags": [
    "348",
    "365",
    "366",
    "468",
    "457",
    "450"
   ],
   "type": "num",
   "prompt": "Find $\\cos\\dfrac{3\\pi}{4}$. Use the $\\pi/4$ reference triangle with opposite $1$, adjacent $1$ and hypotenuse $\\sqrt{2}$, and keep the quadrant sign.",
   "answer": -0.7071067811865476,
   "tol": 1e-06,
   "show": "- \\frac{\\sqrt{2}}{2} \\approx -0.7071",
   "sol": "SOH-CAH-TOA on that triangle gives the reference value. Quadrant II makes cosine negative, so $\\cos(\\pi/4)=\\sqrt{2}/2$ becomes negative. So $\\cos\\dfrac{3\\pi}{4}=- \\frac{\\sqrt{2}}{2}$. Check the identity: $\\sin^2+\\cos^2=1$ at this angle.",
   "cat": "Unit circle and basic trig"
  },
  {
   "id": "g0-60",
   "g": 0,
   "tags": [
    "348",
    "365",
    "366",
    "468",
    "457",
    "450"
   ],
   "type": "num",
   "prompt": "Find $\\sin\\dfrac{5\\pi}{6}$. Use the $\\pi/6$ reference triangle with opposite $1$, adjacent $\\sqrt{3}$ and hypotenuse $2$, and keep the quadrant sign.",
   "answer": 0.5,
   "tol": 1e-06,
   "show": "\\frac{1}{2}",
   "sol": "SOH-CAH-TOA on that triangle gives the reference value. Quadrant II makes sine positive, so $\\sin(\\pi/6)=1/2$ keeps its sign. So $\\sin\\dfrac{5\\pi}{6}=\\frac{1}{2}$. Check the identity: $\\sin^2+\\cos^2=1$ at this angle.",
   "cat": "Unit circle and basic trig"
  },
  {
   "id": "g0-61",
   "g": 0,
   "tags": [
    "348",
    "365",
    "366",
    "468",
    "457",
    "450"
   ],
   "type": "num",
   "prompt": "Find $\\cos\\dfrac{5\\pi}{6}$. Use the $\\pi/6$ reference triangle with opposite $1$, adjacent $\\sqrt{3}$ and hypotenuse $2$, and keep the quadrant sign.",
   "answer": -0.8660254037844386,
   "tol": 1e-06,
   "show": "- \\frac{\\sqrt{3}}{2} \\approx -0.8660",
   "sol": "SOH-CAH-TOA on that triangle gives the reference value. Quadrant II makes cosine negative, so $\\cos(\\pi/6)=\\sqrt{3}/2$ becomes negative. So $\\cos\\dfrac{5\\pi}{6}=- \\frac{\\sqrt{3}}{2}$. Check the identity: $\\sin^2+\\cos^2=1$ at this angle.",
   "cat": "Unit circle and basic trig"
  },
  {
   "id": "g0-62",
   "g": 0,
   "tags": [
    "348",
    "365",
    "366",
    "468",
    "457",
    "450"
   ],
   "type": "num",
   "prompt": "Find $\\sin\\dfrac{4\\pi}{3}$. Use the $\\pi/3$ reference triangle with opposite $\\sqrt{3}$, adjacent $1$ and hypotenuse $2$, and keep the quadrant sign.",
   "answer": -0.8660254037844386,
   "tol": 1e-06,
   "show": "- \\frac{\\sqrt{3}}{2} \\approx -0.8660",
   "sol": "SOH-CAH-TOA on that triangle gives the reference value. Quadrant III makes sine negative, so $\\sin(\\pi/3)=\\sqrt{3}/2$ becomes negative. So $\\sin\\dfrac{4\\pi}{3}=- \\frac{\\sqrt{3}}{2}$. Check the identity: $\\sin^2+\\cos^2=1$ at this angle.",
   "cat": "Unit circle and basic trig"
  },
  {
   "id": "g0-63",
   "g": 0,
   "tags": [
    "348",
    "365",
    "366",
    "468",
    "457",
    "450"
   ],
   "type": "num",
   "prompt": "Find the sum $3+7+11+\\cdots+43$.",
   "answer": 253.0,
   "tol": 0.00025299999999999997,
   "show": "253",
   "sol": "The difference is $4$, and $(43-3)/4+1=11$ terms. $S=\\dfrac{11}{2}(3+43)=253$.",
   "cat": "Arithmetic and geometric series"
  },
  {
   "id": "g0-64",
   "g": 0,
   "tags": [
    "348",
    "365",
    "366",
    "468",
    "457",
    "450"
   ],
   "type": "num",
   "prompt": "Find the sum $2+7+12+\\cdots+47$.",
   "answer": 245.0,
   "tol": 0.000245,
   "show": "245",
   "sol": "The difference is $5$, and $(47-2)/5+1=10$ terms. $S=\\dfrac{10}{2}(2+47)=245$.",
   "cat": "Arithmetic and geometric series"
  },
  {
   "id": "g0-65",
   "g": 0,
   "tags": [
    "348",
    "365",
    "366",
    "468",
    "457",
    "450"
   ],
   "type": "num",
   "prompt": "Find the sum $10+16+22+\\cdots+70$.",
   "answer": 440.0,
   "tol": 0.00043999999999999996,
   "show": "440",
   "sol": "The difference is $6$, and $(70-10)/6+1=11$ terms. $S=\\dfrac{11}{2}(10+70)=440$.",
   "cat": "Arithmetic and geometric series"
  },
  {
   "id": "g0-66",
   "g": 0,
   "tags": [
    "348",
    "365",
    "366",
    "468",
    "457",
    "450"
   ],
   "type": "num",
   "prompt": "Find the sum $20+17+14+\\cdots+2$.",
   "answer": 77.0,
   "tol": 7.7e-05,
   "show": "77",
   "sol": "The difference is $-3$, and $(2-20)/-3+1=7$ terms. $S=\\dfrac{7}{2}(20+2)=77$.",
   "cat": "Arithmetic and geometric series"
  },
  {
   "id": "g0-67",
   "g": 0,
   "tags": [
    "348",
    "365",
    "366",
    "468",
    "457",
    "450"
   ],
   "type": "num",
   "prompt": "Find the sum $1+4+7+\\cdots+100$.",
   "answer": 1717.0,
   "tol": 0.001717,
   "show": "1717",
   "sol": "The difference is $3$, and $(100-1)/3+1=34$ terms. $S=\\dfrac{34}{2}(1+100)=1717$.",
   "cat": "Arithmetic and geometric series"
  },
  {
   "id": "g0-68",
   "g": 0,
   "tags": [
    "348",
    "365",
    "366",
    "468",
    "457",
    "450"
   ],
   "type": "num",
   "prompt": "An annuity pays $200$ at the end of each year for $5$ years. The interest rate is $4\\%$ per year. Find the present value. Give $2$ decimals.",
   "answer": 890.3644662032411,
   "tol": 0.01,
   "show": "890.36",
   "sol": "This is a geometric series with first term $200/1.04$ and ratio $1/1.04$. The sum is $200\\dfrac{1-1.04^{-5}}{0.04}\\approx 890.36$.",
   "cat": "Present value and annuities"
  },
  {
   "id": "g0-69",
   "g": 0,
   "tags": [
    "348",
    "365",
    "366",
    "468",
    "457",
    "450"
   ],
   "type": "num",
   "prompt": "An annuity pays $1000$ at the end of each year for $3$ years. The interest rate is $6\\%$ per year. Find the present value. Give $2$ decimals.",
   "answer": 2673.011949461636,
   "tol": 0.01,
   "show": "2673.01",
   "sol": "This is a geometric series with first term $1000/1.06$ and ratio $1/1.06$. The sum is $1000\\dfrac{1-1.06^{-3}}{0.06}\\approx 2673.01$.",
   "cat": "Present value and annuities"
  },
  {
   "id": "g0-70",
   "g": 0,
   "tags": [
    "348",
    "365",
    "366",
    "468",
    "457",
    "450"
   ],
   "type": "num",
   "prompt": "An annuity pays $750$ at the end of each year for $6$ years. The interest rate is $8\\%$ per year. Find the present value. Give $2$ decimals.",
   "answer": 3467.1597479708926,
   "tol": 0.01,
   "show": "3467.16",
   "sol": "This is a geometric series with first term $750/1.08$ and ratio $1/1.08$. The sum is $750\\dfrac{1-1.08^{-6}}{0.08}\\approx 3467.16$.",
   "cat": "Present value and annuities"
  },
  {
   "id": "g0-71",
   "g": 0,
   "tags": [
    "348",
    "365",
    "366",
    "468",
    "457",
    "450"
   ],
   "type": "num",
   "prompt": "An annuity pays $100$ at the end of each year for $10$ years. The interest rate is $5\\%$ per year. Find the present value. Give $2$ decimals.",
   "answer": 772.1734929184812,
   "tol": 0.01,
   "show": "772.17",
   "sol": "This is a geometric series with first term $100/1.05$ and ratio $1/1.05$. The sum is $100\\dfrac{1-1.05^{-10}}{0.05}\\approx 772.17$.",
   "cat": "Present value and annuities"
  },
  {
   "id": "g0-72",
   "g": 0,
   "tags": [
    "348",
    "365",
    "366",
    "468",
    "457",
    "450"
   ],
   "type": "num",
   "prompt": "An annuity pays $400$ at the end of each year for $7$ years. The interest rate is $3\\%$ per year. Find the present value. Give $2$ decimals.",
   "answer": 2492.1131820886167,
   "tol": 0.01,
   "show": "2492.11",
   "sol": "This is a geometric series with first term $400/1.03$ and ratio $1/1.03$. The sum is $400\\dfrac{1-1.03^{-7}}{0.03}\\approx 2492.11$.",
   "cat": "Present value and annuities"
  }
 ]
};
