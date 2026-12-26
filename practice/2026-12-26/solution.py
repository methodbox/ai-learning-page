# Practice for 26 December 2026: write a release gate for an AI agent.
# Select Run to see the results.
# The checks at the end tell you what is still wrong.

import math

# A support agent answered test emails. Each result is one check on one answer.
# "refund_policy" costs money when it fails, so one failure must stop the release.
# "length" and "intent" are less important, so they share a small budget.
CRITICAL = {"refund_policy"}
EXPECTED_CASES = {"damaged", "used_once", "final_sale", "late"}


def run(failures=(), skip=()):
    """Makes 4 cases x 3 checks x 5 repeats = 60 results. Each (case, check) in failures fails one time."""
    results = []
    for repeat in range(5):
        for case in sorted(EXPECTED_CASES - set(skip)):
            for check in ("intent", "length", "refund_policy"):
                failed = repeat == 0 and (case, check) in failures
                results.append({"case": case, "check": check, "passed": not failed})
    return results


# ---------- START: change only this part ----------

def gate(results, min_pass_rate=0.95):
    """Returns a list of reasons to stop the release. An empty list means: release."""
    # No evidence is not the same as good evidence.
    if not results:
        return ["no results"]
    seen = {r["case"] for r in results}
    reasons = [f"missing case: {case}" for case in sorted(EXPECTED_CASES - seen)]
    reasons += [f"critical: {r['case']}/{r['check']}" for r in results if r["check"] in CRITICAL and not r["passed"]]
    # The budget is only for the checks that do not cost money.
    other = [r["passed"] for r in results if r["check"] not in CRITICAL]
    if other and sum(other) / len(other) < min_pass_rate:
        reasons.append("pass rate is too low")
    return reasons


def answers_needed(failure_rate, confidence=0.95):
    """How many answers must a run have, to see a rare failure at least one time?"""
    return math.ceil(math.log(1 - confidence) / math.log(1 - failure_rate))

# ---------- END ----------


def attempt(function, *args):
    try:
        return function(*args)
    except Exception as err:
        return f"{type(err).__name__}: {err}"


# Two of 40 less important checks fail: exactly 95% pass. Three of 40 are too many.
two = [("damaged", "length"), ("late", "intent")]
three = two + [("late", "length")]

checks = [
    ("A clean run is released", attempt(gate, run()) == []),
    ("No results stop the release", attempt(gate, []) == ["no results"]),
    ("A missing case stops the release", attempt(gate, run(skip=["final_sale"])) == ["missing case: final_sale"]),
    ("One wrong refund stops the release", attempt(gate, run([("used_once", "refund_policy")])) == ["critical: used_once/refund_policy"]),
    ("Two small failures fit in the budget", attempt(gate, run(two)) == []),
    ("Three small failures do not fit in the budget", attempt(gate, run(three)) == ["pass rate is too low"]),
    ("A failure in 1 of 100 answers needs 299 answers", attempt(answers_needed, 0.01) == 299),
    ("A failure in 1 of 10 answers needs 29 answers", attempt(answers_needed, 0.1) == 29),
]
for name, ok in checks:
    print("PASS" if ok else "FAIL", "", name)

wrong_refund = run([("used_once", "refund_policy")])
rate = sum(r["passed"] for r in wrong_refund) / len(wrong_refund)
print(f"\nWith one wrong refund, the total pass rate is still {rate:.1%}.")
print("All checks passed. Tick the task on the page." if all(ok for _, ok in checks) else "Not finished yet. Correct the first FAIL.")
