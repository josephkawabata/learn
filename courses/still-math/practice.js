/* Endless practice: a list of types on the Math page, and one screen per type.
   Tallies stay in stillmath.generator.v1. Generators are unchanged. */
(function () {
  var GKEY = "stillmath.generator.v1";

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
  function el(tag, attrs, text) {
    var n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === "class") n.className = attrs[k]; else n.setAttribute(k, attrs[k]);
    });
    if (text != null) n.textContent = text;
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
    function show(p, focus) {
      problem = p;
      counted = false;
      prompt.innerHTML = "";
      if (p.prompt) prompt.appendChild(el("p", { class: "genask" }, p.prompt));
      var math = el("div", { class: "genmath" });
      math.textContent = "$" + p.tex + "$";
      prompt.appendChild(math);
      typeset(prompt);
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
