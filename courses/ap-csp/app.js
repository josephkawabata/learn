/* AP CSP course UI. Progress lives only in aiu.ap-csp.v1. */
(function () {
  var course = window.APCSP;
  var KEY = course.storageKey;
  var app = document.getElementById("app");
  var timerId = 0;
  var current = null;

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }
  function load() {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; }
  }
  function save(data) {
    localStorage.setItem(KEY, JSON.stringify(data));
    paintFoot(data);
  }
  function paintFoot(data) {
    data = data || load();
    var tally = data.tally || {};
    var solved = 0;
    Object.keys(tally).forEach(function (id) { if (tally[id] && tally[id].correct > 0) solved += 1; });
    var el = document.getElementById("progress-total");
    if (el) el.textContent = solved + " of " + course.generators.length + " practice sets with a correct answer";
  }
  function topicById(id) {
    return course.topics.filter(function (t) { return t.id === id; })[0];
  }
  function gensFor(topicId) {
    return course.generators.filter(function (g) { return g.topic === topicId; });
  }
  function ideaById(id) {
    return course.ideas.filter(function (idea) { return idea.id === id; })[0];
  }
  function nav() {
    var hash = location.hash || "#/";
    var route = hash.split("/")[1] || "";
    document.querySelectorAll(".coursenav a").forEach(function (link) {
      var href = link.getAttribute("href");
      var on = href === "#/" ? (route === "" || route === "t" || route === "q") : href === "#/" + route;
      if (on) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  }
  function equivNumber(input, answer) {
    var s = String(input).trim().replace(/\s+/g, "");
    var frac = s.match(/^([+-]?\d+)\/([+-]?\d+)$/);
    var value = frac ? Number(frac[1]) / Number(frac[2]) : Number(s);
    if (!Number.isFinite(value)) return false;
    return Math.abs(value - answer) <= 1e-6;
  }
  function tallyMark(id, ok) {
    var data = load();
    data.tally = data.tally || {};
    var row = data.tally[id] || { correct: 0, attempted: 0 };
    row.attempted += 1;
    if (ok) row.correct += 1;
    data.tally[id] = row;
    save(data);
    return row;
  }
  function seeLesson(topicId) {
    var data = load();
    data.lessons = data.lessons || {};
    if (!data.lessons[topicId]) {
      data.lessons[topicId] = true;
      save(data);
    }
  }

  function home() {
    var blocks = course.ideas.map(function (idea) {
      var cards = course.topics.filter(function (t) { return t.idea === idea.id; }).map(function (t) {
        var n = gensFor(t.id).length;
        return '<a class="fcard" href="#/t/' + t.id + '"><strong>' + esc(t.id) + " " + esc(t.title) + '</strong><span class="fprog">' + n + " practice sets</span></a>";
      }).join("");
      return "<section><h2>" + esc(idea.name) + "</h2><p class=\"fmt\">" + esc(idea.blurb) + " Mock exam: " + idea.weight + " of 70 questions.</p><div class=\"topiclist\">" + cards + "</div></section>";
    }).join("");
    app.innerHTML =
      '<div class="qbox"><h1>AP Computer Science Principles</h1>' +
      "<p>Five big ideas, then endless original questions in the style of the multiple-choice exam. A pseudocode lab, a written-response practice, glossary cards, and a 70-question mock sit beside the path. The result that matters is the official College Board exam.</p>" +
      '<p class="fmt">Section I of that exam is 70 multiple-choice questions in 120 minutes. Section II is the Create performance task plus two written responses. Nothing in this course copies College Board\'s released items.</p></div>' +
      blocks;
  }

  function lesson(topicId) {
    var topic = topicById(topicId);
    if (!topic) { app.innerHTML = "<p>Unknown topic.</p>"; return; }
    seeLesson(topicId);
    var data = load();
    var tiles = gensFor(topicId).map(function (g, i) {
      var row = (data.tally || {})[g.id];
      var cls = row && row.correct > 0 ? "s-solved" : (row && row.attempted > 0 ? "s-tried" : "");
      return '<a class="sq ' + cls + '" href="#/q/' + g.id + '"><span>' + (i + 1) + "</span></a>";
    }).join("");
    app.innerHTML =
      '<a class="back" href="#/">All topics</a>' +
      '<div class="qbox"><p class="qmeta"><span class="chip">' + esc(topic.idea) + "</span> Topic " + esc(topic.id) + "</p>" +
      "<h1>" + esc(topic.title) + "</h1><p>" + esc(topic.lesson) + "</p>" +
      '<div id="widget"></div>' +
      "<h2>Practice</h2><div class=\"grid\">" + tiles + "</div></div>";
    mountWidget(topic.widget);
  }

  function mountWidget(kind) {
    var host = document.getElementById("widget");
    if (!host || !kind) return;
    if (kind === "binary") binaryWidget(host);
    if (kind === "compress") compressWidget(host);
    if (kind === "gates") gateWidget(host);
    if (kind === "route") routeWidget(host);
    if (kind === "keys") keyWidget(host);
  }
  function binaryWidget(host) {
    host.innerHTML = '<div class="widget"><p>Click the bits. Place values are 8, 4, 2, 1. Four bits can show 16 patterns, from 0 through 15.</p><div class="bits" id="bits"></div><p id="bitval"></p></div>';
    var on = [false, false, false, false];
    var box = document.getElementById("bits");
    function draw() {
      var val = 0;
      box.innerHTML = on.map(function (bit, i) {
        if (bit) val += [8, 4, 2, 1][i];
        return '<button type="button" class="bit" aria-pressed="' + bit + '" data-i="' + i + '">' + (bit ? "1" : "0") + "</button>";
      }).join("");
      document.getElementById("bitval").textContent = on.map(function (b) { return b ? "1" : "0"; }).join("") + " is " + val + " in decimal.";
    }
    box.addEventListener("click", function (event) {
      var btn = event.target.closest("button");
      if (!btn) return;
      var i = Number(btn.getAttribute("data-i"));
      on[i] = !on[i];
      draw();
    });
    draw();
  }
  function compressWidget(host) {
    host.innerHTML = '<div class="widget"><p>Run-length encoding stores a count and a character. It is lossless: the expansion matches the original.</p><label>Text <input id="raw" type="text" value="AAAABBC"></label> <button type="button" class="secondary" id="encode">Encode</button><p id="encoded"></p></div>';
    function encode(text) {
      var out = "", i = 0;
      while (i < text.length) {
        var j = i;
        while (j < text.length && text[j] === text[i]) j++;
        out += (j - i) + text[i];
        i = j;
      }
      return out || "(empty)";
    }
    document.getElementById("encode").onclick = function () {
      var text = document.getElementById("raw").value;
      document.getElementById("encoded").textContent = text + " encodes as " + encode(text) + " and expands back to " + text + ".";
    };
  }
  function gateWidget(host) {
    host.innerHTML = '<div class="widget"><p>Toggle the inputs. AND is true only when both are true. OR is true when either is true. NOT flips one input.</p><div class="gates"><label><input type="checkbox" id="ga"> A</label><label><input type="checkbox" id="gb"> B</label></div><p id="gout"></p></div>';
    function draw() {
      var a = document.getElementById("ga").checked, b = document.getElementById("gb").checked;
      document.getElementById("gout").textContent = "A AND B is " + (a && b) + ". A OR B is " + (a || b) + ". NOT A is " + (!a) + ".";
    }
    host.addEventListener("change", draw);
    draw();
  }
  function routeWidget(host) {
    var links = { AB: true, BC: true, CD: true, DA: true, AC: true };
    host.innerHTML = '<div class="widget"><p>Packets do not need one fixed path. Break a link. If another path from A to C remains, the message can still arrive.</p><div class="route" id="links"></div><p id="pathmsg"></p></div>';
    function reaches() {
      var adj = { A: [], B: [], C: [], D: [] };
      Object.keys(links).forEach(function (key) {
        if (!links[key]) return;
        adj[key[0]].push(key[1]);
        adj[key[1]].push(key[0]);
      });
      var seen = { A: true }, q = ["A"];
      while (q.length) {
        var n = q.shift();
        adj[n].forEach(function (m) { if (!seen[m]) { seen[m] = true; q.push(m); } });
      }
      return !!seen.C;
    }
    function draw() {
      document.getElementById("links").innerHTML = Object.keys(links).map(function (key) {
        return '<button type="button" class="secondary" data-link="' + key + '" aria-pressed="' + links[key] + '">' + key[0] + "–" + key[1] + (links[key] ? " open" : " broken") + "</button>";
      }).join("");
      document.getElementById("pathmsg").textContent = reaches()
        ? "A can still reach C. Routers use a remaining path."
        : "A cannot reach C. Those links were a cut.";
    }
    host.addEventListener("click", function (event) {
      var btn = event.target.closest("[data-link]");
      if (!btn) return;
      var key = btn.getAttribute("data-link");
      links[key] = !links[key];
      draw();
    });
    draw();
  }
  function keyWidget(host) {
    host.innerHTML = '<div class="widget"><p>You publish a lock. Anyone can close it. Only the key you kept opens it. Sending someone your private key lets them open every message locked for you.</p><p id="lockstate">The message is readable.</p><div class="btns"><button type="button" class="primary" id="lock">Lock with the public key</button><button type="button" class="secondary" id="open">Open with the private key</button><button type="button" class="secondary" id="share">Send the private key</button></div><p id="keynote"></p></div>';
    var locked = false;
    function draw() {
      document.getElementById("lockstate").textContent = locked ? "The message is locked." : "The message is readable.";
    }
    document.getElementById("lock").onclick = function () { locked = true; document.getElementById("keynote").textContent = "Locked. The public key does not open it."; draw(); };
    document.getElementById("open").onclick = function () { locked = false; document.getElementById("keynote").textContent = "Opened with the private key, which never left you."; draw(); };
    document.getElementById("share").onclick = function () { document.getElementById("keynote").textContent = "If you send the private key, anyone who has it can open messages that were meant only for you."; };
    draw();
  }

  function question(genId) {
    var gen = course.generators.filter(function (g) { return g.id === genId; })[0];
    if (!gen) { app.innerHTML = "<p>Unknown practice set.</p>"; return; }
    var topic = topicById(gen.topic);
    var problem = gen.next();
    current = { gen: gen, problem: problem };
    var data = load();
    var row = (data.tally || {})[genId] || { correct: 0, attempted: 0 };
    var body;
    if (problem.kind === "number") {
      body = '<div class="answer"><input id="num" type="text" inputmode="decimal" aria-label="Your answer" autocomplete="off"></div>';
    } else {
      body = '<div class="choices">' + problem.choices.map(function (choice, i) {
        var type = problem.multi ? "checkbox" : "radio";
        return '<label class="opt"><input type="' + type + '" name="choice" value="' + i + '"> <span>' + esc(choice) + "</span></label>";
      }).join("") + "</div>";
      if (problem.multi) body = '<p class="fmt">Select two answers.</p>' + body;
    }
    app.innerHTML =
      '<a class="back" href="#/t/' + gen.topic + '">' + esc(topic.id) + " " + esc(topic.title) + "</a>" +
      '<div class="qbox pscreen"><p class="qmeta"><span class="chip">' + esc(gen.idea) + "</span><span id=\"tally\">" + row.correct + " correct in " + row.attempted + " checks</span></p>" +
      '<div class="stem">' + esc(problem.stem) + "</div>" + body +
      '<div class="btns"><button type="button" class="primary" id="check">Check</button><button type="button" class="secondary" id="again">New problem</button><button type="button" class="secondary" id="show">Show answer</button></div>' +
      '<p class="feedback" id="feedback" role="status"></p><div class="reveal" id="reveal" hidden></div></div>';
    document.getElementById("check").onclick = function () { grade(false); };
    document.getElementById("again").onclick = function () { question(genId); };
    document.getElementById("show").onclick = function () { grade(true); };
    var field = document.getElementById("num");
    if (field) field.addEventListener("keydown", function (event) { if (event.key === "Enter") grade(false); });
  }
  function grade(revealOnly) {
    if (!current) return;
    var problem = current.problem;
    var feedback = document.getElementById("feedback");
    var reveal = document.getElementById("reveal");
    reveal.hidden = false;
    reveal.innerHTML = "<h3>Worked solution</h3><p>" + esc(problem.solution) + "</p>";
    if (revealOnly) {
      feedback.className = "feedback note";
      feedback.textContent = "Answer shown. Check still scores a new attempt on the next problem.";
      return;
    }
    var ok = false;
    if (problem.kind === "number") {
      ok = equivNumber(document.getElementById("num").value, problem.answer);
    } else {
      var picked = Array.prototype.map.call(document.querySelectorAll("input[name=choice]:checked"), function (el) { return Number(el.value); }).sort(function (a, b) { return a - b; });
      var wanted = problem.multi ? problem.correct.slice().sort(function (a, b) { return a - b; }) : [problem.correct];
      ok = picked.length === wanted.length && picked.every(function (n, i) { return n === wanted[i]; });
    }
    var row = tallyMark(current.gen.id, ok);
    document.getElementById("tally").textContent = row.correct + " correct in " + row.attempted + " checks";
    feedback.className = ok ? "feedback good" : "feedback bad";
    feedback.textContent = ok ? "Correct." : "Not yet. The worked solution is below.";
  }

  var LAB_GRID = [[".", ".", ".", "#"], [".", "#", ".", "."], [".", ".", ".", "."], [".", ".", ".", "."]];
  function lab() {
    app.innerHTML =
      '<div class="qbox"><h1>Pseudocode runner</h1>' +
      "<p>This runs the exam's reference-sheet commands: assignment with <code>&lt;-</code>, DISPLAY, INPUT, IF/ELSE, REPEAT, REPEAT UNTIL, FOR EACH, PROCEDURE and RETURN, list operations, MOD, RANDOM, and the robot. Lists are indexed from 1. A move into a wall or off the grid stops the program.</p>" +
      '<details><summary>Command notes</summary><pre class="code">' + esc(referenceNotes()) + "</pre></details>" +
      '<div class="labgrid"><div><label for="src">Program</label><textarea id="src" class="code" spellcheck="false">' + esc(starter()) + '</textarea>' +
      '<label for="inputs">INPUT values, one per line</label><textarea id="inputs" class="notes" spellcheck="false"></textarea>' +
      '<div class="btns"><button type="button" class="primary" id="run">Run</button></div><p class="out" id="out" role="status"></p></div>' +
      '<div><p class="fmt">Robot, facing east from the top-left. Dark cells are walls.</p><div id="robo"></div></div></div>' +
      "<h2>Exercises</h2><div id=\"exercises\"></div></div>";
    paintRobot({ r: 0, c: 0, dir: "east" }, null);
    document.getElementById("run").onclick = runLab;
    document.getElementById("exercises").innerHTML = course.exercises.map(function (ex) {
      var data = load();
      var done = data.codeDone && data.codeDone[ex.id] ? " · passed" : "";
      return '<section class="widget"><h3>' + esc(ex.title) + done + "</h3><p>" + esc(ex.prompt) + '</p><div class="btns"><button type="button" class="secondary" data-load="' + ex.id + '">Load starter</button><button type="button" class="primary" data-test="' + ex.id + '">Test</button></div></section>';
    }).join("");
    document.getElementById("exercises").onclick = function (event) {
      var loadBtn = event.target.closest("[data-load]");
      var testBtn = event.target.closest("[data-test]");
      if (loadBtn) {
        var ex = course.exercises.filter(function (item) { return item.id === loadBtn.getAttribute("data-load"); })[0];
        document.getElementById("src").value = ex.starter;
      }
      if (testBtn) testExercise(testBtn.getAttribute("data-test"));
    };
  }
  function referenceNotes() {
    return [
      "name <- expression    stores a copy",
      "DISPLAY(expression)   shows the value",
      "INPUT()               returns the next provided value",
      "+ - * /               ordinary arithmetic; 17 / 5 is 3.4",
      "MOD                   remainder; 17 MOD 5 is 2",
      "RANDOM(a, b)          integer from a through b, both included",
      "= ≠ > < ≥ ≤ NOT AND OR",
      "IF (condition) { } ELSE { }",
      "REPEAT n TIMES { }",
      "REPEAT UNTIL (condition) { }   checks before each pass",
      "FOR EACH item IN list { }",
      "lists are 1-based; APPEND, INSERT, REMOVE, LENGTH",
      "PROCEDURE name(parameters) { } and RETURN(expression)",
      "MOVE_FORWARD()  ROTATE_LEFT()  ROTATE_RIGHT()  CAN_MOVE(forward)"
    ].join("\n");
  }
  function starter() {
    return "x <- 0\nREPEAT 3 TIMES\n{\n  x <- x + 1\n}\nDISPLAY(x)\n";
  }
  function paintRobot(robot, error) {
    var host = document.getElementById("robo");
    if (!host) return;
    var arrow = { north: "↑", east: "→", south: "↓", west: "←" };
    var rows = LAB_GRID.map(function (row, r) {
      return "<tr>" + row.map(function (cell, c) {
        var here = robot && robot.r === r && robot.c === c;
        return '<td class="' + (cell === "#" ? "wall" : "open") + '">' + (here ? arrow[robot.dir] || "" : "") + "</td>";
      }).join("") + "</tr>";
    }).join("");
    host.innerHTML = '<table class="gridvis" aria-label="Robot grid">' + rows + "</table>" + (error ? '<p class="feedback bad">' + esc(error) + "</p>" : "");
  }
  function runSource(source, inputs) {
    return window.APINTERP.run(source, { inputs: inputs, grid: LAB_GRID.map(function (row) { return row.slice(); }), robot: { r: 0, c: 0, dir: "east" } });
  }
  function runLab() {
    var inputs = document.getElementById("inputs").value.split(/\n/).filter(function (line) { return line !== ""; }).map(function (line) {
      var n = Number(line);
      return line.trim() === String(n) && line.trim() !== "" ? n : line;
    });
    var result = runSource(document.getElementById("src").value, inputs);
    document.getElementById("out").textContent = result.error ? result.error : (result.text || "(no DISPLAY)");
    paintRobot(result.robot, result.error);
  }
  function testExercise(id) {
    var ex = course.exercises.filter(function (item) { return item.id === id; })[0];
    var result = runSource(document.getElementById("src").value, []);
    var ok = !result.error && result.text === ex.expect;
    document.getElementById("out").textContent = ok ? "Passed. Output: " + result.text : (result.error || ("Expected " + ex.expect + " but got " + (result.text || "(nothing)")));
    paintRobot(result.robot, result.error);
    if (ok) {
      var data = load();
      data.codeDone = data.codeDone || {};
      data.codeDone[id] = true;
      save(data);
    }
  }

  function written() {
    var data = load();
    var saved = data.written || {};
    var w = course.written;
    app.innerHTML =
      '<div class="qbox"><h1>Written response</h1><p>' + esc(w.prompt) + "</p><ol>" +
      w.parts.map(function (part) { return "<li>" + esc(part) + "</li>"; }).join("") +
      "</ol><h2>Sample procedure</h2><pre class=\"code\">" + esc(w.sample) + "</pre>" +
      w.parts.map(function (part, i) {
        return "<h2>" + (i + 1) + ". " + esc(part) + '</h2><textarea class="notes" data-w="' + i + '">' + esc(saved[i] || "") + "</textarea>";
      }).join("") +
      '<div class="btns"><button type="button" class="primary" id="savew">Save</button><button type="button" class="secondary" id="model">Show a model answer</button></div>' +
      "<h2>Self-check</h2><ul>" + w.rubric.map(function (item) { return "<li>" + esc(item) + "</li>"; }).join("") + "</ul>" +
      '<div class="reveal" id="modelbox" hidden><h3>One solid answer</h3>' + w.model.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") + "</div></div>";
    document.getElementById("savew").onclick = function () {
      var next = load();
      next.written = {};
      document.querySelectorAll("[data-w]").forEach(function (el) { next.written[el.getAttribute("data-w")] = el.value; });
      save(next);
      document.getElementById("savew").textContent = "Saved";
    };
    document.getElementById("model").onclick = function () { document.getElementById("modelbox").hidden = false; };
  }

  function cards() {
    var data = load();
    data.cards = data.cards || {};
    var now = Date.now();
    var due = course.glossary.filter(function (card) {
      var row = data.cards[card.term];
      return !row || row.due <= now;
    });
    var card = due[0] || course.glossary[0];
    var row = data.cards[card.term];
    app.innerHTML =
      '<div class="qbox pscreen"><h1>Glossary</h1><p class="fmt">' + due.length + " due now · " + course.glossary.length + " terms from the course framework. Again, Good, and Easy schedule the next review on this device.</p>" +
      '<div class="widget"><div class="cardface" id="face">' + esc(card.term) + '</div><div class="btns" style="justify-content:center"><button type="button" class="secondary" id="flip">Show definition</button><button type="button" class="secondary" data-g="0">Again</button><button type="button" class="primary" data-g="1">Good</button><button type="button" class="secondary" data-g="2">Easy</button></div></div></div>';
    var shown = false;
    document.getElementById("flip").onclick = function () {
      shown = true;
      document.getElementById("face").textContent = card.def;
    };
    app.querySelector(".widget").addEventListener("click", function (event) {
      var btn = event.target.closest("[data-g]");
      if (!btn) return;
      if (!shown) document.getElementById("face").textContent = card.def;
      schedule(card.term, Number(btn.getAttribute("data-g")), row);
      cards();
    });
  }
  function schedule(term, grade, prev) {
    var row = prev || { ease: 2.5, interval: 0, reps: 0, due: 0 };
    if (grade === 0) {
      row.reps = 0;
      row.interval = 0;
      row.ease = Math.max(1.3, row.ease - 0.2);
      row.due = Date.now() + 60 * 1000;
    } else {
      row.reps += 1;
      var factor = grade === 2 ? row.ease * 1.3 : row.ease;
      row.interval = row.reps === 1 ? 1 : Math.max(1, Math.round(row.interval * factor));
      if (grade === 2) row.ease += 0.15;
      row.due = Date.now() + row.interval * 86400000;
    }
    var data = load();
    data.cards = data.cards || {};
    data.cards[term] = row;
    save(data);
  }

  function mock() {
    clearInterval(timerId);
    var data = load();
    if (!data.mockRun) {
      app.innerHTML =
        '<div class="qbox"><h1>Timed mock</h1><p>70 original questions, 120 minutes, weighted like Section I: Creative Development 8, Data 14, Algorithms and Programming 23, Computer Systems and Networks 9, Impact of Computing 16. Eight of them ask for two answers. Five share a short reading passage.</p>' +
        '<p>The estimated 1–5 band is not an official score. The real exam is 70% multiple choice and 30% Create written responses. This mock is the multiple-choice part only.</p>' +
        (data.mockLast ? '<p class="fmt">Last estimate: ' + data.mockLast.correct + "/70, band " + data.mockLast.band + ".</p>" : "") +
        '<div class="btns"><button type="button" class="primary" id="startmock">Start</button></div></div>';
      document.getElementById("startmock").onclick = function () {
        var next = load();
        next.mockRun = { started: Date.now(), index: 0, answers: {}, questions: buildMock() };
        save(next);
        mock();
      };
      return;
    }
    renderMock(data.mockRun);
  }
  function buildMock() {
    var plan = { CRD: { n: 8, multi: 1 }, DAT: { n: 14, multi: 1 }, AAP: { n: 23, multi: 3 }, CSN: { n: 9, multi: 2 }, IOC: { n: 11, multi: 1 } };
    var questions = [];
    Object.keys(plan).forEach(function (idea) {
      var multis = course.generators.filter(function (g) { return g.idea === idea && g.multi; });
      var singles = course.generators.filter(function (g) { return g.idea === idea && !g.multi && !g.numeric; });
      function draw(pool) {
        var g = pool[Math.floor(Math.random() * pool.length)];
        var q = g.next();
        q.idea = idea;
        q.topic = g.topic;
        return q;
      }
      for (var i = 0; i < plan[idea].multi; i++) questions.push(draw(multis));
      for (var j = 0; j < plan[idea].n - plan[idea].multi; j++) questions.push(draw(singles));
    });
    course.passage().questions.forEach(function (q) { questions.push(q); });
    for (var k = questions.length - 1; k > 0; k--) {
      var s = Math.floor(Math.random() * (k + 1));
      var tmp = questions[k]; questions[k] = questions[s]; questions[s] = tmp;
    }
    return questions;
  }
  function renderMock(run) {
    var q = run.questions[run.index];
    var picked = run.answers[run.index] || [];
    var choices = q.choices.map(function (choice, i) {
      var type = q.multi ? "checkbox" : "radio";
      var on = picked.indexOf(i) >= 0 ? " checked" : "";
      return '<label class="opt"><input type="' + type + '" name="mchoice" value="' + i + '"' + on + "> <span>" + esc(choice) + "</span></label>";
    }).join("");
    var dots = run.questions.map(function (_, i) {
      var cls = (i === run.index ? "on" : "") + (run.answers[i] && run.answers[i].length ? " done" : "");
      return '<button type="button" class="' + cls + '" data-jump="' + i + '">' + (i + 1) + "</button>";
    }).join("");
    var passage = q.passageText ? '<div class="passage"><h3>' + esc(q.passageTitle) + "</h3><p>" + esc(q.passageText) + "</p></div>" : "";
    var flowNote = "";
    var flow = load().finalFlow;
    if (flow && flow.active && flow.phase === "mc") {
      flowNote = '<p class="fmt">Section I of a full final. Section II, the written responses, starts when you submit.</p>';
    }
    app.innerHTML =
      '<div class="qbox">' + flowNote + '<div class="mocktop"><h1>Question ' + (run.index + 1) + ' of 70</h1><p class="timer" id="clock" role="timer">120:00</p></div>' +
      '<div class="qdots">' + dots + "</div>" + passage +
      '<p class="qmeta"><span class="chip">' + esc(q.idea) + "</span>" + (q.multi ? " Select two." : "") + "</p>" +
      '<div class="stem">' + esc(q.stem) + "</div><div class=\"choices\">" + choices + "</div>" +
      '<div class="btns"><button type="button" class="secondary" id="prev">Previous</button><button type="button" class="secondary" id="next">Next</button><button type="button" class="primary" id="submitmock">Submit</button></div></div>';
    function persistChoice() {
      var data = load();
      if (!data.mockRun) return;
      data.mockRun.answers[run.index] = Array.prototype.map.call(document.querySelectorAll("input[name=mchoice]:checked"), function (el) { return Number(el.value); });
      data.mockRun.index = run.index;
      save(data);
      run.answers = data.mockRun.answers;
    }
    document.querySelector(".choices").addEventListener("change", persistChoice);
    document.getElementById("prev").onclick = function () { persistChoice(); jump(run.index - 1); };
    document.getElementById("next").onclick = function () { persistChoice(); jump(run.index + 1); };
    document.getElementById("submitmock").onclick = function () { persistChoice(); finishMock(); };
    app.querySelector(".qdots").onclick = function (event) {
      var btn = event.target.closest("[data-jump]");
      if (!btn) return;
      persistChoice();
      jump(Number(btn.getAttribute("data-jump")));
    };
    timerId = setInterval(tickClock, 250);
    tickClock();
  }
  function jump(index) {
    var data = load();
    if (!data.mockRun) return;
    data.mockRun.index = Math.max(0, Math.min(69, index));
    save(data);
    mock();
  }
  function tickClock() {
    var data = load();
    var clock = document.getElementById("clock");
    if (!data.mockRun || !clock) return;
    var left = 120 * 60 * 1000 - (Date.now() - data.mockRun.started);
    if (left <= 0) { clock.textContent = "0:00"; finishMock(); return; }
    var mins = Math.floor(left / 60000);
    var secs = Math.floor((left % 60000) / 1000);
    clock.textContent = mins + ":" + (secs < 10 ? "0" : "") + secs;
    clock.className = left < 5 * 60 * 1000 ? "timer late" : "timer";
  }
  function finishMock() {
    clearInterval(timerId);
    var data = load();
    var run = data.mockRun;
    if (!run) return;
    var by = {};
    course.ideas.forEach(function (idea) { by[idea.id] = { correct: 0, total: 0, name: idea.name }; });
    var correct = 0;
    run.questions.forEach(function (q, i) {
      by[q.idea].total += 1;
      var picked = (run.answers[i] || []).slice().sort(function (a, b) { return a - b; });
      var wanted = (q.multi ? q.correct : [q.correct]).slice().sort(function (a, b) { return a - b; });
      var ok = picked.length === wanted.length && picked.every(function (n, k) { return n === wanted[k]; });
      if (ok) { correct += 1; by[q.idea].correct += 1; }
    });
    var pct = correct / 70;
    var band = pct >= 0.85 ? 5 : pct >= 0.70 ? 4 : pct >= 0.50 ? 3 : pct >= 0.35 ? 2 : 1;
    data.mockLast = { correct: correct, band: band, by: by, at: Date.now() };
    var flowOn = data.finalFlow && data.finalFlow.active;
    if (flowOn) {
      data.finalFlow.phase = "wr";
      data.finalFlow.mcCorrect = correct;
      data.finalFlow.by = by;
    }
    delete data.mockRun;
    save(data);
    report(data.mockLast, flowOn);
  }
  function report(last, continueFinal) {
    var rows = course.ideas.map(function (idea) {
      var row = last.by[idea.id];
      var pct = row.total ? Math.round(100 * row.correct / row.total) : 0;
      return '<div class="barline"><strong>' + esc(idea.id) + '</strong><span><i style="width:' + pct + '%"></i></span><em>' + row.correct + "/" + row.total + "</em></div>";
    }).join("");
    var next = continueFinal
      ? '<a class="navbtn" href="#/final/exam">Continue to Section II</a>'
      : '<a class="navbtn" href="#/mock">Back</a>';
    app.innerHTML =
      '<div class="qbox"><h1>Score report</h1><p>' + last.correct + " of 70 correct.</p>" +
      '<p>Estimated AP band: <strong>' + last.band + "</strong>. This is an estimate from the multiple-choice section only. The official score also includes the Create written responses, which are 30% of the exam, and College Board sets the cut points.</p>" +
      '<div class="report">' + rows + "</div>" +
      '<div class="btns">' + next + "</div></div>";
  }

  function currentSetId(data) {
    var known = course.finalSets.some(function (set) { return set.id === data.finalSet; });
    return known ? data.finalSet : course.finalSets[0].id;
  }
  function setById(id) {
    return course.finalSets.filter(function (set) { return set.id === id; })[0];
  }
  function ensureSheet(data, id) {
    data.finals = data.finals || {};
    if (!data.finals[id]) data.finals[id] = course.blankFinal(id);
    return data.finals[id];
  }
  function pdfPane(url, title) {
    return '<div class="exampdf"><iframe title="' + esc(title) + '" src="' + esc(url) + '"></iframe>' +
      '<div class="btns"><button type="button" class="secondary" id="openside">Open official PDF</button></div>' +
      '<p class="fmt">Loaded from College Board. If the frame is empty, the button opens the same PDF in a side window and this answer sheet stays here.</p></div>';
  }
  function openOfficial(url) {
    var popup = window.open(url, "apcsp-official", "popup,width=820,height=900,left=40,top=40");
    var note = document.getElementById("sidenote");
    if (!popup) {
      if (note) note.textContent = "The browser blocked the window. Allow pop-ups, or open the PDF from the set list.";
      return;
    }
    if (note) note.textContent = "The official PDF is open in a side window.";
  }
  function scoreLogBox(log) {
    return "<h2>Score log</h2><p>After a released set or the real May exam, record the 1–5 here. It stays on this device and is not sent to College Board.</p>" +
      '<label>Score <select id="oscore"><option value="">—</option><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option></select></label>' +
      '<label>Notes<textarea id="onotes" class="notes">' + esc(log.notes || "") + "</textarea></label>" +
      '<div class="btns"><button type="button" class="primary" id="savescore">Save score</button></div><p id="scoremsg" class="fmt"></p>';
  }
  function bindScoreLog() {
    var log = load().official || {};
    if (log.score) document.getElementById("oscore").value = String(log.score);
    document.getElementById("savescore").onclick = function () {
      var score = document.getElementById("oscore").value;
      if (!score) { document.getElementById("scoremsg").textContent = "Choose a score from 1 to 5."; return; }
      var next = load();
      next.official = { score: Number(score), notes: document.getElementById("onotes").value, at: Date.now() };
      save(next);
      document.getElementById("scoremsg").textContent = "Saved a " + score + ".";
    };
  }
  function finalPage() {
    var data = load();
    var id = currentSetId(data);
    var links = course.examLinks;
    var dist = course.scoreDistribution;
    var picks = course.finalSets.map(function (set) {
      return '<button type="button" class="secondary" data-set="' + set.id + '" aria-pressed="' + (set.id === id) + '">' + esc(set.label) + "</button>";
    }).join("");
    var chosen = setById(id);
    var sheet = (data.finals || {})[id];
    var extra = "";
    if (chosen.cr) extra += '<li><a href="' + chosen.cr + '">Chief Reader report</a></li>';
    if (chosen.dist) extra += '<li><a href="' + chosen.dist + '">Score distribution</a></li>';
    else extra += '<li><a href="' + dist.url + '">' + dist.year + " score distribution</a></li>";
    var resume = sheet && sheet.started && !sheet.submitted ? '<a class="navbtn" href="#/final/exam">Continue this set</a>' : "";
    var graded = sheet && sheet.submitted ? '<a class="navbtn" href="#/final/grade">Score this set</a>' : "";
    var useLast = data.mockLast ? '<button type="button" class="secondary" id="uselast">Full final using your last mock (' + data.mockLast.correct + "/70)</button>" : "";
    app.innerHTML =
      '<div class="qbox"><h1>Final exam</h1>' +
      "<p>The real AP Computer Science Principles exam is given each May by College Board. A score kept here is practice, not an official score.</p>" +
      "<h2>Section I</h2><p>College Board does not release the 70 multiple-choice questions. The timed mock is the stand-in: 70 original questions in 120 minutes, with the same big-idea weights as Section I.</p>" +
      '<p><a class="navbtn" href="#/mock">Open the Section I mock</a></p>' +
      "<h2>Section II</h2><p>College Board releases the written-response questions and the scoring guidelines. This page loads those PDFs from collegeboard.org. The prompts are not copied here. Section II is 2 questions, 4 responses, and 60 minutes. Paste your own program into the project-reference box so you can use it while you write.</p>" +
      '<div class="setpick" id="setpick">' + picks + "</div>" +
      '<div class="btns"><button type="button" class="primary" id="startexam">Start ' + esc(chosen.label) + '</button>' +
      '<button type="button" class="secondary" id="fullfinal">Full final: mock, then this set</button>' + useLast + resume + graded + "</div>" +
      "<ul><li><a href=\"" + chosen.frq + "\">Official questions</a></li><li><a href=\"" + chosen.sg + "\">Scoring guidelines</a></li>" + extra +
      '<li><a href="' + links.info + '">Exam information</a></li><li><a href="' + links.released + '">Past exam questions index</a></li></ul>' +
      scoreLogBox(data.official || {}) + "</div>";
    document.getElementById("setpick").onclick = function (event) {
      var btn = event.target.closest("[data-set]");
      if (!btn) return;
      var next = load();
      next.finalSet = btn.getAttribute("data-set");
      save(next);
      finalPage();
    };
    document.getElementById("startexam").onclick = function () {
      var next = load();
      next.finalSet = id;
      ensureSheet(next, id);
      save(next);
      location.hash = "#/final/exam";
    };
    document.getElementById("fullfinal").onclick = function () {
      if (load().mockRun && !confirm("Replace the mock in progress and start Section I?")) return;
      var next = load();
      next.finalSet = id;
      next.finalFlow = { active: true, setId: id, phase: "mc" };
      next.mockRun = { started: Date.now(), index: 0, answers: {}, questions: buildMock() };
      ensureSheet(next, id);
      save(next);
      location.hash = "#/mock";
    };
    var lastBtn = document.getElementById("uselast");
    if (lastBtn) lastBtn.onclick = function () {
      var next = load();
      next.finalSet = id;
      next.finalFlow = { active: true, setId: id, phase: "wr", mcCorrect: next.mockLast.correct, by: next.mockLast.by };
      ensureSheet(next, id);
      save(next);
      location.hash = "#/final/exam";
    };
    bindScoreLog();
  }
  function finalExam() {
    clearInterval(timerId);
    var data = load();
    var id = currentSetId(data);
    var chosen = setById(id);
    var sheet = ensureSheet(data, id);
    if (!sheet.submitted && !sheet.started) {
      sheet.started = Date.now();
      save(data);
    }
    var locked = !!sheet.submitted;
    var fields = course.finalParts.map(function (part) {
      return "<label>" + esc(part.label) + '<textarea class="notes" data-part="' + part.id + '"' + (locked ? " readonly" : "") + ">" + esc(sheet.answers[part.id] || "") + "</textarea></label>";
    }).join("");
    var flow = data.finalFlow;
    var banner = flow && flow.active && typeof flow.mcCorrect === "number"
      ? '<p class="fmt">Section I result: ' + flow.mcCorrect + " of 70. This 60-minute clock is Section II only.</p>"
      : "";
    app.innerHTML =
      '<div class="qbox"><div class="mocktop"><h1>' + esc(chosen.label) + '</h1><p class="timer" id="clock" role="timer">60:00</p></div>' + banner +
      '<p><a class="back" href="#/final">All sets</a></p>' +
      '<div class="examsplit">' + pdfPane(chosen.frq, "Official " + chosen.label + " questions") +
      '<div class="answersheet"><p>Write in your own words. The boxes are labeled by question and part only.</p>' + fields +
      '<label>Personalized project reference<textarea id="ppr" class="code"' + (locked ? " readonly" : "") + ">" + esc(sheet.code || "") + "</textarea></label>" +
      '<p id="savenote" class="fmt">Answers save on this device as you type.</p><p id="sidenote" class="fmt"></p>' +
      '<div class="btns">' + (locked ? '<a class="navbtn" href="#/final/grade">Go to scoring</a>' : '<button type="button" class="primary" id="submitexam">Submit</button>') +
      "</div></div></div></div>";
    document.getElementById("openside").onclick = function () { openOfficial(chosen.frq); };
    if (!locked) {
      document.querySelector(".answersheet").addEventListener("input", function (event) {
        var el = event.target;
        var next = load();
        var current = ensureSheet(next, id);
        if (el.id === "ppr") current.code = el.value;
        else if (el.getAttribute("data-part")) next.finals[id] = course.writeAnswer(current, el.getAttribute("data-part"), el.value);
        save(next);
        var note = document.getElementById("savenote");
        if (note) note.textContent = "Saved on this device.";
      });
      document.getElementById("submitexam").onclick = finishExam;
      timerId = setInterval(tickExam, 250);
      tickExam();
    } else {
      var clock = document.getElementById("clock");
      if (clock) clock.textContent = "Submitted";
    }
  }
  function tickExam() {
    var data = load();
    var clock = document.getElementById("clock");
    var sheet = (data.finals || {})[currentSetId(data)];
    if (!sheet || !clock || sheet.submitted) return;
    var left = course.finalMinutes * 60 * 1000 - (Date.now() - sheet.started);
    if (left <= 0) { clock.textContent = "0:00"; finishExam(); return; }
    var mins = Math.floor(left / 60000);
    var secs = Math.floor((left % 60000) / 1000);
    clock.textContent = mins + ":" + (secs < 10 ? "0" : "") + secs;
    clock.className = left < 5 * 60 * 1000 ? "timer late" : "timer";
  }
  function finishExam() {
    clearInterval(timerId);
    var data = load();
    var id = currentSetId(data);
    var sheet = ensureSheet(data, id);
    if (!sheet.submitted) {
      sheet.submitted = Date.now();
      save(data);
    }
    if (location.hash !== "#/final/grade") location.hash = "#/final/grade";
    else finalGrade();
  }
  function finalGrade() {
    clearInterval(timerId);
    var data = load();
    var id = currentSetId(data);
    var chosen = setById(id);
    var sheet = ensureSheet(data, id);
    var total = course.rubricTotal(sheet.earned);
    var boxes = course.finalRubric.map(function (row) {
      var on = sheet.earned && sheet.earned[row.id] ? " checked" : "";
      return '<label class="opt"><input type="checkbox" data-row="' + row.id + '"' + on + "> <span>" + esc(row.label) + " · " + row.max + " point</span></label>";
    }).join("");
    var saved = course.finalParts.map(function (part) {
      return "<h3>" + esc(part.label) + "</h3><pre class=\"code\">" + esc(sheet.answers[part.id] || "") + "</pre>";
    }).join("") + "<h3>Personalized project reference</h3><pre class=\"code\">" + esc(sheet.code || "") + "</pre>";
    var flow = data.finalFlow;
    var combined = "";
    if (flow && flow.active && typeof flow.mcCorrect === "number") {
      var result = course.combinedScore(flow.mcCorrect, sheet.earned);
      combined = '<p id="combined">Combined estimate: <strong>' + result.band + "</strong>. Composite " + result.composite + " (Section I " + result.mc + " of 70, scoring rows " + result.rubricEarned + " of " + result.rubricMax + ").</p><p class=\"fmt\">" + esc(result.basis) + '</p><p><a href="#/final/result">Combined result</a></p>';
    }
    app.innerHTML =
      '<div class="qbox"><h1>Score ' + esc(chosen.label) + '</h1><p><a class="back" href="#/final">All sets</a></p>' +
      "<p>Read the official scoring guidelines in the frame. Mark a row only when the response meets every requirement for that point. The point values are the guideline rows: two Create rows and four written-response rows, one point each.</p>" +
      '<p id="rubrictotal">' + total.earned + " of " + total.max + " points</p>" + combined +
      '<div class="examsplit">' + pdfPane(chosen.sg, "Official " + chosen.label + " scoring guidelines") +
      '<div><div class="choices" id="rubric">' + boxes + "</div>" + saved +
      scoreLogBox(data.official || {}) + "</div></div></div>";
    document.getElementById("openside").onclick = function () { openOfficial(chosen.sg); };
    document.getElementById("rubric").addEventListener("change", function (event) {
      var input = event.target;
      if (!input.getAttribute("data-row")) return;
      var next = load();
      next.finals[id] = course.markPoint(ensureSheet(next, id), input.getAttribute("data-row"), input.checked);
      save(next);
      var totalNow = course.rubricTotal(next.finals[id].earned);
      document.getElementById("rubrictotal").textContent = totalNow.earned + " of " + totalNow.max + " points";
      var flowNow = next.finalFlow;
      var box = document.getElementById("combined");
      if (box && flowNow && typeof flowNow.mcCorrect === "number") {
        var result = course.combinedScore(flowNow.mcCorrect, next.finals[id].earned);
        box.innerHTML = "Combined estimate: <strong>" + result.band + "</strong>. Composite " + result.composite + " (Section I " + result.mc + " of 70, scoring rows " + result.rubricEarned + " of " + result.rubricMax + ").";
      }
    });
    bindScoreLog();
  }
  function finalResult() {
    var data = load();
    var flow = data.finalFlow;
    if (!flow || typeof flow.mcCorrect !== "number") {
      app.innerHTML = '<div class="qbox"><h1>Combined result</h1><p>Finish Section I and a written-response set first.</p><p><a class="back" href="#/final">Final exam</a></p></div>';
      return;
    }
    var id = flow.setId || currentSetId(data);
    var sheet = ensureSheet(data, id);
    var result = course.combinedScore(flow.mcCorrect, sheet.earned);
    var dist = course.scoreDistribution;
    app.innerHTML =
      '<div class="qbox"><h1>Combined result</h1><p><a class="back" href="#/final/grade">Back to scoring</a></p>' +
      "<p>Section I: " + result.mc + " of 70. Scoring rows: " + result.rubricEarned + " of " + result.rubricMax + ". Composite: " + result.composite + ".</p>" +
      "<p>Estimated AP band: <strong>" + result.band + "</strong>.</p>" +
      "<p>" + esc(result.basis) + "</p>" +
      '<p><a href="' + dist.url + '">May ' + dist.year + " score distribution</a></p>" +
      "<p>The real exam is given each May by College Board. This band is a study estimate.</p>" +
      '<div class="btns"><button type="button" class="primary" id="savelog">Save this estimate in the score log</button></div><p id="scoremsg" class="fmt"></p></div>';
    document.getElementById("savelog").onclick = function () {
      var next = load();
      next.official = { score: result.band, notes: "Full-final estimate for " + id + ". Composite " + result.composite + ".", at: Date.now() };
      if (next.finalFlow) next.finalFlow.phase = "done";
      save(next);
      document.getElementById("scoremsg").textContent = "Saved a " + result.band + " in the score log.";
    };
  }

  function render() {
    clearInterval(timerId);
    nav();
    var parts = (location.hash || "#/").split("/");
    var route = parts[1] || "";
    if (route === "t") lesson(decodeURIComponent(parts[2] || ""));
    else if (route === "q") question(decodeURIComponent(parts[2] || ""));
    else if (route === "lab") lab();
    else if (route === "write") written();
    else if (route === "cards") cards();
    else if (route === "mock") mock();
    else if (route === "final") {
      var sub = parts[2] || "";
      if (sub === "exam") finalExam();
      else if (sub === "grade") finalGrade();
      else if (sub === "result") finalResult();
      else finalPage();
    }
    else home();
    window.scrollTo(0, 0);
  }

  document.getElementById("reset").onclick = function () {
    if (!confirm("Erase AP Computer Science Principles progress on this device?")) return;
    localStorage.removeItem(KEY);
    paintFoot({});
    render();
  };
  window.addEventListener("hashchange", render);
  paintFoot();
  if (!location.hash) location.hash = "#/";
  render();
})();
