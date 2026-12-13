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
    return {
      rad: rad,
      degrees: /\\circ|°/.test(String(token || ""))
    };
  }

  var MARKS = [
    { rad: 0, radLabel: "0", degLabel: "0°" },
    { rad: Math.PI / 6, radLabel: "π/6", degLabel: "30°" },
    { rad: Math.PI / 4, radLabel: "π/4", degLabel: "45°" },
    { rad: Math.PI / 3, radLabel: "π/3", degLabel: "60°" },
    { rad: Math.PI / 2, radLabel: "π/2", degLabel: "90°" },
    { rad: 2 * Math.PI / 3, radLabel: "2π/3", degLabel: "120°" },
    { rad: 3 * Math.PI / 4, radLabel: "3π/4", degLabel: "135°" },
    { rad: 5 * Math.PI / 6, radLabel: "5π/6", degLabel: "150°" },
    { rad: Math.PI, radLabel: "π", degLabel: "180°" },
    { rad: 7 * Math.PI / 6, radLabel: "7π/6", degLabel: "210°" },
    { rad: 5 * Math.PI / 4, radLabel: "5π/4", degLabel: "225°" },
    { rad: 4 * Math.PI / 3, radLabel: "4π/3", degLabel: "240°" },
    { rad: 3 * Math.PI / 2, radLabel: "3π/2", degLabel: "270°" },
    { rad: 5 * Math.PI / 3, radLabel: "5π/3", degLabel: "300°" },
    { rad: 7 * Math.PI / 4, radLabel: "7π/4", degLabel: "315°" },
    { rad: 11 * Math.PI / 6, radLabel: "11π/6", degLabel: "330°" }
  ];

  function labelRadius(rad) {
    var a = ((rad % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
    var k = Math.round(a / (Math.PI / 12));
    if (k % 6 === 0) return 138;
    if (k % 3 === 0) return 156;
    return 176;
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

    MARKS.forEach(function (mark) {
      var inner = R - 8;
      var outer = R + 9;
      line(sx(inner * Math.cos(mark.rad)), sy(inner * Math.sin(mark.rad)), sx(outer * Math.cos(mark.rad)), sy(outer * Math.sin(mark.rad)), "tick");
    });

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
    }

    svg.appendChild(svgEl("circle", { class: "origin", cx: "0", cy: "0", r: "2.6" }));

    MARKS.forEach(function (mark) {
      var lr = labelRadius(mark.rad);
      var c = Math.cos(mark.rad);
      var s = Math.sin(mark.rad);
      var anchor = "middle";
      if (c > 0.4) anchor = "start";
      else if (c < -0.4) anchor = "end";
      var dy = 0;
      if (Math.abs(s) < 0.15) dy = -11;
      else if (s < -0.95) dy = 12;
      else if (s > 0.95) dy = -6;
      var text = svgEl("text", {
        class: "label",
        x: sx(lr * c).toFixed(2),
        y: (sy(lr * s) + dy).toFixed(2),
        "text-anchor": anchor,
        "dominant-baseline": "middle"
      });
      text.textContent = info.degrees ? mark.degLabel : mark.radLabel;
      svg.appendChild(text);
    });
    return svg;
  }
  window.unitCircleFigure = unitCircleFigure;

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
      var list = el("div", { class: "ptiles", role: "list" });
      window.MATHGEN.types.filter(function (t) { return t.subject === subject; }).forEach(function (t) {
        var score = tally(t.id);
        var a = el("a", { class: "ptile", href: "#/practice/" + t.id, role: "listitem" });
        a.appendChild(el("span", { class: "ptile-name" }, t.title));
        a.appendChild(el("span", { class: "ptile-score" }, score.correct + " correct of " + score.attempted));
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
    document.title = type.title + " · Math";

    var back = el("a", { class: "back", href: "#/practice" }, "\u2190 Endless practice");
    app.appendChild(back);

    var box = el("section", { class: "qbox pscreen" });
    box.appendChild(el("div", { class: "qmeta" }, type.subject));
    box.appendChild(el("h2", null, type.title));
    box.appendChild(el("p", { class: "fmt" }, type.help));
    var prompt = el("div", { class: "prompt genprompt" });
    box.appendChild(prompt);

    var toggle = null;
    var fig = null;
    if (type.id === "unit-circle") {
      var on = circleShown();
      toggle = el("button", { type: "button", class: "uc-toggle", "aria-pressed": on ? "true" : "false" }, "Show unit circle");
      fig = el("div", { class: "uc-fig" });
      if (!on) fig.hidden = true;
      box.appendChild(toggle);
      box.appendChild(fig);
      toggle.addEventListener("click", function () {
        var next = toggle.getAttribute("aria-pressed") !== "true";
        toggle.setAttribute("aria-pressed", next ? "true" : "false");
        fig.hidden = !next;
        setCircleShown(next);
      });
    }

    var form = el("form", { class: "answer genrow", autocomplete: "off" });
    var input = el("input", {
      type: "text", id: "ans", "aria-label": "Your answer",
      autocapitalize: "off", autocorrect: "off", spellcheck: "false", class: "wide"
    });
    var check = el("button", { type: "submit", class: "primary", id: "check" }, "Check");
    form.appendChild(input);
    form.appendChild(check);
    box.appendChild(form);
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
})();
