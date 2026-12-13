// Checks the Python for AI & Finance course under real engines:
// every reference solution passes, and a wrong answer fails.
//
//   node tools/check_python_course.mjs

import { readFileSync, existsSync } from "node:fs";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { LESSONS, DB } from "../courses/python-ai-finance/course-data.mjs";
import { assemble } from "../courses/python-ai-finance/logic.mjs";
import { installGrader, gradePython, runPython } from "../courses/python-ai-finance/py-grade.mjs";
import { gradeSql, runQuery } from "../courses/python-ai-finance/sql-grade.mjs";
import { loadPyodide } from "../courses/python-ai-finance/vendor/pyodide/pyodide.mjs";

const require = createRequire(import.meta.url);
const failures = [];

function fail(id, message) {
  failures.push(id + ": " + message);
  console.error("FAIL " + id + ": " + message);
}

function summary(grade) {
  if (!grade) return "no grade";
  if (grade.error) return grade.error;
  return (grade.results || []).map(function (item) {
    return (item.ok ? "ok " : "bad ") + item.label + " — " + item.msg;
  }).join(" | ");
}

function loadCatalog() {
  const window = {};
  const src = readFileSync(new URL("../data/courses.js", import.meta.url), "utf8");
  // courses.js assigns window.AIU_CATALOG. Evaluate it against a fake window.
  new Function("window", src)(window);
  return window.AIU_CATALOG;
}

function stillMathCount() {
  const src = readFileSync(new URL("../courses/still-math/data/questions.js", import.meta.url), "utf8");
  const json = src.replace(/^\s*window\.STILLMATH\s*=\s*/, "").replace(/;\s*$/, "");
  const data = JSON.parse(json);
  return { groups: data.groups.length, questions: data.questions.length };
}

function checkCatalog() {
  const catalog = loadCatalog();
  const items = catalog.courses.concat(catalog.practice);
  if (items.length !== 7) fail("catalog", "expected 7 items, found " + items.length);
  const ids = items.map(function (item) { return item.id; });
  ["still-math", "econ-345-366", "diffyqs", "python-ai-finance", "math-practice", "drills", "chess"].forEach(function (id) {
    if (ids.indexOf(id) < 0) fail("catalog", "missing " + id);
  });
  items.forEach(function (item) {
    ["id", "title", "description", "tags", "size", "href"].forEach(function (key) {
      if (item[key] == null || item[key] === "") fail(item.id || "item", "missing " + key);
    });
    if (!item.tags.length) fail(item.id, "needs at least one tag");
    if (item.external) {
      if (!/^https:\/\//.test(item.href)) fail(item.id, "external href should be https");
    } else if (!existsSync(new URL("../" + item.href + "index.html", import.meta.url))) {
      fail(item.id, "missing " + item.href + "index.html");
    }
  });
  const math = stillMathCount();
  const still = catalog.courses.filter(function (item) { return item.id === "still-math"; })[0];
  if (!still || !still.progress || still.progress.key !== "stillmath.progress.v1") {
    fail("still-math", "progress key must stay stillmath.progress.v1");
  } else if (still.progress.total !== math.questions) {
    fail("still-math", "progress.total " + still.progress.total + " != " + math.questions + " questions");
  } else if (still.size.indexOf(String(math.questions)) < 0) {
    fail("still-math", "size label should mention " + math.questions);
  }
  if (math.groups !== 12) fail("still-math", "expected 12 skill groups, found " + math.groups);
  const py = catalog.courses.filter(function (item) { return item.id === "python-ai-finance"; })[0];
  const exerciseCount = LESSONS.reduce(function (sum, lesson) { return sum + lesson.ex.length; }, 0);
  if (!py || !py.progress || py.progress.total !== exerciseCount) {
    fail("python-ai-finance", "progress.total should be " + exerciseCount);
  }
  if (py && py.size.indexOf(String(exerciseCount)) < 0) fail("python-ai-finance", "size should mention " + exerciseCount);
  if (py && py.size.indexOf(String(LESSONS.length)) < 0) fail("python-ai-finance", "size should mention " + LESSONS.length + " lessons");
  const econ = items.filter(function (item) { return item.id === "econ-345-366"; })[0];
  const diffy = items.filter(function (item) { return item.id === "diffyqs"; })[0];
  const drills = items.filter(function (item) { return item.id === "drills"; })[0];
  const chess = items.filter(function (item) { return item.id === "chess"; })[0];
  if (!econ || econ.href !== "https://josephkawabata.github.io/exercises/#/econ345") fail("econ-345-366", "wrong href");
  if (!diffy || diffy.href !== "https://josephkawabata.github.io/exercises/#/diffyqs") fail("diffyqs", "wrong href");
  if (!drills || drills.href !== "https://josephkawabata.github.io/dummy/") fail("drills", "wrong href");
  if (!chess || chess.href !== "https://josephkawabata.github.io/chess_positions/") fail("chess", "wrong href");
  const original = items.filter(function (item) { return item.id === "math-practice"; })[0];
  if (!original || original.href !== "math-practice/" || original.title !== "Math Practice") fail("math-practice", "wrong card");
  console.log("Catalog: " + items.length + " items, Still Math " + math.questions + " questions in " + math.groups + " groups.");
}

function wrongSource(ex) {
  if (ex.type === "predict") return "this is not the output";
  if (ex.type === "blank") return assemble(ex, { blanks: ex.blanks.map(function () { return "0"; }) });
  if (ex.type === "parsons") {
    const order = ex.lines.map(function (_, index) { return index; }).reverse();
    return assemble(ex, { order: order });
  }
  if (ex.type === "sql") {
    if (ex.starter && ex.starter.trim() && ex.starter !== ex.solution) return ex.starter;
    return "SELECT 1";
  }
  if (ex.starter && ex.starter.trim() && ex.starter !== ex.solution) return ex.starter;
  return "def __wrong__():\n    return 'wrong'\n";
}

function goodSource(ex) {
  if (ex.type === "blank") return assemble(ex, { blanks: ex.blanks.slice() });
  if (ex.type === "parsons") {
    return assemble(ex, { order: ex.lines.map(function (_, index) { return index; }) });
  }
  return ex.solution;
}

async function checkExercises(pyodide, SQL) {
  const source = readFileSync(new URL("../courses/python-ai-finance/grader.py", import.meta.url), "utf8");
  await installGrader(pyodide, source);
  if (LESSONS.length !== 4) fail("lessons", "expected 4 lessons");
  let count = 0;
  for (const lesson of LESSONS) {
    if (lesson.lang === "python") {
      const ran = await runPython(pyodide, lesson.worked, "");
      if (ran.error) fail(lesson.id + " worked", ran.error);
    } else {
      try {
        const table = runQuery(SQL, DB, lesson.worked);
        if (!table.rows.length) fail(lesson.id + " worked", "query returned no rows");
      } catch (err) {
        fail(lesson.id + " worked", err.message || String(err));
      }
    }
    for (const ex of lesson.ex) {
      count += 1;
      if (!ex.hints || ex.hints.length !== 3) fail(ex.id, "expected 3 hints");
      if (!ex.why || !ex.reflect || !ex.prompt) fail(ex.id, "missing prompt, why, or reflect");
      if (ex.type !== "predict" && ex.type !== "sql" && !(ex.tests && ex.tests.length)) {
        fail(ex.id, "expected hidden tests");
      }
      process.stdout.write(ex.id + " ");
      if (ex.type === "sql") {
        const good = gradeSql(SQL, DB, ex, goodSource(ex));
        const bad = gradeSql(SQL, DB, ex, wrongSource(ex));
        if (!good.ok) fail(ex.id + " solution", summary(good));
        if (bad.ok) fail(ex.id + " wrong", "a wrong answer passed: " + summary(bad));
        if (ex.id === "L4E6") {
          const buggy = gradeSql(SQL, DB, ex, ex.starter);
          if (buggy.ok || !buggy.error) fail(ex.id, "the buggy WHERE SUM query should error");
        }
      } else if (ex.type === "predict") {
        const good = await gradePython(pyodide, ex, null);
        // Fill the real output in by grading twice: first discover it, then submit it.
        const actual = good.actual;
        if (!actual || !normEmpty(actual)) fail(ex.id, "predict program produced no output: " + JSON.stringify(actual));
        const passed = await gradePython(pyodide, ex, actual);
        const failed = await gradePython(pyodide, ex, wrongSource(ex));
        if (!passed.ok) fail(ex.id + " solution", summary(passed));
        if (failed.ok) fail(ex.id + " wrong", "a wrong prediction passed");
      } else {
        const good = await gradePython(pyodide, ex, ex.solution);
        const bad = await gradePython(pyodide, ex, wrongSource(ex));
        if (!good.ok) fail(ex.id + " solution", summary(good));
        if (bad.ok) fail(ex.id + " wrong", "a wrong answer passed: " + summary(bad));
        if (ex.type === "blank" || ex.type === "parsons") {
          const built = await gradePython(pyodide, ex, goodSource(ex));
          if (!built.ok) fail(ex.id + " assembled", summary(built));
        }
      }
    }
    process.stdout.write("\n");
  }
  if (count !== 25) fail("count", "expected 25 exercises, found " + count);
  console.log("Graded " + count + " exercises.");
}

function normEmpty(text) {
  return String(text).trim().length > 0;
}

async function main() {
  checkCatalog();
  if (failures.length) {
    console.error(failures.length + " catalog problem(s).");
    process.exit(1);
  }
  console.log("Loading sql.js…");
  const initSqlJs = require("../courses/python-ai-finance/vendor/sqljs/sql-wasm.js");
  const wasm = readFileSync(new URL("../courses/python-ai-finance/vendor/sqljs/sql-wasm.wasm", import.meta.url));
  const SQL = await initSqlJs({ wasmBinary: wasm });
  console.log("Loading Pyodide…");
  const indexURL = fileURLToPath(new URL("../courses/python-ai-finance/vendor/pyodide/", import.meta.url));
  const pyodide = await loadPyodide({ indexURL: indexURL });
  const version = await pyodide.runPythonAsync("import sys; sys.version");
  console.log("Python " + version);
  await checkExercises(pyodide, SQL);
  if (failures.length) {
    console.error("\n" + failures.length + " check(s) failed.");
    process.exit(1);
  }
  console.log("All reference solutions passed, and every wrong answer failed.");
}

main().catch(function (err) {
  console.error(err);
  process.exit(1);
});
