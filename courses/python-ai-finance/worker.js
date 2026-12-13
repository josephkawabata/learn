/* Loads vendored Pyodide and sql.js, then grades and runs student code off the main thread. */
importScripts("vendor/sqljs/sql-wasm.js", "vendor/pyodide/pyodide.js");

let pyodide = null;
let SQL = null;
let DB = null;
let gradePython = null;
let runPython = null;
let expectedOutput = null;
let gradeSql = null;
let runQuery = null;
let initPromise = null;
const queue = [];
let pumping = false;

function init() {
  if (!initPromise) initPromise = doInit();
  return initPromise;
}

async function doInit() {
  const root = new URL("./", self.location.href);
  try {
    self.postMessage({ status: "loading", message: "Loading SQL…" });
    const wasm = await (await fetch(new URL("vendor/sqljs/sql-wasm.wasm", root))).arrayBuffer();
    SQL = await initSqlJs({ wasmBinary: wasm });
    self.postMessage({ status: "sql", message: "SQL is ready. Python is still loading…" });
  } catch (err) {
    self.postMessage({ status: "error", message: "SQL couldn't load. " + (err && err.message ? err.message : err) });
  }
  try {
    self.postMessage({ status: "loading", message: "Loading Python…" });
    const indexURL = new URL("vendor/pyodide/", root).href;
    pyodide = await loadPyodide({ indexURL: indexURL });
    const grader = await import(new URL("py-grade.mjs", root).href);
    const source = await (await fetch(new URL("grader.py", root))).text();
    await grader.installGrader(pyodide, source);
    gradePython = grader.gradePython;
    runPython = grader.runPython;
    expectedOutput = grader.expectedOutput;
    self.postMessage({ status: "python", message: "Python is ready." });
  } catch (err) {
    self.postMessage({ status: "error", message: "Python couldn't load. " + (err && err.message ? err.message : err) });
  }
  const sqlMod = await import(new URL("sql-grade.mjs", root).href);
  const data = await import(new URL("course-data.mjs", root).href);
  gradeSql = sqlMod.gradeSql;
  runQuery = sqlMod.runQuery;
  DB = data.DB;
  self.postMessage({
    status: "ready",
    message: pyodide && SQL
      ? "Python and SQL are ready. They run in this browser."
      : "Part of the engine did not load. You can still read the lessons."
  });
}

async function dispatch(msg) {
  if (msg.op === "run") {
    if (msg.lang === "sql") {
      if (!SQL) throw new Error("SQL is not loaded yet.");
      try {
        return { stdout: "", error: null, table: runQuery(SQL, DB, msg.code) };
      } catch (err) {
        return { stdout: "", error: err.message || String(err), table: null };
      }
    }
    if (!pyodide) throw new Error("Python is not loaded yet.");
    return runPython(pyodide, msg.code, msg.prelude || "");
  }
  if (msg.op === "expected") {
    if (!pyodide) throw new Error("Python is not loaded yet.");
    return { text: await expectedOutput(pyodide, msg.ex) };
  }
  if (msg.op === "grade") {
    if (msg.ex.type === "sql") {
      if (!SQL) throw new Error("SQL is not loaded yet.");
      return gradeSql(SQL, DB, msg.ex, msg.source || "");
    }
    if (!pyodide) throw new Error("Python is not loaded yet.");
    return gradePython(pyodide, msg.ex, msg.source || "");
  }
  throw new Error("Unknown request.");
}

async function pump() {
  if (pumping) return;
  pumping = true;
  try {
    await init();
    while (queue.length) {
      const msg = queue.shift();
      try {
        const result = await dispatch(msg);
        self.postMessage({ id: msg.id, ok: true, result: result });
      } catch (err) {
        self.postMessage({ id: msg.id, ok: false, error: err && err.message ? err.message : String(err) });
      }
    }
  } finally {
    pumping = false;
    if (queue.length) pump();
  }
}

self.onmessage = function (event) {
  queue.push(event.data);
  pump();
};

init();
