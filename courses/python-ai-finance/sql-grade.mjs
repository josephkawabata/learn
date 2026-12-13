// Grades SQL exercises with sql.js (SQLite). One fresh database per query.

function ident(name) {
  if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(name)) throw new Error("Unexpected name " + name);
  return name;
}

export function formatCell(value) {
  if (value === null || value === undefined) return "NULL";
  if (typeof value === "bigint") return value.toString();
  if (typeof value === "number") {
    if (!Number.isFinite(value)) return String(value);
    return String(Math.round(value * 1e9) / 1e9);
  }
  return String(value);
}

function rowKey(row) {
  return row.map(formatCell).join("|");
}

export function runQuery(SQL, spec, sql) {
  const db = new SQL.Database();
  try {
    Object.keys(spec).forEach(function (name) {
      const table = spec[name];
      const cols = table.cols.map(ident);
      db.run("CREATE TABLE " + ident(name) + " (" + cols.join(", ") + ");");
      const stmt = db.prepare(
        "INSERT INTO " + ident(name) + " VALUES (" + cols.map(function () { return "?"; }).join(", ") + ");"
      );
      table.rows.forEach(function (row) { stmt.run(row); });
      stmt.free();
    });
    let result;
    try {
      result = db.exec(sql);
    } catch (err) {
      throw new Error(err && err.message ? err.message : String(err));
    }
    if (!result || !result.length) return { cols: [], rows: [] };
    const last = result[result.length - 1];
    return {
      cols: last.columns.slice(),
      rows: last.values.map(function (row) { return row.slice(); })
    };
  } finally {
    db.close();
  }
}

export function gradeSql(SQL, spec, ex, query) {
  let expected;
  try {
    expected = runQuery(SQL, spec, ex.solution);
  } catch (err) {
    return {
      ok: false,
      results: [],
      stdout: "",
      error: "Reference solution failed: " + (err && err.message ? err.message : String(err)),
      table: null,
      actual: null
    };
  }
  let user;
  try {
    user = runQuery(SQL, spec, query);
  } catch (err) {
    return {
      ok: false,
      results: [],
      stdout: "",
      error: err && err.message ? err.message : String(err),
      table: null,
      actual: null
    };
  }
  const ordered = /order\s+by/i.test(ex.solution);
  const results = [];
  const colsOk = user.cols.length === expected.cols.length;
  results.push({
    label: "Columns",
    ok: colsOk,
    msg: colsOk
      ? expected.cols.length + " columns"
      : "you returned " + user.cols.length + " columns; expected " + expected.cols.length
  });
  const countOk = user.rows.length === expected.rows.length;
  results.push({
    label: "Row count",
    ok: countOk,
    msg: countOk
      ? expected.rows.length + " rows"
      : "you returned " + user.rows.length + " rows; expected " + expected.rows.length
  });
  if (colsOk && countOk) {
    const got = user.rows.map(rowKey);
    const want = expected.rows.map(rowKey);
    const gotCmp = ordered ? got : got.slice().sort();
    const wantCmp = ordered ? want : want.slice().sort();
    const same = gotCmp.every(function (value, index) { return value === wantCmp[index]; });
    const sortedSame = got.slice().sort().every(function (value, index) {
      return value === want.slice().sort()[index];
    });
    const valuesOk = same || (ordered && sortedSame);
    results.push({
      label: "Values",
      ok: valuesOk,
      msg: valuesOk ? "all values match" : "some values differ from the expected result"
    });
    if (ordered) {
      results.push({
        label: "Order",
        ok: same,
        msg: same ? "rows in the right order" : "right rows, wrong order"
      });
    }
  }
  return {
    ok: results.every(function (item) { return item.ok; }),
    results: results,
    stdout: "",
    error: null,
    table: user,
    actual: null
  };
}
