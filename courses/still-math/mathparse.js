/* Small safe expression parser. No eval.
   Supports + - * / ^, implicit multiplication (2x, 3(x+1)), parentheses,
   functions exp ln log sqrt abs sin cos tan, constants e and pi, and named variables. */
(function (root) {
  var FUNCS = {
    exp: Math.exp, ln: Math.log, log: Math.log, sqrt: Math.sqrt, abs: Math.abs,
    sin: Math.sin, cos: Math.cos, tan: Math.tan
  };
  var CONSTS = { e: Math.E, pi: Math.PI };

  function tokenize(src, vars) {
    src = String(src).replace(/\u2212/g, "-").replace(/[\u00d7\u00b7]/g, "*").replace(/\u03c0/g, "pi").replace(/\u221a/g, "sqrt").replace(/\u00b2/g, "^2");
    var names = Object.keys(FUNCS).concat(Object.keys(CONSTS), vars || []);
    names.sort(function (a, b) { return b.length - a.length; });
    var toks = [], i = 0, m;
    while (i < src.length) {
      var c = src[i];
      if (/\s/.test(c)) { i++; continue; }
      if (/[0-9.]/.test(c)) {
        m = /^(\d+\.?\d*|\.\d+)(e[+-]?\d+)?/i.exec(src.slice(i));
        if (!m) throw new Error("number");
        toks.push({ t: "num", v: parseFloat(m[0]) }); i += m[0].length; continue;
      }
      if (/[a-zA-Z]/.test(c)) {
        var hit = null;
        for (var k = 0; k < names.length; k++) {
          if (src.substr(i, names[k].length) === names[k]) { hit = names[k]; break; }
        }
        if (!hit) throw new Error("symbol");
        if (FUNCS[hit]) toks.push({ t: "fn", v: hit });
        else if (CONSTS[hit] !== undefined && (vars || []).indexOf(hit) < 0) toks.push({ t: "num", v: CONSTS[hit] });
        else toks.push({ t: "var", v: hit });
        i += hit.length; continue;
      }
      if ("+-*/^()".indexOf(c) >= 0) { toks.push({ t: c }); i++; continue; }
      throw new Error("char");
    }
    return toks;
  }

  function parse(src, vars) {
    var toks = tokenize(src, vars), p = 0;
    if (!toks.length) throw new Error("empty");
    function peek() { return toks[p]; }
    function eat(t) { if (peek() && peek().t === t) { return toks[p++]; } return null; }
    function startsAtom(tk) { return tk && (tk.t === "num" || tk.t === "var" || tk.t === "fn" || tk.t === "("); }

    function expr() {
      var l = term();
      for (;;) {
        if (eat("+")) { var r = term(); l = (function (a, b) { return function (v) { return a(v) + b(v); }; })(l, r); }
        else if (eat("-")) { var r2 = term(); l = (function (a, b) { return function (v) { return a(v) - b(v); }; })(l, r2); }
        else return l;
      }
    }
    function term() {
      var l = unary();
      for (;;) {
        if (eat("*")) { var r = unary(); l = (function (a, b) { return function (v) { return a(v) * b(v); }; })(l, r); }
        else if (eat("/")) { var r2 = unary(); l = (function (a, b) { return function (v) { return a(v) / b(v); }; })(l, r2); }
        else if (startsAtom(peek())) { var r3 = power(); l = (function (a, b) { return function (v) { return a(v) * b(v); }; })(l, r3); }
        else return l;
      }
    }
    function unary() {
      if (eat("-")) { var u = unary(); return function (v) { return -u(v); }; }
      if (eat("+")) return unary();
      return power();
    }
    function juxtapose() {
      var l = unary();
      for (;;) {
        if (startsAtom(peek())) {
          var r = power();
          l = (function (a, b) { return function (v) { return a(v) * b(v); }; })(l, r);
        } else return l;
      }
    }
    function power() {
      var base = atom();
      if (eat("^")) {
        var ex = unary(); // right associative, allows e^-x
        return function (v) { return Math.pow(base(v), ex(v)); };
      }
      return base;
    }
    function atom() {
      var tk = peek();
      if (!tk) throw new Error("end");
      if (tk.t === "num") { p++; var n = tk.v; return function () { return n; }; }
      if (tk.t === "var") { p++; var name = tk.v; return function (v) { return v[name]; }; }
      if (tk.t === "fn") {
        p++;
        var fname = tk.v;
        var exponent = null;
        if (eat("^")) exponent = unary();
        var inner;
        if (eat("(")) {
          inner = expr();
          if (!eat(")")) throw new Error("paren");
        } else if (startsAtom(peek()) || (peek() && (peek().t === "+" || peek().t === "-"))) {
          inner = juxtapose();
        } else throw new Error("paren");
        var f = FUNCS[fname];
        var call = function (v) { return f(inner(v)); };
        if (!exponent) return call;
        return function (v) { return Math.pow(call(v), exponent(v)); };
      }
      if (eat("(")) {
        var e = expr();
        if (!eat(")")) throw new Error("paren");
        return e;
      }
      throw new Error("syntax");
    }
    var f = expr();
    if (p < toks.length) throw new Error("syntax");
    return f;
  }

  root.MathParse = { parse: parse };
})(typeof window !== "undefined" ? window : globalThis);
