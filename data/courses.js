/* AI University catalog. The home page renders this file.
   To add a course, see README.md, "Add a course". */
window.AIU_CATALOG = {
  title: "AI University",
  owner: "Joseph Kawabata",
  mission: "A personal learning site for the math, statistics, and code behind quantitative work.",
  courses: [
    {
      id: "math-fundamentals",
      title: "Math Fundamentals",
      description: "High school algebra, trig and more, with endless practice",
      tags: ["Math", "Algebra", "Trigonometry"],
      size: "89 drills",
      href: "courses/math-fundamentals/",
      external: false,
      progress: { kind: "stillmath", key: "stillmath.progress.v1", total: 89, unit: "drills", match: "^(g0-|basic-algebra$|complete-square$|quad-one-easy$|quad-one-medium$|quad-two$|deg-easy$|deg-medium$|deg-hard$|unit-circle$|double-easy$|double-medium$|count-principle$|count-perm$|count-comb$|count-perm-vs-comb$|count-restrict$|count-multistep$)" }
    },
    {
      id: "still-math",
      title: "Math",
      description: "The math you should still be able to do: calculus through econometrics, time series, and numerical methods.",
      tags: ["Math", "Econometrics", "Statistics"],
      size: "104 questions",
      href: "courses/still-math/",
      external: false,
      progress: { kind: "stillmath", key: "stillmath.progress.v1", total: 104, unit: "questions", match: "^g(?!0-)" }
    },
    {
      id: "econ-345-366",
      title: "345 and 366 prep",
      description: "Khan-style econometrics practice for ECON 366, with ECON 345 where the same idea is simpler.",
      tags: ["Econometrics", "ECON 345", "ECON 366"],
      size: "117 questions",
      href: "https://josephkawabata.github.io/exercises/#/econ345",
      external: true
    },
    {
      id: "diffyqs",
      title: "Diffy Qs",
      description: "Practice from Jiří Lebl’s Notes on Diffy Qs, chapters 0 and 1, through first-order PDEs.",
      tags: ["Differential equations", "Math"],
      size: "Chapters 0–1",
      href: "https://josephkawabata.github.io/exercises/#/diffyqs",
      external: true
    },
    {
      id: "python-ai-finance",
      title: "Python for AI & Finance",
      description: "Returns, drawdowns, anomaly detection, and beta from scratch, plus SQL on a trade blotter. Code runs in the browser.",
      tags: ["Python", "SQL", "Finance"],
      size: "4 lessons · 25 exercises",
      href: "courses/python-ai-finance/",
      external: false,
      progress: { kind: "pyfinance", key: "aiu.python-ai-finance.v1", total: 25, unit: "exercises" }
    },
    {
      id: "ap-csp",
      title: "AP Computer Science Principles",
      description: "Exam prep for AP CSP: every course topic, original multiple-choice, a pseudocode runner, and a timed mock. The goal is the real College Board exam.",
      tags: ["Computer science", "AP"],
      size: "35 topics · 82 generators",
      href: "courses/ap-csp/",
      external: false,
      progress: { kind: "apcsp", key: "aiu.ap-csp.v1", total: 82, unit: "questions" }
    }
  ],
  practice: [
    {
      id: "drills",
      title: "Arithmetic and algebra drills",
      description: "Generate addition, subtraction, multiplication, division, and solve-for-x problems.",
      tags: ["Arithmetic", "Algebra"],
      size: "Drills",
      href: "https://josephkawabata.github.io/dummy/",
      external: true
    },
    {
      id: "chess",
      title: "Chess Memory Game",
      description: "Look at a position, then place the pieces back from memory.",
      tags: ["Chess", "Memory"],
      size: "Game",
      href: "https://josephkawabata.github.io/chess_positions/",
      external: true
    }
  ]
};
