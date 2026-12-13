import sys, os
sys.path.insert(0, os.path.dirname(__file__))
import q1_4, q5_8, q9_11, q0
from groups import GROUPS
import lib
from collections import Counter
out = os.path.join(os.path.dirname(__file__), "..", "courses", "still-math", "data", "questions.js")
lib.write(GROUPS, out)
c = Counter(q["g"] for q in lib.QUESTIONS)
for gg in GROUPS: print(gg["id"], gg["title"], c[gg["id"]])
print("Wrote", out, "with", len(lib.QUESTIONS), "questions.")
print("If that count changed, update the Still Math size and progress.total in data/courses.js.")
