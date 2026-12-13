"""Hidden-test grader that runs inside Pyodide (real CPython).

The browser worker and tools/check_python_course.mjs both load this file.
grade_payload takes one JSON string and returns one JSON string.
"""
import io
import json
import sys


def _err(exc):
    if isinstance(exc, SyntaxError) and exc.lineno:
        return "SyntaxError: %s (line %s)" % (exc.msg, exc.lineno)
    return "%s: %s" % (type(exc).__name__, exc)


def _approx(a, b, tol=1e-6):
    if isinstance(a, bool) or isinstance(b, bool):
        return isinstance(a, bool) and isinstance(b, bool) and a == b
    if isinstance(a, (int, float)) and isinstance(b, (int, float)):
        return abs(float(a) - float(b)) <= tol * max(1.0, abs(float(b)))
    if isinstance(a, (list, tuple)) and isinstance(b, (list, tuple)):
        return len(a) == len(b) and all(_approx(x, y, tol) for x, y in zip(a, b))
    if isinstance(a, dict) and isinstance(b, dict):
        if set(a) != set(b):
            return False
        return all(_approx(a[k], b[k], tol) for k in a)
    return a == b


def _short(value):
    text = repr(value)
    if len(text) > 160:
        return text[:157] + "…"
    return text


def _run(prelude, code):
    ns = {"__name__": "__main__"}
    buf = io.StringIO()
    old = sys.stdout
    sys.stdout = buf
    err = None
    try:
        if prelude:
            exec(compile(prelude, "<prelude>", "exec"), ns, ns)
        if code:
            exec(compile(code, "<your code>", "exec"), ns, ns)
    except Exception as exc:
        err = _err(exc)
    finally:
        sys.stdout = old
    return ns, buf.getvalue(), err


def _grade(prelude, solution, user, calls, labels):
    if not calls:
        return {"ok": False, "results": [], "stdout": "", "error": "This exercise has no tests."}
    ref_ns, _, ref_err = _run(prelude, solution)
    if ref_err:
        return {
            "ok": False,
            "results": [],
            "stdout": "",
            "error": "Reference solution failed: " + ref_err,
        }
    user_ns, stdout, user_err = _run(prelude, user)
    if user_err:
        return {"ok": False, "results": [], "stdout": stdout, "error": user_err}
    results = []
    for i, call in enumerate(calls):
        label = labels[i] if i < len(labels) else ("Test %d" % (i + 1))
        try:
            expected = eval(call, ref_ns, ref_ns)
        except Exception as exc:
            return {
                "ok": False,
                "results": [],
                "stdout": stdout,
                "error": "Reference test failed: " + _err(exc),
            }
        try:
            got = eval(call, user_ns, user_ns)
        except Exception as exc:
            results.append({"label": label, "ok": False, "msg": _err(exc)})
            continue
        ok = _approx(got, expected)
        if ok:
            results.append({"label": label, "ok": True, "msg": "returned " + _short(got)})
        else:
            results.append({
                "label": label,
                "ok": False,
                "msg": "returned " + _short(got) + ", expected " + _short(expected),
            })
    return {
        "ok": bool(results) and all(item["ok"] for item in results),
        "results": results,
        "stdout": stdout,
        "error": None,
    }


def _predict_text(prelude, code):
    _, stdout, err = _run(prelude, code)
    if not err:
        return stdout
    if stdout and not stdout.endswith("\n"):
        stdout += "\n"
    return stdout + err


def grade_payload(payload):
    data = json.loads(payload)
    kind = data.get("kind")
    if kind == "run":
        _, stdout, err = _run(data.get("prelude") or "", data.get("code") or "")
        return json.dumps({"stdout": stdout, "error": err})
    if kind == "predict-expected":
        return json.dumps({
            "text": _predict_text(data.get("prelude") or "", data.get("code") or "")
        })
    if kind == "grade":
        user = data.get("user") or ""
        if "___" in user:
            return json.dumps({
                "ok": False,
                "results": [],
                "stdout": "",
                "error": "Fill in every blank first.",
            })
        return json.dumps(_grade(
            data.get("prelude") or "",
            data.get("solution") or "",
            user,
            data.get("calls") or [],
            data.get("labels") or [],
        ))
    return json.dumps({"ok": False, "results": [], "stdout": "", "error": "Unknown grader request."})
