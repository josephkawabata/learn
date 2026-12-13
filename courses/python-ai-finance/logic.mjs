// Shared course logic: assembling answers, scoring, and review scheduling.
// The page and the checker both import this so the rules stay in one place.

export const STORAGE_KEY = "aiu.python-ai-finance.v1";

export const TYPE_LABEL = {
  predict: "Predict the output",
  code: "Write code",
  blank: "Fill in the blanks",
  parsons: "Parsons puzzle",
  fix: "Find and fix the bug",
  sql: "Write SQL"
};

export function flatten(lessons) {
  const out = [];
  lessons.forEach(function (lesson) {
    lesson.ex.forEach(function (ex, idx) { out.push({ ex: ex, lesson: lesson, idx: idx }); });
  });
  return out;
}

export function skillsOf(lessons) {
  const list = [];
  flatten(lessons).forEach(function (item) {
    if (list.indexOf(item.ex.skill) < 0) list.push(item.ex.skill);
  });
  return list;
}

export function normOut(value) {
  return String(value == null ? "" : value)
    .replace(/\r/g, "")
    .split("\n")
    .map(function (line) { return line.replace(/\s+$/, ""); })
    .join("\n")
    .replace(/^\s+|\s+$/g, "");
}

function seedFor(ex) {
  return ex.id.charCodeAt(1) * 7 + ex.id.charCodeAt(3);
}

export function shuffledOrder(n, seed) {
  const order = Array.from({ length: n }, function (_, i) { return i; });
  let state = seed * 9301 + 49297;
  for (let i = n - 1; i > 0; i--) {
    state = (state * 9301 + 49297) % 233280;
    const j = Math.floor((state / 233280) * (i + 1));
    const tmp = order[i];
    order[i] = order[j];
    order[j] = tmp;
  }
  if (order.every(function (value, index) { return value === index; })) order.reverse();
  return order;
}

export function freshState(ex) {
  return {
    attempts: 0,
    hints: 0,
    solved: false,
    clean: false,
    revealed: false,
    code: ex.starter || "",
    blanks: (ex.blanks || []).map(function () { return ""; }),
    order: ex.lines ? shuffledOrder(ex.lines.length, seedFor(ex)) : [],
    answer: "",
    grade: null,
    reflection: ""
  };
}

export function stateOf(model, ex) {
  if (!model.st[ex.id]) model.st[ex.id] = freshState(ex);
  return model.st[ex.id];
}

export function assemble(ex, input) {
  const src = input || {};
  if (ex.type === "blank") {
    let i = 0;
    const vals = src.blanks || [];
    return (ex.code || "").replace(/___/g, function () {
      const piece = (vals[i++] || "").trim();
      return piece || "___";
    });
  }
  if (ex.type === "parsons") {
    const order = src.order || [];
    return order.map(function (index) { return ex.lines[index]; }).join("\n") + "\n";
  }
  if (ex.type === "predict") return src.answer || "";
  return src.code || "";
}

export function xpFor(state) {
  if (state.revealed) return 0;
  return Math.max(5, 20 - 5 * state.hints - 2 * (state.attempts - 1));
}

export function applyGrade(model, ex, grade) {
  const state = stateOf(model, ex);
  const attempts = state.attempts + 1;
  const solvedCount = Object.keys(model.done).length;
  state.attempts = attempts;
  state.grade = grade;
  if (grade.ok) {
    const clean = attempts === 1 && state.hints === 0 && !state.revealed;
    state.solved = true;
    state.clean = clean;
    model.streak += 1;
    if (model.streak > model.best) model.best = model.streak;
    if (!model.done[ex.id]) {
      const gain = xpFor(state);
      model.xp += gain;
      model.done[ex.id] = { clean: clean, xp: gain };
    }
    const prior = model.review[ex.id];
    if (prior) {
      if (clean) {
        const nextBox = prior.box + 1;
        if (nextBox >= 2) delete model.review[ex.id];
        else model.review[ex.id] = { box: nextBox, due: solvedCount + 1 + 4 };
      } else {
        model.review[ex.id] = { box: 0, due: solvedCount + 1 + 3 };
      }
    } else if (!clean) {
      model.review[ex.id] = { box: 0, due: solvedCount + 1 + 3 };
    }
  } else {
    model.streak = 0;
    if (!model.review[ex.id]) model.review[ex.id] = { box: 0, due: solvedCount + 3 };
  }
}

export function markRevealed(model, ex, predictText) {
  const state = stateOf(model, ex);
  state.revealed = true;
  if (ex.type === "predict") state.answer = predictText || state.answer;
  else state.code = ex.solution;
  if (ex.blanks) state.blanks = ex.blanks.slice();
  if (ex.lines) state.order = ex.lines.map(function (_, index) { return index; });
  const solvedCount = Object.keys(model.done).length;
  model.review[ex.id] = { box: 0, due: solvedCount + 3 };
}

export function resetDraft(model, ex) {
  const state = stateOf(model, ex);
  if (state.revealed) return;
  const fresh = freshState(ex);
  state.code = fresh.code;
  state.blanks = fresh.blanks;
  state.order = fresh.order;
  state.answer = "";
  state.grade = null;
}

export function mastery(model, skill, lessons) {
  const items = flatten(lessons).filter(function (item) { return item.ex.skill === skill; });
  if (!items.length) return 0;
  const score = items.reduce(function (sum, item) {
    const row = model.done[item.ex.id];
    if (!row) return sum;
    return sum + (row.clean ? 1 : 0.6);
  }, 0);
  return Math.round((100 * score) / items.length);
}

export function dueItems(model, lessons) {
  const all = flatten(lessons);
  const solvedCount = Object.keys(model.done).length;
  return Object.keys(model.review)
    .filter(function (id) {
      const state = model.st[id];
      return !(state && state.solved && !model.done[id]);
    })
    .map(function (id) {
      const found = all.filter(function (item) { return item.ex.id === id; })[0];
      const review = model.review[id];
      return {
        id: id,
        review: review,
        ex: found ? found.ex : null,
        lesson: found ? found.lesson : null,
        idx: found ? found.idx : 0,
        left: review.due - solvedCount
      };
    })
    .filter(function (item) { return item.ex; })
    .sort(function (a, b) { return a.review.due - b.review.due; });
}

export function blankModel() {
  return {
    v: 1,
    xp: 0,
    streak: 0,
    best: 0,
    done: {},
    review: {},
    st: {},
    resume: { lessonId: "L1", exIdx: 0 }
  };
}
