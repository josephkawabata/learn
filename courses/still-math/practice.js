/* Endless practice: a list of types on the Math page, and one screen per type.
   Tallies stay in stillmath.generator.v1. Generators are unchanged.
   The unit-circle diagram preference is a separate key, stillmath.unitcircle.v1. */
(function () {
  var GKEY = "stillmath.generator.v1";
  var UKEY = "stillmath.unitcircle.v1";
  var SVGNS = "http://www.w3.org/2000/svg";

  function load() {
    try {
      var v = localStorage.getItem(GKEY);
      return v ? JSON.parse(v) : {};
    } catch (e) { return {}; }
  }
  function save(data) {
    try { localStorage.setItem(GKEY, JSON.stringify(data)); } catch (e) { /* private mode */ }
  }
  function tally(id) {
    var data = load();
    return data[id] || { correct: 0, attempted: 0 };
  }
  function put(id, row) {
    var data = load();
    data[id] = row;
    save(data);
  }
  function circleShown() {
    try {
      var v = localStorage.getItem(UKEY);
      if (v === "0" || v === "off" || v === "false") return false;
      return true;
    } catch (e) { return true; }
  }
  function setCircleShown(on) {
    try { localStorage.setItem(UKEY, on ? "1" : "0"); } catch (e) { /* private mode */ }
  }
  function el(tag, attrs, text) {
    var n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === "class") n.className = attrs[k]; else n.setAttribute(k, attrs[k]);
    });
    if (text != null) n.textContent = text;
    return n;
  }
  function svgEl(name, attrs) {
    var n = document.createElementNS(SVGNS, name);
    if (attrs) Object.keys(attrs).forEach(function (k) { n.setAttribute(k, attrs[k]); });
    return n;
  }
  function findType(id) {
    if (!window.MATHGEN) return null;
    var found = null;
    window.MATHGEN.types.forEach(function (t) { if (t.id === id) found = t; });
    return found;
  }
  function typeset(node) {
    if (!window.renderMathInElement) return;
    window.renderMathInElement(node, {
      delimiters: [{ left: "$", right: "$", display: false }],
      throwOnError: false
    });
  }

  function angleToken(tex) {
    var m = /\\(?:sin|cos|tan)\s*(?:\\left\s*)?\((.*)\)/.exec(String(tex || ""));
    if (!m) return null;
    return m[1].replace(/\\right\s*$/, "").trim();
  }
  function toRadians(token) {
    if (token == null) return null;
    var s = String(token).trim();
    if (!s) return null;
    var guard = 0;
    while (/\\d?frac\{/.test(s) && guard++ < 6) {
      s = s.replace(/\\d?frac\{([^{}]*)\}\{([^{}]*)\}/, "($1)/($2)");
    }
    s = s.replace(/\\left|\\right|\\,|\\!|[{}]|\s+/g, "");
    var isDeg = false;
    var deg = /^(.*?)(?:\^\\circ|\\circ|°)$/.exec(s);
    if (deg) { isDeg = true; s = deg[1]; }
    s = s.replace(/[()]/g, "").replace(/\\pi/g, "π");
    var value = null;
    if (s === "0" || s === "+0" || s === "-0") value = 0;
    else {
      var pi = /^([+-])?(?:(\d+(?:\.\d+)?))?π(?:\/(\d+(?:\.\d+)?))?$/.exec(s);
      if (pi) {
        var sign = pi[1] === "-" ? -1 : 1;
        var num = pi[2] ? parseFloat(pi[2]) : 1;
        var den = pi[3] ? parseFloat(pi[3]) : 1;
        if (!den) return null;
        value = sign * (num / den) * Math.PI;
      } else {
        var plain = /^([+-]?\d+(?:\.\d+)?)$/.exec(s);
        if (plain) value = parseFloat(plain[1]);
      }
    }
    if (value == null || !isFinite(value)) return null;
    return isDeg ? value * Math.PI / 180 : value;
  }
  function readAngle(tex, key) {
    var token = angleToken(tex);
    var rad = toRadians(token);
    if (rad == null && key) {
      token = String(key).replace(/^[cs]/, "");
      rad = toRadians(token);
    }
    return { rad: rad, token: token };
  }

  function formatAngleLabel(token) {
    if (token == null) return "";
    var s = String(token).trim();
    var guard = 0;
    while (/\\d?frac\{/.test(s) && guard++ < 6) {
      s = s.replace(/\\d?frac\{([^{}]*)\}\{([^{}]*)\}/, "$1/$2");
    }
    s = s.replace(/\\left|\\right|\\,|\\!|[{}]|\s+/g, "");
    s = s.replace(/\^\\circ|\\circ/g, "°");
    s = s.replace(/\\pi/g, "π").replace(/[()]/g, "");
    return s;
  }
  function sx(mx) { return mx; }
  function sy(my) { return -my; }

  function unitCircleFigure(tex, key) {
    var info = readAngle(tex, key);
    var rad = info.rad;
    var R = 104;
    var axis = 126;
    var svg = svgEl("svg", {
      class: "ucircle",
      viewBox: "-214 -196 428 392",
      role: "img",
      "aria-label": "Unit circle with the terminal side of this angle. Coordinates and sine or cosine values are not shown."
    });
    function line(x1, y1, x2, y2, cls) {
      svg.appendChild(svgEl("line", {
        x1: x1.toFixed(2), y1: y1.toFixed(2), x2: x2.toFixed(2), y2: y2.toFixed(2), class: cls
      }));
    }
    function arrow(tipx, tipy, ang) {
      var size = 9;
      var a1 = ang + Math.PI * 0.84;
      var a2 = ang - Math.PI * 0.84;
      svg.appendChild(svgEl("polygon", {
        class: "axis-head",
        points: [
          tipx.toFixed(2) + "," + tipy.toFixed(2),
          (tipx + size * Math.cos(a1)).toFixed(2) + "," + (tipy + size * Math.sin(a1)).toFixed(2),
          (tipx + size * Math.cos(a2)).toFixed(2) + "," + (tipy + size * Math.sin(a2)).toFixed(2)
        ].join(" ")
      }));
    }

    svg.appendChild(svgEl("circle", { class: "ring", cx: "0", cy: "0", r: String(R) }));
    line(-axis, 0, axis - 8, 0, "axis");
    line(0, axis, 0, -(axis - 8), "axis");
    arrow(axis, 0, 0);
    arrow(0, -axis, -Math.PI / 2);

    if (rad != null) {
      var sign = rad < 0 ? -1 : 1;
      var abs = Math.abs(rad);
      var fullTurns = Math.floor(abs / (2 * Math.PI) + 1e-9);
      var shownTurns = Math.min(fullTurns, 3);
      var rem = abs - fullTurns * 2 * Math.PI;
      var shown = abs < 1e-4 ? 0 : sign * (shownTurns * 2 * Math.PI + rem);
      if (Math.abs(shown) > 0.02) {
        var steps = Math.max(18, Math.ceil(Math.abs(shown) / (Math.PI / 28)));
        var extra = Math.max(0, Math.abs(shown) / (2 * Math.PI) - 1);
        var pts = [];
        for (var i = 0; i <= steps; i++) {
          var t = shown * (i / steps);
          var u = Math.abs(t) / Math.abs(shown);
          var ar = extra > 0 ? 30 + u * (12 + extra * 8) : 36;
          pts.push({ x: sx(ar * Math.cos(t)), y: sy(ar * Math.sin(t)) });
        }
        svg.appendChild(svgEl("path", {
          class: "arc",
          d: pts.map(function (p, idx) { return (idx ? "L" : "M") + p.x.toFixed(2) + " " + p.y.toFixed(2); }).join(" ")
        }));
        var last = pts[pts.length - 1];
        var prev = pts[Math.max(0, pts.length - 2)];
        var ahead = Math.atan2(last.y - prev.y, last.x - prev.x);
        var head = 8;
        svg.appendChild(svgEl("polygon", {
          class: "arc-head",
          points: [
            last.x.toFixed(2) + "," + last.y.toFixed(2),
            (last.x + head * Math.cos(ahead + Math.PI * 0.84)).toFixed(2) + "," + (last.y + head * Math.sin(ahead + Math.PI * 0.84)).toFixed(2),
            (last.x + head * Math.cos(ahead - Math.PI * 0.84)).toFixed(2) + "," + (last.y + head * Math.sin(ahead - Math.PI * 0.84)).toFixed(2)
          ].join(" ")
        }));
      }

      var px = sx(R * Math.cos(rad));
      var py = sy(R * Math.sin(rad));
      if (Math.abs(px) > 2.5 && Math.abs(py) > 2.5) {
        line(px, py, px, 0, "ref");
        line(0, 0, px, 0, "ref");
      }
      line(0, 0, px, py, "ray");
      svg.appendChild(svgEl("circle", { class: "point", cx: px.toFixed(2), cy: py.toFixed(2), r: "5.5" }));
      var label = formatAngleLabel(info.token);
      if (label) {
        var c = Math.cos(rad);
        var s = Math.sin(rad);
        var lr = R + 34;
        var anchor = "middle";
        var dx = 0;
        var dy = -16;
        if (c > 0.45) { anchor = "start"; dx = 8; }
        else if (c < -0.45) { anchor = "end"; dx = -8; }
        if (s > 0.45) dy = -10;
        else if (s < -0.45) dy = 12;
        var text = svgEl("text", {
          class: "label",
          x: (sx(lr * c) + dx).toFixed(2),
          y: (sy(lr * s) + dy).toFixed(2),
          "text-anchor": anchor,
          "dominant-baseline": "middle"
        });
        text.textContent = label;
        svg.appendChild(text);
      }
    }

    svg.appendChild(svgEl("circle", { class: "origin", cx: "0", cy: "0", r: "2.6" }));
    return svg;
  }
  window.unitCircleFigure = unitCircleFigure;

  function applySymbols(s) {
    return String(s).replace(/sqrt/ig, "\u221a").replace(/pi/ig, "\u03c0");
  }
  function rewriteAnswer(input) {
    var v = input.value;
    var next = applySymbols(v);
    if (next === v) return;
    var a = input.selectionStart, b = input.selectionEnd;
    function map(idx) { return applySymbols(v.slice(0, idx)).length; }
    input.value = next;
    if (a != null && b != null) {
      try { input.setSelectionRange(map(a), map(b)); } catch (e) { /* some mobile fields */ }
    }
  }
  function previewTex(src) {
    var raw = String(src);
    if (!/[/\^\u221a]|sqrt/i.test(raw)) return null;
    var s = applySymbols(raw);
    var i = 0;
    function skip() { while (s[i] === " " || s[i] === "\t") i++; }
    function atomStart() {
      skip();
      return !!s[i] && /[0-9.\u03c0\u221aa-zA-Z(]/.test(s[i]);
    }
    function expr() {
      var left = term();
      for (;;) {
        skip();
        if (s[i] === "+") { i++; left += "+" + term(); }
        else if (s[i] === "-") { i++; left += "-" + term(); }
        else return left;
      }
    }
    function term() {
      var left = unary();
      for (;;) {
        skip();
        if (s[i] === "*") { i++; left += "\\cdot " + unary(); }
        else if (s[i] === "/") { i++; left = "\\dfrac{" + left + "}{" + unary() + "}"; }
        else if (atomStart()) left += power();
        else return left;
      }
    }
    function unary() {
      skip();
      if (s[i] === "-") { i++; return "-" + unary(); }
      if (s[i] === "+") { i++; return "+" + unary(); }
      return power();
    }
    function juxtapose() {
      var left = unary();
      for (;;) {
        if (!atomStart()) return left;
        left += power();
      }
    }
    function power() {
      var base = atom();
      skip();
      if (s[i] === "^") { i++; return base + "^{" + unary() + "}"; }
      return base;
    }
    function atom() {
      skip();
      var c = s[i];
      if (!c) throw new Error("end");
      if (/[0-9.]/.test(c)) {
        var m = /^(\d+\.?\d*|\.\d+)/.exec(s.slice(i));
        if (!m) throw new Error("number");
        i += m[0].length;
        return m[0];
      }
      if (c === "\u03c0") { i++; return "\\pi "; }
      if (c === "\u221a") {
        i++;
        skip();
        var arg = s[i] === "(" ? grouped() : juxtapose();
        return "\\sqrt{" + arg + "}";
      }
      if (/[a-zA-Z]/.test(c)) {
        var name = /^[a-zA-Z]+/.exec(s.slice(i))[0];
        var fn = /^(sin|cos|tan|ln|log|exp|abs)/.exec(name);
        if (fn && (name.length === fn[1].length || !/^[a-zA-Z]/.test(name.charAt(fn[1].length)))) {
          i += fn[1].length;
          skip();
          var exponent = "";
          if (s[i] === "^") { i++; exponent = "^{" + unary() + "}"; skip(); }
          var inner = s[i] === "(" ? grouped() : juxtapose();
          return "\\" + fn[1] + exponent + "{" + inner + "}";
        }
        i += name.length;
        return name;
      }
      if (c === "(") return "(" + grouped() + ")";
      throw new Error("syntax");
    }
    function grouped() {
      if (s[i] !== "(") throw new Error("paren");
      i++;
      var inner = expr();
      skip();
      if (s[i] !== ")") throw new Error("paren");
      i++;
      return inner;
    }
    try {
      var bits = [];
      bits.push(expr());
      skip();
      while (s[i] === ",") {
        i++;
        bits.push(expr());
        skip();
      }
      if (i !== s.length) return null;
      return bits.join(",\\ ");
    } catch (e) { return null; }
  }

  window.renderMathPractice = function (parent) {
    if (!window.MATHGEN) return;
    var sec = el("section", { class: "practice", id: "practice-generator" });
    sec.appendChild(el("h2", null, "Endless practice"));
    sec.appendChild(el("p", { class: "genintro" }, "The same kinds of problems as the original Math Practice site. Pick one to start."));
    ["Algebra", "Trigonometry"].forEach(function (subject) {
      var block = el("div", { class: "catrow" });
      var head = el("div", { class: "cath" });
      head.appendChild(el("h3", null, subject));
      block.appendChild(head);
      var list = el("div", { class: "grid", role: "list" });
      window.MATHGEN.types.filter(function (t) { return t.subject === subject; }).forEach(function (t) {
        var score = tally(t.id);
        var state = score.correct > 0 ? "s-solved" : (score.attempted > 0 ? "s-tried" : "");
        var label = t.title + ". " + score.correct + " correct of " + score.attempted + ".";
        var a = el("a", {
          class: ("sq " + state).trim(),
          href: "#/practice/" + t.id,
          role: "listitem",
          "aria-label": label
        });
        if (window.bindStillMathTip) {
          window.bindStillMathTip(a, "<p>" + t.title + "</p><p>" + score.correct + " correct of " + score.attempted + "</p>");
        }
        list.appendChild(a);
      });
      block.appendChild(list);
      sec.appendChild(block);
    });
    parent.appendChild(sec);
  };

  window.renderMathPracticeScreen = function (id) {
    var type = findType(id);
    var app = document.getElementById("app");
    if (!type || !app) return false;
    app.innerHTML = "";
    document.title = type.title + " · " + (window.AIU_COURSE_NAME || "Math");

    var back = el("a", { class: "back", href: "#/practice" }, "\u2190 Endless practice");
    app.appendChild(back);

    var box = el("section", { class: "qbox pscreen" });
    box.appendChild(el("div", { class: "qmeta" }, type.subject));
    box.appendChild(el("h2", null, type.title));
    var help = el("p", { class: "fmt" }, type.help);
    var prompt = el("div", { class: "prompt genprompt" });

    var toggle = null;
    var fig = null;
    if (type.id === "unit-circle") {
      var on = circleShown();
      toggle = el("button", { type: "button", class: "uc-toggle" }, "Show unit circle");
      fig = el("div", { class: "uc-fig" });
      box.appendChild(toggle);
      box.appendChild(fig);
      function paintToggle(shown) {
        toggle.setAttribute("aria-pressed", shown ? "true" : "false");
        toggle.textContent = shown ? "Hide unit circle" : "Show unit circle";
        fig.hidden = !shown;
      }
      paintToggle(on);
      toggle.addEventListener("click", function () {
        var next = toggle.getAttribute("aria-pressed") !== "true";
        paintToggle(next);
        setCircleShown(next);
      });
    }
    box.appendChild(help);
    box.appendChild(prompt);

    var form = el("form", { class: "answer genrow", autocomplete: "off" });
    var input = el("input", {
      type: "text", id: "ans", "aria-label": "Your answer",
      autocapitalize: "off", autocorrect: "off", spellcheck: "false", class: "wide"
    });
    var check = el("button", { type: "submit", class: "primary", id: "check" }, "Check");
    form.appendChild(input);
    form.appendChild(check);
    box.appendChild(form);
    var preview = el("div", { class: "genpreview", id: "ans-preview" });
    preview.hidden = true;
    box.appendChild(preview);
    var feedback = el("div", { class: "feedback", id: "feedback", role: "status", "aria-live": "polite" });
    box.appendChild(feedback);
    var next = el("button", { type: "button", class: "secondary", id: "next-problem" }, "New problem");
    next.hidden = true;
    box.appendChild(next);
    var score = el("p", { class: "fmt genscore" });
    box.appendChild(score);
    app.appendChild(box);

    var problem = null;
    var counted = false;
    var composing = false;
    function paintPreview() {
      var tex = previewTex(input.value);
      if (!tex || !window.katex) { preview.hidden = true; preview.innerHTML = ""; return; }
      try {
        window.katex.render(tex, preview, { throwOnError: true, displayMode: true });
        preview.hidden = false;
      } catch (e) {
        preview.hidden = true;
        preview.innerHTML = "";
      }
    }
    input.addEventListener("compositionstart", function () { composing = true; });
    input.addEventListener("compositionend", function () {
      composing = false;
      rewriteAnswer(input);
      paintPreview();
    });
    input.addEventListener("input", function (e) {
      if (composing || (e && e.isComposing)) return;
      rewriteAnswer(input);
      paintPreview();
    });
    function paintScore() {
      var t = tally(type.id);
      score.textContent = t.correct + " correct of " + t.attempted;
    }
    function paintFigure(p) {
      if (!fig) return;
      fig.innerHTML = "";
      fig.appendChild(unitCircleFigure(p.tex, p.key));
    }
    function show(p, focus) {
      problem = p;
      counted = false;
      prompt.innerHTML = "";
      if (p.prompt) prompt.appendChild(el("p", { class: "genask" }, p.prompt));
      var math = el("div", { class: "genmath" });
      math.textContent = "$" + p.tex + "$";
      prompt.appendChild(math);
      typeset(prompt);
      paintFigure(p);
      input.value = "";
      paintPreview();
      feedback.textContent = "";
      feedback.className = "feedback";
      next.hidden = true;
      if (focus) input.focus();
    }
    function grade(event) {
      if (event) event.preventDefault();
      if (!problem) return;
      if (!input.value.trim()) {
        feedback.className = "feedback note";
        feedback.textContent = "Type an answer first.";
        return;
      }
      var ok = problem.check(input.value);
      feedback.className = "feedback " + (ok ? "good" : "bad");
      feedback.textContent = ok ? "Correct." : "Not correct. The answer is " + problem.reveal + ".";
      next.hidden = false;
      if (!counted) {
        var t = tally(type.id);
        t.attempted += 1;
        if (ok) t.correct += 1;
        put(type.id, t);
        counted = true;
        paintScore();
      }
    }
    form.addEventListener("submit", grade);
    next.addEventListener("click", function () { show(type.next(), true); });
    paintScore();
    show(type.next(), false);
    return true;
  };

  window.rewritePracticeAnswer = rewriteAnswer;
  window.practicePreviewTex = previewTex;
})();
