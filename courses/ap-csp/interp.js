/* AP CSP exam-reference pseudocode. Text form only. No eval of raw source. */
(function (root, factory) {
  var api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.APINTERP = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  var DIRS = ["north", "east", "south", "west"];
  var DELTA = { north: [-1, 0], east: [0, 1], south: [1, 0], west: [0, -1] };

  function tokenize(src) {
    var s = String(src).replace(/<-/g, "\u2190").replace(/!=/g, "\u2260").replace(/>=/g, "\u2265").replace(/<=/g, "\u2264");
    var out = [], i = 0;
    while (i < s.length) {
      var c = s[i];
      if (c === " " || c === "\t" || c === "\r") { i++; continue; }
      if (c === "\n") { out.push({ t: "nl" }); i++; continue; }
      if (c === "/" && s[i + 1] === "/") { while (i < s.length && s[i] !== "\n") i++; continue; }
      if (c === '"' || c === "'") {
        var q = c, j = i + 1, str = "";
        while (j < s.length && s[j] !== q) { str += s[j]; j++; }
        out.push({ t: "str", v: str });
        i = j + 1;
        continue;
      }
      if (/[0-9]/.test(c)) {
        var n = "";
        while (i < s.length && /[0-9.]/.test(s[i])) { n += s[i]; i++; }
        out.push({ t: "num", v: n.indexOf(".") >= 0 ? parseFloat(n) : parseInt(n, 10) });
        continue;
      }
      if (/[A-Za-z_]/.test(c)) {
        var id = "";
        while (i < s.length && /[A-Za-z0-9_]/.test(s[i])) { id += s[i]; i++; }
        out.push({ t: "id", v: id });
        continue;
      }
      if (c === "\u2190") { out.push({ t: "op", v: "\u2190" }); i++; continue; }
      if ("(){}[],:+-*/=<>".indexOf(c) >= 0 || "\u2260\u2264\u2265".indexOf(c) >= 0) {
        out.push({ t: "op", v: c });
        i++;
        continue;
      }
      throw new Error("Unexpected character " + c);
    }
    return out.filter(function (tk) { return tk.t !== "nl"; });
  }

  function parse(tokens) {
    var p = 0;
    function peek() { return tokens[p]; }
    function eat(v) {
      var tk = peek();
      if (!tk) return null;
      if (v && tk.v !== v && tk.t !== v) return null;
      p++;
      return tk;
    }
    function expect(v) {
      var tk = eat(v);
      if (!tk) throw new Error("Expected " + v);
      return tk;
    }
    function block() {
      expect("{");
      var body = [];
      while (peek() && peek().v !== "}") body.push(stmt());
      expect("}");
      return body;
    }
    function stmt() {
      var tk = peek();
      if (!tk) throw new Error("Unexpected end");
      if (tk.v === "IF") {
        eat(); expect("("); var cond = expr(); expect(")");
        var thenB = block();
        var elseB = null;
        if (peek() && peek().v === "ELSE") { eat(); elseB = block(); }
        return { k: "if", cond: cond, then: thenB, else: elseB };
      }
      if (tk.v === "REPEAT") {
        eat();
        if (peek() && peek().v === "UNTIL") {
          eat(); expect("("); var until = expr(); expect(")");
          return { k: "until", cond: until, body: block() };
        }
        var times = expr();
        if (!(peek() && peek().v === "TIMES")) throw new Error("Expected TIMES");
        eat();
        return { k: "repeat", times: times, body: block() };
      }
      if (tk.v === "FOR") {
        eat(); expect("EACH");
        var name = expect("id").v;
        expect("IN");
        var list = expr();
        return { k: "each", name: name, list: list, body: block() };
      }
      if (tk.v === "PROCEDURE") {
        eat();
        var pname = expect("id").v;
        expect("(");
        var params = [];
        if (!(peek() && peek().v === ")")) {
          params.push(expect("id").v);
          while (peek() && peek().v === ",") { eat(); params.push(expect("id").v); }
        }
        expect(")");
        return { k: "proc", name: pname, params: params, body: block() };
      }
      if (tk.v === "RETURN") {
        eat(); expect("("); var rv = expr(); expect(")");
        return { k: "return", value: rv };
      }
      if (tk.v === "DISPLAY") {
        eat(); expect("("); var dv = expr(); expect(")");
        return { k: "display", value: dv };
      }
      if (tk.t === "id" && tokens[p + 1] && tokens[p + 1].v === "\u2190") {
        var target = eat().v;
        eat();
        return { k: "assign", name: target, value: expr() };
      }
      return { k: "expr", value: expr() };
    }
    function expr() { return orExpr(); }
    function orExpr() {
      var left = andExpr();
      while (peek() && peek().v === "OR") { eat(); var r = andExpr(); left = { k: "or", a: left, b: r }; }
      return left;
    }
    function andExpr() {
      var left = notExpr();
      while (peek() && peek().v === "AND") { eat(); var r = notExpr(); left = { k: "and", a: left, b: r }; }
      return left;
    }
    function notExpr() {
      if (peek() && peek().v === "NOT") { eat(); return { k: "not", a: notExpr() }; }
      return cmpExpr();
    }
    function cmpExpr() {
      var left = addExpr();
      var ops = { "=": 1, "\u2260": 1, ">": 1, "<": 1, "\u2265": 1, "\u2264": 1 };
      if (peek() && ops[peek().v]) { var op = eat().v; return { k: "cmp", op: op, a: left, b: addExpr() }; }
      return left;
    }
    function addExpr() {
      var left = mulExpr();
      while (peek() && (peek().v === "+" || peek().v === "-")) {
        var op = eat().v; left = { k: "bin", op: op, a: left, b: mulExpr() };
      }
      return left;
    }
    function mulExpr() {
      var left = unary();
      while (peek() && (peek().v === "*" || peek().v === "/" || peek().v === "MOD")) {
        var op = eat().v; left = { k: "bin", op: op, a: left, b: unary() };
      }
      return left;
    }
    function unary() {
      if (peek() && peek().v === "-") { eat(); return { k: "neg", a: unary() }; }
      return atom();
    }
    function atom() {
      var tk = peek();
      if (!tk) throw new Error("Expected expression");
      if (tk.t === "num") { eat(); return { k: "num", v: tk.v }; }
      if (tk.t === "str") { eat(); return { k: "str", v: tk.v }; }
      if (tk.v === "(") { eat(); var inner = expr(); expect(")"); return inner; }
      if (tk.v === "[") {
        eat();
        var items = [];
        if (!(peek() && peek().v === "]")) {
          items.push(expr());
          while (peek() && peek().v === ",") { eat(); items.push(expr()); }
        }
        expect("]");
        return { k: "list", items: items };
      }
      if (tk.t === "id") {
        var name = eat().v;
        if (name === "true" || name === "false") return { k: "bool", v: name === "true" };
        if (peek() && peek().v === "(") {
          eat();
          var args = [];
          if (!(peek() && peek().v === ")")) {
            args.push(expr());
            while (peek() && peek().v === ",") { eat(); args.push(expr()); }
          }
          expect(")");
          return { k: "call", name: name, args: args };
        }
        if (name === "forward" || name === "left" || name === "right" || name === "backward") {
          return { k: "str", v: name };
        }
        if (peek() && peek().v === "[") {
          eat(); var ix = expr(); expect("]");
          return { k: "index", name: name, index: ix };
        }
        return { k: "var", name: name };
      }
      throw new Error("Bad expression at " + tk.v);
    }
    var program = [];
    while (p < tokens.length) program.push(stmt());
    return program;
  }

  function truthy(v) { return v === true; }
  function formatVal(v) {
    if (v && v.__list) return "[" + v.items.map(formatVal).join(", ") + "]";
    if (v === true) return "true";
    if (v === false) return "false";
    if (v === null || v === undefined) return "";
    return String(v);
  }

  function run(source, options) {
    options = options || {};
    var inputs = (options.inputs || []).slice();
    var rng = options.random || function (a, b) { return a + Math.floor(Math.random() * (b - a + 1)); };
    var output = [];
    var steps = 0;
    var limit = options.limit || 8000;
    var error = null;
    var returned = { set: false, value: null };
    var globals = {};
    var procs = {};
    var frames = [];
    var robot = {
      r: options.robot ? options.robot.r : 0,
      c: options.robot ? options.robot.c : 0,
      dir: options.robot && options.robot.dir ? options.robot.dir : "east",
      grid: options.grid || [[".", ".", "."], [".", ".", "."], [".", ".", "."]]
    };

    function envGet(name) {
      for (var i = frames.length - 1; i >= 0; i--) if (name in frames[i]) return frames[i][name];
      if (name in globals) return globals[name];
      throw new Error("Unknown variable " + name);
    }
    function envSet(name, value) {
      var stored = copyVal(value);
      for (var i = frames.length - 1; i >= 0; i--) {
        if (name in frames[i]) { frames[i][name] = stored; return; }
      }
      globals[name] = stored;
    }
    function tick() {
      steps++;
      if (steps > limit) throw new Error("Step limit exceeded");
    }
    function asList(v, what) {
      if (!v || !v.__list) throw new Error(what + " needs a list");
      return v.items;
    }
    function copyVal(v) {
      if (v && v.__list) return { __list: true, items: v.items.map(copyVal) };
      return v;
    }
    function evalExpr(node) {
      tick();
      if (node.k === "num" || node.k === "str" || node.k === "bool") return node.v;
      if (node.k === "var") return envGet(node.name);
      if (node.k === "neg") return -evalExpr(node.a);
      if (node.k === "not") return !truthy(evalExpr(node.a));
      if (node.k === "and") return truthy(evalExpr(node.a)) && truthy(evalExpr(node.b));
      if (node.k === "or") return truthy(evalExpr(node.a)) || truthy(evalExpr(node.b));
      if (node.k === "list") return { __list: true, items: node.items.map(evalExpr) };
      if (node.k === "index") {
        var list = asList(envGet(node.name), node.name);
        var ix = evalExpr(node.index);
        if (ix < 1 || ix > list.length) throw new Error("Index out of range");
        return copyVal(list[ix - 1]);
      }
      if (node.k === "bin") {
        var a = evalExpr(node.a), b = evalExpr(node.b);
        if (node.op === "+") return (typeof a === "string" || typeof b === "string") ? String(a) + String(b) : a + b;
        if (node.op === "-") return a - b;
        if (node.op === "*") return a * b;
        if (node.op === "/") return a / b;
        if (node.op === "MOD") {
          if (!(a >= 0) || !(b > 0) || a !== Math.floor(a) || b !== Math.floor(b)) throw new Error("MOD needs a >= 0 and b > 0");
          return a % b;
        }
      }
      if (node.k === "cmp") {
        var ca = evalExpr(node.a), cb = evalExpr(node.b);
        if (node.op === "=") return ca === cb;
        if (node.op === "\u2260") return ca !== cb;
        if (node.op === ">") return ca > cb;
        if (node.op === "<") return ca < cb;
        if (node.op === "\u2265") return ca >= cb;
        if (node.op === "\u2264") return ca <= cb;
      }
      if (node.k === "call") return callFn(node.name, node.args.map(evalExpr));
      throw new Error("Cannot evaluate");
    }
    function facing(turn) {
      var i = DIRS.indexOf(robot.dir);
      if (turn === "left") return DIRS[(i + 3) % 4];
      if (turn === "right") return DIRS[(i + 1) % 4];
      if (turn === "backward") return DIRS[(i + 2) % 4];
      return robot.dir;
    }
    function open(dirName) {
      var d = DELTA[dirName];
      var nr = robot.r + d[0], nc = robot.c + d[1];
      var grid = robot.grid;
      if (nr < 0 || nc < 0 || nr >= grid.length || nc >= grid[0].length) return false;
      return grid[nr][nc] !== "#";
    }
    function callFn(name, args) {
      if (name === "INPUT") {
        if (!inputs.length) throw new Error("No input left");
        return inputs.shift();
      }
      if (name === "RANDOM") return rng(args[0], args[1]);
      if (name === "LENGTH") return asList(args[0], "LENGTH").length;
      if (name === "APPEND") { asList(args[0], "APPEND").push(copyVal(args[1])); return null; }
      if (name === "INSERT") {
        var ins = asList(args[0], "INSERT");
        var at = args[1];
        if (at < 1 || at > ins.length + 1) throw new Error("Index out of range");
        ins.splice(at - 1, 0, copyVal(args[2]));
        return null;
      }
      if (name === "REMOVE") {
        var rem = asList(args[0], "REMOVE");
        var ri = args[1];
        if (ri < 1 || ri > rem.length) throw new Error("Index out of range");
        rem.splice(ri - 1, 1);
        return null;
      }
      if (name === "MOVE_FORWARD") {
        var dlt = DELTA[robot.dir];
        if (!open(robot.dir)) throw new Error("Robot cannot move forward");
        robot.r += dlt[0]; robot.c += dlt[1];
        return null;
      }
      if (name === "ROTATE_LEFT") { robot.dir = facing("left"); return null; }
      if (name === "ROTATE_RIGHT") { robot.dir = facing("right"); return null; }
      if (name === "CAN_MOVE") {
        var which = String(args[0] || "forward");
        return open(facing(which === "forward" ? "forward" : which));
      }
      if (procs[name]) {
        var proc = procs[name];
        var frame = {};
        proc.params.forEach(function (param, i) { frame[param] = copyVal(args[i]); });
        frames.push(frame);
        var mark = { set: false, value: null };
        var prev = returned;
        returned = mark;
        execList(proc.body);
        returned = prev;
        frames.pop();
        return mark.value;
      }
      throw new Error("Unknown procedure " + name);
    }
    function execList(list) {
      for (var i = 0; i < list.length; i++) {
        if (returned.set) return;
        exec(list[i]);
      }
    }
    function exec(st) {
      tick();
      if (returned.set) return;
      if (st.k === "assign") { envSet(st.name, evalExpr(st.value)); return; }
      if (st.k === "display") { output.push(evalExpr(st.value)); return; }
      if (st.k === "expr") { evalExpr(st.value); return; }
      if (st.k === "return") { returned.set = true; returned.value = evalExpr(st.value); return; }
      if (st.k === "if") { execList(truthy(evalExpr(st.cond)) ? st.then : (st.else || [])); return; }
      if (st.k === "repeat") {
        var n = evalExpr(st.times);
        for (var r = 0; r < n; r++) execList(st.body);
        return;
      }
      if (st.k === "until") {
        var guard = 0;
        while (!truthy(evalExpr(st.cond))) {
          if (++guard > limit) throw new Error("Step limit exceeded");
          execList(st.body);
        }
        return;
      }
      if (st.k === "each") {
        var items = asList(evalExpr(st.list), "FOR EACH").slice();
        items.forEach(function (item) { envSet(st.name, copyVal(item)); execList(st.body); });
        return;
      }
      if (st.k === "proc") { procs[st.name] = st; return; }
      throw new Error("Unknown statement");
    }

    try {
      var program = parse(tokenize(source));
      execList(program);
    } catch (err) {
      error = err.message || String(err);
    }
    return {
      output: output,
      text: output.map(formatVal).join(" "),
      error: error,
      robot: { r: robot.r, c: robot.c, dir: robot.dir },
      globals: globals
    };
  }

  return { run: run, tokenize: tokenize };
});
