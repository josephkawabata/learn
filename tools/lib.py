"""Helpers that turn question definitions into courses/still-math/data/questions.js.
Every answer is computed here (sympy / numpy / scipy), never typed by hand."""
import json, random, re
import sympy as sp
import numpy as np

QUESTIONS = []
COURSES = ["348", "365", "366", "468", "457", "450"]
_counter = {}


def _id(g):
    _counter[g] = _counter.get(g, 0) + 1
    return f"g{g}-{_counter[g]}"


def _tags(t):
    t = t.split() if isinstance(t, str) else t
    for x in t:
        assert x in COURSES, x
    return [x for x in COURSES if x in t]


def js_expr(e):
    s = sp.sstr(e)
    s = s.replace("**", "^")
    s = re.sub(r"\bE\b", "e", s)
    return s


def _num_show(val, dp):
    f = float(val)
    if isinstance(val, (int, sp.Integer)) or (isinstance(val, sp.Rational)):
        return sp.latex(val) + ((r" \approx " + f"{f:.{dp or 4}f}") if not sp.Rational(val).q == 1 and dp else "")
    if isinstance(val, sp.Basic) and val.free_symbols == set():
        return sp.latex(val) + r" \approx " + f"{f:.{dp or 4}f}"
    return f"{f:.{dp}f}" if dp else f"{f:.6g}"


def _store(q, cat):
    if cat:
        q["cat"] = cat
    QUESTIONS.append(q)


def num(g, tags, prompt, val, dp=None, sol="", show=None, cat=None):
    """Numeric answer. dp = decimal places asked; None = exact (tight tolerance)."""
    f = float(val)
    tol = 10 ** (-dp) if dp else 1e-6 * max(1.0, abs(f))
    _store(dict(id=_id(g), g=g, tags=_tags(tags), type="num", prompt=prompt,
                answer=f, tol=tol, show=show or _num_show(val, dp), sol=sol), cat)


def expr(g, tags, prompt, e, vars_, dom=(0.6, 2.4), sol="", show=None, cat=None):
    _store(dict(id=_id(g), g=g, tags=_tags(tags), type="expr", prompt=prompt,
                answer=js_expr(e), vars=list(vars_), dom=list(dom),
                show=show or sp.latex(e), sol=sol), cat)


def mat(g, tags, prompt, M, dp=None, sol="", labels=None, show=None, cat=None):
    M = sp.Matrix(M)
    tol = 10 ** (-dp) if dp else 1e-6
    ans = [[float(M[i, j]) for j in range(M.cols)] for i in range(M.rows)]
    if show is None:
        def cell(v):
            if dp and not (isinstance(v, (sp.Integer, int)) or (isinstance(v, sp.Rational))):
                return f"{float(v):.{dp}f}"
            return sp.latex(v)
        body = r"\\".join("&".join(cell(M[i, j]) for j in range(M.cols)) for i in range(M.rows))
        show = r"\begin{bmatrix}" + body + r"\end{bmatrix}"
    _store(dict(id=_id(g), g=g, tags=_tags(tags), type="mat", prompt=prompt,
                rows=M.rows, cols=M.cols, answer=ans, tol=tol,
                labels=labels, show=show, sol=sol), cat)


def choice(g, tags, prompt, correct, wrong, sol=""):
    opts = [correct] + list(wrong)
    rnd = random.Random(len(QUESTIONS) * 7919 + g)
    order = list(range(len(opts)))
    rnd.shuffle(order)
    options = [opts[i] for i in order]
    QUESTIONS.append(dict(id=_id(g), g=g, tags=_tags(tags), type="choice", prompt=prompt,
                          options=options, answer=order.index(0), show=correct, sol=sol))


def write(groups, path):
    for q in QUESTIONS:
        assert q["tags"], q["id"]
    out = "window.STILLMATH = " + json.dumps(dict(groups=groups, questions=QUESTIONS), ensure_ascii=False, indent=1) + ";\n"
    open(path, "w").write(out)
    print("wrote", len(QUESTIONS), "questions")
