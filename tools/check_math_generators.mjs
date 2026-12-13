// Each Math Practice generator, run many times: no throw, no NaN/undefined,
// and the answer it publishes is accepted as correct.
//
//   node tools/check_math_generators.mjs

import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const gen = require("../courses/still-math/generators.js");
const N = 500;
const failures = [];

function badText(value) {
  var s = String(value);
  return s.indexOf("NaN") >= 0 || s.indexOf("undefined") >= 0 || s.indexOf("null") >= 0;
}

function fail(id, msg) { failures.push(id + ": " + msg); }

if (!gen.types || gen.types.length < 11) fail("catalog", "expected at least 11 types, found " + (gen.types ? gen.types.length : 0));

var subjects = {};
gen.types.forEach(function (type) {
  subjects[type.subject] = true;
  var wrong = "zzzz";
  for (var i = 0; i < N; i++) {
    var problem;
    try { problem = type.next(); }
    catch (err) { fail(type.id, "threw on try " + i + ": " + err.message); break; }
    if (!problem || badText(problem.tex) || badText(problem.submit) || badText(problem.reveal)) {
      fail(type.id, "bad problem on try " + i + " " + JSON.stringify(problem && { tex: problem.tex, submit: problem.submit }));
      break;
    }
    if (!problem.check(problem.submit)) {
      fail(type.id, "correct answer rejected on try " + i + ": " + problem.submit + " for " + problem.tex);
      break;
    }
    if (problem.check(wrong)) {
      fail(type.id, "nonsense answer accepted on try " + i);
      break;
    }
  }
});

if (!subjects.Algebra || !subjects.Trigonometry) fail("subjects", "need Algebra and Trigonometry");

var ids = gen.types.map(function (t) { return t.id; });
["basic-algebra", "complete-square", "quad-one-easy", "quad-one-medium", "quad-two", "deg-easy", "deg-medium", "deg-hard", "unit-circle", "double-easy", "double-medium"].forEach(function (id) {
  if (ids.indexOf(id) < 0) fail("missing", id);
});

if (failures.length) {
  failures.forEach(function (line) { console.error("FAIL " + line); });
  process.exit(1);
}
console.log("Checked " + gen.types.length + " generators, " + N + " problems each.");
gen.types.forEach(function (t) { console.log("  " + t.subject + " · " + t.title); });
