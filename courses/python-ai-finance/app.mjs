import { LESSONS, DB } from "./course-data.mjs";
import {
  STORAGE_KEY, TYPE_LABEL, assemble, applyGrade, blankModel, dueItems,
  flatten, freshState, markRevealed, mastery, resetDraft, skillsOf, stateOf
} from "./logic.mjs";

const HINT_TITLES = ["Nudge", "Approach", "Nearly there"];
const SCRATCH_KEY = "aiu.python-ai-finance.scratch";
const DEFAULT_SCRATCH = {
  python: "prices = [100, 103, 101, 106]\nrets = [b / a - 1 for a, b in zip(prices, prices[1:])]\nprint([round(r, 4) for r in rets])",
  sql: "SELECT desk, COUNT(*) AS n FROM trades GROUP BY desk"
};

const engine = { sql: false, python: false, message: "Loading Python and SQL. You can read the lesson while they start." };
let worker = null;
let seq = 1;
const pending = new Map();
let tab = "learn";
let model = loadModel();
const scratch = loadScratch();

function esc(value) {
  return String(value == null ? "" : value).replace(/[&<>"']/g, function (ch) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
  });
}

function loadModel() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return blankModel();
    const data = JSON.parse(raw);
    if (!data || data.v !== 1) return blankModel();
    const base = blankModel();
    base.xp = data.xp || 0;
    base.streak = data.streak || 0;
    base.best = data.best || 0;
    base.done = data.done || {};
    base.review = data.review || {};
    base.st = data.st || {};
    base.resume = data.resume || base.resume;
    return base;
  } catch (e) {
    return blankModel();
  }
}

function save() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(model)); } catch (e) { /* private mode */ }
}

function loadScratch() {
  try {
    const raw = sessionStorage.getItem(SCRATCH_KEY);
    if (!raw) return { python: DEFAULT_SCRATCH.python, sql: DEFAULT_SCRATCH.sql, out: {} };
    const data = JSON.parse(raw);
    return {
      python: data.python || DEFAULT_SCRATCH.python,
      sql: data.sql || DEFAULT_SCRATCH.sql,
      out: {}
    };
  } catch (e) {
    return { python: DEFAULT_SCRATCH.python, sql: DEFAULT_SCRATCH.sql, out: {} };
  }
}

function saveScratch() {
  try {
    sessionStorage.setItem(SCRATCH_KEY, JSON.stringify({ python: scratch.python, sql: scratch.sql }));
  } catch (e) { /* ignore */ }
}

function lessonById(id) {
  return LESSONS.filter(function (lesson) { return lesson.id === id; })[0] || LESSONS[0];
}

function place() {
  const lesson = lessonById(model.resume.lessonId);
  const exIdx = Math.max(0, Math.min(lesson.ex.length - 1, model.resume.exIdx || 0));
  return { lesson: lesson, exIdx: exIdx, ex: lesson.ex[exIdx] };
}

function readHash() {
  const match = /^#([A-Za-z0-9]+)\/(\d+)$/.exec(location.hash);
  if (!match) return null;
  const lesson = LESSONS.filter(function (item) { return item.id === match[1]; })[0];
  if (!lesson) return null;
  return { lessonId: lesson.id, exIdx: Math.max(0, Math.min(lesson.ex.length - 1, parseInt(match[2], 10) || 0)) };
}

function go(lessonId, exIdx) {
  model.resume = { lessonId: lessonId, exIdx: exIdx };
  save();
  const hash = "#" + lessonId + "/" + exIdx;
  if (location.hash !== hash) location.hash = hash;
  else {
    tab = "learn";
    render();
  }
}

function bootWorker() {
  if (worker) worker.terminate();
  pending.forEach(function (job) {
    clearTimeout(job.timer);
    job.reject(new Error("The Python engine restarted."));
  });
  pending.clear();
  worker = new Worker("worker.js");
  worker.onmessage = function (event) {
    const msg = event.data;
    if (msg.status) {
      if (msg.status === "sql") engine.sql = true;
      if (msg.status === "python") engine.python = true;
      if (msg.message) engine.message = msg.message;
      const node = document.getElementById("engine");
      if (node) {
        node.textContent = engine.message;
        node.classList.toggle("ready", msg.status === "ready" || msg.status === "python");
      }
      refreshActions();
      return;
    }
    const job = pending.get(msg.id);
    if (!job) return;
    pending.delete(msg.id);
    clearTimeout(job.timer);
    if (msg.ok) job.resolve(msg.result);
    else job.reject(new Error(msg.error || "The engine failed."));
  };
  worker.onerror = function () {
    engine.message = "The engine failed to start. Reload the page and try again.";
    const node = document.getElementById("engine");
    if (node) node.textContent = engine.message;
  };
}

function ask(op, body, timeout) {
  return new Promise(function (resolve, reject) {
    const id = seq++;
    const timer = setTimeout(function () {
      pending.delete(id);
      reject(new Error("That ran too long and was stopped. If you wrote a loop, check that it ends."));
      bootWorker();
    }, timeout || 20000);
    pending.set(id, { resolve: resolve, reject: reject, timer: timer });
    worker.postMessage(Object.assign({ id: id, op: op }, body));
  });
}

function readyFor(lang) {
  return lang === "sql" ? engine.sql : engine.python;
}

function refreshActions() {
  document.querySelectorAll("[data-needs]").forEach(function (button) {
    const lang = button.getAttribute("data-needs");
    const waiting = button.getAttribute("data-waiting") === "1";
    button.disabled = waiting || !readyFor(lang);
  });
}

function updateMetrics() {
  const solved = Object.keys(model.done).length;
  const total = flatten(LESSONS).length;
  const due = dueItems(model, LESSONS).filter(function (item) { return item.left <= 0; }).length;
  document.getElementById("m-xp").textContent = String(model.xp);
  document.getElementById("m-streak").textContent = String(model.streak);
  document.getElementById("m-streak").title = "Best streak " + model.best;
  document.getElementById("m-solved").textContent = solved + " / " + total;
  document.getElementById("m-review").textContent = String(due);
  const badge = document.getElementById("review-count");
  if (due) {
    badge.hidden = false;
    badge.textContent = String(due);
  } else badge.hidden = true;
  document.querySelectorAll("[role=tab]").forEach(function (button) {
    const on = button.dataset.tab === tab;
    button.setAttribute("aria-selected", on ? "true" : "false");
    button.tabIndex = on ? 0 : -1;
  });
}

function tableEl(table, caption) {
  const node = document.createElement("table");
  node.className = "data";
  if (caption) {
    const cap = document.createElement("caption");
    cap.textContent = caption;
    node.appendChild(cap);
  }
  const head = document.createElement("thead");
  const hr = document.createElement("tr");
  table.cols.forEach(function (col) {
    const th = document.createElement("th");
    th.scope = "col";
    th.textContent = col;
    hr.appendChild(th);
  });
  head.appendChild(hr);
  node.appendChild(head);
  const body = document.createElement("tbody");
  table.rows.forEach(function (row) {
    const tr = document.createElement("tr");
    row.forEach(function (cell) {
      const td = document.createElement("td");
      td.textContent = cell === null || cell === undefined ? "NULL" : String(cell);
      tr.appendChild(td);
    });
    body.appendChild(tr);
  });
  node.appendChild(body);
  return node;
}

function paintOutput(host, result) {
  host.hidden = false;
  host.replaceChildren();
  if (result.error) {
    const p = document.createElement("p");
    p.className = "err";
    p.textContent = result.error;
    host.appendChild(p);
  }
  if (result.stdout) {
    const pre = document.createElement("pre");
    pre.className = "code";
    pre.textContent = result.stdout;
    host.appendChild(pre);
  }
  if (result.table && result.table.cols) host.appendChild(tableEl(result.table, "Result"));
  if (!result.error && !result.stdout && !(result.table && result.table.cols && result.table.cols.length)) {
    const p = document.createElement("p");
    p.textContent = "Ran, and printed nothing.";
    host.appendChild(p);
  }
}

function wireEditor(area, onValue) {
  area.addEventListener("keydown", function (event) {
    if (event.key === "Escape") { area.blur(); return; }
    if (event.key !== "Tab") return;
    event.preventDefault();
    const start = area.selectionStart;
    const end = area.selectionEnd;
    const next = area.value.slice(0, start) + "    " + area.value.slice(end);
    area.value = next;
    area.selectionStart = area.selectionEnd = start + 4;
    onValue(area.value);
  });
  area.addEventListener("input", function () { onValue(area.value); });
}

function renderLearn(panel) {
  const here = place();
  const lesson = here.lesson;
  const ex = here.ex;
  const state = stateOf(model, ex);
  const solvedInLesson = lesson.ex.filter(function (item) { return model.done[item.id]; }).length;
  const checkLabel = ex.type === "predict" ? "Check prediction" : (ex.type === "sql" ? "Run query" : "Run tests");
  const rows = ex.type === "predict" ? 4 : Math.min(16, Math.max(8, (state.code || "").split("\n").length + 1));
  const nav = lesson.ex.map(function (item, index) {
    const mark = model.done[item.id] ? "✓ " : "";
    const current = index === here.exIdx ? ' aria-current="true"' : "";
    return '<button type="button" class="btn quiet" data-ex="' + index + '"' + current +
      ' aria-label="Exercise ' + (index + 1) + ", " + esc(item.title) + (model.done[item.id] ? ", solved" : "") + '">' +
      mark + (index + 1) + "</button>";
  }).join("");
  const options = LESSONS.map(function (item, index) {
    const done = item.ex.every(function (exercise) { return model.done[exercise.id]; });
    return '<option value="' + item.id + '">Lesson ' + (index + 1) + " · " + esc(item.title) + (done ? " ✓" : "") + "</option>";
  }).join("");
  let editor = "";
  if (ex.type === "predict") {
    editor =
      '<pre class="code">' + esc(ex.code || "") + "</pre>" +
      '<label class="field" for="answer">What it prints<textarea id="answer" class="editor" rows="4" spellcheck="false" aria-describedby="editor-help"></textarea></label>';
  } else if (ex.type === "blank") {
    const shown = (ex.code || "").split("___").map(function (part, index, all) {
      return esc(part) + (index < all.length - 1 ? " [" + (index + 1) + "]" : "");
    }).join("");
    const inputs = (ex.blanks || []).map(function (_, index) {
      return '<label>[' + (index + 1) + '] <input id="blank-' + index + '" autocomplete="off" spellcheck="false" aria-label="Blank ' + (index + 1) + '"></label>';
    }).join("");
    editor = '<pre class="code">' + shown + '</pre><div class="blank-row">' + inputs + "</div>";
  } else if (ex.type === "parsons") {
    const items = state.order.map(function (lineIndex, pos) {
      const line = ex.lines[lineIndex];
      return '<li data-pos="' + pos + '">' +
        '<button type="button" class="btn quiet icon-btn" data-dir="-1" aria-label="Move up: ' + esc(line.trim() || "blank line") + '">Up</button>' +
        '<button type="button" class="btn quiet icon-btn" data-dir="1" aria-label="Move down: ' + esc(line.trim() || "blank line") + '">Down</button>' +
        "<code>" + esc(line) + "</code></li>";
    }).join("");
    editor = '<ol class="parsons">' + items + "</ol>";
  } else {
    const extra = ex.type === "sql"
      ? '<p class="hint-note">Tables: trades(' + esc(DB.trades.cols.join(", ")) + ") and cash_flows(" + esc(DB.cash_flows.cols.join(", ")) + ").</p>"
      : "";
    editor = extra + '<label class="field" for="code">' + (ex.type === "sql" ? "Your query" : "Your code") +
      '<textarea id="code" class="editor" rows="' + rows + '" spellcheck="false" aria-describedby="editor-help"></textarea></label>';
  }
  const lang = lesson.lang;
  panel.innerHTML =
    '<section><label class="field">Lesson<select id="lesson">' + options + "</select></label>" +
    "<p>" + esc(lesson.goal) + "</p>" +
    '<p class="ex-meta">' + lesson.minutes + " min · " + lesson.ex.length + " exercises · " + solvedInLesson + " solved</p></section>" +
    "<section><h2>" + esc(lesson.workedTitle) + "</h2>" +
    '<pre class="code">' + esc(lesson.worked) + "</pre>" +
    "<ul class=\"notes\">" + lesson.workedNotes.map(function (note) { return "<li>" + esc(note) + "</li>"; }).join("") + "</ul>" +
    '<button type="button" class="btn" id="run-worked" data-needs="' + lang + '">Run example</button>' +
    '<div id="worked-out" class="out" hidden></div></section>' +
    '<section aria-labelledby="ex-title"><h2 id="ex-title">Exercise ' + (here.exIdx + 1) + " of " + lesson.ex.length + " · " + esc(ex.title) + "</h2>" +
    '<p class="ex-meta">' + esc(TYPE_LABEL[ex.type]) + " · " + esc(ex.skill) + (model.done[ex.id] ? " · solved" : "") + "</p>" +
    '<div class="ex-nav" role="group" aria-label="Exercises in this lesson">' + nav + "</div>" +
    "<p>" + esc(ex.prompt) + "</p>" + editor +
    (ex.type === "predict" || ex.type === "code" || ex.type === "fix" || ex.type === "sql"
      ? '<p class="hint-note" id="editor-help">Tab inserts four spaces. Press Esc, then Tab, to leave the editor.</p>'
      : "") +
    '<div class="actions">' +
      '<button type="button" class="btn primary" id="check" data-needs="' + lang + '">' + checkLabel + "</button>" +
      '<button type="button" class="btn quiet" id="hint"' + (state.hints >= 3 ? " disabled" : "") + ">" +
        (state.hints >= 3 ? "All hints shown" : "Hint " + (state.hints + 1) + " of 3") + "</button>" +
      '<button type="button" class="btn quiet" id="show"' + (state.attempts === 0 || state.revealed ? " disabled" : "") + ">" +
        (state.attempts === 0 ? "Solution unlocks after an attempt" : (state.revealed ? "Solution shown" : "Show solution")) + "</button>" +
      '<button type="button" class="btn quiet" id="reset"' + (state.revealed ? " disabled" : "") + ">Reset draft</button>" +
    "</div>" +
    (state.hints ? "<ol class=\"hints\">" + ex.hints.slice(0, state.hints).map(function (hint, index) {
      return "<li><strong>" + HINT_TITLES[index] + ".</strong> " + esc(hint) + "</li>";
    }).join("") + "</ol>" : "") +
    '<div id="result" tabindex="-1" role="status" aria-live="polite"></div>' +
    '<div id="after"></div></section>' +
    "<section><h2>" + (lang === "python" ? "Python scratchpad" : "SQL scratchpad") + "</h2>" +
    "<p class=\"hint-note\">" + (lang === "python"
      ? "Try lists, dicts, loops, functions, comprehensions, and f-strings."
      : "Any SELECT against trades and cash_flows.") + "</p>" +
    '<textarea id="scratch" class="editor" rows="6" spellcheck="false" aria-label="Scratchpad"></textarea>' +
    '<div class="actions"><button type="button" class="btn" id="run-scratch" data-needs="' + lang + '">Run</button></div>' +
    '<div id="scratch-out" class="out" hidden></div></section>';

  panel.querySelector("#lesson").value = lesson.id;
  const answer = panel.querySelector("#answer");
  if (answer) answer.value = state.answer;
  const code = panel.querySelector("#code");
  if (code) code.value = state.code;
  (ex.blanks || []).forEach(function (_, index) {
    const input = panel.querySelector("#blank-" + index);
    if (input) input.value = state.blanks[index] || "";
  });
  const scratchBox = panel.querySelector("#scratch");
  scratchBox.value = lang === "python" ? scratch.python : scratch.sql;
  if (scratch.out[lang]) paintOutput(panel.querySelector("#scratch-out"), scratch.out[lang]);

  panel.querySelector("#lesson").addEventListener("change", function (event) {
    go(event.target.value, 0);
  });
  panel.querySelectorAll("[data-ex]").forEach(function (button) {
    button.addEventListener("click", function () { go(lesson.id, Number(button.getAttribute("data-ex"))); });
  });
  if (answer) wireEditor(answer, function (value) { state.answer = value; save(); });
  if (code) wireEditor(code, function (value) { state.code = value; save(); });
  (ex.blanks || []).forEach(function (_, index) {
    const input = panel.querySelector("#blank-" + index);
    if (!input) return;
    input.addEventListener("input", function () {
      state.blanks[index] = input.value;
      save();
    });
  });
  panel.querySelectorAll(".parsons [data-dir]").forEach(function (button) {
    button.addEventListener("click", function () {
      const pos = Number(button.parentElement.getAttribute("data-pos"));
      const dir = Number(button.getAttribute("data-dir"));
      const order = state.order.slice();
      const next = pos + dir;
      if (next < 0 || next >= order.length) return;
      const tmp = order[pos];
      order[pos] = order[next];
      order[next] = tmp;
      state.order = order;
      save();
      render();
      const focus = document.querySelector('.parsons [data-pos="' + next + '"] [data-dir="' + dir + '"]');
      if (focus) focus.focus();
    });
  });
  wireEditor(scratchBox, function (value) {
    scratch[lang] = value;
    saveScratch();
  });
  panel.querySelector("#run-worked").addEventListener("click", async function () {
    const button = panel.querySelector("#run-worked");
    const host = panel.querySelector("#worked-out");
    button.setAttribute("data-waiting", "1");
    button.disabled = true;
    host.hidden = false;
    host.textContent = "Running…";
    try {
      const result = await ask("run", { lang: lang, code: lesson.worked });
      paintOutput(host, result);
    } catch (err) {
      host.textContent = err.message;
    }
    button.removeAttribute("data-waiting");
    refreshActions();
  });
  panel.querySelector("#run-scratch").addEventListener("click", async function () {
    const button = panel.querySelector("#run-scratch");
    const host = panel.querySelector("#scratch-out");
    button.setAttribute("data-waiting", "1");
    button.disabled = true;
    host.hidden = false;
    host.textContent = "Running…";
    try {
      const result = await ask("run", { lang: lang, code: scratch[lang] });
      scratch.out[lang] = result;
      paintOutput(host, result);
    } catch (err) {
      host.textContent = err.message;
    }
    button.removeAttribute("data-waiting");
    refreshActions();
  });
  panel.querySelector("#hint").addEventListener("click", function () {
    if (state.hints >= 3) return;
    state.hints += 1;
    save();
    render();
    const hint = document.getElementById("hint");
    if (hint) hint.focus();
  });
  panel.querySelector("#reset").addEventListener("click", function () {
    resetDraft(model, ex);
    save();
    render();
  });
  panel.querySelector("#show").addEventListener("click", async function () {
    if (state.attempts === 0 || state.revealed) return;
    const button = panel.querySelector("#show");
    button.disabled = true;
    let text = "";
    if (ex.type === "predict") {
      try {
        const result = await ask("expected", { ex: ex });
        text = result.text || "";
      } catch (err) {
        state.grade = { ok: false, results: [], error: err.message, stdout: "", table: null };
        save();
        render();
        return;
      }
    }
    markRevealed(model, ex, text);
    save();
    render();
  });
  panel.querySelector("#check").addEventListener("click", async function () {
    const button = panel.querySelector("#check");
    button.setAttribute("data-waiting", "1");
    button.disabled = true;
    button.textContent = "Running…";
    const source = ex.type === "predict" ? state.answer : assemble(ex, state);
    try {
      const grade = await ask("grade", { ex: ex, source: source });
      applyGrade(model, ex, grade);
      save();
      render();
      const live = document.getElementById("result");
      if (live) live.focus();
    } catch (err) {
      state.grade = { ok: false, results: [], error: err.message, stdout: "", table: null, actual: null };
      save();
      render();
    }
  });
  fillResult(panel, ex, state);
  refreshActions();
}

function fillResult(panel, ex, state) {
  const host = panel.querySelector("#result");
  const after = panel.querySelector("#after");
  const grade = state.grade;
  if (grade) {
    if (grade.error) {
      const p = document.createElement("p");
      p.className = "err";
      p.textContent = grade.error;
      host.appendChild(p);
    }
    if (grade.stdout) {
      const pre = document.createElement("pre");
      pre.className = "code";
      pre.textContent = "Printed:\n" + grade.stdout;
      host.appendChild(pre);
    }
    if (grade.results && grade.results.length) {
      const list = document.createElement("ul");
      list.className = "results";
      grade.results.forEach(function (item) {
        const li = document.createElement("li");
        const badge = document.createElement("span");
        badge.className = "badge " + (item.ok ? "pass" : "fail");
        badge.textContent = item.ok ? "Pass" : "Fail";
        const text = document.createElement("span");
        text.textContent = item.label + " — " + item.msg;
        li.appendChild(badge);
        li.appendChild(text);
        list.appendChild(li);
      });
      host.appendChild(list);
    }
    if (grade.table && grade.table.cols && grade.table.cols.length) host.appendChild(tableEl(grade.table, "Your result"));
    if (!grade.ok && ex.type === "predict" && state.attempts >= 2 && grade.actual) {
      const pre = document.createElement("pre");
      pre.className = "code";
      pre.textContent = "Actual output:\n" + grade.actual;
      host.appendChild(pre);
    }
  }
  if (state.revealed && ex.type === "predict" && state.answer) {
    const pre = document.createElement("pre");
    pre.className = "code";
    pre.textContent = "Actual output:\n" + state.answer;
    after.appendChild(pre);
  }
  if (state.revealed && ex.type !== "predict") {
    const pre = document.createElement("pre");
    pre.className = "code";
    pre.textContent = ex.solution;
    after.appendChild(pre);
  }
  if (state.solved || state.revealed) {
    const callout = document.createElement("div");
    callout.className = "callout" + (state.solved ? "" : " info");
    const gained = model.done[ex.id] ? model.done[ex.id].xp : 0;
    const lead = document.createElement("strong");
    lead.textContent = state.solved
      ? (state.clean ? "Solved on the first try (+" + gained + " XP). " : "Solved (+" + gained + " XP). ")
      : "Solution shown. Added to your review queue. ";
    callout.appendChild(lead);
    callout.appendChild(document.createTextNode(ex.why));
    after.appendChild(callout);
    const label = document.createElement("label");
    label.className = "field";
    label.textContent = "Explain why: " + ex.reflect;
    const box = document.createElement("textarea");
    box.className = "editor";
    box.rows = 3;
    box.value = state.reflection || "";
    box.addEventListener("input", function () { state.reflection = box.value; save(); });
    label.appendChild(box);
    after.appendChild(label);
    const here = place();
    const lastLesson = LESSONS[LESSONS.length - 1].id === here.lesson.id;
    const lastEx = here.exIdx + 1 >= here.lesson.ex.length;
    if (!(lastLesson && lastEx)) {
      const next = document.createElement("button");
      next.type = "button";
      next.className = "btn primary";
      next.textContent = here.exIdx + 1 < here.lesson.ex.length ? "Next exercise" : "Next lesson";
      next.addEventListener("click", function () {
        if (here.exIdx + 1 < here.lesson.ex.length) go(here.lesson.id, here.exIdx + 1);
        else {
          const index = LESSONS.findIndex(function (item) { return item.id === here.lesson.id; });
          go(LESSONS[index + 1].id, 0);
        }
      });
      after.appendChild(next);
    } else {
      const done = document.createElement("p");
      done.textContent = "Course complete. The review queue still has anything you missed.";
      after.appendChild(done);
    }
  }
}

function renderReview(panel) {
  const items = dueItems(model, LESSONS);
  if (!items.length) {
    panel.innerHTML = "<section><h2>Spaced review</h2><p>Your queue is clear. Anything you miss, solve with a hint, or reveal lands here. Solve it cleanly twice to retire it.</p></section>";
    return;
  }
  const rows = items.map(function (item) {
    const when = item.left <= 0 ? "Due now" : "In " + item.left + (item.left === 1 ? " solve" : " solves");
    return "<li><div><strong>" + esc(item.ex.title) + "</strong><p class=\"ex-meta\">" +
      esc(item.lesson.title) + " · " + esc(TYPE_LABEL[item.ex.type]) + " · box " + (item.review.box + 1) + " of 2 · " + when +
      "</p></div><button type=\"button\" class=\"btn\" data-retry=\"" + esc(item.id) + "\">Retry</button></li>";
  }).join("");
  panel.innerHTML = "<section><h2>Spaced review</h2><p>Missed, hinted, or revealed exercises come back after you solve a few others.</p><ul class=\"review-list\">" + rows + "</ul></section>";
  panel.querySelectorAll("[data-retry]").forEach(function (button) {
    button.addEventListener("click", function () {
      const id = button.getAttribute("data-retry");
      const found = flatten(LESSONS).filter(function (item) { return item.ex.id === id; })[0];
      model.st[id] = freshState(found.ex);
      tab = "learn";
      go(found.lesson.id, found.idx);
    });
  });
}

function renderProgress(panel) {
  const skills = skillsOf(LESSONS);
  const bars = skills.map(function (skill) {
    const score = mastery(model, skill, LESSONS);
    return '<div class="bar"><span>' + esc(skill) + '</span><div class="bar-track" role="meter" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + score + '" aria-label="' + esc(skill) + '"><span class="bar-fill" style="width:' + score + '%"></span></div><span>' + score + "%</span></div>";
  }).join("");
  const lessons = LESSONS.map(function (lesson, index) {
    const solved = lesson.ex.filter(function (ex) { return model.done[ex.id]; }).length;
    const clean = lesson.ex.filter(function (ex) { return model.done[ex.id] && model.done[ex.id].clean; }).length;
    return "<tr><td>" + (index + 1) + ". " + esc(lesson.title) + "</td><td>" + solved + " / " + lesson.ex.length + "</td><td>" + clean + "</td></tr>";
  }).join("");
  const code = backupCode();
  panel.innerHTML =
    "<section><h2>Your progress</h2><p>Saved in this browser. A clean first try is 20 XP. Hints and extra attempts earn less. A revealed solution earns none.</p></section>" +
    "<section><h2>Mastery by skill</h2><p class=\"ex-meta\">A clean solve counts in full. An assisted solve counts as 60%.</p><div class=\"bars\">" + bars + "</div></section>" +
    "<section><h2>Lessons</h2><table class=\"data\"><thead><tr><th>Lesson</th><th>Solved</th><th>Clean</th></tr></thead><tbody>" + lessons + "</tbody></table></section>" +
    "<section><h2>Backup code</h2><p>Copy this if you want the same solved set on another browser. Restoring replaces XP, the solved set, and the review queue. Drafts in the editors stay as they are.</p>" +
    '<pre class="code backup" id="backup"></pre><div class="actions"><button type="button" class="btn" id="copy">Copy backup</button></div>' +
    '<label class="field restore">Restore from a code<input id="restore" autocomplete="off" spellcheck="false"></label>' +
    '<div class="actions"><button type="button" class="btn" id="do-restore">Restore</button></div><p id="restore-msg" role="status"></p></section>';
  panel.querySelector("#backup").textContent = code;
  panel.querySelector("#copy").addEventListener("click", async function () {
    try {
      await navigator.clipboard.writeText(code);
      panel.querySelector("#restore-msg").textContent = "Copied.";
    } catch (e) {
      panel.querySelector("#restore-msg").textContent = "Select the code above and copy it.";
    }
  });
  panel.querySelector("#do-restore").addEventListener("click", function () {
    const msg = panel.querySelector("#restore-msg");
    try {
      const obj = JSON.parse(atob(panel.querySelector("#restore").value.trim()));
      if (!obj || obj.v !== 1) throw new Error("bad");
      model.xp = obj.xp || 0;
      model.best = obj.best || 0;
      model.done = obj.done || {};
      model.review = obj.review || {};
      save();
      msg.textContent = "Restored " + Object.keys(model.done).length + " exercises, " + model.xp + " XP.";
      updateMetrics();
    } catch (e) {
      msg.textContent = "That code didn't parse. Paste the whole code.";
    }
  });
}

function backupCode() {
  return btoa(JSON.stringify({ v: 1, xp: model.xp, best: model.best, done: model.done, review: model.review }));
}

function renderAbout(panel) {
  const steps = [
    ["Worked example first", "Each lesson opens with a runnable, annotated example."],
    ["Faded practice", "Exercises move from predicting output, to filling blanks, to ordering lines, to fixing bugs, to writing from scratch."],
    ["Immediate feedback", "Every answer runs against hidden tests in your browser. A failure says what came back and what was expected."],
    ["Desirable difficulty", "Three hints: a nudge, an approach, then nearly the answer. The solution unlocks only after an attempt."],
    ["Self-explanation", "After each solve, an explain-why prompt asks you to put the idea in your own words."],
    ["Spaced review", "Anything you miss or get help on returns after a few other exercises, until you solve it cleanly twice."],
    ["Real work", "The numbers are finance: returns, drawdowns, cash-flow anomalies, and beta."]
  ];
  const links = [
    ["Neural Networks: Zero to Hero (Andrej Karpathy)", "https://karpathy.ai/zero-to-hero.html"],
    ["Practical Deep Learning for Coders", "https://course.fast.ai/"],
    ["CS229: Machine Learning", "https://cs229.stanford.edu/"],
    ["Hugging Face LLM Course", "https://huggingface.co/learn/llm-course"],
    ["Forecasting: Principles and Practice, the Pythonic Way", "https://otexts.com/fpppy/"],
    ["SQLBolt interactive lessons", "https://sqlbolt.com/"],
    ["Essence of Linear Algebra", "https://www.3blue1brown.com/topics/linear-algebra"],
    ["Deep Hedging (Buehler et al., 2018)", "https://arxiv.org/abs/1802.03042"]
  ];
  panel.innerHTML =
    "<section><h2>How this course teaches</h2><ol class=\"steps\">" +
    steps.map(function (step) { return "<li><strong>" + step[0] + ".</strong> " + step[1] + "</li>"; }).join("") +
    "</ol><div class=\"callout info\"><strong>What runs where. </strong>Python is Pyodide 0.27.8, CPython compiled to WebAssembly. SQL is sql.js 1.13.0, SQLite compiled to WebAssembly. Both are stored with this site, so nothing you type is sent to a server. The Python standard library is included. NumPy and pandas are not.</div></section>" +
    "<section><h2>Companions</h2><ul class=\"links\">" +
    links.map(function (link) {
      return '<li><a href="' + link[1] + '" rel="noopener noreferrer">' + esc(link[0]) + "</a></li>";
    }).join("") + "</ul></section>";
}

function render() {
  updateMetrics();
  const panel = document.getElementById("panel");
  panel.setAttribute("aria-labelledby", "tab-" + tab);
  if (tab === "learn") renderLearn(panel);
  else if (tab === "review") renderReview(panel);
  else if (tab === "progress") renderProgress(panel);
  else renderAbout(panel);
  const here = place();
  document.title = (tab === "learn" ? here.lesson.title + " · " : "") + "Python for AI & Finance · AI University";
  const engineNode = document.getElementById("engine");
  if (engineNode && engine.message) engineNode.textContent = engine.message;
}

document.querySelectorAll("[role=tab]").forEach(function (button, index, all) {
  button.addEventListener("click", function () {
    tab = button.dataset.tab;
    render();
  });
  button.addEventListener("keydown", function (event) {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const next = (index + (event.key === "ArrowRight" ? 1 : all.length - 1)) % all.length;
    all[next].focus();
    all[next].click();
  });
});

window.addEventListener("hashchange", function () {
  const next = readHash();
  if (!next) return;
  model.resume = next;
  tab = "learn";
  save();
  render();
});

const fromHash = readHash();
if (fromHash) model.resume = fromHash;
else {
  const resume = model.resume || { lessonId: "L1", exIdx: 0 };
  history.replaceState(null, "", "#" + resume.lessonId + "/" + (resume.exIdx || 0));
}
bootWorker();
render();
