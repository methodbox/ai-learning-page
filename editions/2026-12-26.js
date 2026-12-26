window.addEdition({
 "date": "2026-12-26",
 "title": "Ask for proof before you release",
 "intro": "An agent can say that its work is correct. A good gate does not use that claim. Today you learn to stop a release when the evidence is not sufficient.",
 "start": [
  {
   "kind": "video",
   "label": "Watch",
   "title": "Building a Safe Software Factory — Andrew Finch, Sonar",
   "url": "https://www.youtube.com/watch?v=c3Zw3I_aowU",
   "minutes": 15
  },
  {
   "kind": "article",
   "label": "Read",
   "title": "Quality gates for AI agents: block a release when evals fail",
   "url": "https://pydantic.dev/articles/ai-agent-quality-gates",
   "minutes": 10
  },
  {
   "kind": "task",
   "label": "Practice",
   "title": "Write a release gate for an AI agent",
   "minutes": 20
  }
 ],
 "videoNote": "Claude wrote these summaries from the video descriptions. It did not use transcripts, so the claims are the speakers' own.",
 "videos": [
  {
   "id": "6536e6f0519f",
   "title": "Building a Safe Software Factory — Andrew Finch, Sonar",
   "url": "https://www.youtube.com/watch?v=c3Zw3I_aowU",
   "image": "https://i.ytimg.com/vi/c3Zw3I_aowU/maxresdefault.jpg",
   "minutes": 14.7,
   "author": "Andrew Finch, Sonar",
   "source": "AI Engineer",
   "date": "2026-12-10",
   "labels": [
    "Vendor: about a Sonar product"
   ],
   "summary": "Four loops around code from agents: pull request checks, checks after deployment, maintenance and shared knowledge. Also where engineers must still decide."
  },
  {
   "id": "6e0b2c9c686f",
   "title": "15 AI Agent Patterns (And Which Ones You Actually Need)",
   "url": "https://www.youtube.com/watch?v=2JahoOOwHrQ",
   "image": "https://i.ytimg.com/vi/2JahoOOwHrQ/maxresdefault.jpg",
   "minutes": 11.2,
   "author": "Arjan Egges, ArjanCodes",
   "source": "ArjanCodes",
   "date": "2026-12-25",
   "labels": [],
   "summary": "Fifteen agent patterns, explained with one bug: a shop that charges customers twice. Learn which patterns you rarely need."
  },
  {
   "id": "f149ee8375b0",
   "title": "How to teach AI your writing style",
   "originalTitle": "How to Make AI Sound EXACTLY Like you",
   "url": "https://www.youtube.com/watch?v=wtaRjOFqdyU",
   "image": "https://i.ytimg.com/vi/wtaRjOFqdyU/maxresdefault.jpg",
   "minutes": 18.2,
   "author": "Dan Martell",
   "source": "Dan Martell",
   "date": "2026-09-30",
   "labels": [
    "Accepted, not checked"
   ],
   "summary": "Three prompts that make AI interview you, study your emails and documents, and write a guide to your style."
  }
 ],
 "articles": [
  {
   "id": "3398b1f1a47f",
   "title": "Quality gates for AI agents: block a release when evals fail",
   "url": "https://pydantic.dev/articles/ai-agent-quality-gates",
   "image": "https://pydantic.dev/articles/ai-agent-quality-gates/og.png?v=27d94b921f",
   "minutes": 10,
   "author": "Laís Carvalho",
   "source": "Pydantic",
   "date": "2026-12-23",
   "tutorial": true,
   "labels": [
    "Vendor: about Pydantic products",
    "Python tutorial",
    "About 45 min to build"
   ],
   "summary": "A 90% pass rate missed every bad answer in the author's test. Learn to add a stricter gate with pytest and GitHub Actions."
  },
  {
   "id": "062a36470142",
   "title": "A gate that rejects pull requests with no proof",
   "originalTitle": "AI agents open 17 million pull requests a month. I built a gate that rejects the ones that lie.",
   "url": "https://dev.to/aws-builders/ai-agents-open-17-million-pull-requests-a-month-i-built-a-gate-that-rejects-the-ones-that-lie-46n7",
   "image": "https://media2.dev.to/dynamic/image/width=1200,height=627,fit=cover,gravity=auto,format=auto/https%3A%2F%2Fdev-to-uploads.s3.us-east-2.amazonaws.com%2Fuploads%2Farticles%2F47s0e2be4j51zon2k68m.png",
   "minutes": 6,
   "author": "Sarvar Nadaf",
   "source": "DEV Community",
   "date": "2026-11-17",
   "tutorial": true,
   "labels": [
    "AI-assisted, says the author",
    "Uses AWS products"
   ],
   "summary": "Five checks in Python decide if an agent's pull request proves its fix. No model judges the result."
  },
  {
   "id": "5ba5601589c8",
   "title": "How to Build an AI Agent Harness from Scratch in TypeScript",
   "url": "https://www.freecodecamp.org/news/how-to-build-an-ai-agent-harness-from-scratch-in-typescript/",
   "image": "https://cdn.hashnode.com/uploads/covers/5e1e335a7a1d3fcc59028c64/ba422277-ac91-408c-9022-225002c6213a.png",
   "minutes": 23,
   "author": "Gabor Koos",
   "source": "freeCodeCamp",
   "date": "2026-10-20",
   "tutorial": true,
   "part": 2,
   "labels": [
    "TypeScript tutorial",
    "Part 2 of 4: sections 3 and 4",
    "About 45 min to build"
   ],
   "summary": "Part 2 keeps file tools in one folder, permits only named commands, and adds limits for turns, tool calls and time."
  }
 ],
 "task": {
  "title": "Write a release gate for an AI agent",
  "why": "A support agent answered a set of test emails. One wrong refund hides behind a good total pass rate. Write a gate that finds it, and that also stops a run with missing results.",
  "minutes": 20,
  "language": "Python",
  "steps": [
   "Copy the code. Paste it into the online editor in place of the code there.",
   "Change only the part between START and END.",
   "Select Run and correct one FAIL at a time, until all eight checks pass."
  ],
  "file": "practice/2026-12-26/task.py",
  "solutionFile": "practice/2026-12-26/solution.py",
  "hint": "Divide the results into two groups first: checks in CRITICAL and all the others. The two groups need different rules. For answers_needed, a loop that increases n is sufficient.",
  "code": "# Practice for 26 December 2026: write a release gate for an AI agent.\n# Select Run to see the results.\n# The checks at the end tell you what is still wrong.\n\nimport math\n\n# A support agent answered test emails. Each result is one check on one answer.\n# \"refund_policy\" costs money when it fails, so one failure must stop the release.\n# \"length\" and \"intent\" are less important, so they share a small budget.\nCRITICAL = {\"refund_policy\"}\nEXPECTED_CASES = {\"damaged\", \"used_once\", \"final_sale\", \"late\"}\n\n\ndef run(failures=(), skip=()):\n    \"\"\"Makes 4 cases x 3 checks x 5 repeats = 60 results. Each (case, check) in failures fails one time.\"\"\"\n    results = []\n    for repeat in range(5):\n        for case in sorted(EXPECTED_CASES - set(skip)):\n            for check in (\"intent\", \"length\", \"refund_policy\"):\n                failed = repeat == 0 and (case, check) in failures\n                results.append({\"case\": case, \"check\": check, \"passed\": not failed})\n    return results\n\n\n# ---------- START: change only this part ----------\n\ndef gate(results, min_pass_rate=0.95):\n    \"\"\"Returns a list of reasons to stop the release. An empty list means: release.\"\"\"\n    reasons = []\n    # This is the usual first version. It looks only at the total pass rate.\n    # TODO 1: if there are no results, return [\"no results\"].\n    # TODO 2: for each case in EXPECTED_CASES with no results, add \"missing case: NAME\". Sort the names.\n    # TODO 3: for each failed check in CRITICAL, add \"critical: CASE/CHECK\".\n    # TODO 4: use the pass rate only for the checks that are not in CRITICAL.\n    passed = sum(r[\"passed\"] for r in results)\n    if results and passed / len(results) < min_pass_rate:\n        reasons.append(\"pass rate is too low\")\n    return reasons\n\n\ndef answers_needed(failure_rate, confidence=0.95):\n    \"\"\"How many answers must a run have, to see a rare failure at least one time?\"\"\"\n    # TODO 5: the chance to see no failure in n answers is (1 - failure_rate) ** n.\n    # Find the smallest n that makes this chance (1 - confidence) or less.\n    return 0\n\n# ---------- END ----------\n\n\ndef attempt(function, *args):\n    try:\n        return function(*args)\n    except Exception as err:\n        return f\"{type(err).__name__}: {err}\"\n\n\n# Two of 40 less important checks fail: exactly 95% pass. Three of 40 are too many.\ntwo = [(\"damaged\", \"length\"), (\"late\", \"intent\")]\nthree = two + [(\"late\", \"length\")]\n\nchecks = [\n    (\"A clean run is released\", attempt(gate, run()) == []),\n    (\"No results stop the release\", attempt(gate, []) == [\"no results\"]),\n    (\"A missing case stops the release\", attempt(gate, run(skip=[\"final_sale\"])) == [\"missing case: final_sale\"]),\n    (\"One wrong refund stops the release\", attempt(gate, run([(\"used_once\", \"refund_policy\")])) == [\"critical: used_once/refund_policy\"]),\n    (\"Two small failures fit in the budget\", attempt(gate, run(two)) == []),\n    (\"Three small failures do not fit in the budget\", attempt(gate, run(three)) == [\"pass rate is too low\"]),\n    (\"A failure in 1 of 100 answers needs 299 answers\", attempt(answers_needed, 0.01) == 299),\n    (\"A failure in 1 of 10 answers needs 29 answers\", attempt(answers_needed, 0.1) == 29),\n]\nfor name, ok in checks:\n    print(\"PASS\" if ok else \"FAIL\", \"\", name)\n\nwrong_refund = run([(\"used_once\", \"refund_policy\")])\nrate = sum(r[\"passed\"] for r in wrong_refund) / len(wrong_refund)\nprint(f\"\\nWith one wrong refund, the total pass rate is still {rate:.1%}.\")\nprint(\"All checks passed. Tick the task on the page.\" if all(ok for _, ok in checks) else \"Not finished yet. Correct the first FAIL.\")\n",
  "solutionCode": "def gate(results, min_pass_rate=0.95):\n    \"\"\"Returns a list of reasons to stop the release. An empty list means: release.\"\"\"\n    # No evidence is not the same as good evidence.\n    if not results:\n        return [\"no results\"]\n    seen = {r[\"case\"] for r in results}\n    reasons = [f\"missing case: {case}\" for case in sorted(EXPECTED_CASES - seen)]\n    reasons += [f\"critical: {r['case']}/{r['check']}\" for r in results if r[\"check\"] in CRITICAL and not r[\"passed\"]]\n    # The budget is only for the checks that do not cost money.\n    other = [r[\"passed\"] for r in results if r[\"check\"] not in CRITICAL]\n    if other and sum(other) / len(other) < min_pass_rate:\n        reasons.append(\"pass rate is too low\")\n    return reasons\n\n\ndef answers_needed(failure_rate, confidence=0.95):\n    \"\"\"How many answers must a run have, to see a rare failure at least one time?\"\"\"\n    return math.ceil(math.log(1 - confidence) / math.log(1 - failure_rate))"
 },
 "quiz": [
  {
   "question": "In Carvalho's test, why did the 90% pass-rate gate miss the bad answers?",
   "options": [
    "The judge model did not read the replies",
    "One or two bad answers in 48 changed the total only a little",
    "The test ran only one time for each email"
   ],
   "answer": 1,
   "why": "The lowest pass rate in any of those runs was 98.96%. A total gives the same weight to a wrong refund and to a reply that is too long.",
   "skill": "evals"
  },
  {
   "question": "An eval job fails, then passes on an automatic retry. What is the problem with this rule?",
   "options": [
    "The two runs cost more than a person's review",
    "GitHub does not permit a second run",
    "A rare failure must now occur in two runs to stop the merge"
   ],
   "answer": 2,
   "why": "If one run finds a failure 38% of the time, two failed runs in a row occur only about 14% of the time.",
   "skill": "evals"
  },
  {
   "question": "In Nadaf's gate, which new test from the agent can count as proof?",
   "options": [
    "One that fails on the old code and passes on the new code",
    "One that passes on the old code and on the new code",
    "One that another model says is good"
   ],
   "answer": 0,
   "why": "A test that also passes on the old code does not show that there was a bug. The gate also uses a hidden set of tests.",
   "skill": "verification"
  },
  {
   "question": "In part 2 of the harness tutorial, how can the model run a command?",
   "options": [
    "It writes a shell command, and the harness removes unsafe words",
    "It selects the name of a command that the developer registered",
    "It asks the user to run the command"
   ],
   "answer": 1,
   "why": "The model can ask for \"test\", but it cannot add arguments or select a different program. The command can still have effects, so code that you do not trust also needs isolation.",
   "skill": "agent-safety"
  },
  {
   "question": "In the practice task, the gate gets an empty list of results. What must it do?",
   "options": [
    "Release, because no check failed",
    "Use the results of the last run",
    "Stop the release, because there is no evidence"
   ],
   "answer": 2,
   "why": "No failures and no results are different. A gate that counts only failures releases an agent that nobody tested.",
   "skill": "verification"
  }
 ],
 "app": {
  "title": "Eval Diary",
  "what": "A small Python program that saves the result of each eval run. It shows which test cases fail again and again, and which fail only sometimes.",
  "steps": [
   "First evening: read a JSON file of results and add them to an SQLite database with the date and the branch.",
   "Then: print a table of cases, with the number of failures in the last ten runs.",
   "Later: suggest which cases need more examples, because their failures are rare."
  ]
 },
 "skill": {
  "title": "prove-the-fix",
  "what": "A Claude Code skill that asks for proof of a bug fix. It checks that the new test fails without the fix.",
  "where": "Save it in your project as .claude/skills/prove-the-fix/SKILL.md. Then ask Claude Code to prove a fix before you review it.",
  "file": "---\nname: prove-the-fix\ndescription: Checks that a bug fix has real proof. Use after a bug fix, before a commit or a pull request.\n---\n\n# Prove the fix\n\n1. Say in one sentence what the bug is and what the correct behavior is.\n2. List the changed files. Divide them into code and tests.\n3. Look at each changed test that existed before. Report each one that was deleted, skipped or made weaker.\n4. Make a temporary git worktree at the commit before the fix. Copy only the new tests into it. Do not change my working files.\n5. Run the new tests there. Each one must fail, and for the reason in step 1. A test that passes there proves nothing.\n6. Run the full test suite on the fixed code. Report each failure.\n7. Remove the temporary worktree.\n8. Show a table: claim, test, result before, result after, proven or not proven.\n9. If something is not proven, say so. Do not change a test to get a better result.\n"
 },
 "focus": {
  "title": "Tool design for agents",
  "why": "An agent can only do what its tools permit. Clear tools improve each agent that you build.",
  "goal": "At the end of the week, you can look at a list of tools and say what is wrong with it. Look for these signs of a good tool:",
  "signs": [
   "It finishes a job, not one step of a job.",
   "It permits only correct values, and its errors say how to continue.",
   "It returns the few fields that the agent needs."
  ]
 },
 "footer": "Claude selected these items, wrote the summaries and made the practice task, the quiz and the ideas. The items come from approved sources and passed the quality checks, except those with the label \"Accepted, not checked\". Labels show when an author has a connection to the subject."
});
