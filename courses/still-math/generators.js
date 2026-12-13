/* Problem generators ported from math-practice/script.js.
   Each type returns a fresh problem. check() is true for the same answers the original accepts. */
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

  function quadTex(a, b, c) {
    var s = (a === 1 ? "" : String(a)) + "x^2";
    if (b) s += (b > 0 ? "+" : "-") + Math.abs(b) + "x";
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

  function numCheck(answer) {
    return function (raw) {
      var user = parseFloat(String(raw).trim());
      return user === answer;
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
    return { key: tex, tex: tex, submit: String(answer), reveal: String(answer), check: function (raw) { return parseInt(String(raw).trim(), 10) === answer; } };
  });

  var oneEasy = different(function () {
    var a = 1, b = signedDigit() * 2 * a, c = Math.pow(b / 2, 2) / a, answer = -(b / (2 * a));
    var tex = quadTex(a, b, c);
    return { key: tex, tex: tex, submit: String(answer), reveal: String(answer), check: numCheck(answer) };
  });

  var oneMedium = different(function () {
    var a = signed2to9(), b = signedDigit() * 2 * a, c = Math.pow(b / 2, 2) / a, answer = -(b / (2 * a));
    var tex = quadTex(a, b, c);
    return { key: tex, tex: tex, submit: String(answer), reveal: String(answer), check: numCheck(answer) };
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
      check: function (raw) {
        var user = String(raw).split(",").map(function (n) { return parseFloat(n.trim()); });
        return user.length === 2 && user.indexOf(answers[0]) >= 0 && user.indexOf(answers[1]) >= 0;
      }
    };
  });

  function completeSquare() {
    var b = signedDigit() * 2, c = Math.pow(b / 2, 2), d = digit(), answer;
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
      check: function (raw) {
        var user = String(raw).trim().replace(/²/g, "^2").replace(/\s+/g, "");
        return user === answer.replace(/\s+/g, "");
      }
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

  function stdPi(s) { return String(s).trim().toLowerCase().replace(/\s+/g, "").replace(/π/g, "pi"); }
  function equivFrac(user, correct) {
    if (user.indexOf("/") < 0 || correct.indexOf("/") < 0) return false;
    var u = user.split("/"), c = correct.split("/");
    var un = parseFloat(u[0]), ud = parseFloat(u[1]), cn = parseFloat(c[0]), cd = parseFloat(c[1]);
    return un * cd === cn * ud;
  }
  function acceptsRadian(answer) {
    return function (raw) {
      var user = stdPi(raw), correct = stdPi(answer);
      return user === correct || equivFrac(user, correct);
    };
  }

  var degEasy = different(function () {
    var keys = Object.keys(degMap);
    var deg = keys[Math.floor(Math.random() * keys.length)];
    var answer = degMap[deg];
    return { key: deg, tex: deg + "^\\circ", prompt: "How many radians?", submit: answer, reveal: answer, check: acceptsRadian(answer) };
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
      return { key: "r" + deg, tex: deg + "^\\circ", prompt: "How many radians?", submit: answer, reveal: answer, check: acceptsRadian(answer) };
    }
    var rad = degMedium[deg];
    return { key: "d" + rad, tex: rad.replace("π", "\\pi"), prompt: "How many degrees?", submit: deg, reveal: deg, check: function (raw) { return String(raw).trim() === deg; } };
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
      check: function (raw) {
        var user = parseFloat(String(raw).trim());
        return Math.abs(user - shown) < 0.01;
      }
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
      check: function (raw) { return String(raw).trim().replace(/sqrt/gi, "√") === answer; }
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
      check: function (raw) {
        var user = String(raw).replace(/\s+/g, "").replace(/\((.*?)\)/g, "$1");
        return user === answer;
      }
    };
  }

  var medIds = [
    { tex: "\\sin 2x", answers: ["2sin(x)cos(x)"] },
    { tex: "\\cos 2x", answers: ["cos^2(x) - sin^2(x)", "2cos^2(x) - 1", "1 - 2sin^2(x)"] },
    { tex: "\\tan 2x", answers: ["2tan(x) / (1 - tan^2(x))"] }
  ];
  var medI = 0;
  function normMed(answer) {
    return String(answer).replace(/\s+/g, "").replace(/²/g, "^2").replace(/\((.*?)\)/g, "$1").replace(/(\d)\(/g, "$1*(").replace(/\^2/g, "²").replace(/\/+/g, "/").replace(/([+\-*/])\1+/g, "$1").toLowerCase();
  }
  function doubleMed() {
    var item = medIds[medI];
    medI = (medI + 1) % medIds.length;
    var answers = item.answers.slice();
    return {
      key: item.tex, tex: item.tex + "=?", submit: answers[0], reveal: answers[0],
      check: function (raw) {
        var user = normMed(raw);
        return answers.some(function (a) { return normMed(a) === user; });
      }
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
    finite: finite
  };
});
