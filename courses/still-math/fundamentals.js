/* Math Fundamentals only. University Math never loads this file.
   Home page: 5 units of blank tiles. Every drill uses the endless-practice card. */
(function () {
  if (window.AIU_MATH_MODE !== "fundamentals") return;

  var KEY = "stillmath.progress.v1";
  var GKEY = "stillmath.generator.v1";
  var UKEY = "stillmath.unitcircle.v1";
  var CKEY = "aiu.fundamentals.collapsed.v1";
  var PRACTICE_IDS = [
    "basic-algebra", "complete-square", "quad-one-easy", "quad-one-medium", "quad-two",
    "deg-easy", "deg-medium", "deg-hard", "unit-circle", "double-easy", "double-medium",
    "count-principle", "count-perm", "count-comb", "count-perm-vs-comb", "count-restrict", "count-multistep"
  ];

  var UNITS = [
    {
      id: "algebra",
      title: "Algebra",
      rows: [
        { title: "Fractions & order of operations", drills: topicDrills(["g0-1", "g0-13", "g0-14", "g0-15", "g0-16", "g0-17"], "Order of operations") },
        { title: "Percent change", drills: topicDrills(["g0-2", "g0-18", "g0-19", "g0-20", "g0-21", "g0-22"], "Percent increase/decrease") },
        { title: "Exponents & roots", drills: topicDrills(["g0-3", "g0-23", "g0-24", "g0-25", "g0-26", "g0-27"], "Simplify exponents and roots") },
        { title: "Basic algebra & linear equations", drills: [practiceDrill("basic-algebra", "Solve for x")] },
        { title: "Quadratics", drills: topicDrills(["g0-5", "g0-33", "g0-34", "g0-35", "g0-36", "g0-37"], "Solve a quadratic").concat([
          practiceDrill("complete-square", "Complete the square"),
          practiceDrill("quad-one-easy", "Factor quadratics: 1 root, easy"),
          practiceDrill("quad-one-medium", "Factor quadratics: 1 root, medium"),
          practiceDrill("quad-two", "Factor quadratics: 2 roots")
        ]) },
        { title: "Systems of two linear equations", drills: topicDrills(["g0-6", "g0-38", "g0-39", "g0-40", "g0-41", "g0-42"], "Solve a linear system") },
        { title: "Absolute-value & linear inequalities", drills: topicDrills(["g0-7", "g0-43", "g0-44", "g0-45", "g0-46", "g0-47"], "Absolute-value inequality") }
      ]
    },
    {
      id: "functions",
      title: "Functions",
      rows: [
        { title: "Slope & lines", drills: topicDrills(["g0-9", "g0-53", "g0-54", "g0-55", "g0-56", "g0-57"], "Slope from two points") },
        { title: "Functions: domain, composition & inverses", drills: topicDrills(["g0-8", "g0-48", "g0-49", "g0-50", "g0-51", "g0-52"], "Inverse of a composition") },
        { title: "Logarithms & exponential equations", drills: topicDrills(["g0-4", "g0-28", "g0-29", "g0-30", "g0-31", "g0-32"], "Solve a log equation") }
      ]
    },
    {
      id: "trigonometry",
      title: "Trigonometry",
      rows: [
        { title: "Radians & degrees", drills: [
          practiceDrill("deg-easy", "Degrees to radians"),
          practiceDrill("deg-medium", "Degrees and radians"),
          practiceDrill("deg-hard", "Degrees and radians, decimals")
        ] },
        { title: "Unit circle", drills: [practiceDrill("unit-circle", "Unit circle")] },
        { title: "Right-triangle trig & identities", drills: topicDrills(["g0-10", "g0-58", "g0-59", "g0-60", "g0-61", "g0-62"], "Sine and cosine from a triangle") },
        { title: "Double-angle & trig equations", drills: [
          practiceDrill("double-easy", "Double-angle identities"),
          practiceDrill("double-medium", "Double-angle identities, other way")
        ] }
      ]
    },
    {
      id: "series",
      title: "Series",
      rows: [
        { title: "Arithmetic & geometric series", drills: topicDrills(["g0-11", "g0-63", "g0-64", "g0-65", "g0-66", "g0-67"], "Sum an arithmetic series") },
        { title: "Annuity sums", drills: topicDrills(["g0-12", "g0-68", "g0-69", "g0-70", "g0-71", "g0-72"], "Annuity present value") }
      ]
    },
    {
      id: "counting",
      title: "Counting",
      rows: [
        { title: "Fundamental counting principle", drills: [practiceDrill("count-principle", "Multi-stage choices")] },
        { title: "Permutations (order matters)", drills: [practiceDrill("count-perm", "Arrangements and ordered roles")] },
        { title: "Combinations (order doesn't matter)", drills: [practiceDrill("count-comb", "Committees, teams, and subsets")] },
        { title: "Permutations vs. combinations", drills: [practiceDrill("count-perm-vs-comb", "Does order matter?")] },
        { title: "Distinguishable arrangements & restrictions", drills: [practiceDrill("count-restrict", "Repeated letters and restricted codes")] },
        { title: "Multi-step counting", drills: [practiceDrill("count-multistep", "Two groups and at-least-one counting")] }
      ]
    }
  ];

  function topicDrills(ids, title) {
    return ids.map(function (id) {
      return { id: id, kind: "topic", title: title, href: "#/q/" + id };
    });
  }
  function practiceDrill(id, title) {
    return { id: id, kind: "practice", title: title, href: "#/practice/" + id };
  }

  var byDrill = {};
  var allDrills = [];
  UNITS.forEach(function (unit) {
    unit.rows.forEach(function (row) {
      row.unit = unit;
      row.drills.forEach(function (d) {
        d.unit = unit;
        d.row = row;
        byDrill[d.id] = d;
        allDrills.push(d);
      });
    });
  });

  function load(k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private mode */ } }
  function progressMap() { return load(KEY, {}); }
  function generatorMap() { return load(GKEY, {}); }
  function status(id) {
    var p = progressMap()[id];
    return (p && p.s) || "new";
  }
  function setStatus(id, s, tried) {
    var progress = progressMap();
    var p = progress[id] || { s: "new", n: 0 };
    if (tried) p.n++;
    var rank = { "new": 0, tried: 1, revealed: 2, solved: 3 };
    if (rank[s] > rank[p.s]) p.s = s;
    progress[id] = p;
    save(KEY, progress);
  }
  function tally(id) {
    var row = generatorMap()[id];
    return row || { correct: 0, attempted: 0 };
  }
  function putTally(id, row) {
    var data = generatorMap();
    data[id] = row;
    save(GKEY, data);
  }
  function collapsedMap() { return load(CKEY, {}); }
  function unitCollapsed(id) { return !!collapsedMap()[id]; }
  function setUnitCollapsed(id, collapsed) {
    var data = collapsedMap();
    if (collapsed) data[id] = true;
    else delete data[id];
    save(CKEY, data);
  }
  function unitDrills(unit) {
    var list = [];
    unit.rows.forEach(function (row) { list = list.concat(row.drills); });
    return list;
  }
  function migratePracticeProgress() {
    var gen = generatorMap();
    PRACTICE_IDS.forEach(function (id) {
      if (gen[id] && gen[id].correct > 0 && status(id) !== "solved") setStatus(id, "solved", false);
      else if (gen[id] && gen[id].attempted > 0 && status(id) === "new") setStatus(id, "tried", false);
    });
  }
  function drillSolved(d) {
    if (status(d.id) === "solved") return true;
    if (d.kind === "practice" && tally(d.id).correct > 0) return true;
    return false;
  }
  function drillState(d) {
    if (drillSolved(d)) return "solved";
    var s = status(d.id);
    if (s === "tried" || s === "revealed") return s;
    if (d.kind === "practice" && tally(d.id).attempted > 0) return "tried";
    return "new";
  }
  function solvedCount(list) {
    return list.filter(drillSolved).length;
  }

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
  function hideTip() {
    if (window.hideStillMathTip) window.hideStillMathTip();
  }
  function bindTip(anchor, html) {
    if (window.bindStillMathTip) window.bindStillMathTip(anchor, html);
  }
  function updateFooter() {
    var s = solvedCount(allDrills);
    var f = document.getElementById("progress-total");
    if (f) f.textContent = s + " of " + allDrills.length + " exercises solved";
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
  function findPractice(id) {
    var found = null;
    [window.MATHGEN, window.COUNTGEN].forEach(function (api) {
      if (!api || !api.types) return;
      api.types.forEach(function (t) { if (t.id === id) found = t; });
    });
    return found;
  }
  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }
  function looksLikeTex(s) {
    return /\\[a-zA-Z]+|[\^_{}]/.test(String(s));
  }
  function answerHtml(problem, source) {
    if (source === "topic") {
      if (problem.kind === "choice") return escapeHtml(problem.show);
      return "$$" + problem.show + "$$";
    }
    var reveal = problem.reveal;
    if (looksLikeTex(reveal)) return "$$" + reveal + "$$";
    return escapeHtml(reveal);
  }

  function renderHome() {
    migratePracticeProgress();
    hideTip();
    var app = document.getElementById("app");
    document.title = "Math Fundamentals · AI University";
    app.innerHTML = "";
    var intro = el("section", { class: "intro" });
    intro.innerHTML = "<h1>Math Fundamentals</h1>";
    app.appendChild(intro);

    UNITS.forEach(function (unit) {
      var drills = unitDrills(unit);
      var collapsed = unitCollapsed(unit.id);
      var sec = el("section", { class: "group" + (collapsed ? " is-collapsed" : ""), id: unit.id });
      var heading = el("h2");
      var toggle = el("button", {
        type: "button",
        class: "unit-toggle",
        "aria-expanded": collapsed ? "false" : "true",
        "aria-controls": unit.id + "-body"
      });
      toggle.appendChild(el("span", { class: "unit-chevron", "aria-hidden": "true" }));
      toggle.appendChild(el("span", { class: "unit-title" }, unit.title));
      toggle.appendChild(el("span", { class: "unit-count" }, solvedCount(drills) + " of " + drills.length + " solved"));
      heading.appendChild(toggle);
      sec.appendChild(heading);
      var body = el("div", { class: "unit-body", id: unit.id + "-body" });
      if (collapsed) body.hidden = true;
      unit.rows.forEach(function (row) {
        var solvedN = solvedCount(row.drills);
        var block = el("div", { class: "catrow" });
        var head = el("div", { class: "cath" });
        head.appendChild(el("h3", null, row.title));
        head.appendChild(el("span", { class: "catcount" }, solvedN + " of " + row.drills.length + " solved"));
        block.appendChild(head);
        var grid = el("div", { class: "grid", role: "list" });
        row.drills.forEach(function (d) {
          var state = drillState(d);
          var a = el("a", {
            href: d.href,
            role: "listitem",
            class: "sq" + (state === "new" ? "" : " s-" + state),
            "aria-label": d.title + (state === "solved" ? ". Solved." : state === "tried" ? ". Tried." : state === "revealed" ? ". Answer shown." : "")
          });
          bindTip(a, "<p>" + escapeHtml(d.title) + "</p>");
          grid.appendChild(a);
        });
        block.appendChild(grid);
        body.appendChild(block);
      });
      sec.appendChild(body);
      toggle.addEventListener("click", function () {
        var next = toggle.getAttribute("aria-expanded") === "true";
        setUnitCollapsed(unit.id, next);
        toggle.setAttribute("aria-expanded", next ? "false" : "true");
        sec.classList.toggle("is-collapsed", next);
        body.hidden = next;
      });
      app.appendChild(sec);
    });
    typeset(app);
    updateFooter();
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

  function renderDrill(drill) {
    hideTip();
    var app = document.getElementById("app");
    app.innerHTML = "";
    document.title = drill.title + " · Math Fundamentals";

    var back = el("a", { class: "back", href: "#/" + drill.unit.id }, "\u2190 " + drill.unit.title);
    app.appendChild(back);

    var box = el("section", { class: "qbox pscreen" });
    box.appendChild(el("div", { class: "qmeta" }, drill.unit.title + " · " + drill.row.title));
    box.appendChild(el("h2", null, drill.title));

    var toggle = null, fig = null;
    if (drill.id === "unit-circle") {
      toggle = el("button", { type: "button", class: "uc-toggle" }, "Show unit circle");
      fig = el("div", { class: "uc-fig" });
      box.appendChild(toggle);
      box.appendChild(fig);
      function paintToggle(shown) {
        toggle.setAttribute("aria-pressed", shown ? "true" : "false");
        toggle.textContent = shown ? "Hide unit circle" : "Show unit circle";
        fig.hidden = !shown;
      }
      paintToggle(circleShown());
      toggle.addEventListener("click", function () {
        var next = toggle.getAttribute("aria-pressed") !== "true";
        paintToggle(next);
        setCircleShown(next);
      });
    }

    var help = el("p", { class: "fmt" });
    box.appendChild(help);
    var prompt = el("div", { class: "prompt genprompt", id: "prompt" });
    box.appendChild(prompt);

    var form = el("form", { class: "answer genrow", autocomplete: "off" });
    box.appendChild(form);
    var preview = el("div", { class: "genpreview", id: "ans-preview" });
    preview.hidden = true;
    box.appendChild(preview);
    var feedback = el("div", { class: "feedback", id: "feedback", role: "status", "aria-live": "polite" });
    box.appendChild(feedback);
    var reveal = el("div", { class: "reveal", id: "reveal", hidden: "hidden" });
    box.appendChild(reveal);
    var next = el("button", { type: "button", class: "secondary", id: "next-problem" }, "New problem");
    next.hidden = true;
    box.appendChild(next);
    var score = el("p", { class: "fmt genscore" });
    box.appendChild(score);
    app.appendChild(box);

    var source = drill.kind === "practice" ? "practice" : "topic";
    var practiceType = source === "practice" ? findPractice(drill.id) : null;
    var topicMake = source === "topic" && window.TOPICGEN ? window.TOPICGEN.get(drill.id) : null;
    if ((source === "practice" && !practiceType) || (source === "topic" && !topicMake)) {
      location.hash = "#/";
      return;
    }

    var current = null;
    var counted = false;
    var finished = false;

    function paintScore() {
      var t = tally(drill.id);
      score.textContent = t.correct + " correct of " + t.attempted;
    }
    function paintFigure(p) {
      if (!fig || !window.unitCircleFigure) return;
      fig.innerHTML = "";
      fig.appendChild(window.unitCircleFigure(p.tex, p.key));
    }
    function showAnswer() {
      if (!current) return;
      reveal.hidden = false;
      reveal.innerHTML = "<h3>Answer</h3><div class=\"ansline\">" + answerHtml(current, source) + "</div>";
      typeset(reveal);
    }
    function finish(ok, revealedOnly) {
      finished = true;
      next.hidden = false;
      showAnswer();
      if (!counted && !revealedOnly) {
        var t = tally(drill.id);
        t.attempted += 1;
        if (ok) t.correct += 1;
        putTally(drill.id, t);
        setStatus(drill.id, ok ? "solved" : "tried", true);
        counted = true;
        paintScore();
        updateFooter();
      } else if (!counted && revealedOnly) {
        setStatus(drill.id, "revealed", false);
        counted = true;
        updateFooter();
      }
      next.focus({ preventScroll: true });
    }
    function makeProblem() {
      if (source === "practice") return practiceType.next();
      return topicMake();
    }
    function show(p) {
      current = p;
      counted = false;
      finished = false;
      prompt.innerHTML = "";
      if (source === "practice") {
        if (p.prompt) prompt.appendChild(el("p", { class: "genask" }, p.prompt));
        if (drill.id.indexOf("count-") !== 0 && p.tex) {
          var math = el("div", { class: "genmath" });
          math.textContent = "$" + p.tex + "$";
          prompt.appendChild(math);
        }
        help.textContent = practiceType.help || "";
        paintFigure(p);
      } else {
        prompt.innerHTML = p.prompt;
        help.textContent = p.help || "";
      }
      form.innerHTML = "";
      feedback.textContent = "";
      feedback.className = "feedback";
      reveal.hidden = true;
      reveal.innerHTML = "";
      next.hidden = true;
      preview.hidden = true;
      preview.innerHTML = "";
      var inputs = [];
      var kind = source === "practice" ? "num" : p.kind;
      if (kind === "mat") {
        form.className = "answer";
        var mwrap = el("div", { class: "matrix", style: "grid-template-columns: repeat(" + p.cols + ", minmax(3.2rem, 5.5rem));" });
        for (var r = 0; r < p.rows; r++) for (var c = 0; c < p.cols; c++) {
          var cell = el("input", { type: "text", "aria-label": "Row " + (r + 1) + ", column " + (c + 1), autocapitalize: "off", autocorrect: "off", spellcheck: "false" });
          mwrap.appendChild(cell);
          inputs.push(cell);
          wireAnswerSymbols(cell, null);
        }
        form.appendChild(el("div", { class: "bracket" })).appendChild(mwrap);
      } else if (kind === "choice") {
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
      if (kind === "mat" || kind === "choice") {
        form.appendChild(el("div", { class: "btns" })).appendChild(el("button", { type: "submit", class: "primary", id: "check" }, "Check"));
      }
      var showBtn = el("button", { type: "button", class: "secondary", id: "show" }, "Show answer");
      showBtn.addEventListener("click", function () {
        if (finished) return;
        feedback.className = "feedback note";
        feedback.textContent = "Answer shown.";
        finish(false, true);
      });
      var btns = form.querySelector(".btns");
      if (btns) btns.appendChild(showBtn);
      else form.appendChild(showBtn);
      form._inputs = inputs;
      form._kind = kind;
      typeset(box);
      if (inputs[0] && kind !== "choice") inputs[0].focus({ preventScroll: true });
    }
    function readRaw() {
      var inputs = form._inputs || [];
      var kind = form._kind;
      if (kind === "mat") {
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
      if (kind === "choice") {
        var sel = inputs.filter(function (node) { return node.checked; })[0];
        return sel ? parseInt(sel.value, 10) : null;
      }
      return inputs[0] && inputs[0].value.trim() ? inputs[0].value : null;
    }
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      if (!current) return;
      if (finished) { show(makeProblem()); return; }
      var raw = readRaw();
      if (raw == null) {
        feedback.className = "feedback note";
        feedback.textContent = form._kind === "choice" ? "Choose an answer first." : "Type an answer first.";
        return;
      }
      var ok = false;
      try { ok = current.check(raw); }
      catch (e) { ok = false; }
      feedback.className = "feedback " + (ok ? "good" : "bad");
      feedback.textContent = ok ? "Correct." : "Not correct.";
      finish(ok, false);
    });
    next.addEventListener("click", function () { show(makeProblem()); });
    paintScore();
    show(makeProblem());
  }

  function route(hash) {
    migratePracticeProgress();
    var h = hash || "#/";
    var m;
    if ((m = /^#\/practice\/([\w-]+)$/.exec(h))) {
      var practice = byDrill[m[1]];
      if (practice && practice.kind === "practice") {
        renderDrill(practice);
        window.scrollTo(0, 0);
        return;
      }
      location.hash = "#/";
      return;
    }
    if ((m = /^#\/q\/([\w-]+)$/.exec(h))) {
      var topic = byDrill[m[1]];
      if (topic && topic.kind === "topic") {
        renderDrill(topic);
        window.scrollTo(0, 0);
        return;
      }
      location.hash = "#/";
      return;
    }
    renderHome();
    if (h === "#/practice" || h === "#/g0") return;
    if ((m = /^#\/(algebra|functions|trigonometry|series|counting)$/.exec(h))) {
      if (unitCollapsed(m[1])) {
        setUnitCollapsed(m[1], false);
        renderHome();
      }
      var t = document.getElementById(m[1]);
      if (t) t.scrollIntoView();
    }
  }

  function reset() {
    var progress = progressMap();
    allDrills.forEach(function (d) { delete progress[d.id]; });
    save(KEY, progress);
    var gen = generatorMap();
    PRACTICE_IDS.forEach(function (id) { delete gen[id]; });
    save(GKEY, gen);
  }

  window.Fundamentals = {
    route: route,
    reset: reset,
    updateFooter: updateFooter,
    drills: allDrills,
    units: UNITS
  };
  document.body.classList.add("fundamentals");
})();
