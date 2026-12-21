// Each Math Practice generator, run many times: no throw, no NaN/undefined,
// and the answer it publishes is accepted as correct.
//
//   node tools/check_math_generators.mjs

import { createRequire } from "node:module";
import { readFileSync } from "node:fs";

const require = createRequire(import.meta.url);
require("../courses/still-math/mathparse.js");
const gen = require("../courses/still-math/generators.js");
const counting = require("../courses/math-fundamentals/counting.js");
const N = 500;
const failures = [];

function badText(value) {
  var s = String(value);
  return s.indexOf("NaN") >= 0 || s.indexOf("undefined") >= 0 || s.indexOf("null") >= 0;
}

function gcd(a, b) {
  a = Math.abs(a); b = Math.abs(b);
  while (b) { var t = a % b; a = b; b = t; }
  return a || 1;
}

function degenerateIssues(text) {
  var s = String(text);
  var out = [];
  var fracRe = /\\d?frac\{(-?\d+)\}\{(-?\d+)\}|(?<![A-Za-z0-9.√])(\d+)\s*\/\s*(\d+)/g;
  var m;
  while ((m = fracRe.exec(s))) {
    var n = Number(m[1] != null ? m[1] : m[3]);
    var d = Number(m[2] != null ? m[2] : m[4]);
    if (!d) continue;
    if (Math.abs(n) === Math.abs(d)) out.push("fraction " + n + "/" + d + " equals 1");
    else if (gcd(n, d) > 1) out.push("unreduced fraction " + n + "/" + d);
    else if (Math.abs(d) === 1) out.push("denominator 1 in " + n + "/" + d);
  }
  if (/(^|[^0-9])1x/.test(s)) out.push("coefficient 1x");
  if (/x\^\{1\}|x\^1(?!\d)/.test(s)) out.push("power x^1");
  if (/\+\s*-|-\s*-|\+\s*\+/.test(s)) out.push("double sign");
  if (/(^|[^\d.])[+-]\s*0(?![\d.])/.test(s) || /\+0[a-z]/.test(s)) out.push("explicit zero term");
  if (/\\sqrt\{1\}|\\div\s*1(?!\d)|\\times\s*1(?!\d)/.test(s)) out.push("trivial factor 1");
  if (/\\ln\(1\)|\\log\(1\)/.test(s)) out.push("log of 1");
  return out;
}

function fail(id, msg) { failures.push(id + ": " + msg); }

function pureValue(src) {
  try {
    var fn = MathParse.parse(String(src), ["x"]);
    var a = fn({ x: 0.37 }), b = fn({ x: 1.91 });
    if (typeof a !== "number" || typeof b !== "number" || !isFinite(a) || !isFinite(b)) return null;
    if (Math.abs(a - b) > 1e-6) return null;
    return a;
  } catch (e) { return null; }
}

function extras(submit) {
  var list = [];
  var compact = String(submit).replace(/\s+/g, "");
  if (compact !== String(submit).trim()) list.push(compact);
  if (compact.indexOf("√2/2") >= 0) list.push(compact.replace(/√2\/2/g, "1/sqrt2"));
  if (compact.indexOf("√3/2") >= 0) list.push(compact.replace(/√3\/2/g, "sqrt(3)/2"));
  if (compact.indexOf("π") >= 0) list.push(compact.replace(/π/g, "pi"));
  if (compact.indexOf("^2") >= 0) list.push(compact.replace(/\^2/g, "²"));
  var parts = compact.split(",");
  if (parts.length === 2) {
    list.push(parts[1] + ", " + parts[0]);
    var nums = parts.map(pureValue);
    if (nums[0] != null && nums[1] != null) list.push(nums[0].toFixed(4) + ", " + nums[1].toFixed(4));
  }
  var n = pureValue(submit);
  if (n != null) list.push(n.toFixed(4));
  var square = /^\(x([+-]\d+)\)\^2([+-])(\d+)$/.exec(compact);
  if (square) {
    var half = parseInt(square[1], 10);
    var k = (square[2] === "-" ? -1 : 1) * parseInt(square[3], 10);
    var b = 2 * half;
    var c = half * half + k;
    list.push("x^2" + (b < 0 ? "" : "+") + b + "x" + (c < 0 ? "" : "+") + c);
  }
  if (compact === "sin2x") list.push("sin(2x)", "2sin(x)cos(x)");
  if (compact === "cos2x") list.push("cos(2x)", "cos(x)^2-sin(x)^2", "2cos(x)^2-1");
  if (compact === "tan2x") list.push("tan(2x)", "2tan(x)/(1-tan(x)^2)");
  if (compact.replace(/\s+/g, "") === "2sin(x)cos(x)") list.push("2*sin(x)*cos(x)", "sin(2x)");
  if (compact.indexOf("cos^2") >= 0) list.push(compact.replace(/cos\^2\(x\)/g, "cos(x)^2").replace(/sin\^2\(x\)/g, "sin(x)^2"));
  if (compact.indexOf("tan^2") >= 0) list.push(compact.replace(/tan\^2\(x\)/g, "tan(x)^2"));
  return list;
}

if (!gen.types || gen.types.length < 11) fail("catalog", "expected at least 11 types, found " + (gen.types ? gen.types.length : 0));

var subjects = {};
gen.types.forEach(function (type) {
  subjects[type.subject] = true;
  for (var i = 0; i < N; i++) {
    var problem;
    try { problem = type.next(); }
    catch (err) { fail(type.id, "threw on try " + i + ": " + err.message); break; }
    if (!problem || badText(problem.tex) || badText(problem.submit) || badText(problem.reveal)) {
      fail(type.id, "bad problem on try " + i + " " + JSON.stringify(problem && { tex: problem.tex, submit: problem.submit }));
      break;
    }
    var messy = degenerateIssues((problem.tex || "") + " " + (problem.prompt || "") + " " + (problem.reveal || ""));
    if (messy.length) {
      fail(type.id, "degenerate question on try " + i + ": " + messy[0] + " in " + (problem.tex || problem.prompt));
      break;
    }
    if (!problem.check(problem.submit)) {
      fail(type.id, "correct answer rejected on try " + i + ": " + problem.submit + " for " + problem.tex);
      break;
    }
    var forms = extras(problem.submit);
    var formBad = false;
    for (var f = 0; f < forms.length; f++) {
      if (!problem.check(forms[f])) {
        fail(type.id, "equivalent rejected on try " + i + ": " + JSON.stringify(forms[f]) + " for " + problem.submit + " (" + problem.tex + ")");
        formBad = true;
        break;
      }
    }
    if (formBad) break;
    if (problem.check("zzzz")) {
      fail(type.id, "nonsense answer accepted on try " + i);
      break;
    }
    var numeric = pureValue(problem.submit);
    if (numeric == null || Math.abs(numeric - 999999) > 1) {
      if (problem.check("999999")) {
        fail(type.id, "wrong value accepted on try " + i + " for " + problem.submit);
        break;
      }
    }
  }
});

var unit = gen.types.filter(function (t) { return t.id === "unit-circle"; })[0];
var sawCos = false;
for (var u = 0; u < 4000 && !sawCos; u++) {
  var cosine = unit.next();
  if (cosine.tex === "\\cos(5\\pi/4)") {
    sawCos = true;
    ["-1/sqrt2", "-1/√2", "-sqrt(2)/2", "-√2/2", "-0.7071", "-(2^(1/2))/2"].forEach(function (form) {
      if (!cosine.check(form)) fail("unit-circle", "cos(5π/4) rejected " + form + " reveal " + cosine.reveal);
    });
    if (cosine.check("1") || cosine.check("1/sqrt2")) fail("unit-circle", "cos(5π/4) accepted a wrong value");
    if (cosine.reveal !== "-√2/2") fail("unit-circle", "reveal changed: " + cosine.reveal);
  }
}
if (!sawCos) fail("unit-circle", "did not draw cos(5π/4)");

require("../courses/still-math/topicgen.js");
const topics = require("../courses/still-math/topicgen.js");
const qsrc = readFileSync(new URL("../courses/still-math/data/questions.js", import.meta.url), "utf8");
const bank = JSON.parse(qsrc.replace(/^\s*window\.STILLMATH\s*=\s*/, "").replace(/;\s*$/, ""));
if (topics.ids.length !== bank.questions.length) fail("topics", "generator count " + topics.ids.length + " != " + bank.questions.length);
bank.questions.forEach(function (q) {
  if (!topics.get(q.id)) { fail(q.id, "no generator"); return; }
  var zeros = 0;
  for (var i = 0; i < N; i++) {
    var problem;
    try { problem = topics.get(q.id)(); }
    catch (err) { fail(q.id, "threw on try " + i + ": " + err.message); break; }
    var blob = [problem.prompt, problem.show, problem.sol, problem.submit, problem.alt].join(" ");
    if (/\bNaN\b|\bundefined\b|\bInfinity\b/.test(blob)) {
      fail(q.id, "bad text on try " + i);
      break;
    }
    var messyTopic = degenerateIssues(problem.prompt + " " + problem.show);
    if (messyTopic.length) {
      fail(q.id, "degenerate question on try " + i + ": " + messyTopic[0]);
      break;
    }
    if (!problem.check(problem.submit)) { fail(q.id, "canonical rejected: " + problem.submit); break; }
    if (!problem.check(problem.alt)) { fail(q.id, "equivalent rejected: " + problem.alt + " vs " + problem.submit); break; }
    if (problem.check(problem.wrong)) { fail(q.id, "wrong value accepted"); break; }
    var flat = String(problem.submit).replace(/\s/g, "");
    if (flat === "0" || flat === "0,0") zeros++;
  }
  if (zeros > N * 0.25 && !/^g0-(10|58|59|60|61|62)$/.test(q.id)) {
    fail(q.id, "answer 0 on " + zeros + " of " + N + " draws");
  }
});
console.log("Checked " + bank.questions.length + " topic generators, " + N + " problems each.");

if (!subjects.Algebra || !subjects.Trigonometry) fail("subjects", "need Algebra and Trigonometry");

var ids = gen.types.map(function (t) { return t.id; });
["basic-algebra", "complete-square", "quad-one-easy", "quad-one-medium", "quad-two", "deg-easy", "deg-medium", "deg-hard", "unit-circle", "double-easy", "double-medium"].forEach(function (id) {
  if (ids.indexOf(id) < 0) fail("missing", id);
});

if (!counting.types || counting.types.length !== 6) fail("counting", "expected 6 counting types, found " + (counting.types ? counting.types.length : 0));
counting.types.forEach(function (type) {
  if (type.subject !== "Counting") fail(type.id, "subject should be Counting");
  for (var i = 0; i < N; i++) {
    var problem;
    try { problem = type.next(); }
    catch (err) { fail(type.id, "threw on try " + i + ": " + err.message); break; }
    if (!problem || badText(problem.tex) || badText(problem.prompt) || badText(problem.submit) || badText(problem.reveal)) {
      fail(type.id, "bad problem on try " + i);
      break;
    }
    var answer = Number(problem.submit);
    if (!Number.isInteger(answer) || answer < 1 || answer > 100000) {
      fail(type.id, "answer " + problem.submit + " is not a whole number from 1 to 100000");
      break;
    }
    if (!problem.prompt || problem.prompt.length < 24) {
      fail(type.id, "prompt is too short on try " + i);
      break;
    }
    if (!problem.check(problem.submit)) {
      fail(type.id, "correct answer rejected on try " + i + ": " + problem.submit);
      break;
    }
    if (!problem.check(answer.toFixed(4))) {
      fail(type.id, "equivalent decimal rejected on try " + i + ": " + problem.submit);
      break;
    }
    if (problem.check("zzzz") || problem.check(String(answer + 1))) {
      fail(type.id, "wrong answer accepted on try " + i);
      break;
    }
  }
});
["count-principle", "count-perm", "count-comb", "count-perm-vs-comb", "count-restrict", "count-multistep"].forEach(function (id) {
  if (!counting.types.some(function (t) { return t.id === id; })) fail("missing", id);
});
const fundamentalsSrc = readFileSync(new URL("../courses/still-math/fundamentals.js", import.meta.url), "utf8");
if (!/drill\.id\.indexOf\("count-"\) !== 0/.test(fundamentalsSrc)) {
  fail("counting", "fundamentals practice cards should hide the counting formula");
}

if (failures.length) {
  failures.forEach(function (line) { console.error("FAIL " + line); });
  process.exit(1);
}
console.log("Checked " + gen.types.length + " generators, " + N + " problems each.");
gen.types.forEach(function (t) { console.log("  " + t.subject + " · " + t.title); });
console.log("Checked " + counting.types.length + " counting generators, " + N + " problems each.");
counting.types.forEach(function (t) { console.log("  " + t.subject + " · " + t.title); });
