/* Problem generators ported from math-practice/script.js.
   Each type returns a fresh problem. check() accepts mathematically equivalent answers. */
(function (root, factory) {
  var api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.MATHGEN = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  function randInt(lo, hi) { return lo + Math.floor(Math.random() * (hi - lo + 1)); }
  function digit() { return randInt(1, 9); }
  function signedDigit() { return digit() * (Math.random() < 0.5 ? -1 : 1); }
  function signed2to9() { return randInt(2, 9) * (Math.random() < 0.5 ? -1 : 1); }
  function finite(v) { return typeof v === "number" ? Number.isFinite(v) : v != null && v !== ""; }

  var SAMPLES = [0.21, 0.47, 0.63, 0.84, 1.13, 1.37, 1.72, 2.05, 2.41, 2.86, -0.35, -1.15];
  function isUndefWord(s) {
    return /^(undefined|dne|does\s*not\s*exist)$/i.test(String(s).trim());
  }
  function splitParts(src) {
    var parts = [], depth = 0, cur = "", s = String(src);
    for (var i = 0; i < s.length; i++) {
      var c = s[i];
      if (c === "(") depth++;
      else if (c === ")") depth = Math.max(0, depth - 1);
      else if (c === "," && depth === 0) { parts.push(cur); cur = ""; continue; }
      cur += c;
    }
    parts.push(cur);
    return parts.map(function (p) { return p.trim(); }).filter(function (p) { return p.length > 0; });
  }
  function compilePart(src) {
    if (isUndefWord(src)) return { kind: "undef" };
    return { kind: "expr", fn: MathParse.parse(src, ["x"]) };
  }
  function near(a, b, absTol) {
    if (typeof a !== "number" || typeof b !== "number") return false;
    if (!isFinite(a) || !isFinite(b)) return !isFinite(a) && !isFinite(b);
    var rel = 1e-3 * Math.max(1, Math.abs(a), Math.abs(b));
    return Math.abs(a - b) <= Math.max(rel, absTol || 0) + 1e-12;
  }
  function mostlyFinite(fn) {
    var finiteCount = 0, seen = 0;
    for (var i = 0; i < SAMPLES.length; i++) {
      var v = fn({ x: SAMPLES[i] });
      if (typeof v !== "number") return false;
      seen++;
      if (isFinite(v)) finiteCount++;
    }
    return seen > 0 && finiteCount * 2 >= seen;
  }
  function exprsClose(a, b, absTol) {
    var good = 0;
    for (var i = 0; i < SAMPLES.length; i++) {
      var av = a({ x: SAMPLES[i] }), bv = b({ x: SAMPLES[i] });
      if (typeof av !== "number" || typeof bv !== "number") return false;
      if (!isFinite(av) || !isFinite(bv)) {
        if (!isFinite(av) && !isFinite(bv)) { good++; continue; }
        return false;
      }
      if (!near(av, bv, absTol)) return false;
      good++;
    }
    return good >= 8;
  }
  function partsClose(user, expected, absTol) {
    if (user.kind === "undef" || expected.kind === "undef") {
      if (user.kind === "undef" && expected.kind === "undef") return true;
      if (user.kind === "undef" && expected.kind === "expr" && !mostlyFinite(expected.fn)) return true;
      if (expected.kind === "undef" && user.kind === "expr" && !mostlyFinite(user.fn)) return true;
      return false;
    }
    return exprsClose(user.fn, expected.fn, absTol);
  }
  function answersMatch(expected, raw, absTol) {
    var expParts = splitParts(expected).map(compilePart);
    var userParts = splitParts(raw).map(compilePart);
    if (!expParts.length || expParts.length !== userParts.length) return false;
    var used = expParts.map(function () { return false; });
    for (var i = 0; i < userParts.length; i++) {
      var found = false;
      for (var j = 0; j < expParts.length; j++) {
        if (used[j]) continue;
        if (partsClose(userParts[i], expParts[j], absTol)) { used[j] = true; found = true; break; }
      }
      if (!found) return false;
    }
    return true;
  }
  function equivCheck(answer, absTol) {
    return function (raw) {
      if (raw == null || !String(raw).trim()) return false;
      try { return answersMatch(answer, raw, absTol); }
      catch (e) { return false; }
    };
  }

  function quadTex(a, b, c) {
    var s = (a === 1 ? "" : String(a)) + "x^2";
    if (b) s += (b > 0 ? "+" : "-") + (Math.abs(b) === 1 ? "" : Math.abs(b)) + "x";
    if (c) s += (c > 0 ? "+" : "-") + Math.abs(c);
    return s + "=0";
  }

  function different(make) {
    var last = null;
    return function () {
      var problem, guard = 0;
      do { problem = make(); guard++; }
      while (problem.key === last && guard < 40);
      last = problem.key;
      return problem;
    };
  }

  var basic = different(function () {
    var d1 = digit(), d2 = digit(), plus = Math.random() < 0.5, xFirst = Math.random() < 0.5, answer, tex;
    if (xFirst) {
      if (plus) { answer = d2 - d1; tex = "x+" + d1 + "=" + d2; }
      else { answer = d2 + d1; tex = "x-" + d1 + "=" + d2; }
    } else if (plus) {
      answer = d2 - d1; tex = d1 + "+x=" + d2;
    } else {
      answer = d1 - d2; tex = d1 + "-x=" + d2;
    }
    return { key: tex, tex: tex, submit: String(answer), reveal: String(answer), check: equivCheck(String(answer)) };
  });

  var oneEasy = different(function () {
    var a = 1, b = signedDigit() * 2 * a, c = Math.pow(b / 2, 2) / a, answer = -(b / (2 * a));
    var tex = quadTex(a, b, c);
    return { key: tex, tex: tex, submit: String(answer), reveal: String(answer), check: equivCheck(String(answer)) };
  });

  var oneMedium = different(function () {
    var a = signed2to9(), b = signedDigit() * 2 * a, c = Math.pow(b / 2, 2) / a, answer = -(b / (2 * a));
    var tex = quadTex(a, b, c);
    return { key: tex, tex: tex, submit: String(answer), reveal: String(answer), check: equivCheck(String(answer)) };
  });

  var twoRoots = different(function () {
    var x1 = signedDigit(), x2 = signedDigit();
    if (x2 === x1) x2 = -x1;
    var answers = [-x1, -x2];
    var tex = quadTex(1, x1 + x2, x1 * x2);
    return {
      key: tex,
      tex: tex,
      submit: answers.join(", "),
      reveal: answers.join(", "),
      check: equivCheck(answers.join(", "))
    };
  });

  function completeSquare() {
    var b = signedDigit() * 2, c = Math.pow(b / 2, 2), d = digit(), answer;
    if (c === d) d = d === 9 ? 1 : d + 1;
    if (b < 0) {
      answer = (c - d) < 0
        ? "(x-" + Math.abs(b / 2) + ")^2 + " + Math.abs(d - c)
        : "(x-" + Math.abs(b / 2) + ")^2 - " + Math.abs(c - d);
    } else {
      answer = (c - d) < 0
        ? "(x+" + (b / 2) + ")^2 + " + Math.abs(d - c)
        : "(x+" + (b / 2) + ")^2 - " + Math.abs(c - d);
    }
    var tex = b < 0 ? "x^2-" + Math.abs(b) + "x+" + d : "x^2+" + b + "x+" + d;
    return {
      key: tex + answer,
      tex: tex,
      submit: answer,
      reveal: answer,
      check: equivCheck(answer)
    };
  }

  var degMap = {
    "30": "π/6", "45": "π/4", "60": "π/3", "90": "π/2", "120": "2π/3", "135": "3π/4",
    "150": "5π/6", "180": "π", "210": "7π/6", "225": "5π/4", "240": "4π/3", "270": "3π/2",
    "300": "5π/3", "315": "7π/4", "330": "11π/6", "360": "2π"
  };
  var degMedium = {
    "30": "π/6", "60": "π/3", "90": "π/2", "120": "2π/3", "150": "5π/6", "180": "π",
    "210": "7π/6", "240": "4π/3", "270": "3π/2", "300": "5π/3", "330": "11π/6", "360": "2π"
  };

  var degEasy = different(function () {
    var keys = Object.keys(degMap);
    var deg = keys[Math.floor(Math.random() * keys.length)];
    var answer = degMap[deg];
    return { key: deg, tex: deg + "^\\circ", prompt: "How many radians?", submit: answer, reveal: answer, check: equivCheck(answer) };
  });

  var mediumFlip = false;
  function degMed() {
    var keys = Object.keys(degMedium);
    var deg, guard = 0;
    do { deg = keys[Math.floor(Math.random() * keys.length)]; guard++; }
    while (deg === degMed.last && guard < 40);
    degMed.last = deg;
    var toRad = mediumFlip;
    mediumFlip = !mediumFlip;
    if (toRad) {
      var answer = degMedium[deg];
      return { key: "r" + deg, tex: deg + "^\\circ", prompt: "How many radians?", submit: answer, reveal: answer, check: equivCheck(answer) };
    }
    var rad = degMedium[deg];
    return { key: "d" + rad, tex: rad.replace("π", "\\pi"), prompt: "How many degrees?", submit: deg, reveal: deg, check: equivCheck(deg) };
  }

  var hardFlip = true;
  var hardLast = null;
  function degHard() {
    var toRad = hardFlip;
    hardFlip = !hardFlip;
    var value, answer, tex, prompt, guard = 0, key;
    do {
      if (toRad) {
        value = (Math.random() * (720 - 0.1) + 0.1).toFixed(1);
        answer = parseFloat((parseFloat(value) * (Math.PI / 180)).toFixed(2));
        tex = value + "^\\circ";
        prompt = "How many radians? Round to 2 decimals.";
      } else {
        var raw = Math.random() * (4 * Math.PI - 0.1) + 0.1;
        value = (Math.round(raw * 10) / 10).toFixed(1);
        answer = parseFloat((parseFloat(value) * (180 / Math.PI)).toFixed(2));
        tex = value;
        prompt = "How many degrees? Round to 2 decimals.";
      }
      key = (toRad ? "r" : "d") + value;
      guard++;
    } while (key === hardLast && guard < 40);
    hardLast = key;
    var shown = Number(answer.toFixed(2));
    return {
      key: key, tex: tex, prompt: prompt, submit: shown.toFixed(2), reveal: shown.toFixed(2),
      check: equivCheck(shown.toFixed(2), 0.01)
    };
  }

  var angles = ["0", "\\pi/6", "\\pi/4", "\\pi/3", "\\pi/2", "2\\pi/3", "3\\pi/4", "5\\pi/6", "\\pi", "7\\pi/6", "5\\pi/4", "4\\pi/3", "3\\pi/2", "5\\pi/3", "7\\pi/4", "11\\pi/6"];
  var angleKey = ["0", "π/6", "π/4", "π/3", "π/2", "2π/3", "3π/4", "5π/6", "π", "7π/6", "5π/4", "4π/3", "3π/2", "5π/3", "7π/4", "11π/6"];
  var cosV = ["1", "√3/2", "√2/2", "1/2", "0", "-1/2", "-√2/2", "-√3/2", "-1", "-√3/2", "-√2/2", "-1/2", "0", "1/2", "√2/2", "√3/2"];
  var sinV = ["0", "1/2", "√2/2", "√3/2", "1", "√3/2", "√2/2", "1/2", "0", "-1/2", "-√2/2", "-√3/2", "-1", "-√3/2", "-√2/2", "-1/2"];
  var unit = different(function () {
    var i = Math.floor(Math.random() * angles.length);
    var isCos = Math.random() < 0.5;
    var answer = isCos ? cosV[i] : sinV[i];
    var fn = isCos ? "\\cos" : "\\sin";
    var tex = fn + "(" + angles[i] + ")";
    return {
      key: (isCos ? "c" : "s") + angleKey[i],
      tex: tex,
      submit: answer,
      reveal: answer,
      check: equivCheck(answer)
    };
  });

  var easyIds = [
    { tex: "2\\sin x\\cos x", answer: "sin2x" },
    { tex: "\\cos^2 x-\\sin^2 x", answer: "cos2x" },
    { tex: "2\\cos^2 x-1", answer: "cos2x" },
    { tex: "1-2\\sin^2 x", answer: "cos2x" },
    { tex: "\\dfrac{2\\tan x}{1-\\tan^2 x}", answer: "tan2x" }
  ];
  var easyI = 0;
  function doubleEasy() {
    var item = easyIds[easyI];
    easyI = (easyI + 1) % easyIds.length;
    var answer = item.answer;
    return {
      key: item.tex, tex: item.tex + "=?", submit: answer, reveal: answer,
      check: equivCheck(answer)
    };
  }

  var medIds = [
    { tex: "\\sin 2x", answers: ["2sin(x)cos(x)"] },
    { tex: "\\cos 2x", answers: ["cos^2(x) - sin^2(x)", "2cos^2(x) - 1", "1 - 2sin^2(x)"] },
    { tex: "\\tan 2x", answers: ["2tan(x) / (1 - tan^2(x))"] }
  ];
  var medI = 0;
  function doubleMed() {
    var item = medIds[medI];
    medI = (medI + 1) % medIds.length;
    var answers = item.answers.slice();
    return {
      key: item.tex, tex: item.tex + "=?", submit: answers[0], reveal: answers[0],
      check: equivCheck(answers[0])
    };
  }

  function wrap(id, subject, title, help, next) {
    return { id: id, subject: subject, title: title, help: help, next: next };
  }

  var types = [
    wrap("basic-algebra", "Algebra", "Basic algebra", "Enter the value of x.", basic),
    wrap("complete-square", "Algebra", "Complete the square", "Answer in the form (x+_)² + _ . Use ^2 for the square.", completeSquare),
    wrap("quad-one-easy", "Algebra", "Factor quadratics: 1 root, easy", "Leading coefficient is 1. Enter the one value of x.", oneEasy),
    wrap("quad-one-medium", "Algebra", "Factor quadratics: 1 root, medium", "The leading coefficient is not 1. Enter the one value of x.", oneMedium),
    wrap("quad-two", "Algebra", "Factor quadratics: 2 roots", "Enter both values of x, separated by a comma.", twoRoots),
    wrap("deg-easy", "Trigonometry", "Degrees to radians", "Type pi for π. Example: pi/6.", degEasy),
    wrap("deg-medium", "Trigonometry", "Degrees and radians", "Both directions. Type pi for π.", degMed),
    wrap("deg-hard", "Trigonometry", "Degrees and radians, decimals", "Round to 2 decimal places.", degHard),
    wrap("unit-circle", "Trigonometry", "Unit circle", "A whole number or a fraction. Type sqrt for √.", unit),
    wrap("double-easy", "Trigonometry", "Double-angle identities", "Name the identity. Example: sin2x.", doubleEasy),
    wrap("double-medium", "Trigonometry", "Double-angle identities, other way", "Write an identity. ^2 is a square. Parentheses are optional.", doubleMed)
  ];

  return {
    types: types,
    finite: finite,
    equivCheck: equivCheck
  };
});
