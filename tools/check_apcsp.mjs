// AP CSP: 500 draws per generator, plus the pseudocode interpreter.
//   node tools/check_apcsp.mjs

import { readFileSync } from "node:fs";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
globalThis.APINTERP = require("../courses/ap-csp/interp.js");
const course = require("../courses/ap-csp/course.js");
const interp = globalThis.APINTERP;

const failures = [];
function fail(id, message) {
  failures.push(id + ": " + message);
  console.error("FAIL " + id + ": " + message);
}

function badText(value, path) {
  if (value === undefined) return path || "undefined";
  if (typeof value === "number" && !Number.isFinite(value)) return path || "NaN";
  if (Array.isArray(value)) {
    for (let i = 0; i < value.length; i++) {
      const hit = badText(value[i], path + "[" + i + "]");
      if (hit) return hit;
    }
    return "";
  }
  if (value && typeof value === "object") {
    const keys = Object.keys(value);
    for (let i = 0; i < keys.length; i++) {
      if (keys[i] === "correct" && value.kind === "number") continue;
      const hit = badText(value[keys[i]], path + "." + keys[i]);
      if (hit) return hit;
    }
  }
  return "";
}

const counts = {};
course.ideas.forEach(function (idea) { counts[idea.id] = { topics: 0, generators: 0 }; });
if (course.topics.length !== 35) fail("topics", "expected 35 topics, found " + course.topics.length);
course.topics.forEach(function (topic) {
  if (!counts[topic.idea]) fail(topic.id, "unknown big idea " + topic.idea);
  else counts[topic.idea].topics += 1;
  if (!topic.title || !topic.lesson) fail(topic.id, "missing title or lesson");
  const gens = course.generators.filter(function (g) { return g.topic === topic.id; });
  if (gens.length < 2) fail(topic.id, "needs at least two generators");
});
course.generators.forEach(function (gen) {
  if (!counts[gen.idea]) fail(gen.id, "unknown idea");
  else counts[gen.idea].generators += 1;
  for (let i = 0; i < 500; i++) {
    let q;
    try { q = gen.next(); } catch (err) { fail(gen.id, "draw " + i + " threw " + err.message); break; }
    const hit = badText(q, "q");
    if (hit) { fail(gen.id, "draw " + i + " has undefined/NaN at " + hit); break; }
    if (!q.solution || typeof q.solution !== "string") { fail(gen.id, "missing solution"); break; }
    if (q.kind === "number") {
      if (!Number.isFinite(q.answer)) { fail(gen.id, "non-finite answer"); break; }
      continue;
    }
    if (!q.choices || q.choices.length !== 4) { fail(gen.id, "expected 4 choices"); break; }
    if (new Set(q.choices).size !== 4) { fail(gen.id, "duplicate choices"); break; }
    if (q.multi) {
      if (!Array.isArray(q.correct) || q.correct.length !== 2) { fail(gen.id, "multi needs two correct indexes"); break; }
      const uniq = new Set(q.correct);
      if (uniq.size !== 2 || q.correct.some(function (n) { return n < 0 || n > 3; })) {
        fail(gen.id, "bad multi indexes");
        break;
      }
    } else if (typeof q.correct !== "number" || q.correct < 0 || q.correct > 3 || !Number.isInteger(q.correct)) {
      fail(gen.id, "single-select needs exactly one index");
      break;
    }
  }
});

const passage = course.passage();
if (!passage.questions || passage.questions.length !== 5) fail("passage", "expected 5 reading questions");
passage.questions.forEach(function (q, i) {
  if (q.multi || q.choices.length !== 4 || typeof q.correct !== "number") fail("passage", "item " + i + " should be single-select");
  if (!q.passageText || !q.solution) fail("passage", "item " + i + " missing passage or solution");
});

if (course.storageKey !== "aiu.ap-csp.v1") fail("storage", course.storageKey);
["stillmath.progress.v1", "stillmath.generator.v1", "stillmath.unitcircle.v1", "stillmath.filter.v1", "aiu.python-ai-finance.v1"].forEach(function (key) {
  const app = readFileSync(new URL("../courses/ap-csp/app.js", import.meta.url), "utf8");
  if (app.includes(key)) fail("storage", "app.js mentions " + key);
});
if (course.glossary.length < 40) fail("glossary", "expected the CED vocabulary set");
if (course.exercises.length < 3) fail("exercises", "need coding exercises");

function expectRun(id, source, options, check) {
  const result = interp.run(source, options);
  if (!check(result)) fail(id, JSON.stringify({ error: result.error, text: result.text, robot: result.robot }));
}
expectRun("mod", "DISPLAY(17 MOD 5)", {}, function (r) { return r.text === "2" && !r.error; });
expectRun("div", "DISPLAY(17 / 5)", {}, function (r) { return r.text === "3.4" && !r.error; });
expectRun("until-zero", "x <- 1\nREPEAT UNTIL (x = 1)\n{\n  DISPLAY(9)\n}", {}, function (r) { return r.text === "" && !r.error; });
expectRun("until", "n <- 1\nREPEAT UNTIL (n = 3)\n{\n  DISPLAY(n)\n  n <- n + 1\n}", {}, function (r) { return r.text === "1 2" && !r.error; });
expectRun("list", "a <- [10, 20, 30]\nDISPLAY(a[1])\nAPPEND(a, 5)\nINSERT(a, 2, 15)\nREMOVE(a, 1)\nDISPLAY(LENGTH(a))\nDISPLAY(a[1])", {}, function (r) { return r.text === "10 4 15" && !r.error; });
expectRun("proc", "PROCEDURE addOne(n)\n{\n  n <- n + 1\n  RETURN(n)\n}\nx <- 4\nDISPLAY(addOne(x))\nDISPLAY(x)", {}, function (r) { return r.text === "5 4" && !r.error; });
expectRun("each", "nums <- [4, 5]\nsum <- 0\nFOR EACH item IN nums\n{\n  sum <- sum + item\n}\nDISPLAY(sum)", {}, function (r) { return r.text === "9"; });
expectRun("bool", "DISPLAY((true AND false) OR true)", {}, function (r) { return r.text === "true"; });
expectRun("index", "a <- [1]\nDISPLAY(a[2])", {}, function (r) { return r.error === "Index out of range"; });
expectRun("rotate", "ROTATE_LEFT()\nROTATE_LEFT()", { robot: { r: 1, c: 2, dir: "east" } }, function (r) {
  return !r.error && r.robot.r === 1 && r.robot.c === 2 && r.robot.dir === "west";
});
expectRun("blocked", "MOVE_FORWARD()", { grid: [[".", "#"]], robot: { r: 0, c: 0, dir: "east" } }, function (r) {
  return r.error === "Robot cannot move forward" && r.robot.c === 0;
});
expectRun("can", "DISPLAY(CAN_MOVE(forward))", { grid: [[".", "."]], robot: { r: 0, c: 0, dir: "east" } }, function (r) { return r.text === "true"; });
expectRun("random", "DISPLAY(RANDOM(2, 2))", { random: function () { return 2; } }, function (r) { return r.text === "2"; });
expectRun("limit", "REPEAT UNTIL (false)\n{\n  DISPLAY(1)\n}", { limit: 20 }, function (r) { return r.error === "Step limit exceeded"; });
course.exercises.forEach(function (ex) {
  const result = interp.run(ex.starter, {});
  if (result.error || result.text !== ex.expect) fail(ex.id, result.error || result.text);
});

const weight = course.ideas.reduce(function (sum, idea) { return sum + idea.weight; }, 0);
if (weight !== 70) fail("weights", "mock weights sum to " + weight);
const mockPlan = { CRD: 1, DAT: 1, AAP: 3, CSN: 2, IOC: 1 };
Object.keys(mockPlan).forEach(function (idea) {
  const multis = course.generators.filter(function (g) { return g.idea === idea && g.multi; });
  const singles = course.generators.filter(function (g) { return g.idea === idea && !g.multi && !g.numeric; });
  if (multis.length < 1) fail("mock", idea + " has no multi-select generator");
  if (singles.length < 1) fail("mock", idea + " has no single-select generator");
});

if (failures.length) {
  console.error(failures.length + " failure(s)");
  process.exit(1);
}
console.log("AP CSP ok: " + course.topics.length + " topics, " + course.generators.length + " generators, " + course.glossary.length + " terms.");
Object.keys(counts).forEach(function (id) {
  console.log(id + " topics " + counts[id].topics + ", generators " + counts[id].generators);
});
