# AI University

Joseph Kawabata's personal learning site. Courses, notes, and practice for the math, statistics, and code behind quantitative work.

The site is static HTML, CSS, and JavaScript. GitHub Pages serves it with no build step and no server. Paths are relative, so it works at a project URL such as `https://josephkawabata.github.io/learn/`.

```
index.html                  home page (renders data/courses.js)
data/courses.js             the catalog: courses and practice cards
assets/                     shared styles, theme, fonts, favicon
courses/math-fundamentals/  Math Fundamentals: algebra, functions, trigonometry, series, and counting drills
courses/still-math/         Math practice (URL kept; /courses/math/ redirects here)
courses/python-ai-finance/  Python for AI & Finance, including SQL
courses/ap-csp/              AP Computer Science Principles exam prep
math-practice/              the original Math Practice site, kept but not listed on the home page
tools/                      question generators and the course checker
```

To run it locally:

```
python3 -m http.server
```

Then open `http://localhost:8000/`. Python 3.11 or newer serves `.wasm` as `application/wasm`, which the Python course needs. Old university links such as `#/q/g1-1` and `#/g3` on the home page redirect to `courses/still-math/`. High-school links such as `#/q/g0-1` and `#/g0` redirect to `courses/math-fundamentals/`. `/courses/math/` redirects to Math.

## Catalog

The home page lists eight things:

| | Where |
| --- | --- |
| Math Fundamentals | `courses/math-fundamentals/` |
| Math | `courses/still-math/` |
| 345 and 366 prep | [exercises/#/econ345](https://josephkawabata.github.io/exercises/#/econ345) |
| Diffy Qs | [exercises/#/diffyqs](https://josephkawabata.github.io/exercises/#/diffyqs) |
| Python for AI & Finance | `courses/python-ai-finance/` |
| AP Computer Science Principles | `courses/ap-csp/` |
| Arithmetic and algebra drills | [dummy](https://josephkawabata.github.io/dummy/) |
| Chess Memory Game | [chess positions](https://josephkawabata.github.io/chess_positions/) |

Math Fundamentals, Math, Python for AI & Finance, and AP Computer Science Principles share `assets/site.css` and a header that links back to AI University. The AP course keeps its own progress in `localStorage` under `aiu.ap-csp.v1`. Math Fundamentals uses the Math course scripts, plus `courses/still-math/fundamentals.js` for its four-unit home page and unified practice cards. The original Math Practice site remains at `math-practice/` for old bookmarks and is not on the home page. The theme follows the system light or dark setting, and the header button stores a choice in `localStorage` under `aiu.theme`.

## Add a course

Edit `data/courses.js`. The home page renders `courses` as large cards and `practice` as smaller ones. Add an object:

```js
{
  id: "short-id",
  title: "Course title",
  description: "One sentence a visitor can scan.",
  tags: ["Subject"],
  size: "12 lessons",
  href: "courses/short-id/",   // or an https:// URL
  external: false,             // true when href leaves this site
  progress: {                  // omit if this page cannot read progress
    kind: "pyfinance",         // "stillmath" or "pyfinance"
    key: "aiu.short-id.v1",
    total: 12,
    unit: "exercises"
  }
}
```

For a course that lives in this repository:

1. Create `courses/short-id/index.html`.
2. Link `../../assets/site.css`, `../../assets/theme.js`, and `../../assets/favicon.svg`.
3. Put a header link to `../../` labeled AI University.
4. Keep every asset path relative.

Progress kinds the home page already understands:

- `stillmath`: the value is an object of question id to `{ s }`, where `s` is `solved`, `tried`, or `revealed`. The card counts `solved`. Math must keep the key `stillmath.progress.v1` so existing progress survives.
- `pyfinance`: the value is `{ done: { [exerciseId]: { clean, xp } }, resume: { lessonId, exIdx } }`. The card counts keys in `done` and continues at `resume`.

To teach the home page a new shape, extend `readProgress` in `assets/home.js`.

## Math

Practice for the durable core of a financial mathematics and economics degree. Eleven university skill groups, 104 questions. Math Fundamentals has 89 drills in five units: Algebra, Functions, Trigonometry, Series, and Counting. Every drill is endless practice. No hints. The answer stays hidden until you press **Show answer**. Both courses save question progress in this browser under `stillmath.progress.v1`. Drill tallies use `stillmath.generator.v1`, and the unit-circle diagram uses `stillmath.unitcircle.v1`.

### How answers are entered

- **Number:** a number, a fraction such as `3/4`, or an expression such as `e^2` or `sqrt(2)`. Questions that say "to 3 decimals" accept a difference of up to one unit in the last place.
- **Expression:** a formula such as `x + 2x ln(x)`. Use `^` for powers, `*` or a plain product such as `2x` for multiplication, `ln()` or `log()` for the natural log, and `exp()` for e^x. Equal forms are accepted.
- **Matrix or vector:** one box per entry.
- **Multiple choice:** pick one option.

### Files

```
courses/still-math/index.html
courses/still-math/style.css
courses/still-math/app.js
courses/still-math/mathparse.js
courses/still-math/data/questions.js
courses/still-math/vendor/          KaTeX
```

Math is rendered with [KaTeX](https://katex.org/), copied into `courses/still-math/vendor/` (MIT, see `vendor/KATEX-LICENSE`).

### Editing the questions

Questions live in `tools/q0.py` (high school), `tools/q1_4.py`, `tools/q5_8.py`, and `tools/q9_11.py`. Every answer is computed with sympy, numpy, or scipy. To rebuild the question bank:

```
pip install sympy numpy scipy
python3 tools/build.py
```

That writes `courses/still-math/data/questions.js`. If the question count changes, update the Math `size` and `progress.total` in `data/courses.js`. `node tools/check_python_course.mjs` checks that those numbers match the file.

## Python for AI & Finance

Four lessons and 25 exercises: simple returns and drawdowns, z-score anomaly detection, linear regression and beta, and SQL on a trade blotter. Exercise types are predict-the-output, fill-in-the-blank, Parsons puzzles, fix-the-bug, and write-the-code. Each exercise has three hints. Progress, XP, streaks, mastery, and spaced review are stored in `localStorage` under `aiu.python-ai-finance.v1`.

Python runs with [Pyodide](https://pyodide.org/) 0.27.8 (CPython in WebAssembly). SQL runs with [sql.js](https://github.com/sql-js/sql.js) 1.13.0 (SQLite in WebAssembly). Both are vendored, so the course does not fetch them from a CDN:

```
courses/python-ai-finance/vendor/pyodide/   about 14 MB (wasm, stdlib, loader)
courses/python-ai-finance/vendor/sqljs/     about 700 KB
```

NumPy and pandas are not included. The standard library is. Licenses are noted in `courses/python-ai-finance/vendor/NOTICE.txt` and `vendor/sqljs/LICENSE`. Pyodide is MPL-2.0. sql.js is MIT.

Lesson text, exercises, hints, solutions, and the sample tables live in `courses/python-ai-finance/course-data.mjs`. The checker loads the same graders the site uses:

```
node tools/check_python_course.mjs
```

It grades every reference solution and one wrong answer per exercise under Pyodide and sql.js, and it checks that the home catalog has all six entries.

## Deploy

This repository is `josephkawabata/learn`. Push to `main`. In the repository settings, Pages should deploy from the `main` branch at the root. The site is then at `https://josephkawabata.github.io/learn/`. Keep the `.nojekyll` file so GitHub Pages serves the folders as they are.

Fonts (Fraunces, Source Sans 3, IBM Plex Mono) are SIL Open Font License. See `assets/fonts/OFL.txt` and `assets/fonts/ATTRIBUTION.txt`.
