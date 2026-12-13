// Runs the Python grader (grader.py) inside a Pyodide instance.

import { normOut } from "./logic.mjs";

let installed = false;

export async function installGrader(pyodide, source) {
  if (installed) return;
  await pyodide.runPythonAsync(source);
  installed = true;
}

async function callGrade(pyodide, payload) {
  const arg = JSON.stringify(JSON.stringify(payload));
  const raw = await pyodide.runPythonAsync("grade_payload(" + arg + ")");
  if (typeof raw !== "string") throw new Error("The Python grader did not return JSON.");
  return JSON.parse(raw);
}

export async function runPython(pyodide, code, prelude) {
  return callGrade(pyodide, { kind: "run", code: code || "", prelude: prelude || "" });
}

export async function expectedOutput(pyodide, ex) {
  const result = await callGrade(pyodide, {
    kind: "predict-expected",
    code: ex.code || "",
    prelude: ex.prelude || ""
  });
  return result.text || "";
}

export async function gradePython(pyodide, ex, userSource) {
  if (ex.type === "predict") {
    const actual = await expectedOutput(pyodide, ex);
    const ok = normOut(userSource) === normOut(actual);
    return {
      ok: ok,
      results: [{
        label: "Your prediction",
        ok: ok,
        msg: ok ? "matches the real output" : "doesn't match the real output yet"
      }],
      stdout: "",
      error: null,
      actual: actual,
      table: null
    };
  }
  const tests = ex.tests || [];
  const grade = await callGrade(pyodide, {
    kind: "grade",
    prelude: ex.prelude || "",
    solution: ex.solution || "",
    user: userSource || "",
    calls: tests.map(function (test) { return test.call; }),
    labels: tests.map(function (test, index) {
      return "Test " + (index + 1) + ": " + (test.label || test.call);
    })
  });
  grade.actual = null;
  grade.table = null;
  return grade;
}
