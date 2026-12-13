/* One endless generator per question id. Answers are checked with MATHGEN.equivCheck. */
(function (root, factory) {
  var api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.TOPICGEN = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  function ri(lo, hi) { return lo + Math.floor(Math.random() * (hi - lo + 1)); }
  function reducedPair(nLo, nHi, dLo, dHi) {
    for (var i = 0; i < 40; i++) {
      var n = ri(nLo, nHi), d = ri(Math.max(2, dLo), dHi);
      if (gcd(n, d) === 1 && n !== d) return [n, d];
    }
    return [2, 3];
  }
  function xPow(k) { return k === 1 ? "x" : "x^{" + k + "}"; }
  function shiftExpr(name, v) {
    if (!v) return name;
    return "(" + name + (v > 0 ? "-" + v : "+" + (-v)) + ")";
  }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
  function frac(n, d) {
    if (d < 0) { n = -n; d = -d; }
    var g = gcd(Math.round(n), Math.round(d));
    n = Math.round(n) / g; d = Math.round(d) / g;
    if (d === 1) return String(n);
    return n + "/" + d;
  }
  function latexFrac(n, d) {
    var s = frac(n, d);
    var p = s.split("/");
    if (p.length === 1) return s;
    var sign = "";
    if (p[0].charAt(0) === "-") { sign = "-"; p[0] = p[0].slice(1); }
    return sign + "\\frac{" + p[0] + "}{" + p[1] + "}";
  }
  function eq(answer, tol) { return globalThis.MATHGEN.equivCheck(String(answer), tol || 0); }
  function exprClose(left, right, vars) {
    var names = vars && vars.length ? vars : ["x"];
    var fa = globalThis.MathParse.parse(String(left), names);
    var fb = globalThis.MathParse.parse(String(right), names);
    var samples = [0.4, 0.7, 1.1, 1.6, 2.1, 2.6, 3.2, 3.8, 4.4, 0.9, 1.4, 2.4];
    var good = 0;
    for (var i = 0; i < samples.length; i++) {
      var env = {};
      names.forEach(function (name, k) { env[name] = samples[(i + k * 3) % samples.length]; });
      var av = fa(env), bv = fb(env);
      if (typeof av !== "number" || typeof bv !== "number") return false;
      if (!isFinite(av) || !isFinite(bv)) {
        if (!isFinite(av) && !isFinite(bv)) { good++; continue; }
        return false;
      }
      if (Math.abs(av - bv) > 1e-3 * Math.max(1, Math.abs(av), Math.abs(bv))) return false;
      good++;
    }
    return good >= 8;
  }
  function normCdf(z) {
    var t = 1 / (1 + 0.2316419 * Math.abs(z));
    var d = 0.3989422804014327 * Math.exp(-0.5 * z * z);
    var p = d * t * (0.319381530 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
    return z >= 0 ? 1 - p : p;
  }
  function phi(z) { return Math.exp(-0.5 * z * z) / Math.sqrt(2 * Math.PI); }

  function problem(spec) {
    var p = spec;
    p.check = function (raw) {
      if (raw == null) return false;
      if (p.kind === "choice") {
        if (typeof raw === "number") return raw === p.answerIndex;
        return String(raw).replace(/\s+/g, " ").trim() === String(p.submit).replace(/\s+/g, " ").trim();
      }
      if (p.kind === "expr" && p.vars) return exprClose(p.submit, raw, p.vars);
      if (p.kind === "mat") {
        var got = Array.isArray(raw) ? [].concat.apply([], raw) : String(raw).split(",");
        got = got.map(function (s) { return String(s).trim(); }).filter(function (s) { return s.length; });
        if (got.length !== p.cells.length) return false;
        if (p.ordered) {
          for (var i = 0; i < got.length; i++) if (!eq(p.cells[i], p.tol)(got[i])) return false;
          return true;
        }
        return eq(p.cells.join(", "), p.tol)(got.join(", "));
      }
      return eq(p.submit, p.tol)(raw);
    };
    return p;
  }

  function numP(topic, variants, prompt, submit, alt, show, sol, help, tol) {
    return problem({
      topic: topic, variants: variants, kind: "num", prompt: prompt, help: help || "A fraction, decimal, or expression such as sqrt(2) or pi is fine.",
      submit: String(submit), alt: String(alt), wrong: "999999", show: show, sol: sol, tol: tol || 0
    });
  }
  function exprP(topic, variants, prompt, submit, alt, show, sol, vars) {
    return problem({
      topic: topic, variants: variants, kind: "expr", prompt: prompt,
      help: "Enter an expression. Use ^ for powers and ln() for the natural log. Parentheses and * are optional.",
      submit: submit, alt: alt, wrong: "0", show: show, sol: sol, tol: 0, vars: vars || ["x"]
    });
  }
  function matP(topic, variants, prompt, cells, altCells, rows, cols, show, sol, ordered, help) {
    return problem({
      topic: topic, variants: variants, kind: "mat", prompt: prompt,
      help: help || "Fill every box. Fractions are fine. Order matters for a vector; a pair of roots may be in either order.",
      cells: cells.map(String), alt: altCells.join(", "), submit: cells.join(", "), wrong: cells.map(function () { return "999999"; }).join(", "),
      rows: rows, cols: cols, ordered: ordered !== false, show: show, sol: sol, tol: 0
    });
  }
  function choiceP(topic, variants, prompt, correct, distractors, sol) {
    var texts = [correct].concat(distractors);
    var order = texts.map(function (_, i) { return i; });
    for (var i = order.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = order[i]; order[i] = order[j]; order[j] = tmp;
    }
    var options = order.map(function (i) { return texts[i]; });
    return problem({
      topic: topic, variants: variants, kind: "choice", prompt: prompt,
      help: "Choose one answer.",
      options: options, answerIndex: order.indexOf(0), submit: correct, alt: correct.replace(/ /g, "  "),
      wrong: distractors[0], show: correct, sol: sol
    });
  }

  var gens = {};
  var meta = [];
  function reg(ids, topic, fn) {
    ids.forEach(function (id) {
      gens[id] = function () {
        var made = fn();
        made.id = id;
        made.topic = made.topic || topic;
        return made;
      };
      meta.push({ id: id, topic: topic, course: id.indexOf("g0-") === 0 ? "Math Fundamentals" : "Math" });
    });
  }

  /* ---------- High school ---------- */
  reg(["g0-1", "g0-13", "g0-14", "g0-15", "g0-16", "g0-17"], "Fractions and order of operations", function () {
    var A = reducedPair(1, 7, 2, 6), B = reducedPair(1, 5, 2, 6), C = reducedPair(1, 4, 2, 5), D = reducedPair(1, 3, 2, 4);
    var a = A[0], b = A[1], c = B[0], d = B[1], e = C[0], f = C[1], p = D[0], q = D[1];
    var how = Math.random() < 0.5 ? "times" : "div";
    var plus = Math.random() < 0.5;
    var left = a / b, mid = how === "times" ? (c / d) * (e / f) : (c / d) / (e / f), power = (p / q) * (p / q);
    var val = left + (plus ? mid : -mid) - power;
    var midTex = how === "times" ? "\\dfrac{" + c + "}{" + d + "}\\times\\dfrac{" + e + "}{" + f + "}" : "\\dfrac{" + c + "}{" + d + "}\\div\\dfrac{" + e + "}{" + f + "}";
    var sign = plus ? "+" : "-";
    var n = Math.round(val * 1e9), den = 1e9;
    var g = gcd(n, den);
    /* rebuild exact rational */
    function R(n0, d0) { return { n: n0, d: d0 }; }
    function mul(x, y) { return { n: x.n * y.n, d: x.d * y.d }; }
    function sub(x, y) { return { n: x.n * y.d - y.n * x.d, d: x.d * y.d }; }
    function add(x, y) { return { n: x.n * y.d + y.n * x.d, d: x.d * y.d }; }
    var L = R(a, b), M = how === "times" ? mul(R(c, d), R(e, f)) : { n: c * f, d: d * e }, Pw = mul(R(p, q), R(p, q));
    var exact = sub(plus ? add(L, M) : sub(L, M), Pw);
    var shown = frac(exact.n, exact.d);
    return numP("Fractions", 4,
      "Evaluate $\\dfrac{" + a + "}{" + b + "}" + sign + midTex + "-\\left(\\dfrac{" + p + "}{" + q + "}\\right)^{2}$, using the usual order of operations. A fraction is fine.",
      shown, frac(exact.n * 2, exact.d * 2), latexFrac(exact.n, exact.d),
      "Powers and products come first, then add or subtract. The value is $" + latexFrac(exact.n, exact.d) + "$.");
  });

  reg(["g0-2", "g0-18", "g0-19", "g0-20", "g0-21", "g0-22"], "Percent change", function () {
    var amount = pick([200, 400, 500, 800, 1000, 2000]);
    var first = pick([10, 20, 25, -10, -20, 5, 8]);
    var second = pick([10, -10, 20, -20, 5, -25, 4]);
    var r1 = 1 + first / 100, r2 = 1 + second / 100;
    var pct = 100 * (r1 * r2 - 1);
    var word = function (p) { return p > 0 ? "rises by $" + p : "falls by $" + (-p); };
    var exact = Math.round(pct * 1000) / 1000;
    var dp = Math.abs(exact - Math.round(exact)) < 1e-9 ? 0 : 2;
    var shown = dp ? pct.toFixed(2) : String(Math.round(pct));
    return numP("Percent change", 4,
      "A salary of $" + amount + "$ " + word(first) + "\\%$ and then " + word(second) + "\\%$. What is the percent change from the original salary? Enter a negative number if it fell." + (dp ? " Give 2 decimals." : ""),
      shown, dp ? shown + "0" : frac(Math.round(pct) * 2, 2), shown,
      "Multiply by $" + r1 + "$ and then $" + r2 + "$. The percent change is $" + shown + "$. Equal percent moves in opposite directions do not cancel.",
      dp ? "Give 2 decimals." : "A whole number or 2 decimals.",
      dp ? 0.01 : 0);
  });

  reg(["g0-3", "g0-23", "g0-24", "g0-25", "g0-26", "g0-27"], "Exponents and roots", function () {
    var pairs = [[48, 3], [18, 2], [50, 2], [12, 3], [32, 2], [75, 3], [36, 4], [16, 4], [8, 2]];
    var pr = pick(pairs);
    var numE = ri(3, 6), denE = ri(1, numE - 2);
    var coeff = Math.round(Math.sqrt(pr[0] / pr[1]));
    var exp = numE - denE;
    var pow = function (n) { return n === 1 ? "x" : "x^{" + n + "}"; };
    var submit = coeff + "*" + (exp === 1 ? "x" : "x^" + exp);
    var alt = coeff + (exp === 1 ? "x" : "x^" + exp);
    return exprP("Exponents and roots", 8,
      "Simplify $\\dfrac{\\sqrt{" + pr[0] + "}\\, " + pow(numE) + "}{\\sqrt{" + pr[1] + "}\\, " + pow(denE) + "}$ for $x>0$. Enter an expression in $x$.",
      submit, alt, coeff + xPow(exp),
      "$\\sqrt{" + pr[0] + "}/\\sqrt{" + pr[1] + "}=" + coeff + "$ and the powers of $x$ leave $" + xPow(exp) + "$.");
  });

  reg(["g0-4", "g0-28", "g0-29", "g0-30", "g0-31", "g0-32"], "Logarithms", function () {
    var diff = Math.random() < 0.5;
    var a = ri(1, 5), b = ri(2, 6), c = ri(2, 8);
    var root, prompt, sol;
    if (diff) {
      root = frac(b * c, a);
      var ax = a === 1 ? "x" : a + "x";
      prompt = "Solve $\\ln(" + ax + ")-\\ln(" + b + ")=\\ln(" + c + ")$. Enter $x$. A fraction is fine.";
      sol = "The difference rule gives $\\ln(" + ax + "/" + b + ")=\\ln " + c + "$, so $x=" + latexFrac(b * c, a) + "$.";
    } else {
      root = frac(c, a * b);
      var ax2 = a === 1 ? "x" : a + "x";
      prompt = "Solve $\\ln(" + ax2 + ")+\\ln(" + b + ")=\\ln(" + c + ")$. Enter $x$. A fraction is fine.";
      sol = "The sum rule gives $\\ln(" + (a * b) + "x)=\\ln " + c + "$, so $x=" + latexFrac(c, a * b) + "$.";
    }
    return numP("Logarithms", 2, prompt, root, frac(Number(root.split("/")[0] || root) * 2, (root.split("/")[1] || 1) * 2), root.indexOf("/") < 0 ? root : latexFrac(root.split("/")[0], root.split("/")[1]), sol);
  });

  reg(["g0-5", "g0-33", "g0-34", "g0-35", "g0-36", "g0-37"], "Quadratic equations", function () {
    var r1 = ri(-5, 2), r2 = ri(r1 + 1, 6);
    var A = pick([1, 1, 2]);
    var B = -A * (r1 + r2), C = A * r1 * r2;
    function term(coef, v) {
      if (coef === 0) return "";
      var sign = coef > 0 ? "+" : "-";
      var body = Math.abs(coef) === 1 ? v : Math.abs(coef) + v;
      return sign + body;
    }
    var poly = (A === 1 ? "" : A) + "x^2" + term(B, "x") + (C === 0 ? "" : (C > 0 ? "+" : "") + C);
    poly = poly.replace(/\^\^/g, "^").replace(/x\^2\+-/g, "x^2-");
    if (poly.charAt(0) === "+") poly = poly.slice(1);
    var cells = [String(r1), String(r2)];
    return matP("Quadratic equations", 1,
      "Solve $" + poly.replace(/\^/g, "^").replace(/x\^2/g, "x^{2}") + "=0$. Enter both roots. Fractions are fine, and either order is accepted.",
      cells, [String(r2), String(r1)], 1, 2,
      "\\begin{bmatrix}" + r1 + "&" + r2 + "\\end{bmatrix}",
      "The polynomial is $" + A + "(x-(" + r1 + "))(x-(" + r2 + "))$. The roots are $" + r1 + "$ and $" + r2 + "$.",
      false, "Enter both roots in the two boxes. Either order is fine.");
  });

  reg(["g0-6", "g0-38", "g0-39", "g0-40", "g0-41", "g0-42"], "Linear systems", function () {
    var x = ri(-4, 4), y = ri(-4, 4);
    var a1 = ri(1, 3), b1 = pick([-2, -1, 1, 2, 3]);
    var a2 = ri(1, 3), b2 = pick([-3, -1, 1, 2]);
    var guard = 0;
    while ((b2 === 0 || a1 * b2 === a2 * b1) && guard++ < 8) b2 = pick([-3, -2, -1, 1, 2, 3]);
    var c1 = a1 * x + b1 * y, c2 = a2 * x + b2 * y;
    function eq(a, b, c) {
      var left = (a === 1 ? "" : a) + "x";
      left += (b < 0 ? "" : "+") + (Math.abs(b) === 1 ? (b < 0 ? "-" : "") + "y" : b + "y");
      return left + "=" + c;
    }
    return matP("Linear systems", 1,
      "Solve $" + eq(a1, b1, c1) + "$ and $" + eq(a2, b2, c2) + "$. Enter $(x,y)$ as a column.",
      [String(x), String(y)], [frac(x * 2, 2), frac(y * 2, 2)], 2, 1,
      "\\begin{bmatrix}" + x + "\\\\" + y + "\\end{bmatrix}",
      "Substitution or elimination gives $x=" + x + "$ and $y=" + y + "$.",
      true);
  });

  reg(["g0-7", "g0-43", "g0-44", "g0-45", "g0-46", "g0-47"], "Absolute-value inequalities", function () {
    var a = pick([1, 2, -2, 3, -1]);
    var b = ri(-4, 4), c = ri(2, 8);
    var lo = (-c - b) / a, hi = (c - b) / a;
    if (lo > hi) { var s = lo; lo = hi; hi = s; }
    var cells = [frac(Math.round(lo * a), a), frac(Math.round(hi * a), a)];
    /* exact endpoints: |a x + b| <= c ⇒ lo, hi swapped if a < 0 already handled by numeric division of integers */
    var loN = -c - b, hiN = c - b, den = a;
    if (den < 0) { var t = loN; loN = hiN; hiN = t; den = -den; loN = -loN; hiN = -hiN; }
    /* Wait, recompute carefully */
    var left = (-c - b) / a, right = (c - b) / a;
    var L = Math.min(left, right), R = Math.max(left, right);
    var Ln = Math.round(L * Math.abs(a)), Rn = Math.round(R * Math.abs(a)), dd = Math.abs(a);
    cells = [frac(Ln, dd), frac(Rn, dd)];
    var expr = (a === 1 ? "x" : (a === -1 ? "-x" : a + "x")) + (b > 0 ? "+" + b : (b < 0 ? b : ""));
    return matP("Absolute-value inequalities", 1,
      "Solve $|" + expr + "|\\le " + c + "$. Enter the lower and upper endpoints, in that order.",
      cells, [frac(Ln * 2, dd * 2), frac(Rn * 2, dd * 2)], 1, 2,
      latexFrac(Ln, dd) + "\\le x\\le " + latexFrac(Rn, dd),
      "Rewrite as $-" + c + "\\le " + expr + "\\le " + c + "$ and solve the two linear inequalities.",
      true);
  });

  reg(["g0-8", "g0-48", "g0-49", "g0-50", "g0-51", "g0-52"], "Function inverses", function () {
    var scale = pick([1, 1, 2, 3]);
    var shift = ri(-3, 5);
    var gtex = (scale === 1 ? "x" : scale + "x") + (shift > 0 ? "+" + shift : (shift < 0 ? shift : ""));
    var submit, alt, show;
    if (scale === 1) {
      submit = shift === 0 ? "x^2" : "x^2" + (shift > 0 ? "-" + shift : "+" + (-shift));
      alt = shift === 0 ? "x*x" : "(x^2" + (shift > 0 ? "-" + shift : "+" + (-shift)) + ")";
      show = "x^{2}" + (shift === 0 ? "" : (shift > 0 ? "-" + shift : "+" + (-shift)));
    } else {
      submit = "(x^2" + (shift > 0 ? "-" + shift : (shift < 0 ? "+" + (-shift) : "")) + ")/" + scale;
      alt = "x^2/" + scale + (shift === 0 ? "" : (shift > 0 ? "-" + frac(shift, scale) : "+" + frac(-shift, scale)));
      show = "\\frac{x^{2}" + (shift > 0 ? "-" + shift : (shift < 0 ? "+" + (-shift) : "")) + "}{" + scale + "}";
    }
    return exprP("Function inverses", 2,
      "Let $f(x)=\\sqrt{x}$, defined for $x\\ge 0$, and $g(x)=" + gtex + "$. Find a formula for $(f\\circ g)^{-1}(x)$.",
      submit, alt, show,
      "The composition is $\\sqrt{" + gtex + "}$. Square both sides and solve for the inside. The inverse is $" + show + "$.");
  });

  reg(["g0-9", "g0-53", "g0-54", "g0-55", "g0-56", "g0-57"], "Slope", function () {
    var x1 = ri(-4, 3), y1 = ri(-4, 4), x2 = ri(x1 + 1, x1 + 6), y2 = ri(-5, 6);
    var submit = frac(y2 - y1, x2 - x1);
    return numP("Slope", 1,
      "A line passes through $(" + x1 + "," + y1 + ")$ and $(" + x2 + "," + y2 + ")$. Find its slope. A fraction is fine.",
      submit, frac((y2 - y1) * 2, (x2 - x1) * 2), latexFrac(y2 - y1, x2 - x1),
      "Slope is $\\dfrac{" + y2 + "-(" + y1 + ")}{" + x2 + "-(" + x1 + ")}=" + latexFrac(y2 - y1, x2 - x1) + "$.");
  });

  reg(["g0-10", "g0-58", "g0-59", "g0-60", "g0-61", "g0-62"], "Unit circle", function () {
    var angles = [
      { n: 0, d: 1, tex: "0", sin: "0", cos: "1", ref: "0" },
      { n: 1, d: 6, tex: "\\pi/6", sin: "1/2", cos: "sqrt(3)/2" },
      { n: 1, d: 4, tex: "\\pi/4", sin: "sqrt(2)/2", cos: "sqrt(2)/2" },
      { n: 1, d: 3, tex: "\\pi/3", sin: "sqrt(3)/2", cos: "1/2" },
      { n: 1, d: 2, tex: "\\pi/2", sin: "1", cos: "0" },
      { n: 2, d: 3, tex: "2\\pi/3", sin: "sqrt(3)/2", cos: "-1/2" },
      { n: 3, d: 4, tex: "3\\pi/4", sin: "sqrt(2)/2", cos: "-sqrt(2)/2" },
      { n: 5, d: 6, tex: "5\\pi/6", sin: "1/2", cos: "-sqrt(3)/2" },
      { n: 1, d: 1, tex: "\\pi", sin: "0", cos: "-1" },
      { n: 7, d: 6, tex: "7\\pi/6", sin: "-1/2", cos: "-sqrt(3)/2" },
      { n: 5, d: 4, tex: "5\\pi/4", sin: "-sqrt(2)/2", cos: "-sqrt(2)/2" },
      { n: 4, d: 3, tex: "4\\pi/3", sin: "-sqrt(3)/2", cos: "-1/2" },
      { n: 3, d: 2, tex: "3\\pi/2", sin: "-1", cos: "0" },
      { n: 5, d: 3, tex: "5\\pi/3", sin: "-sqrt(3)/2", cos: "1/2" },
      { n: 7, d: 4, tex: "7\\pi/4", sin: "-sqrt(2)/2", cos: "sqrt(2)/2" },
      { n: 11, d: 6, tex: "11\\pi/6", sin: "-1/2", cos: "sqrt(3)/2" }
    ];
    var ang = pick(angles);
    var fn = Math.random() < 0.5 ? "sin" : "cos";
    var submit = ang[fn];
    var alt = submit.indexOf("sqrt(2)/2") >= 0 ? submit.replace("sqrt(2)/2", "1/sqrt(2)") : (submit.indexOf("/") >= 0 ? submit : submit + ".0");
    if (submit === "sqrt(3)/2" || submit === "-sqrt(3)/2") alt = submit.replace("sqrt(3)/2", "sqrt(3)/2");
    if (alt === submit) alt = "(" + submit + ")";
    return numP("Unit circle", 2,
      "Find $\\" + fn + " " + ang.tex + "$. Use a reference triangle and keep the quadrant sign. A fraction is fine.",
      submit, alt, submit.replace(/sqrt\(([^)]+)\)/g, "\\sqrt{$1}"),
      "Reduce the angle to a reference angle in the first quadrant, read sine or cosine from the triangle, then apply the sign of quadrant.");
  });

  reg(["g0-11", "g0-63", "g0-64", "g0-65", "g0-66", "g0-67"], "Arithmetic series", function () {
    var first = ri(2, 12), diff = pick([2, 3, 4, 5]);
    var steps = ri(4, 10);
    var last = first + diff * steps;
    var n = steps + 1;
    var total = n * (first + last) / 2;
    var submit = frac(n * (first + last), 2);
    return numP("Arithmetic series", 1,
      "Find the sum $" + first + "+" + (first + diff) + "+" + (first + 2 * diff) + "+\\cdots+" + last + "$.",
      submit, frac(n * (first + last) * 2, 4), latexFrac(n * (first + last), 2),
      "There are $" + n + "$ terms and the difference is $" + diff + "$. $S=\\dfrac{" + n + "}{2}(" + first + "+" + last + ")$.");
  });

  reg(["g0-12", "g0-68", "g0-69", "g0-70", "g0-71", "g0-72"], "Annuities", function () {
    var pay = pick([100, 200, 250, 400, 500]);
    var years = ri(3, 8);
    var rate = pick([4, 5, 6, 8, 10]);
    var r = rate / 100;
    var value = pay * (1 - Math.pow(1 + r, -years)) / r;
    var shown = value.toFixed(2);
    return numP("Annuities", 1,
      "An annuity pays $" + pay + "$ at the end of each year for $" + years + "$ years. The interest rate is $" + rate + "\\%$ per year. Find the present value. Give 2 decimals.",
      shown, shown + "0", shown,
      "This is a geometric series. $PV=" + pay + "\\dfrac{1-(1+" + r + ")^{-" + years + "}}{" + r + "}\\approx " + shown + "$.",
      "Give 2 decimals.", 0.01);
  });

  /* ---------- Group 1 calculus ---------- */
  reg(["g1-1"], "Derivative of x^n ln x", function () {
    var n = ri(2, 5);
    var k = n - 1;
    var powAns = k === 1 ? "x" : "x^" + k;
    var submit = n + "*" + powAns + "*ln(x)+" + powAns;
    var alt = n + powAns + "*ln(x)+" + powAns;
    return exprP("Derivatives", 4,
      "Find $\\dfrac{d}{dx}\\big[x^{" + n + "}\\ln x\\big]$.",
      submit, alt, n + xPow(k) + "\\ln x+" + xPow(k),
      "Product rule: $" + n + xPow(k) + "\\ln x+x^{" + n + "}\\cdot\\frac{1}{x}$.");
  });
  reg(["g1-2"], "Definite integral", function () {
    var a = ri(1, 4);
    var val = (a / 2) * (Math.E * Math.E - 1) + 1;
    var shown = val.toFixed(3);
    var term = a === 1 ? "x" : a + "x";
    return numP("Integrals", 4,
      "Evaluate $\\displaystyle\\int_1^{e}\\left(" + term + "+\\frac{1}{x}\\right)dx$. Give an exact value or 3 decimals.",
      shown, shown + "0", shown,
      "The antiderivative is $\\dfrac{" + a + "}{2}x^{2}+\\ln x$. From $1$ to $e$ that is $" + shown + "$ to 3 decimals.",
      "Give 3 decimals, or an exact expression in e.", 0.001);
  });
  reg(["g1-3"], "Taylor expansion", function () {
    var which = pick(["ln", "exp", "geom"]);
    if (which === "ln") return exprP("Taylor", 3, "Write the second-order Taylor expansion of $\\ln(1+x)$ around $x=0$ as a polynomial in $x$.", "x-x^2/2", "x-0.5*x^2", "x-\\frac{1}{2}x^{2}", "$f(0)=0$, $f'(0)=1$, $f''(0)=-1$, so $x-x^{2}/2$.");
    if (which === "exp") return exprP("Taylor", 3, "Write the second-order Taylor expansion of $e^{x}$ around $x=0$ as a polynomial in $x$.", "1+x+x^2/2", "1+x+0.5*x^2", "1+x+\\frac{1}{2}x^{2}", "$e^{0}=1$, the first two derivatives are also $1$ at $0$.");
    return exprP("Taylor", 3, "Write the second-order Taylor expansion of $\\dfrac{1}{1-x}$ around $x=0$ as a polynomial in $x$.", "1+x+x^2", "1+x+x*x", "1+x+x^{2}", "The geometric series $1+x+x^{2}+\\cdots$ truncated after $x^{2}$.");
  });
  reg(["g1-4"], "Gradient", function () {
    var pt = pick([[1, 0, "0", "2"], [2, 0, "0", "6"], [1, 1, "2+e", "1+e"]]);
    return matP("Gradient", 3,
      "Let $f(x,y)=x^{2}y+e^{xy}$. Find $\\nabla f(" + pt[0] + "," + pt[1] + ")$ as a column. Entries may use $e$.",
      [pt[2], pt[3]], ["(" + pt[2] + ")", "(" + pt[3] + ")"], 2, 1,
      "\\begin{bmatrix}" + pt[2] + "\\\\" + pt[3] + "\\end{bmatrix}",
      "$f_x=2xy+ye^{xy}$ and $f_y=x^{2}+xe^{xy}$. At this point the gradient is $(" + pt[2] + "," + pt[3] + ")$.",
      true);
  });
  reg(["g1-5"], "Hessian", function () {
    var which = pick(["10", "00"]);
    var cells = which === "10" ? ["0", "3", "3", "1"] : ["0", "1", "1", "0"];
    var pt = which === "10" ? "(1,0)" : "(0,0)";
    return matP("Hessian", 2,
      "Let $f(x,y)=x^{2}y+e^{xy}$. Find the Hessian at $" + pt + "$.",
      cells, cells.map(function (c) { return c + ".0"; }), 2, 2,
      "\\begin{bmatrix}" + cells[0] + "&" + cells[1] + "\\\\" + cells[2] + "&" + cells[3] + "\\end{bmatrix}",
      "Differentiate the gradient again. At $" + pt + "$ the Hessian has entries $" + cells.join(", ") + "$.",
      true);
  });
  reg(["g1-6"], "Sum of squares derivative", function () {
    var xs = [ri(1, 3), ri(1, 4), ri(2, 5)];
    var b = ri(0, 3);
    var ys = xs.map(function (x) { return b * x + ri(-2, 2); });
    var grad = 0;
    for (var i = 0; i < 3; i++) grad += -2 * xs[i] * (ys[i] - b * xs[i]);
    return numP("Least squares derivative", 1,
      "Let $S(b)=\\sum_{i=1}^{3}(y_i-bx_i)^{2}$ with $x=(" + xs.join(",") + ")$ and $y=(" + ys.join(",") + ")$. Find $S'(" + b + ")$.",
      String(grad), frac(grad, 1), String(grad),
      "$S'(b)=-2\\sum x_i(y_i-bx_i)$. At $b=" + b + "$ that equals $" + grad + "$.");
  });
  reg(["g1-7"], "Delta method", function () {
    var mu = pick([4, 9, 16]);
    var variance = pick([0.25, 0.16, 1]);
    var v = variance / (4 * mu);
    var shown = v.toFixed(5);
    return numP("Delta method", 3,
      "An estimator has mean $" + mu + "$ and variance $" + variance + "$. Use the delta method to approximate $\\mathrm{Var}(\\sqrt{\\hat\\theta})$. Give 5 decimals.",
      shown, shown + "0", shown,
      "$g'(\\theta)=1/(2\\sqrt{\\theta})$. Then $g'(" + mu + ")^{2}\\times " + variance + "=" + shown + "$.",
      "Give 5 decimals.", 0.00002);
  });
  reg(["g1-8"], "Log-wage percent", function () {
    var beta = pick([0.05, 0.08, 0.1, 0.02, 0.04]);
    var pct = 100 * (Math.exp(beta) - 1);
    var shown = pct.toFixed(2);
    return numP("Log percent change", 5,
      "In $\\ln(\\text{wage})=1.2+" + beta + "\\,\\text{educ}+u$, one more year of education changes the wage by exactly what percent? Give 2 decimals.",
      shown, shown + "0", shown,
      "The exact percent change is $100(e^{" + beta + "}-1)=" + shown + "$, not $100\\times " + beta + "$.",
      "Give 2 decimals.", 0.01);
  });
  reg(["g1-9"], "Improper integral", function () {
    var lam = ri(1, 4);
    var exponent = lam === 1 ? "x" : lam + "x";
    return numP("Improper integrals", 4,
      "Evaluate $\\displaystyle\\int_0^{\\infty} x e^{-" + exponent + "}\\,dx$. A fraction is fine.",
      frac(1, lam * lam), frac(2, 2 * lam * lam), latexFrac(1, lam * lam),
      "Integration by parts gives $1/\\lambda^{2}$. Here $\\lambda=" + lam + "$, so the value is $" + latexFrac(1, lam * lam) + "$.");
  });

  /* ---------- Group 2 linear algebra ---------- */
  reg(["g2-1"], "Matrix inverse", function () {
    var mats = [
      { a: 4, b: 3, c: 2, d: 2 },
      { a: 2, b: 1, c: 1, d: 1 },
      { a: 3, b: 1, c: 1, d: 1 },
      { a: 5, b: 2, c: 2, d: 1 }
    ];
    var m = pick(mats);
    var det = m.a * m.d - m.b * m.c;
    var cells = [frac(m.d, det), frac(-m.b, det), frac(-m.c, det), frac(m.a, det)];
    return matP("Inverse", 4,
      "Find $A^{-1}$ for $A=\\begin{bmatrix}" + m.a + "&" + m.b + "\\\\" + m.c + "&" + m.d + "\\end{bmatrix}$. Fractions are fine.",
      cells, cells.map(function (c) { return "(" + c + ")"; }), 2, 2,
      "\\begin{bmatrix}" + latexFrac(m.d, det) + "&" + latexFrac(-m.b, det) + "\\\\" + latexFrac(-m.c, det) + "&" + latexFrac(m.a, det) + "\\end{bmatrix}",
      "Use $\\frac{1}{ad-bc}\\begin{bmatrix}d&-b\\\\-c&a\\end{bmatrix}$. Here $\\det A=" + det + "$.",
      true);
  });
  reg(["g2-2"], "Trace of residual maker", function () {
    var n = pick([20, 30, 40, 50, 80]);
    var k = ri(2, 6);
    return numP("Projection trace", 4,
      "A regression has $n=" + n + "$ observations and $k=" + k + "$ regressors (including the constant). Find $\\operatorname{tr}(M)$ where $M=I-P_X$.",
      String(n - k), frac(n - k, 1), String(n - k),
      "$\\operatorname{tr}(P_X)=k$, so $\\operatorname{tr}(M)=n-k=" + (n - k) + "$.");
  });
  reg(["g2-3"], "Projection matrix", function () {
    var x2 = ri(1, 4);
    var s = 1 + x2 * x2;
    var cells = [frac(1, s), frac(x2, s), frac(x2, s), frac(x2 * x2, s)];
    return matP("Projection", 3,
      "Let $X=\\begin{bmatrix}1\\\\" + x2 + "\\end{bmatrix}$. Find $P=X(X'X)^{-1}X'$. Fractions are fine.",
      cells, cells.slice(), 2, 2,
      "\\frac{1}{" + s + "}XX'",
      "$X'X=" + s + "$, so $P=\\frac{1}{" + s + "}XX'$.",
      true);
  });
  reg(["g2-4"], "Quadratic form gradient", function () {
    var a = ri(1, 4), b = ri(0, 3), c = ri(1, 4);
    var x = ri(0, 3), y = ri(0, 3);
    var gx = 2 * a * x + 2 * b * y, gy = 2 * b * x + 2 * c * y;
    return matP("Quadratic form", 2,
      "Let $A=\\begin{bmatrix}" + a + "&" + b + "\\\\" + b + "&" + c + "\\end{bmatrix}$ and $x=(" + x + "," + y + ")'$. Find $\\partial(x'Ax)/\\partial x$ as a column.",
      [String(gx), String(gy)], [frac(gx, 1), frac(gy, 1)], 2, 1,
      "\\begin{bmatrix}" + gx + "\\\\" + gy + "\\end{bmatrix}",
      "For symmetric $A$, the gradient is $2Ax$.",
      true);
  });
  reg(["g2-5"], "Ridge eigenvalues", function () {
    var p = ri(2, 6), q = ri(1, p - 1), lam = ri(1, 3);
    var lo = q + lam, hi = p + lam;
    return matP("Ridge eigenvalues", 3,
      "For diagonal $X'X=\\mathrm{diag}(" + p + "," + q + ")$ and ridge parameter $\\lambda=" + lam + "$, find the two eigenvalues of $X'X+\\lambda I$ in increasing order.",
      [String(lo), String(hi)], [String(hi), String(lo)], 1, 2,
      lo + ", " + hi,
      "Adding $\\lambda I$ adds $\\lambda$ to each eigenvalue of $X'X$.",
      false, "Enter both eigenvalues. Either order is fine.");
  });
  reg(["g2-6"], "Companion eigenvalue", function () {
    var pairs = [[1, 2, 2], [2, 3, 3], [0, 2, "sqrt(2)"], [3, 4, 4]];
    var row = pick(pairs.filter(function (r) { return typeof r[2] === "number"; }));
    return numP("Companion matrix", 3,
      "The AR(2) $y_t=" + (row[0] === 1 ? "" : row[0]) + "y_{t-1}+" + row[1] + "y_{t-2}+\\varepsilon_t$ has companion matrix $\\begin{bmatrix}" + row[0] + "&" + row[1] + "\\\\1&0\\end{bmatrix}$. Find its larger eigenvalue. A fraction or radical is fine.",
      String(row[2]), frac(row[2], 1), String(row[2]),
      "The characteristic equation is $\\lambda^{2}-" + row[0] + "\\lambda-" + row[1] + "=0$. The larger root is $" + row[2] + "$.");
  });
  reg(["g2-7"], "Kronecker product", function () {
    var a = ri(0, 3), b = ri(0, 3), c = ri(0, 2), d = ri(1, 3), p = ri(1, 3), q = ri(0, 3);
    var cells = [a * p, b * p, a * q, b * q, c * p, d * p, c * q, d * q].map(String);
    return matP("Kronecker product", 1,
      "Find $A\\otimes b$ for $A=\\begin{bmatrix}" + a + "&" + b + "\\\\" + c + "&" + d + "\\end{bmatrix}$ and $b=\\begin{bmatrix}" + p + "\\\\" + q + "\\end{bmatrix}$ (a $4\\times 2$ matrix).",
      cells, cells.map(function (x) { return x + ".0"; }), 4, 2,
      "each $a_{ij}$ becomes the block $a_{ij}b$",
      "Replace each entry $a_{ij}$ by the $2\\times 1$ block $a_{ij}b$.",
      true);
  });
  reg(["g2-8"], "Idempotent eigenvalues", function () {
    return choiceP("Idempotent matrices", 1,
      "A symmetric idempotent matrix $M$ (such as a projection) has which possible eigenvalues?",
      "Only 0 and 1",
      ["Only 1", "Any value in [-1,1]", "Only 0 and -1"],
      "If $Mv=\\lambda v$ and $M^{2}=M$, then $\\lambda=\\lambda^{2}$, so $\\lambda\\in\\{0,1\\}$.");
  });
  reg(["g2-9"], "Positive definite", function () {
    var a = pick([2, 3, 4]);
    return choiceP("Positive definite", 3,
      "For which $c$ is $\\begin{bmatrix}" + a + "&c\\\\c&" + a + "\\end{bmatrix}$ positive definite?",
      "|c|<" + a,
      ["c>0", "|c|<" + (a * a), "c<" + a],
      "Need the leading minor $" + a + ">0$ and determinant $" + (a * a) + "-c^{2}>0$.");
  });

  /* ---------- Group 3 probability ---------- */
  reg(["g3-1"], "Variance of a linear combination", function () {
    var vx = pick([1, 4, 9]), vy = pick([1, 4, 9]), cov = pick([0, 1, -1, 2]);
    var A = ri(1, 3), B = pick([-3, -2, -1, 2]);
    var val = A * A * vx + B * B * vy + 2 * A * B * cov;
    return numP("Linear combination variance", 4,
      "$\\mathrm{Var}(X)=" + vx + "$, $\\mathrm{Var}(Y)=" + vy + "$ and $\\mathrm{Cov}(X,Y)=" + cov + "$. Find $\\mathrm{Var}(" + A + "X" + (B < 0 ? B : "+" + B) + "Y)$.",
      String(val), frac(val, 1), String(val),
      "Expand $\\mathrm{Var}(aX+bY)=a^{2}\\mathrm{Var}X+b^{2}\\mathrm{Var}Y+2ab\\mathrm{Cov}$.");
  });
  reg(["g3-2"], "Covariance of sums and differences", function () {
    var vx = pick([1, 4]), vy = pick([1, 4, 9]), cov = pick([0, 1, 0.5]);
    if (vx === vy) vy = vx === 9 ? 4 : vx + 3;
    var val = vx - vy;
    var shown = Number.isInteger(val) ? String(val) : val.toFixed(1);
    return numP("Covariance identity", 3,
      "$\\mathrm{Var}(X)=" + vx + "$, $\\mathrm{Var}(Y)=" + vy + "$ and $\\mathrm{Cov}(X,Y)=" + cov + "$. Find $\\mathrm{Cov}(X+Y,X-Y)$.",
      shown, shown.indexOf(".") < 0 ? shown + ".0" : shown + "0", shown,
      "$\\mathrm{Cov}(X+Y,X-Y)=\\mathrm{Var}X-\\mathrm{Var}Y$. The covariance cancels.");
  });
  reg(["g3-3"], "Law of iterated expectations", function () {
    var a = ri(0, 4), b = ri(1, 4), ex = ri(0, 3);
    return numP("Iterated expectations", 3,
      "$E[Y\\mid X]=" + a + "+" + b + "X$ and $E[X]=" + ex + "$. Find $E[Y]$.",
      String(a + b * ex), frac(a + b * ex, 1), String(a + b * ex),
      "The law of iterated expectations gives $E[Y]=E[E[Y\\mid X]]=" + a + "+" + b + "\\cdot" + ex + "$.");
  });
  reg(["g3-4"], "Law of total variance", function () {
    var a = ri(1, 3), vres = pick([1, 4]), vx = pick([1, 2, 4]);
    var val = vres + a * a * vx;
    return numP("Total variance", 3,
      "$E[Y\\mid X]=1+" + a + "X$, $\\mathrm{Var}(Y\\mid X)=" + vres + "$ and $\\mathrm{Var}(X)=" + vx + "$. Find $\\mathrm{Var}(Y)$.",
      String(val), frac(val, 1), String(val),
      "$\\mathrm{Var}(Y)=E[\\mathrm{Var}(Y\\mid X)]+\\mathrm{Var}(E[Y\\mid X])=" + vres + "+" + (a * a) + "\\cdot" + vx + "$.");
  });
  reg(["g3-5"], "Lognormal mean", function () {
    var m = pick([0, 0.1, 0.2]), s2 = pick([0.04, 0.16, 0.25]);
    var val = Math.exp(m + s2 / 2);
    var shown = val.toFixed(4);
    return numP("Lognormal mean", 3,
      "If $\\ln X\\sim N(" + m + ",\\," + s2 + ")$ (variance $" + s2 + "$), find $E[X]$ to 4 decimals.",
      shown, shown + "0", shown,
      "$E[X]=\\exp(\\mu+\\sigma^{2}/2)=\\exp(" + m + "+" + s2 + "/2)\\approx " + shown + "$.",
      "Give 4 decimals.", 0.0002);
  });
  reg(["g3-6"], "Chi-square variance", function () {
    var n = ri(2, 8);
    return numP("Chi-square", 4,
      "$Z_1,\\ldots,Z_{" + n + "}$ are iid $N(0,1)$. Find $\\mathrm{Var}\\left(\\sum Z_i^{2}\\right)$.",
      String(2 * n), frac(2 * n, 1), String(2 * n),
      "Each $Z_i^{2}$ is $\\chi^{2}_1$ with variance $2$, and the sum of $n$ independent copies has variance $2n$.");
  });
  reg(["g3-7"], "CLT probability", function () {
    var n = pick([25, 64, 100]);
    var sd = pick([2, 4]);
    var mean = 10;
    var gap = sd / Math.sqrt(n);
    var z = gap / (sd / Math.sqrt(n));
    z = 1;
    var p = 1 - normCdf(z);
    var shown = p.toFixed(4);
    return numP("Central limit theorem", 3,
      "$X_1,\\ldots,X_{" + n + "}$ are iid with mean $" + mean + "$ and standard deviation $" + sd + "$. Use the CLT to approximate $P(\\bar X>" + mean + "+" + (sd / Math.sqrt(n)).toFixed(4).replace(/0+$/, "").replace(/\.$/, "") + ")$. Give 4 decimals.",
      shown, shown + "0", shown,
      "The cutoff is one standard error above the mean, so the probability is about $1-\\Phi(1)\\approx " + shown + "$.",
      "Give 4 decimals.", 0.001);
  });
  reg(["g3-8"], "Normal interval probability", function () {
    var p = normCdf(1) - normCdf(-1);
    var shown = p.toFixed(4);
    var mu = pick([0, 5, 10]);
    var v = pick([1, 4]);
    var sd = Math.sqrt(v);
    return numP("Normal probability", 3,
      "$X\\sim N(" + mu + ",\\," + v + ")$ (variance $" + v + "$). Find $P(" + (mu - sd) + "<X<" + (mu + sd) + ")$ to 4 decimals.",
      shown, shown + "0", shown,
      "Standardize: this is $P(|Z|<1)=\\Phi(1)-\\Phi(-1)\\approx " + shown + "$.",
      "Give 4 decimals.", 0.001);
  });
  reg(["g3-9"], "F and t", function () {
    return choiceP("F and t", 1,
      "Which statement about $F$ and $t$ distributions is correct?",
      "The square of a t random variable is F",
      ["F is always symmetric", "A t random variable is the ratio of two chi-squares", "F can be negative"],
      "If $T\\sim t_\\nu$ then $T^{2}\\sim F_{1,\\nu}$. An $F$ ratio of chi-squares is nonnegative.");
  });

  /* ---------- Group 4 estimation ---------- */
  reg(["g4-1"], "Exponential MLE", function () {
    return exprP("Exponential MLE", 1,
      "$y_1,\\ldots,y_n$ are iid exponential with density $\\lambda e^{-\\lambda y}$. Let $S=\\sum y_i$. Find the MLE $\\hat\\lambda$ in terms of $n$ and $S$.",
      "n/S", "n*S^(-1)", "n/S",
      "The log-likelihood derivative sets $\\hat\\lambda=n/S$.",
      ["n", "S"]);
  });
  reg(["g4-2"], "Gaussian variance MLE", function () {
    var n = pick([5, 8, 10, 20]);
    var sumsq = n * ri(2, 6);
    return numP("Variance MLE", 4,
      "$y_i$ are iid $N(0,\\sigma^{2})$ with known mean $0$. With $n=" + n + "$ and $\\sum y_i^{2}=" + sumsq + "$, find the MLE of $\\sigma^{2}$.",
      frac(sumsq, n), frac(sumsq * 2, n * 2), latexFrac(sumsq, n),
      "With mean known to be $0$, $\\hat\\sigma^{2}=\\frac{1}{n}\\sum y_i^{2}=" + latexFrac(sumsq, n) + "$.");
  });
  reg(["g4-3"], "Bernoulli information", function () {
    var p = pick([0.2, 0.25, 0.5]);
    var n = pick([20, 40, 50]);
    var info = 1 / (p * (1 - p));
    var total = n * info;
    var shown = Number.isInteger(total) ? String(total) : total.toFixed(4);
    return numP("Fisher information", 3,
      "One Bernoulli($p$) observation has information $1/(p(1-p))$. For $n=" + n + "$ at $p=" + p + "$, find the total information $nI(p)$.",
      shown, shown + (shown.indexOf(".") < 0 ? ".0" : "0"), shown,
      "$I(p)=1/(p(1-p))$ and independent observations add, so the total is $nI(p)$.");
  });
  reg(["g4-4"], "Asymptotic variance", function () {
    var p = pick([0.2, 0.25, 0.5]);
    var n = pick([20, 25, 50]);
    var av = p * (1 - p) / n;
    var shown = av.toFixed(4);
    return numP("Asymptotic variance", 3,
      "For $n=" + n + "$ Bernoulli($" + p + "$) observations, find the asymptotic variance of $\\hat p$. Give 4 decimals.",
      shown, shown + "0", shown,
      "The asymptotic variance is $p(1-p)/n=" + shown + "$.",
      "Give 4 decimals.", 0.0002);
  });
  reg(["g4-5"], "MSE of variance MLE", function () {
    var sig2 = pick([1, 4]);
    var n = pick([5, 10]);
    var variance = 2 * (n - 1) * sig2 * sig2 / (n * n);
    var bias = -sig2 / n;
    var mse = variance + bias * bias;
    var shown = Number.isInteger(mse) ? String(mse) : mse.toFixed(4);
    return numP("MSE", 2,
      "$\\sigma^{2}=" + sig2 + "$ and $n=" + n + "$. The MLE $\\hat\\sigma^{2}=\\frac{1}{n}\\sum(y_i-\\bar y)^{2}$ has variance $2(n-1)\\sigma^{4}/n^{2}$ and bias $-\\sigma^{2}/n$. Find its MSE" + (shown.indexOf(".") >= 0 ? " to 4 decimals" : "") + ".",
      shown, shown + (shown.indexOf(".") < 0 ? ".0" : "0"), shown,
      "MSE = variance + bias squared.");
  });
  reg(["g4-6"], "Gamma method of moments", function () {
    var mean = pick([2, 4, 6]);
    var variance = pick([2, 4, 8]);
    var beta = mean / variance;
    var alpha = mean * beta;
    var cells = [frac(Math.round(alpha * 1000), 1000) === String(alpha) ? String(alpha) : frac(mean * mean, variance), frac(mean, variance)];
    if (Math.abs(alpha - Math.round(alpha)) < 1e-9 && Math.abs(beta - Math.round(beta)) < 1e-9) {
      cells = [String(Math.round(alpha)), String(Math.round(beta))];
    } else {
      cells = [frac(mean * mean, variance), frac(mean, variance)];
    }
    return matP("Method of moments", 2,
      "For a Gamma shape-rate model, $E[Y]=\\alpha/\\beta$ and $\\mathrm{Var}(Y)=\\alpha/\\beta^{2}$. The sample mean is $" + mean + "$ and the sample variance is $" + variance + "$. Enter $(\\hat\\alpha,\\hat\\beta)$.",
      cells, cells.map(function (c) { return "(" + c + ")"; }), 1, 2,
      cells.join(", "),
      "$\\hat\\beta=\\bar y/s^{2}$ and $\\hat\\alpha=\\bar y\\,\\hat\\beta$.",
      true);
  });
  reg(["g4-7"], "Delta method for the mean", function () {
    var lam = ri(1, 4), n = pick([16, 25, 36]);
    var v = 1 / (n * lam * lam);
    return numP("Delta method", 3,
      "$\\mathrm{Var}(\\hat\\lambda)\\approx\\lambda^{2}/n$. Use the delta method for $\\mathrm{Var}(1/\\hat\\lambda)$ when $\\lambda=" + lam + "$ and $n=" + n + "$. A fraction is fine.",
      frac(1, n * lam * lam), frac(2, 2 * n * lam * lam), latexFrac(1, n * lam * lam),
      "If $g(\\lambda)=1/\\lambda$ then $g'=-1/\\lambda^{2}$, so the variance is $(\\lambda^{2}/n)/\\lambda^{4}=1/(n\\lambda^{2})$.");
  });
  reg(["g4-8"], "MLE invariance", function () {
    var s2 = pick([1, 4, 9, 2.25]);
    var shown = Math.sqrt(s2).toFixed(4);
    return numP("Invariance", 4,
      "The MLE of $\\sigma^{2}$ is $" + s2 + "$. What is the MLE of $\\sigma$? Give 4 decimals if needed.",
      shown, "sqrt(" + s2 + ")", shown,
      "By invariance, the MLE of $\\sigma$ is $\\sqrt{\\hat\\sigma^{2}}$.",
      "Give 4 decimals if it is not an integer.", 0.0002);
  });
  reg(["g4-9"], "MLE properties", function () {
    return choiceP("MLE properties", 1,
      "Which statement about the MLE under standard regularity conditions is correct?",
      "It is asymptotically normal and efficient",
      ["It is always unbiased in finite samples", "It minimizes the sum of squares", "Its variance is the Fisher information"],
      "Under regularity, the MLE is consistent, asymptotically normal, and efficient. Finite-sample unbiasedness is not guaranteed.");
  });

  /* ---------- Group 5 ---------- */
  reg(["g5-1"], "t statistic", function () {
    var est = ri(-3, 6), se = pick([1, 2, 0.5]), nullv = 0;
    var t = (est - nullv) / se;
    var shown = Number.isInteger(t) ? String(t) : t.toFixed(2);
    return numP("t statistic", 3,
      "An estimate is $" + est + "$ with standard error $" + se + "$. Find the $t$ statistic for the hypothesis that the coefficient is $0$" + (shown.indexOf(".") >= 0 ? ". Give 2 decimals" : "") + ".",
      shown, shown + (shown.indexOf(".") < 0 ? ".0" : "0"), shown,
      "$t=\\hat\\beta/\\mathrm{se}=" + shown + "$.");
  });
  reg(["g5-2"], "Confidence interval", function () {
    var est = ri(1, 8), se = pick([1, 2]);
    var lo = est - 2 * se, hi = est + 2 * se;
    return matP("Confidence interval", 2,
      "An estimate is $" + est + "$ with standard error $" + se + "$. Using the critical value $2$ (a rough 95% normal interval), enter (lower, upper).",
      [String(lo), String(hi)], [frac(lo, 1), frac(hi, 1)], 1, 2,
      "[" + lo + ", " + hi + "]",
      "The interval is estimate $\\pm 2$ standard errors.",
      true, "Enter the lower endpoint first.");
  });
  reg(["g5-3"], "Chow or F statistic", function () {
    var q = pick([1, 2]);
    var df = pick([10, 20, 30]);
    var rssu = df * ri(1, 3);
    var extra = q * ri(1, 4) * (rssu / df);
    var rssr = rssu + extra;
    var F = ((rssr - rssu) / q) / (rssu / df);
    var shown = Math.abs(F - Math.round(F)) < 1e-8 ? String(Math.round(F)) : F.toFixed(2);
    return numP("F statistic", 2,
      "A model with residual degrees of freedom $" + df + "$ has unrestricted RSS $" + rssu + "$. Imposing $" + q + "$ restrictions raises the RSS to $" + rssr + "$. Find the $F$ statistic.",
      shown, shown + (shown.indexOf(".") < 0 ? ".0" : "0"), shown,
      "$F=\\dfrac{(\\mathrm{RSS}_r-\\mathrm{RSS}_u)/q}{\\mathrm{RSS}_u/\\mathrm{df}}=" + shown + "$.");
  });
  reg(["g5-4"], "Two-sided p-value", function () {
    var z = pick([0, 1.96, 1]);
    var p = 2 * (1 - normCdf(Math.abs(z)));
    if (z === 0) p = 1;
    var shown = p.toFixed(4);
    return numP("p-value", 3,
      "A two-sided $z$ test gives $z=" + z + "$. Find the $p$-value to 4 decimals, using the standard normal.",
      shown, shown + "0", shown,
      "The two-sided $p$-value is $2(1-\\Phi(|z|))\\approx " + shown + "$.",
      "Give 4 decimals.", 0.001);
  });
  reg(["g5-5"], "Wald statistic", function () {
    var b = ri(1, 4), v = pick([1, 4]);
    var w = b * b / v;
    var shown = Number.isInteger(w) ? String(w) : w.toFixed(2);
    return numP("Wald statistic", 2,
      "An estimate is $" + b + "$ with estimated variance $" + v + "$. Find the Wald statistic for the hypothesis that it is $0$.",
      shown, shown + (shown.indexOf(".") < 0 ? ".0" : "0"), shown,
      "$W=\\hat\\beta^{2}/\\widehat{\\mathrm{Var}}=" + shown + "$.");
  });
  reg(["g5-6"], "Likelihood ratio statistic", function () {
    var gap = pick([1, 2, 3, 4]);
    var lr = 2 * gap;
    return numP("Likelihood ratio", 2,
      "The maximized log-likelihood is $L$ unrestricted and $L-" + gap + "$ with one restriction. Find the likelihood-ratio statistic.",
      String(lr), frac(lr, 1), String(lr),
      "$LR=2(L_u-L_r)=2\\times " + gap + "=" + lr + "$. Compare it with $\\chi^{2}_1$ if you need a $p$-value.");
  });
  reg(["g5-7"], "ANOVA F", function () {
    var means = [1, 2, 3];
    var n = 4;
    var grand = 2;
    var ssb = n * ((1 - 2) * (1 - 2) + 0 + (3 - 2) * (3 - 2));
    var ssw = 18;
    var F = (ssb / 2) / (ssw / 9);
    return numP("ANOVA", 1,
      "One-way ANOVA with 3 groups of 4. The group means are $1,2,3$ and the within-group sum of squares is $18$. Find the $F$ statistic.",
      String(F), frac(F, 1), String(F),
      "The grand mean is $2$, so SSB $=8$. $F=(8/2)/(18/9)=" + F + "$.");
  });
  reg(["g5-8"], "Score test", function () {
    return choiceP("Specification tests", 1,
      "Which test needs only the restricted model to be estimated?",
      "The score (Lagrange multiplier) test",
      ["The likelihood-ratio test", "The Wald test", "The Chow test"],
      "The score test evaluates the unrestricted score at the restricted estimate, so only the restricted model is fit.");
  });
  reg(["g5-9"], "p-value meaning", function () {
    var p = pick(["0.03", "0.08", "0.20"]);
    return choiceP("p-values", 3,
      "What does a $p$-value of $" + p + "$ mean?",
      "If the null is true, results at least this extreme occur with probability " + p,
      ["The probability the null is true is " + p, "The probability the null is false is " + p, "The estimate equals " + p],
      "A $p$-value is computed assuming the null is true. It is not the probability that the null is true.");
  });

  /* ---------- Group 6 ---------- */
  reg(["g6-1"], "OLS coefficients", function () {
    var a = ri(-2, 3), b = ri(-3, 4);
    var xs = [0, 1, 2];
    var ys = xs.map(function (x) { return a + b * x; });
    return matP("OLS fit", 3,
      "Data: $x=(" + xs.join(",") + ")$ and $y=(" + ys.join(",") + ")$. Fit $y=\\alpha+\\beta x$ by OLS. Enter $(\\alpha,\\beta)$ as a column.",
      [String(a), String(b)], [frac(a, 1), frac(b, 1)], 2, 1,
      "\\begin{bmatrix}" + a + "\\\\" + b + "\\end{bmatrix}",
      "The points lie on $y=" + a + (b < 0 ? b : "+" + b) + "x$, so OLS recovers that line.",
      true);
  });
  reg(["g6-2"], "R squared", function () {
    return numP("R squared", 1,
      "The three points $(0,1),(1,3),(2,5)$ lie on a straight line. For the OLS fit of $y$ on a constant and $x$, find $R^{2}$.",
      "1", "1.0", "1",
      "There is no residual, so $R^{2}=1$.");
  });
  reg(["g6-3"], "OLS slope", function () {
    var b = ri(-2, 4), a = ri(0, 3);
    return numP("Slope", 4,
      "Points $(0," + a + ")$, $(1," + (a + b) + ")$, $(2," + (a + 2 * b) + ")$ . Find the OLS slope of $y$ on $x$.",
      String(b), frac(b, 1), String(b),
      "The points lie on a line of slope $" + b + "$, so the OLS slope is $" + b + "$.");
  });
  reg(["g6-4"], "Fitted values", function () {
    return matP("Fitted values", 1,
      "For the points $(0,1),(1,3),(2,5)$, the OLS line is $y=1+2x$. Enter the three fitted values as a column.",
      ["1", "3", "5"], ["1.0", "3.0", "5.0"], 3, 1,
      "1, 3, 5",
      "Plug $x=0,1,2$ into $1+2x$.",
      true);
  });
  reg(["g6-5"], "Restricted least squares", function () {
    return matP("Restricted OLS", 1,
      "Unrestricted OLS gave $(\\hat\\alpha,\\hat\\beta)=(1,2)$ for $y=\\alpha+\\beta x$. Impose $\\beta=0$. Enter the restricted estimate $(\\alpha,\\beta)$ as a column. The $y$ values average to $4$.",
      ["4", "0"], ["4.0", "0.0"], 2, 1,
      "4, 0",
      "Imposing a zero slope leaves the sample mean as the intercept.",
      true);
  });
  reg(["g6-6"], "Frisch-Waugh slope", function () {
    return numP("Frisch-Waugh", 1,
      "Regression of $y$ on a constant and $x$, with points $(x,y)=(0,1),(1,3),(2,5)$. Use Frisch–Waugh–Lovell on the demeaned variables. Find the slope.",
      "2", "4/2", "2",
      "Demeaning and regressing through the origin recovers the same slope, $2$.");
  });
  reg(["g6-7"], "WLS slope", function () {
    var x = 2, y = 6, w = 1, lam = 0;
    var b = (w * x * y) / (w * x * x);
    return numP("Weighted least squares", 2,
      "One observation: $x=" + x + "$, $y=" + y + "$, weight $1$. The model is $y=\\beta x$ through the origin. Find the WLS estimate of $\\beta$.",
      String(y / x), frac(y, x), String(y / x),
      "WLS through the origin is $\\sum wxy/\\sum wx^{2}=" + (y / x) + "$.");
  });
  reg(["g6-8"], "HC0 variance", function () {
    return numP("Robust variance", 1,
      "Regression through the origin with $x=(1,1)$ and OLS residuals $(1,-1)$. Find the HC0 variance estimate of the slope, $\\sum x_i^{2}e_i^{2}/(\\sum x_i^{2})^{2}$.",
      "0.5", "1/2", "1/2",
      "Numerator $1+1=2$, denominator $(1+1)^{2}=4$, so the variance estimate is $1/2$.");
  });
  reg(["g6-9"], "Unbiasedness", function () {
    return choiceP("OLS unbiasedness", 1,
      "Which assumption is needed for OLS to be unbiased?",
      "The errors have conditional mean zero",
      ["The errors are normal", "The errors are homoskedastic", "The sample is large"],
      "Unbiasedness needs strict exogeneity (or $E[u\\mid X]=0$), not normality or homoskedasticity.");
  });
  reg(["g6-10"], "Degrees of freedom", function () {
    return choiceP("Variance estimator", 1,
      "Why does the usual OLS variance estimator divide the residual sum of squares by $n-k$?",
      "So that the variance estimator is unbiased",
      ["So that the residuals sum to zero", "Because the errors are normal", "To make R squared equal 1"],
      "Dividing by $n$ would be biased. The $k$ estimated coefficients use up $k$ degrees of freedom.");
  });

  /* ---------- Group 7 ---------- */
  reg(["g7-1"], "IV slope", function () {
    var zx = ri(1, 4), zy = zx * ri(-2, 3);
    if (zy === 0) zy = zx;
    return numP("Instrumental variables", 3,
      "In deviations from means, $\\sum zx=" + zx + "$ and $\\sum zy=" + zy + "$. Find the simple IV slope.",
      frac(zy, zx), frac(zy * 2, zx * 2), latexFrac(zy, zx),
      "The IV slope is $\\sum zy/\\sum zx$.");
  });
  reg(["g7-2"], "Wald estimator", function () {
    var x0 = 0, x1 = 1, y0 = ri(1, 4), y1 = y0 + ri(1, 5);
    return numP("Wald estimator", 2,
      "A binary instrument. Mean $y$ is $" + y1 + "$ when $z=1$ and $" + y0 + "$ when $z=0$. Mean $x$ is $" + x1 + "$ when $z=1$ and $" + x0 + "$ when $z=0$. Find the Wald estimate.",
      String(y1 - y0), frac(y1 - y0, 1), String(y1 - y0),
      "Wald is $(\\bar y_1-\\bar y_0)/(\\bar x_1-\\bar x_0)$.");
  });
  reg(["g7-3"], "Attenuation bias", function () {
    var vx = pick([4, 9]), ve = pick([1, 3]), beta = ri(1, 4);
    var plim = beta * vx / (vx + ve);
    return numP("Classical measurement error", 3,
      "The true regressor has variance $" + vx + "$. It is measured with independent error of variance $" + ve + "$. If the true slope is $" + beta + "$, the OLS probability limit is attenuated to what value?",
      frac(beta * vx, vx + ve), frac(beta * vx * 2, (vx + ve) * 2), latexFrac(beta * vx, vx + ve),
      "Classical measurement error multiplies the slope by $\\sigma_x^{2}/(\\sigma_x^{2}+\\sigma_u^{2})$.");
  });
  reg(["g7-4"], "Reduced form", function () {
    var pi = ri(1, 3), g = ri(1, 3);
    return numP("Reduced form", 2,
      "The first stage is $x=" + pi + "z+v$ and the structural slope is $" + g + "$. If $z$ is the only exogenous shifter, the reduced-form coefficient of $z$ in the equation for $y$ is the product. Find it.",
      String(pi * g), frac(pi * g, 1), String(pi * g),
      "The reduced form multiplies the first-stage coefficient by the structural slope.");
  });
  reg(["g7-5"], "Order condition", function () {
    var endog = 2, included = 1, exog = ri(4, 6);
    var over = exog - included - endog;
    return numP("Order condition", 3,
      "A structural equation has $" + endog + "$ endogenous regressors and $" + included + "$ included exogenous regressor. The system has $" + exog + "$ exogenous variables in total. How many overidentifying restrictions does the order condition say this equation has?",
      String(over), frac(over, 1), String(over),
      "Excluded instruments minus endogenous regressors: $" + exog + "-" + included + "-" + endog + "=" + over + "$.");
  });
  reg(["g7-6"], "Equilibrium price", function () {
    var a = ri(4, 10), b = ri(1, 3), c = ri(0, 3), d = ri(1, 3);
    var price = (a - c) / (b + d);
    return numP("Simultaneous equations", 3,
      "Demand: $q=" + a + "-" + b + "p$. Supply: $q=" + c + "+" + d + "p$. Find the equilibrium price. A fraction is fine.",
      frac(a - c, b + d), frac((a - c) * 2, (b + d) * 2), latexFrac(a - c, b + d),
      "Set demand equal to supply and solve for $p$.");
  });
  reg(["g7-7"], "Endogeneity covariance", function () {
    var s = ri(1, 4);
    return numP("Endogeneity", 2,
      "In the demand equation the unobserved shock moves price. Suppose $\\mathrm{Cov}(p,u)=" + s + "$. A nonzero value is why OLS is inconsistent. Report that covariance.",
      String(s), frac(s, 1), String(s),
      "The number itself is the covariance you were given. It is nonzero, so price is endogenous.");
  });
  reg(["g7-8"], "Valid instrument", function () {
    return choiceP("Instrument validity", 1,
      "A valid instrument $z$ for endogenous $x$ must satisfy:",
      "Relevance and exogeneity",
      ["Only that z is correlated with x", "Only that z is uncorrelated with the error", "That z is a dependent variable"],
      "Relevance is $\\mathrm{Cov}(z,x)\\neq 0$. Exogeneity is $\\mathrm{Cov}(z,u)=0$. Both are required.");
  });

  /* ---------- Group 8 ---------- */
  reg(["g8-1"], "Fixed effects slope", function () {
    var b = pick([-3, -2, -1, 1, 2, 3]);
    return numP("Fixed effects", 4,
      "Two people, two periods. Person 1: $(x,y)=(0,1)$ then $(1," + (1 + b) + ")$. Person 2: $(0,4)$ then $(1," + (4 + b) + ")$. Find the fixed-effects slope.",
      String(b), frac(b, 1), String(b),
      "Demean within each person. Both people change $y$ by $" + b + "$ when $x$ rises by $1$.");
  });
  reg(["g8-2"], "Logit probability", function () {
    var odds = pick([1, 3, 4]);
    var p = odds / (1 + odds);
    var shown = Number.isInteger(p) ? String(p) : frac(odds, 1 + odds);
    var z = odds === 1 ? "0" : "\\ln " + odds;
    return numP("Logit", 3,
      "A logit has index $" + z + "$, so $e^{x\\beta}=" + odds + "$. Find the fitted probability. A fraction is fine.",
      shown, frac(odds * 2, (1 + odds) * 2), latexFrac(odds, 1 + odds),
      "$\\Lambda=e^{z}/(1+e^{z})=" + latexFrac(odds, 1 + odds) + "$.");
  });
  reg(["g8-3"], "Bernoulli log-likelihood", function () {
    var p = 0.5;
    var n1 = ri(1, 4), n0 = n1;
    var ll = n1 * Math.log(p) + n0 * Math.log(1 - p);
    var shown = ll.toFixed(4);
    return numP("Log-likelihood", 2,
      "There are $" + n1 + "$ successes and $" + n0 + "$ failures, and every fitted probability is $1/2$. Find the Bernoulli log-likelihood to 4 decimals.",
      shown, shown + "0", shown,
      "Each observation contributes $\\ln(1/2)$, and there are $" + (n1 + n0) + "$ of them.",
      "Give 4 decimals.", 0.0002);
  });
  reg(["g8-4"], "Logit marginal effect", function () {
    var beta = ri(1, 3);
    var p = 0.5;
    var me = beta * p * (1 - p);
    var shown = Number.isInteger(me) ? String(me) : me.toFixed(4);
    return numP("Logit marginal effect", 3,
      "The logit coefficient is $" + beta + "$ and the fitted probability is $1/2$. Find the marginal effect $\\beta p(1-p)$.",
      shown, frac(beta, 4), latexFrac(beta, 4),
      "At $p=1/2$, $p(1-p)=1/4$, so the marginal effect is $" + latexFrac(beta, 4) + "$.");
  });
  reg(["g8-5"], "Probit marginal effect", function () {
    var beta = pick([1, 2]);
    var me = beta * phi(0);
    var shown = me.toFixed(4);
    return numP("Probit marginal effect", 2,
      "A probit has index $0$ and coefficient $" + beta + "$. Find the marginal effect $\\beta\\phi(0)$ to 4 decimals.",
      shown, shown + "0", shown,
      "$\\phi(0)\\approx 0.3989$, so the marginal effect is about $" + shown + "$.",
      "Give 4 decimals.", 0.0002);
  });
  reg(["g8-6"], "Linear probability model", function () {
    return choiceP("Linear probability model", 1,
      "A key limit of the linear probability model is:",
      "Fitted probabilities can fall outside 0 and 1",
      ["It cannot include a constant", "It requires the outcome to be continuous", "Its errors are always homoskedastic"],
      "A linear function of $x$ is not confined to $[0,1]$, so fitted probabilities can be impossible.");
  });
  reg(["g8-7"], "Ridge slope", function () {
    var xy = 12, xx = 4, lam = 2;
    return numP("Ridge", 2,
      "One regressor, no constant: $\\sum xy=" + xy + "$, $\\sum x^{2}=" + xx + "$, and the ridge penalty is $\\lambda=" + lam + "$. Find the ridge slope $(\\sum x^{2}+\\lambda)^{-1}\\sum xy$.",
      frac(xy, xx + lam), frac(xy * 2, (xx + lam) * 2), latexFrac(xy, xx + lam),
      "Shrink the OLS slope by adding $\\lambda$ to $\\sum x^{2}$.");
  });
  reg(["g8-8"], "Lasso", function () {
    return choiceP("Lasso", 1,
      "Which objective is the lasso?",
      "Residual sum of squares plus lambda times the sum of absolute coefficients",
      ["Residual sum of squares plus lambda times the sum of squared coefficients", "The sum of absolute residuals only", "Minus the log-likelihood with no penalty"],
      "Ridge penalizes squared coefficients. The lasso penalizes the absolute values, which can set coefficients to zero.");
  });
  reg(["g8-9"], "Fixed effects limitation", function () {
    return choiceP("Fixed effects", 1,
      "Why can the fixed-effects estimator not estimate the coefficient of a time-invariant regressor?",
      "Within transformation subtracts it away",
      ["Because fixed effects require random assignment", "Because the regressor is endogenous", "Because the panel must be unbalanced"],
      "A variable that never changes inside a person is removed by demeaning, along with the fixed effect.");
  });

  /* ---------- Group 9 ---------- */
  reg(["g9-1"], "Log return", function () {
    var pairs = [[100, 200, "ln(2)"], [50, 100, "ln(2)"], [100, 150, "ln(3/2)"], [80, 100, "ln(5/4)"]];
    var row = pick(pairs);
    return numP("Log return", 4,
      "A price rises from $" + row[0] + "$ to $" + row[1] + "$. Find the log return. An exact expression such as ln(2), or 5 decimals, is fine.",
      row[2], "log(" + (row[1] / row[0]) + ")", row[2],
      "The log return is $\\ln(" + row[1] + "/" + row[0] + ")=" + row[2] + "$.");
  });
  reg(["g9-2"], "AR(1) autocorrelation", function () {
    var rho = pick(["1/2", "1/3", "2/3", "-1/2", "3/4"]);
    return numP("AR autocorrelation", 5,
      "A stationary AR(1) has coefficient $\\phi=" + rho + "$. Find the autocorrelation at lag 1.",
      rho, "(" + rho + ")", rho,
      "For a stationary AR(1), the lag-1 autocorrelation equals $\\phi$.");
  });
  reg(["g9-3"], "MA(1) autocorrelation", function () {
    var th = pick([1, 2, -1]);
    var num = th, den = 1 + th * th;
    return numP("MA autocorrelation", 3,
      "MA(1): $y_t=\\varepsilon_t" + (th < 0 ? "-" : "+") + (Math.abs(th) === 1 ? "" : Math.abs(th)) + "\\varepsilon_{t-1}$, with $\\mathrm{Var}(\\varepsilon)=1$. Find the lag-1 autocorrelation. A fraction is fine.",
      frac(num, den), frac(num * 2, den * 2), latexFrac(num, den),
      "$\\gamma_1=\\theta\\sigma^{2}$ and $\\gamma_0=(1+\\theta^{2})\\sigma^{2}$, so $\\rho_1=\\theta/(1+\\theta^{2})$.");
  });
  reg(["g9-4"], "AR stationarity", function () {
    return choiceP("AR stationarity", 1,
      "Which AR(1) model is stationary?",
      "y_t = 0.5 y_{t-1} + e_t",
      ["y_t = 1.2 y_{t-1} + e_t", "y_t = -1.5 y_{t-1} + e_t", "y_t = y_{t-1} + e_t"],
      "An AR(1) is stationary when the absolute value of the coefficient is strictly less than 1.");
  });
  reg(["g9-5"], "Random walk variance", function () {
    var t = ri(2, 8), s2 = pick([1, 4]);
    return numP("Random walk", 3,
      "A random walk $y_t=y_{t-1}+\\varepsilon_t$ starts at $0$, with $\\mathrm{Var}(\\varepsilon)=" + s2 + "$. Find $\\mathrm{Var}(y_{" + t + "})$.",
      String(t * s2), frac(t * s2, 1), String(t * s2),
      "The shocks add up, so the variance is $t\\sigma^{2}$.");
  });
  reg(["g9-6"], "AR forecast", function () {
    var phi = pick([0.5, 2]);
    var c = 0, y = ri(1, 4);
    var phiN = phi === 0.5 ? 1 : 2, phiD = phi === 0.5 ? 2 : 1;
    var step2 = (phiN * phiN * y) / (phiD * phiD);
    return numP("Forecasting", 2,
      "AR(1) with no constant and coefficient $" + phi + "$. The latest observation is $" + y + "$. Find the 2-step-ahead forecast. A fraction is fine.",
      frac(phiN * phiN * y, phiD * phiD), frac(phiN * phiN * y * 2, phiD * phiD * 2), latexFrac(phiN * phiN * y, phiD * phiD),
      "The 2-step forecast is $\\phi^{2} y_t$.");
  });
  reg(["g9-7"], "GARCH forecast", function () {
    var o = 1, a = 0.2, b = 0.3, s = 2, e2 = 1;
    var next = o + a * e2 + b * s;
    return numP("GARCH", 2,
      "GARCH(1,1): $\\sigma_t^{2}=\\omega+\\alpha e_{t-1}^{2}+\\beta\\sigma_{t-1}^{2}$ with $\\omega=" + o + "$, $\\alpha=" + a + "$, $\\beta=" + b + "$, last shock squared $" + e2 + "$ and last variance $" + s + "$. Find the next variance.",
      String(next), frac(next * 10, 10), String(next),
      "Plug into the recursion: $" + o + "+" + a + "\\cdot" + e2 + "+" + b + "\\cdot" + s + "=" + next + "$.");
  });
  reg(["g9-8"], "GARCH unconditional variance", function () {
    var o = 1, a = 0.2, b = 0.3;
    return numP("Unconditional variance", 2,
      "For the GARCH(1,1) with $\\omega=" + o + "$, $\\alpha=" + a + "$, $\\beta=" + b + "$, find the unconditional variance.",
      "2", "4/2", "2",
      "The long-run variance is $\\omega/(1-\\alpha-\\beta)=1/0.5=2$.");
  });
  reg(["g9-9"], "Variance of the sample mean", function () {
    var rho = 0, n = pick([4, 5, 10]), s2 = pick([1, 4]);
    return numP("Mean of autocorrelated data", 2,
      "Returns are uncorrelated with variance $" + s2 + "$. Find the variance of the sample mean of $" + n + "$ observations.",
      frac(s2, n), frac(s2 * 2, n * 2), latexFrac(s2, n),
      "With no autocorrelation, $\\mathrm{Var}(\\bar y)=\\sigma^{2}/n$.");
  });
  reg(["g9-10"], "Unit root shock", function () {
    return choiceP("Unit roots", 1,
      "A series is difference-stationary (it has a unit root). A one-time shock has what long-run effect on the level?",
      "The effect is permanent",
      ["The effect dies out geometrically", "The effect is zero after one period", "The series becomes stationary"],
      "A unit-root process accumulates shocks. A one-time innovation stays in the level forever.");
  });
  reg(["g9-11"], "Cointegration", function () {
    return choiceP("Cointegration", 1,
      "Two series are both integrated of order 1. They are cointegrated if:",
      "Some linear combination of them is stationary",
      ["Each series is already stationary", "Their difference is also integrated of order 1", "They have the same mean"],
      "Cointegration means a linear combination cancels the shared stochastic trend.");
  });

  /* ---------- Group 10 ---------- */
  reg(["g10-1"], "Truncation error", function () {
    var err = pick([0.08, 0.2, 0.4]);
    var next = err / 4;
    var shown = String(next);
    return numP("Truncation error", 3,
      "A method has truncation error proportional to $h^{2}$. The error is $" + err + "$ at the current step size. Predict the error if $h$ is halved.",
      shown, frac(Math.round(err * 100), 400), shown,
      "Halving $h$ multiplies an $O(h^{2})$ error by $1/4$.");
  });
  reg(["g10-2"], "Bisection steps", function () {
    var length = pick([1, 2, 4, 8]);
    var tol = pick([0.5, 0.25, 0.125]);
    var steps = Math.ceil(Math.log(length / tol) / Math.log(2) - 1e-12);
    return numP("Bisection", 3,
      "How many bisection steps are needed to shrink an interval of length $" + length + "$ to length at most $" + tol + "$?",
      String(steps), frac(steps, 1), String(steps),
      "Each step halves the interval. You need $\\lceil\\log_2(" + length + "/" + tol + ")\\rceil=" + steps + "$.");
  });
  reg(["g10-3"], "Newton step", function () {
    var a = pick([2, 3, 5]);
    var x0 = pick([a, a + 1]);
    var x1n = x0 * x0 + a, x1d = 2 * x0;
    return numP("Newton", 3,
      "One Newton step for $f(x)=x^{2}-" + a + "$ from $x=" + x0 + "$. Find the next $x$. A fraction is fine.",
      frac(x1n, x1d), frac(x1n * 2, x1d * 2), latexFrac(x1n, x1d),
      "Newton is $x-f(x)/f'(x)=(x+a/x)/2$ for this function.");
  });
  reg(["g10-4"], "Secant step", function () {
    return numP("Secant", 1,
      "One secant step for $f(x)=x^{2}-2$ with $x_0=1$ and $x_1=2$. Find $x_2$. A fraction is fine.",
      "4/3", "8/6", "\\frac{4}{3}",
      "The secant through $(1,-1)$ and $(2,2)$ crosses zero at $4/3$.");
  });
  reg(["g10-5"], "LU factor", function () {
    var a = pick([1, 2]), c = a * ri(1, 3), b = ri(0, 3), d = ri(1, 4);
    return matP("LU", 2,
      "Find the unit lower-triangular $L$ in the LU factorization (no pivoting) of $\\begin{bmatrix}" + a + "&" + b + "\\\\" + c + "&" + d + "\\end{bmatrix}$.",
      ["1", "0", frac(c, a), "1"], ["1.0", "0.0", frac(c, a), "1.0"], 2, 2,
      "L_{21}=" + latexFrac(c, a),
      "With no pivoting, $L_{21}=c/a$ and the diagonal of $L$ is $1$.",
      true);
  });
  reg(["g10-6"], "Gaussian elimination", function () {
    var x = ri(-3, 3), y = ri(-3, 3);
    var a = ri(1, 3), b = ri(0, 2), c = ri(0, 2), d = ri(1, 3);
    if (a * d === b * c) d += 1;
    var r = a * x + b * y, s = c * x + d * y;
    return matP("Gaussian elimination", 2,
      "Solve $\\begin{bmatrix}" + a + "&" + b + "\\\\" + c + "&" + d + "\\end{bmatrix}\\begin{bmatrix}x\\\\y\\end{bmatrix}=\\begin{bmatrix}" + r + "\\\\" + s + "\\end{bmatrix}$ by elimination. Enter $(x,y)$ as a column.",
      [String(x), String(y)], [frac(x, 1), frac(y, 1)], 2, 1,
      x + ", " + y,
      "Back-substitution recovers the solution you can check in both equations: $(" + x + "," + y + ")$.",
      true);
  });
  reg(["g10-7"], "Interpolating quadratic", function () {
    var A = ri(-2, 2), B = ri(-3, 3), C = ri(-2, 4);
    if (A === 0 && B === 0) A = 1;
    var y0 = C, y1 = A + B + C, y2 = 4 * A + 2 * B + C;
    function quadPiece(coef, pow, lead) {
      if (!coef) return "";
      var mag = Math.abs(coef) === 1 && pow ? "" : String(Math.abs(coef));
      var body = mag + pow;
      if (lead) return (coef < 0 ? "-" : "") + body;
      return (coef < 0 ? "-" : "+") + body;
    }
    var submit = quadPiece(A, "x^2", true) + quadPiece(B, "x", A === 0) + quadPiece(C, "", A === 0 && B === 0);
    var show = quadPiece(A, "x^{2}", true) + quadPiece(B, "x", A === 0) + quadPiece(C, "", A === 0 && B === 0);
    var alt = submit.replace(/\^2/g, "*x").replace(/x\^2/g, "x*x");
    if (alt === submit) alt = "(" + submit + ")";
    return exprP("Interpolation", 3,
      "Find the quadratic that passes through $(0," + y0 + ")$, $(1," + y1 + ")$ and $(2," + y2 + ")$.",
      submit, alt, show,
      "The constant is the value at $0$. Matching the other two points gives $" + show + "$.");
  });
  reg(["g10-8"], "Least-squares line", function () {
    var a = ri(0, 2), b = ri(-2, 3);
    return matP("Least squares", 2,
      "Fit $y=\\alpha+\\beta x$ by least squares to $(0," + a + ")$, $(1," + (a + b) + ")$, $(2," + (a + 2 * b) + ")$. Enter $(\\alpha,\\beta)$ as a row.",
      [String(a), String(b)], [a + ".0", b + ".0"], 1, 2,
      a + ", " + b,
      "The points are exactly linear, so least squares returns that line.",
      true);
  });
  reg(["g10-9"], "Trapezoid rule", function () {
    return numP("Trapezoid rule", 1,
      "Use the trapezoid rule with $2$ subintervals for $\\int_0^1 x^{2}\\,dx$. A fraction is fine.",
      "3/8", "6/16", "\\frac{3}{8}",
      "Step $1/2$. Values $0$, $1/4$, $1$. The rule gives $\\frac{1}{2}(0/2+1/4+1/2)=3/8$.");
  });
  reg(["g10-10"], "Simpson rule", function () {
    return numP("Simpson's rule", 1,
      "Use Simpson's rule with $2$ subintervals for $\\int_0^1 x^{2}\\,dx$. A fraction is fine.",
      "1/3", "2/6", "\\frac{1}{3}",
      "Simpson's rule is exact for quadratics, and $\\int_0^1 x^{2}\\,dx=1/3$.");
  });
  reg(["g10-11"], "Euler method", function () {
    var y0 = ri(1, 4);
    return numP("Euler", 3,
      "Euler's method for $y'=y$, $y(0)=" + y0 + "$, with step size $1$. Find $y$ after two steps.",
      String(4 * y0), frac(4 * y0, 1), String(4 * y0),
      "Each step doubles $y$ when $h=1$ and $y'=y$. Two steps multiply by $4$.");
  });
  reg(["g10-12"], "RK4", function () {
    var y0 = pick([1, 2]);
    var num = 65 * y0, den = 24;
    return numP("Runge-Kutta", 2,
      "One classical RK4 step for $y'=y$, $y(0)=" + y0 + "$, with step size $1$. Find the new $y$. A fraction is fine.",
      frac(num, den), frac(num * 2, den * 2), latexFrac(num, den),
      "For $y'=y$ and $h=1$, RK4 multiplies $y$ by $1+1+1/2+1/6+1/24=65/24$.");
  });
  reg(["g10-13"], "Cancellation", function () {
    return choiceP("Numerical cancellation", 1,
      "For large $x$, computing $\\sqrt{x+1}-\\sqrt{x}$ directly loses accuracy. Which formula avoids this?",
      "1 / (sqrt(x+1) + sqrt(x))",
      ["sqrt(x+1) + sqrt(x)", "sqrt(x) - sqrt(x+1)", "x / sqrt(x+1)"],
      "Rationalize: $(\\sqrt{x+1}-\\sqrt{x})(\\sqrt{x+1}+\\sqrt{x})=1$.");
  });

  /* ---------- Group 11 ---------- */
  reg(["g11-1"], "Quadratic minimum", function () {
    var a = pick([1, 2]), m = ri(1, 4) * (Math.random() < 0.5 ? -1 : 1);
    var b = -2 * a * m;
    var aTex = a === 1 ? "x^{2}" : a + "x^{2}";
    var bTex = (b > 0 ? "+" : "-") + (Math.abs(b) === 1 ? "" : Math.abs(b)) + "x";
    return numP("Unconstrained minimum", 4,
      "Minimize $" + aTex + bTex + "$. Find the minimizing $x$. A fraction is fine.",
      String(m), frac(m, 1), String(m),
      "The vertex of $ax^{2}+bx$ is at $x=-b/(2a)=" + m + "$, and $a>0$ so it is a minimum.");
  });
  reg(["g11-2"], "Stationary point", function () {
    var px = ri(-3, 3), py = ri(-3, 3);
    if (!px && !py) px = 2;
    return matP("Stationary point", 3,
      "Find the stationary point of $" + shiftExpr("x", px) + "^{2}+" + shiftExpr("y", py) + "^{2}$ and enter it as a row $(x,y)$.",
      [String(px), String(py)], [frac(px, 1), frac(py, 1)], 1, 2,
      "(" + px + ", " + py + ")",
      "The gradient is zero only at the center of the paraboloid.",
      true);
  });
  reg(["g11-3"], "Second derivative test", function () {
    var kind = pick(["min", "max", "saddle"]);
    var prompt = kind === "min"
      ? "The function $x^{2}+y^{2}$ has a stationary point at the origin. It is:"
      : kind === "max"
        ? "The function $-x^{2}-y^{2}$ has a stationary point at the origin. It is:"
        : "The function $x^{2}-y^{2}$ has a stationary point at the origin. It is:";
    var correct = kind === "min" ? "A local minimum" : kind === "max" ? "A local maximum" : "A saddle";
    return choiceP("Second derivative test", 3, prompt, correct,
      ["A local minimum", "A local maximum", "A saddle", "Not a stationary point"].filter(function (s) { return s !== correct; }),
      "Look at the Hessian eigenvalues, or at the signs of $f_{xx}$ and the Hessian determinant.");
  });
  reg(["g11-4"], "Newton for a minimum", function () {
    var m = ri(1, 5) * (Math.random() < 0.5 ? -1 : 1);
    var start = m + pick([-3, -2, 2, 3]);
    return numP("Newton minimization", 4,
      "Newton's method for minimizing $" + shiftExpr("x", m) + "^{2}$, starting at $" + start + "$. Find the next point. It is exact for a quadratic.",
      String(m), frac(m, 1), String(m),
      "For a quadratic, one Newton step from anywhere lands on the minimizer $" + m + "$.");
  });
  reg(["g11-5"], "Newton in two variables", function () {
    var a = ri(-2, 3), b = ri(-2, 3);
    if (!a && !b) a = 2;
    return matP("Multivariate Newton", 2,
      "One Newton step for minimizing $" + shiftExpr("x", a) + "^{2}+" + shiftExpr("y", b) + "^{2}$, from any other point. Enter the new point as a column.",
      [String(a), String(b)], [frac(a, 1), frac(b, 1)], 2, 1,
      a + ", " + b,
      "The objective is quadratic and strictly convex, so Newton jumps to the minimum in one step.",
      true);
  });
  reg(["g11-6"], "Penalized minimizer", function () {
    var y = ri(2, 8), lam = pick([1, 2, 3]);
    return numP("Penalized least squares", 3,
      "Minimize $(y-b)^{2}+\\lambda b^{2}$ for $y=" + y + "$ and $\\lambda=" + lam + "$. Find the minimizer $b$. A fraction is fine.",
      frac(y, 1 + lam), frac(2 * y, 2 * (1 + lam)), latexFrac(y, 1 + lam),
      "The derivative $-2(y-b)+2\\lambda b=0$ gives $b=y/(1+\\lambda)$.");
  });
  reg(["g11-7"], "Bernoulli Hessian", function () {
    var n = pick([4, 8, 12]);
    var val = -4 * n;
    return numP("Observed information", 3,
      "Bernoulli log-likelihood with $" + (n / 2) + "$ successes and $" + (n / 2) + "$ failures, so $\\hat p=1/2$. Find the second derivative of the log-likelihood at the MLE.",
      String(val), frac(val, 1), String(val),
      "The second derivative is $-n/(p(1-p))$. At $p=1/2$ that is $-4n=" + val + "$.");
  });
  reg(["g11-8"], "Ridge Hessian", function () {
    return choiceP("Ridge Hessian", 1,
      "The ridge objective is the residual sum of squares plus $\\lambda\\beta'\\beta$, with $\\lambda>0$. Its Hessian in $\\beta$ is:",
      "2X'X + 2 lambda I, which is positive definite if lambda > 0",
      ["2X'X, which may be singular", "lambda I only", "Minus the identity"],
      "Differentiating twice adds $2\\lambda I$ to $2X'X$. The penalty makes the Hessian positive definite even if $X$ is collinear.");
  });

  return {
    get: function (id) { return gens[id] || null; },
    ids: Object.keys(gens),
    meta: meta.map(function (row) {
      var sample = gens[row.id]();
      return { id: row.id, course: row.course, topic: sample.topic, variants: sample.variants, kind: sample.kind };
    })
  };
});
