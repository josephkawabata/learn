/* Endless practice UI. Progress is stored separately from the question bank. */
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

  function mount(type, host) {
    var problem = null;
    var counted = false;
    var card = el("article", { class: "gencard" });
    card.appendChild(el("h4", null, type.title));
    card.appendChild(el("p", { class: "genhelp" }, type.help));
    var prompt = el("div", { class: "genprompt" });
    card.appendChild(prompt);
    var row = el("div", { class: "genrow" });
    var input = el("input", { type: "text", "aria-label": type.title + " answer", autocomplete: "off", autocapitalize: "off", spellcheck: "false" });
    var check = el("button", { type: "button", class: "primary" }, "Check");
    row.appendChild(input);
    row.appendChild(check);
    card.appendChild(row);
    var feedback = el("p", { class: "genfeedback", role: "status" });
    card.appendChild(feedback);
    var next = el("button", { type: "button", class: "secondary" }, "New problem");
    next.hidden = true;
    card.appendChild(next);
    var score = el("p", { class: "genscore" });
    card.appendChild(score);
    host.appendChild(card);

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
      if (window.renderMathInElement) {
        window.renderMathInElement(prompt, {
          delimiters: [{ left: "$", right: "$", display: false }],
          throwOnError: false
        });
      }
      input.value = "";
      feedback.textContent = "";
      feedback.className = "genfeedback";
      next.hidden = true;
      if (focus) input.focus();
    }
    function fresh(focus) { show(type.next(), focus); }
    function grade() {
      if (!problem) return;
      if (!input.value.trim()) {
        feedback.className = "genfeedback note";
        feedback.textContent = "Type an answer first.";
        return;
      }
      var ok = problem.check(input.value);
      feedback.className = "genfeedback " + (ok ? "good" : "bad");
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
    check.addEventListener("click", grade);
    input.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); grade(); } });
    next.addEventListener("click", function () { fresh(true); });
    paintScore();
    fresh(false);
  }

  window.renderMathPractice = function (parent) {
    if (!window.MATHGEN) return;
    var sec = el("section", { class: "practice", id: "practice-generator" });
    sec.appendChild(el("h2", null, "Endless practice"));
    sec.appendChild(el("p", { class: "genintro" }, "The same kinds of problems as the original Math Practice site. Each one is new, and you can keep going."));
    ["Algebra", "Trigonometry"].forEach(function (subject) {
      sec.appendChild(el("h3", { class: "gensub" }, subject));
      var grid = el("div", { class: "gen-grid" });
      window.MATHGEN.types.filter(function (t) { return t.subject === subject; }).forEach(function (t) { mount(t, grid); });
      sec.appendChild(grid);
    });
    parent.appendChild(sec);
  };
})();
