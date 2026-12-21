(function () {
  var DATA = window.STILLMATH;
  var QS = DATA.questions, GROUPS = DATA.groups;
  var COURSES = [
    { id: "348", name: "MATH 348", full: "Numerical Methods" },
    { id: "365", name: "ECON 365", full: "Econometrics I" },
    { id: "366", name: "ECON 366", full: "Econometrics II" },
    { id: "468", name: "ECON 468", full: "Financial Econometrics" },
    { id: "457", name: "STAT 457", full: "Time Series Analysis" },
    { id: "450", name: "STAT 450", full: "Mathematical Statistics II" }
  ];
  var KEY = "stillmath.progress.v1", FKEY = "stillmath.filter.v1";
  var MODE = window.AIU_MATH_MODE === "fundamentals" ? "fundamentals" : "university";
  var COURSE = MODE === "fundamentals" ? "Math Fundamentals" : "Math";
  window.AIU_COURSE_NAME = COURSE;
  var HS = {};
  GROUPS.forEach(function (g) { if (/^high school/i.test(g.title)) HS[g.id] = true; });
  var app = document.getElementById("app");
  var byId = {};
  QS.forEach(function (q) { byId[q.id] = q; });

  /* ---------- storage ---------- */
  function load(k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private mode */ } }
  var progress = load(KEY, {});
  var filter = load(FKEY, "all");
  function validFilter(id) {
    if (MODE === "fundamentals") return false;
    return id === "all" || COURSES.some(function (c) { return c.id === id; });
  }
  if (!validFilter(filter)) filter = "all";

  function status(id) { return (progress[id] && progress[id].s) || "new"; }
  function setStatus(id, s, tried) {
    var p = progress[id] || { s: "new", n: 0 };
    if (tried) p.n++;
    var rank = { "new": 0, tried: 1, revealed: 2, solved: 3 };
    if (rank[s] > rank[p.s]) p.s = s;
    progress[id] = p; save(KEY, progress);
  }

  /* ---------- helpers ---------- */
  function el(tag, attrs, html) {
    var n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === "class") n.className = attrs[k]; else n.setAttribute(k, attrs[k]);
    });
    if (html != null) n.innerHTML = html;
    return n;
  }
  function typeset(node) {
    if (window.renderMathInElement) {
      window.renderMathInElement(node, {
        delimiters: [{ left: "$$", right: "$$", display: true }, { left: "$", right: "$", display: false }],
        throwOnError: false
      });
    }
  }
  function isHs(q) { return !!HS[q.g]; }
  function inFilter(q) {
    if (MODE === "fundamentals") return isHs(q);
    if (isHs(q)) return false;
    if (filter === "all") return true;
    return q.tags.indexOf(filter) >= 0;
  }
  function sectionQuestions(id) {
    return QS.filter(function (q) {
      if (isHs(q)) return false;
      if (id === "all") return true;
      return q.tags.indexOf(id) >= 0;
    });
  }
  function sectionGroupCount(list) {
    var seen = {};
    list.forEach(function (q) { seen[q.g] = true; });
    return Object.keys(seen).length;
  }
  function solvedIn(list) {
    return list.filter(function (q) { return status(q.id) === "solved"; }).length;
  }
  function countLabel(n, one, many) { return n + " " + (n === 1 ? one : many); }
  function groupQs(gid) { return QS.filter(function (q) { return q.g === gid; }); }
  // Strings always apply. Objects apply only when tags or courses include the filter.
  function coreApplies(item) {
    if (filter === "all" || !item || typeof item !== "object") return true;
    var tags = item.tags || item.courses;
    if (!tags || !tags.length) return true;
    return tags.indexOf(filter) >= 0;
  }
  function coreHtml(item) { return typeof item === "string" ? item : (item.text || ""); }
  function placement(q) {
    var all = groupQs(q.g);
    if (q.cat) all = all.filter(function (x) { return x.cat === q.cat; });
    var list = all.filter(inFilter);
    if (list.indexOf(q) < 0) list = all;
    return { list: list, idx: list.indexOf(q) + 1, total: list.length };
  }
  function courseChip(id) {
    var c = COURSES.filter(function (x) { return x.id === id; })[0];
    return '<span class="chip" title="' + c.name + ' ' + c.full + '">' + c.name.replace(" ", "&nbsp;") + "</span>";
  }
  function groupTitle(gid) { return GROUPS.filter(function (g) { return g.id === gid; })[0].title; }

  var LATEX_WORD = {
    alpha: "α", beta: "β", gamma: "γ", delta: "δ", Delta: "Δ", epsilon: "ε", varepsilon: "ε",
    theta: "θ", lambda: "λ", mu: "μ", nu: "ν", xi: "ξ", pi: "π", rho: "ρ", sigma: "σ", Sigma: "Σ",
    tau: "τ", phi: "φ", varphi: "φ", omega: "ω", Omega: "Ω", infty: "∞", times: "×", cdot: "·",
    approx: "≈", sim: "~", leq: "≤", geq: "≥", neq: "≠", le: "≤", ge: "≥", ne: "≠", to: "to",
    mid: "|", pm: "±", ln: "ln", log: "log", exp: "exp", sin: "sin", cos: "cos", tan: "tan",
    sum: "sum", prod: "product", int: "∫", partial: "∂", nabla: "∇", ell: "ℓ", cdots: "…",
    ldots: "…", dots: "…", quad: " ", qquad: " ", prime: "'"
  };
  var LATEX_SKIP = { left: 1, right: 1, big: 1, Big: 1, bigl: 1, bigr: 1, Bigl: 1, Bigr: 1, displaystyle: 1, textstyle: 1, limits: 1, nolimits: 1 };
  function skipSpace(s, i) { while (i < s.length && s[i] === " ") i++; return i; }
  function readGroup(s, i) {
    i = skipSpace(s, i);
    if (s[i] !== "{") return { body: "", next: i };
    var depth = 0, start = i;
    for (; i < s.length; i++) {
      if (s[i] === "{") depth++;
      else if (s[i] === "}") { depth--; if (depth === 0) return { body: s.slice(start + 1, i), next: i + 1 }; }
    }
    return { body: s.slice(start + 1), next: s.length };
  }
  function readAtom(s, i) {
    i = skipSpace(s, i);
    if (i >= s.length) return { body: "", next: i };
    if (s[i] === "{") return readGroup(s, i);
    if (s[i] === "\\") {
      var m = /^\\[a-zA-Z]+/.exec(s.slice(i));
      if (m) return { body: s.slice(i, i + m[0].length), next: i + m[0].length };
      return { body: s.slice(i, Math.min(s.length, i + 2)), next: Math.min(s.length, i + 2) };
    }
    return { body: s[i], next: i + 1 };
  }
  function latexToText(src) {
    var s = String(src).replace(/\\,/g, " ").replace(/\\;/g, " ").replace(/\\!/g, "").replace(/\\ /g, " ").replace(/~/g, " ");
    var out = "", i = 0, guard = 0;
    while (i < s.length && guard++ < s.length * 4) {
      if (s[i] === "\\") {
        var m = /^\\([a-zA-Z]+)/.exec(s.slice(i));
        if (!m) { i += s[i + 1] === "\\" ? 2 : 1; continue; }
        var name = m[1];
        i += m[0].length;
        if (name === "frac" || name === "dfrac" || name === "tfrac") {
          var a = readAtom(s, i); i = a.next; var b = readAtom(s, i); i = b.next;
          out += "(" + latexToText(a.body) + ")/(" + latexToText(b.body) + ")";
          continue;
        }
        if (name === "sqrt") { var r = readAtom(s, i); i = r.next; out += "sqrt(" + latexToText(r.body) + ")"; continue; }
        if (name === "mathrm" || name === "text" || name === "operatorname" || name === "mathbf" || name === "boldsymbol" || name === "mathbb" || name === "mathcal") {
          var t = readAtom(s, i); i = t.next; out += latexToText(t.body); continue;
        }
        if (name === "hat" || name === "bar" || name === "tilde" || name === "overline") {
          var h = readAtom(s, i); i = h.next;
          out += latexToText(h.body) + (name === "hat" ? "-hat" : name === "tilde" ? "" : "-bar");
          continue;
        }
        if (name === "begin" || name === "end") {
          if (s[skipSpace(s, i)] === "{") { var g = readGroup(s, i); i = g.next; }
          out += " ";
          continue;
        }
        if (LATEX_SKIP[name]) continue;
        var word = Object.prototype.hasOwnProperty.call(LATEX_WORD, name) ? LATEX_WORD[name] : name;
        if (out && !/\s$/.test(out)) out += " ";
        out += word;
        continue;
      }
      if (s[i] === "{" || s[i] === "}") { i++; continue; }
      if (s[i] === "&") { out += " "; i++; continue; }
      out += s[i];
      i++;
    }
    return out.replace(/\s+/g, " ").trim();
  }
  function plainPrompt(src) {
    var s = String(src).replace(/<code>([\s\S]*?)<\/code>/gi, "$1").replace(/<[^>]+>/g, "");
    s = s.replace(/\$\$([\s\S]*?)\$\$/g, function (_, m) { return " " + latexToText(m) + " "; });
    s = s.replace(/\$([^$]+)\$/g, function (_, m) { return " " + latexToText(m) + " "; });
    s = s.replace(/\s+/g, " ").replace(/\s+([,.;:!?])/g, "$1").trim();
    return s;
  }
  function exerciseLabel(q) {
    var text = plainPrompt(q.prompt);
    if (!/[.!?]$/.test(text)) text += ".";
    var s = status(q.id);
    if (s === "solved") return text + " Solved.";
    if (s === "tried") return text + " Tried.";
    if (s === "revealed") return text + " Answer shown.";
    return text;
  }

  var tip = el("div", { class: "tip", hidden: "hidden", "aria-hidden": "true" });
  document.body.appendChild(tip);
  var tipTimer = 0, tipAnchor = null;
  function hideTip() {
    clearTimeout(tipTimer);
    tipTimer = 0;
    tipAnchor = null;
    tip.hidden = true;
    tip.style.visibility = "";
    tip.innerHTML = "";
  }
  function placeTip(anchor) {
    if (!anchor || !anchor.isConnected) { hideTip(); return; }
    var margin = 8, gap = 8;
    var r = anchor.getBoundingClientRect();
    var vw = window.innerWidth, vh = window.innerHeight;
    if (r.bottom <= 0 || r.top >= vh || r.right <= 0 || r.left >= vw) { tip.hidden = true; return; }
    tip.hidden = false;
    tip.style.visibility = "hidden";
    tip.style.left = "0px";
    tip.style.top = "0px";
    var w = tip.offsetWidth, h = tip.offsetHeight;
    var left = r.left + (r.width - w) / 2;
    var maxLeft = vw - w - margin;
    if (left < margin) left = margin;
    if (left > maxLeft) left = maxLeft < margin ? margin : maxLeft;
    var top = r.bottom + gap;
    if (top + h > vh - margin) {
      var above = r.top - gap - h;
      top = above >= margin ? above : Math.max(margin, vh - h - margin);
    }
    tip.style.left = Math.round(left) + "px";
    tip.style.top = Math.round(top) + "px";
    tip.style.visibility = "visible";
  }
  function scheduleTip(anchor, html, delay) {
    clearTimeout(tipTimer);
    tipTimer = setTimeout(function () {
      if (!anchor.isConnected) return;
      tipAnchor = anchor;
      tip.innerHTML = html;
      typeset(tip);
      placeTip(anchor);
    }, delay == null ? 80 : delay);
  }
  function bindTip(anchor, html) {
    anchor.addEventListener("mouseenter", function () { scheduleTip(anchor, html, 80); });
    anchor.addEventListener("mouseleave", hideTip);
    anchor.addEventListener("focus", function () { scheduleTip(anchor, html, 0); });
    anchor.addEventListener("blur", hideTip);
  }
  window.bindStillMathTip = bindTip;
  window.hideStillMathTip = hideTip;
  window.addEventListener("scroll", function () { if (tipAnchor) placeTip(tipAnchor); }, true);
  window.addEventListener("resize", function () { if (tipAnchor) placeTip(tipAnchor); });

  /* ---------- checking ---------- */
  function mulberry(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function parseNumber(s) {
    var v = MathParse.parse(s, [])({});
    if (typeof v !== "number" || !isFinite(v)) throw new Error("value");
    return v;
  }
  function checkExpr(q, s) {
    var ref = MathParse.parse(q.answer, q.vars);
    var usr = MathParse.parse(s, q.vars);
    var rnd = mulberry(12345), good = 0;
    for (var i = 0; i < 24; i++) {
      var env = {};
      q.vars.forEach(function (v) { env[v] = q.dom[0] + (q.dom[1] - q.dom[0]) * rnd(); });
      var a = ref(env), b = usr(env);
      if (!isFinite(a)) continue;
      if (typeof b !== "number" || !isFinite(b)) return false;
      if (Math.abs(a - b) > 1e-6 * (1 + Math.abs(a))) return false;
      good++;
    }
    return good >= 6;
  }
  // returns true / false / throws on unreadable input
  function check(q, input) {
    if (q.type === "num") return Math.abs(parseNumber(input) - q.answer) <= q.tol + 1e-12;
    if (q.type === "expr") return checkExpr(q, input);
    if (q.type === "mat") {
      var ok = true;
      for (var i = 0; i < q.rows; i++) for (var j = 0; j < q.cols; j++) {
        var v = parseNumber(input[i][j]);
        if (Math.abs(v - q.answer[i][j]) > q.tol + 1e-12) ok = false;
      }
      return ok;
    }
    if (q.type === "choice") return input === q.answer;
    return false;
  }

  /* ---------- views ---------- */
  function renderHome() {
    document.title = COURSE + " · AI University";
    hideTip();
    app.innerHTML = "";
    var intro = el("section", { class: "intro" });
    intro.innerHTML = MODE === "fundamentals"
      ? "<h1>Math Fundamentals</h1><p>High school algebra, trig and more, with endless practice.</p>"
      : "<h1>All the math you should still be able to do</h1>";
    app.appendChild(intro);

    if (MODE === "fundamentals") {
      renderGroups();
      if (window.renderMathPractice) window.renderMathPractice(app);
      typeset(app);
      updateFooter();
      return;
    }

    var bar = el("section", { class: "filterbar", "aria-label": "Section" });
    var chips = el("div", { class: "filters", role: "group" });
    var sections = [
      { id: "all", code: "All", full: "Every course" }
    ];
    ["348", "365", "366", "468", "450", "457"].forEach(function (id) {
      var c = COURSES.filter(function (x) { return x.id === id; })[0];
      sections.push({ id: c.id, code: c.name, full: c.full });
    });
    sections.forEach(function (sec) {
      var list = sectionQuestions(sec.id);
      var solved = solvedIn(list);
      var groups = sectionGroupCount(list);
      var pressed = filter === sec.id;
      var b = el("button", {
        type: "button",
        class: "fcard" + (pressed ? " on" : ""),
        "aria-pressed": pressed ? "true" : "false",
        "data-course": sec.id
      });
      b.appendChild(el("span", { class: "fcode" }, sec.code));
      b.appendChild(el("span", { class: "ffull" }, sec.full));
      b.appendChild(el("span", { class: "fmeta" }, countLabel(groups, "group", "groups") + " · " + countLabel(list.length, "question", "questions")));
      b.appendChild(el("span", { class: "fprog" }, solved + " of " + list.length + " solved"));
      b.addEventListener("click", function () {
        filter = sec.id;
        save(FKEY, filter);
        var next = "#/c/" + sec.id;
        if (location.hash !== next) history.replaceState(null, "", next);
        renderHome();
        window.scrollTo(0, 0);
      });
      chips.appendChild(b);
    });
    bar.appendChild(chips);
    app.appendChild(bar);

    renderGroups();
    typeset(app);
    updateFooter();
  }

  function renderGroups() {
    var visible = GROUPS.filter(function (g) { return groupQs(g.id).some(inFilter); });
    visible.forEach(function (g, gi) {
      var sec = el("section", { class: "group", id: "g" + g.id });
      sec.appendChild(el("h2", null, '<span class="num">' + (gi + 1) + "</span> " + g.title));
      var cards = el("div", { class: "cards" });
      var bullets = g.core.filter(coreApplies);
      if (bullets.length) {
        var core = el("div", { class: "card core" }, "<h3>What you should still be able to do</h3>");
        var ul = el("ul");
        bullets.forEach(function (c) { ul.appendChild(el("li", null, coreHtml(c))); });
        core.appendChild(ul);
        cards.appendChild(core);
      }
      cards.appendChild(el("div", { class: "card forget" }, "<h3>Safe to forget</h3><p>" + g.forget + "</p>"));
      sec.appendChild(cards);
      var list = groupQs(g.id).filter(inFilter);
      function addSquares(parent, items) {
        var grid = el("div", { class: "grid", role: "list" });
        items.forEach(function (q) {
          var a = el("a", { href: "#/q/" + q.id, role: "listitem", class: "sq s-" + status(q.id),
            "aria-label": exerciseLabel(q) });
          bindTip(a, q.prompt);
          grid.appendChild(a);
        });
        parent.appendChild(grid);
      }
      var cats = [], byCat = {};
      list.forEach(function (q) {
        if (!q.cat) return;
        if (!byCat[q.cat]) { byCat[q.cat] = []; cats.push(q.cat); }
        byCat[q.cat].push(q);
      });
      if (cats.length) {
        cats.forEach(function (name) {
          var items = byCat[name];
          var solvedN = items.filter(function (q) { return status(q.id) === "solved"; }).length;
          var row = el("div", { class: "catrow" });
          var head = el("div", { class: "cath" });
          head.appendChild(el("h3", null, name));
          head.appendChild(el("span", { class: "catcount" }, solvedN + " of " + items.length + " solved"));
          row.appendChild(head);
          addSquares(row, items);
          sec.appendChild(row);
        });
      } else {
        addSquares(sec, list);
      }
      app.appendChild(sec);
    });
  }

  var GKEY = "stillmath.generator.v1";
  function generatorTally(id) {
    var data = load(GKEY, {});
    return data[id] || { correct: 0, attempted: 0 };
  }
  function putGeneratorTally(id, row) {
    var data = load(GKEY, {});
    data[id] = row;
    save(GKEY, data);
  }
  function wireAnswerSymbols(input, preview) {
    if (!input || input.type === "radio") return;
    var composing = false;
    function paint() {
      if (!preview || !window.practicePreviewTex || !window.katex) return;
      var tex = window.practicePreviewTex(input.value);
      if (!tex) { preview.hidden = true; preview.innerHTML = ""; return; }
      try {
        window.katex.render(tex, preview, { throwOnError: true, displayMode: true });
        preview.hidden = false;
      } catch (e) { preview.hidden = true; preview.innerHTML = ""; }
    }
    input.addEventListener("compositionstart", function () { composing = true; });
    input.addEventListener("compositionend", function () {
      composing = false;
      if (window.rewritePracticeAnswer) window.rewritePracticeAnswer(input);
      paint();
    });
    input.addEventListener("input", function (e) {
      if (composing || (e && e.isComposing)) return;
      if (window.rewritePracticeAnswer) window.rewritePracticeAnswer(input);
      paint();
    });
  }
  function renderGenerated(q) {
    var make = window.TOPICGEN.get(q.id);
    hideTip();
    app.innerHTML = "";
    var place = placement(q);
    document.title = "Topic " + place.idx + " · " + COURSE;
    app.appendChild(el("a", { class: "back", href: "#/g" + q.g }, "\u2190 " + groupTitle(q.g)));
    var box = el("section", { class: "qbox pscreen" });
    box.appendChild(el("div", { class: "qmeta" },
      "<span>Topic " + place.idx + " of " + place.total + "</span>" + (isHs(q) ? '<span class="chip">High School</span>' : q.tags.map(courseChip).join(" "))));
    var prompt = el("div", { class: "prompt", id: "prompt" });
    box.appendChild(prompt);
    var help = el("p", { class: "fmt" });
    box.appendChild(help);
    var form = el("form", { class: "answer genrow", autocomplete: "off" });
    box.appendChild(form);
    var preview = el("div", { class: "genpreview" });
    preview.hidden = true;
    box.appendChild(preview);
    var feedback = el("div", { class: "feedback", id: "feedback", role: "status", "aria-live": "polite" });
    box.appendChild(feedback);
    var next = el("button", { type: "button", class: "secondary", id: "next-problem" }, "New problem");
    next.hidden = true;
    box.appendChild(next);
    var reveal = el("div", { class: "reveal", id: "reveal", hidden: "hidden" });
    box.appendChild(reveal);
    var score = el("p", { class: "fmt genscore" });
    box.appendChild(score);
    var pos = place.idx - 1;
    var nav = el("div", { class: "qnav" });
    var prev = pos > 0 ? place.list[pos - 1] : null;
    var nxt = pos < place.list.length - 1 ? place.list[pos + 1] : null;
    nav.appendChild(prev ? el("a", { href: "#/q/" + prev.id, class: "navbtn" }, "\u2190 Previous") : el("span"));
    nav.appendChild(nxt ? el("a", { href: "#/q/" + nxt.id, class: "navbtn" }, "Next \u2192") : el("a", { href: "#/g" + q.g, class: "navbtn" }, "Back to the list"));
    box.appendChild(nav);
    app.appendChild(box);

    var current = null;
    var counted = false;
    function paintScore() {
      var t = generatorTally(q.id);
      score.textContent = t.correct + " correct of " + t.attempted;
    }
    function showSolution() {
      if (!current) return;
      reveal.hidden = false;
      var body = current.kind === "choice" ? current.show : "$$" + current.show + "$$";
      reveal.innerHTML = "<h3>Answer</h3><div class=\"ansline\">" + body + "</div>" +
        (current.sol ? "<h3>Why</h3><p>" + current.sol + "</p>" : "");
      typeset(reveal);
    }
    function show(p) {
      current = p;
      counted = false;
      prompt.innerHTML = p.prompt;
      help.textContent = p.help || "";
      form.innerHTML = "";
      feedback.textContent = "";
      feedback.className = "feedback";
      reveal.hidden = true;
      reveal.innerHTML = "";
      next.hidden = true;
      preview.hidden = true;
      var inputs = [];
      if (p.kind === "mat") {
        form.className = "answer";
        var mwrap = el("div", { class: "matrix", style: "grid-template-columns: repeat(" + p.cols + ", minmax(3.2rem, 5.5rem)); margin: 0 auto;" });
        for (var r = 0; r < p.rows; r++) for (var c = 0; c < p.cols; c++) {
          var cell = el("input", { type: "text", "aria-label": "Row " + (r + 1) + ", column " + (c + 1), autocapitalize: "off", autocorrect: "off", spellcheck: "false" });
          mwrap.appendChild(cell);
          inputs.push(cell);
          wireAnswerSymbols(cell, null);
        }
        form.appendChild(el("div", { class: "bracket" })).appendChild(mwrap);
      } else if (p.kind === "choice") {
        form.className = "answer";
        var ch = el("div", { class: "choices", role: "radiogroup" });
        p.options.forEach(function (o, k) {
          var lab = el("label", { class: "opt" });
          var radio = el("input", { type: "radio", name: "opt", value: String(k) });
          lab.appendChild(radio);
          lab.appendChild(el("span", { class: "otext" }, o));
          ch.appendChild(lab);
          inputs.push(radio);
        });
        form.appendChild(ch);
      } else {
        form.className = "answer genrow";
        var field = el("input", { type: "text", id: "ans", "aria-label": "Your answer", autocapitalize: "off", autocorrect: "off", spellcheck: "false", class: "wide" });
        inputs.push(field);
        form.appendChild(field);
        form.appendChild(el("button", { type: "submit", class: "primary", id: "check" }, "Check"));
        wireAnswerSymbols(field, preview);
      }
      if (p.kind === "mat" || p.kind === "choice") {
        form.appendChild(el("div", { class: "btns" })).appendChild(el("button", { type: "submit", class: "primary", id: "check" }, "Check"));
      }
      form._inputs = inputs;
      var showBtn = el("button", { type: "button", class: "secondary" }, "Show answer");
      showBtn.addEventListener("click", function () {
        showSolution();
        next.hidden = false;
        if (!counted) {
          setStatus(q.id, "revealed", false);
          counted = true;
          updateFooter();
        }
      });
      var btns = form.querySelector(".btns");
      if (btns) btns.appendChild(showBtn);
      else form.appendChild(showBtn);
      typeset(box);
      if (inputs[0] && p.kind !== "choice") inputs[0].focus({ preventScroll: true });
    }
    function readRaw() {
      var inputs = form._inputs || [];
      if (current.kind === "mat") {
        var grid = [];
        for (var r = 0; r < current.rows; r++) {
          grid.push([]);
          for (var c = 0; c < current.cols; c++) {
            var value = inputs[r * current.cols + c].value;
            if (!value.trim()) return null;
            grid[r].push(value);
          }
        }
        return grid;
      }
      if (current.kind === "choice") {
        var sel = inputs.filter(function (node) { return node.checked; })[0];
        return sel ? parseInt(sel.value, 10) : null;
      }
      return inputs[0] && inputs[0].value.trim() ? inputs[0].value : null;
    }
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      if (!current) return;
      var raw = readRaw();
      if (raw == null) {
        feedback.className = "feedback note";
        feedback.textContent = current.kind === "choice" ? "Choose an answer first." : "Type an answer first.";
        return;
      }
      var ok = false;
      try { ok = current.check(raw); }
      catch (e) { ok = false; }
      feedback.className = "feedback " + (ok ? "good" : "bad");
      feedback.textContent = ok ? "Correct." : "Not correct. A worked solution is below.";
      showSolution();
      next.hidden = false;
      if (!counted) {
        var t = generatorTally(q.id);
        t.attempted += 1;
        if (ok) t.correct += 1;
        putGeneratorTally(q.id, t);
        setStatus(q.id, ok ? "solved" : "tried", true);
        counted = true;
        paintScore();
        updateFooter();
      }
    });
    next.addEventListener("click", function () { show(make()); });
    paintScore();
    show(make());
  }

  function renderQuestion(id) {
    var q = byId[id];
    if (!q) { location.hash = "#/"; return; }
    if (window.TOPICGEN && TOPICGEN.get(q.id)) { renderGenerated(q); return; }
    hideTip();
    app.innerHTML = "";
    var place = placement(q);
    var idx = place.idx, total = place.total, list = place.list;
    document.title = "Topic " + idx + " · " + COURSE;
    var back = el("a", { class: "back", href: "#/g" + q.g }, "\u2190 " + groupTitle(q.g));
    app.appendChild(back);

    var box = el("section", { class: "qbox" });
    box.appendChild(el("div", { class: "qmeta" },
      "<span>Topic " + idx + " of " + total + "</span>" + (isHs(q) ? '<span class="chip">High School</span>' : q.tags.map(courseChip).join(" "))));
    var prompt = el("div", { class: "prompt", id: "prompt" }, q.prompt);
    box.appendChild(prompt);

    var form = el("form", { class: "answer", autocomplete: "off", novalidate: "novalidate" });
    var inputs = [];
    var fmt = "";
    if (q.type === "num") {
      var i1 = el("input", { type: "text", inputmode: "text", id: "ans", "aria-label": "Your answer", autocapitalize: "off", autocorrect: "off", spellcheck: "false" });
      form.appendChild(i1); inputs.push(i1);
      fmt = "Enter a number. Fractions such as 3/4 and constants such as pi and e are accepted.";
    } else if (q.type === "expr") {
      var i2 = el("input", { type: "text", id: "ans", "aria-label": "Your answer", autocapitalize: "off", autocorrect: "off", spellcheck: "false", class: "wide" });
      form.appendChild(i2); inputs.push(i2);
      fmt = "Enter an expression in " + q.vars.join(", ") + ". Use ^ for powers, * for products, ln() or log() for the natural log, and exp() for $e^x$.";
    } else if (q.type === "mat") {
      var mwrap = el("div", { class: "matrix", style: "grid-template-columns: repeat(" + q.cols + ", minmax(3.2rem, 5.5rem))" });
      for (var i = 0; i < q.rows; i++) for (var j = 0; j < q.cols; j++) {
        var cell = el("input", { type: "text", "aria-label": "Row " + (i + 1) + ", column " + (j + 1), autocapitalize: "off", autocorrect: "off", spellcheck: "false", "data-r": i, "data-c": j });
        mwrap.appendChild(cell); inputs.push(cell);
      }
      form.appendChild(el("div", { class: "bracket" })).appendChild(mwrap);
      fmt = "Fill every box. Numbers, decimals and fractions such as 3/4 are accepted.";
    } else if (q.type === "choice") {
      var ch = el("div", { class: "choices", role: "radiogroup" });
      q.options.forEach(function (o, k) {
        var lab = el("label", { class: "opt" });
        var r = el("input", { type: "radio", name: "opt", value: k });
        lab.appendChild(r); lab.appendChild(el("span", { class: "otext" }, o));
        ch.appendChild(lab); inputs.push(r);
      });
      form.appendChild(ch);
      fmt = "Choose one answer.";
    }
    var btns = el("div", { class: "btns" });
    var checkBtn = el("button", { type: "submit", class: "primary", id: "check" }, "Check");
    var showBtn = el("button", { type: "button", class: "secondary", id: "show" }, "Show answer");
    btns.appendChild(checkBtn); btns.appendChild(showBtn);
    form.appendChild(btns);
    box.appendChild(form);
    box.appendChild(el("p", { class: "fmt" }, fmt));
    var fb = el("div", { class: "feedback", id: "feedback", role: "status", "aria-live": "polite" });
    box.appendChild(fb);
    var reveal = el("div", { class: "reveal", id: "reveal", hidden: "hidden" });
    box.appendChild(reveal);

    var pos = idx - 1;
    var nav = el("div", { class: "qnav" });
    var prev = pos > 0 ? list[pos - 1] : null, next = pos < list.length - 1 ? list[pos + 1] : null;
    nav.appendChild(prev ? el("a", { href: "#/q/" + prev.id, class: "navbtn", id: "prev" }, "\u2190 Previous") : el("span"));
    nav.appendChild(next ? el("a", { href: "#/q/" + next.id, class: "navbtn", id: "next" }, "Next \u2192") :
      el("a", { href: "#/g" + q.g, class: "navbtn" }, "Back to the list"));
    box.appendChild(nav);
    app.appendChild(box);

    function setFeedback(kind, text) { fb.className = "feedback " + kind; fb.textContent = text; }
    function readInput() {
      if (q.type === "mat") {
        var m = [];
        for (var i = 0; i < q.rows; i++) { m.push([]); for (var j = 0; j < q.cols; j++) m[i].push(inputs[i * q.cols + j].value); }
        for (var a = 0; a < m.length; a++) for (var b = 0; b < m[a].length; b++) if (!m[a][b].trim()) return null;
        return m;
      }
      if (q.type === "choice") {
        var sel = inputs.filter(function (r) { return r.checked; })[0];
        return sel ? parseInt(sel.value, 10) : null;
      }
      var v = inputs[0].value;
      return v.trim() ? v : null;
    }
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var val = readInput();
      if (val === null) { setFeedback("note", q.type === "choice" ? "Choose an answer first." : "Type an answer first."); return; }
      var ok;
      try { ok = check(q, val); }
      catch (e) { setFeedback("note", "I cannot read that answer. Check the format below."); return; }
      if (ok) { setStatus(q.id, "solved", true); setFeedback("good", "Correct."); }
      else { setStatus(q.id, "tried", true); setFeedback("bad", "Not correct. Try again."); }
      updateFooter();
    });
    showBtn.addEventListener("click", function () {
      setStatus(q.id, "revealed", false);
      reveal.hidden = false;
      reveal.innerHTML = "<h3>Answer</h3><div class=\"ansline\">" + (q.type === "choice" ? q.show : "$$" + q.show + "$$") + "</div>" +
        (q.sol ? "<h3>Why</h3><p>" + q.sol + "</p>" : "");
      typeset(reveal);
      showBtn.disabled = true;
      updateFooter();
    });
    typeset(box);
    if (inputs[0] && q.type !== "choice") inputs[0].focus({ preventScroll: true });
    updateFooter();
  }

  function courseQuestions() {
    return QS.filter(function (q) { return MODE === "fundamentals" ? isHs(q) : !isHs(q); });
  }
  function updateFooter() {
    var pool = courseQuestions();
    var s = pool.filter(function (q) { return status(q.id) === "solved"; }).length;
    var f = document.getElementById("progress-total");
    if (f) f.textContent = s + " of " + pool.length + " exercises solved";
  }
  function otherCourse(which) {
    return (which === "fundamentals" ? "../math-fundamentals/" : "../still-math/");
  }
  function legacyTarget(h) {
    var qm, gm;
    if (MODE === "university") {
      if (/^#\/practice(\/[\w-]+)?$/.test(h) || h === "#/c/hs") return "fundamentals";
      qm = /^#\/q\/([\w-]+)$/.exec(h);
      if (qm && byId[qm[1]] && isHs(byId[qm[1]])) return "fundamentals";
      gm = /^#\/g(\d+)$/.exec(h);
      if (gm && HS[gm[1]]) return "fundamentals";
      return null;
    }
    qm = /^#\/q\/([\w-]+)$/.exec(h);
    if (qm && byId[qm[1]] && !isHs(byId[qm[1]])) return "university";
    gm = /^#\/g(\d+)$/.exec(h);
    if (gm && !HS[gm[1]] && GROUPS.some(function (g) { return String(g.id) === gm[1]; })) return "university";
    return null;
  }

  /* ---------- routing ---------- */
  function route() {
    var h = location.hash || "#/";
    var away = legacyTarget(h);
    if (away) { location.replace(otherCourse(away) + h); return; }
    if (MODE === "fundamentals" && window.Fundamentals) {
      window.Fundamentals.route(h);
      return;
    }
    var m;
    if ((m = /^#\/practice\/([\w-]+)$/.exec(h))) {
      if (window.renderMathPracticeScreen && window.renderMathPracticeScreen(m[1])) {
        window.scrollTo(0, 0);
        return;
      }
      location.hash = "#/practice";
      return;
    }
    if (h === "#/practice") {
      renderHome();
      var practice = document.getElementById("practice-generator");
      if (practice) practice.scrollIntoView();
      return;
    }
    if ((m = /^#\/q\/([\w-]+)$/.exec(h))) { renderQuestion(m[1]); window.scrollTo(0, 0); return; }
    if ((m = /^#\/c\/([\w-]+)$/.exec(h)) && validFilter(m[1])) {
      filter = m[1];
      save(FKEY, filter);
    }
    renderHome();
    if ((m = /^#\/g(\d+)$/.exec(h))) {
      var t = document.getElementById("g" + m[1]);
      if (t) t.scrollIntoView();
    }
  }
  window.addEventListener("hashchange", route);
  document.getElementById("reset").addEventListener("click", function () {
    if (!confirm("Clear saved question progress for this course on this device?")) return;
    if (MODE === "fundamentals" && window.Fundamentals) {
      window.Fundamentals.reset();
      progress = load(KEY, {});
      route();
      return;
    }
    Object.keys(progress).forEach(function (id) {
      var q = byId[id];
      if (q && (MODE === "fundamentals" ? isHs(q) : !isHs(q))) delete progress[id];
    });
    save(KEY, progress);
    route();
  });
  route();
})();
