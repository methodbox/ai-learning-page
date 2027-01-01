window.addEdition({
 "date": "2027-01-01",
 "title": "Put the failure where the agent looks",
 "intro": "An agent can miss an error in a long log and then report success. Today you learn to make results easy to check: a clear last line, a ranked table, and a person who approves the change.",
 "start": [
  {
   "kind": "video",
   "label": "Watch",
   "title": "Your Agent Hates Your CLI - Ayush Bhardwaj, Allos AI",
   "url": "https://www.youtube.com/watch?v=rS36lYuvXQ8",
   "minutes": 13
  },
  {
   "kind": "article",
   "label": "Read",
   "title": "Performance Prompts",
   "url": "https://www.brendangregg.com/blog//2026-12-29/performance-prompts.html",
   "minutes": 6
  },
  {
   "kind": "task",
   "label": "Practice",
   "title": "Build a test report that an agent cannot misread",
   "minutes": 12
  }
 ],
 "videoNote": "Claude wrote these summaries from the video descriptions and public notes about the talks. It did not use transcripts of its own, so the claims are the speakers' own.",
 "videos": [
  {
   "id": "679a3fb0d04c",
   "title": "Your Agent Hates Your CLI - Ayush Bhardwaj, Allos AI",
   "url": "https://www.youtube.com/watch?v=rS36lYuvXQ8",
   "image": "https://i.ytimg.com/vi/rS36lYuvXQ8/maxresdefault.jpg",
   "minutes": 12.3,
   "author": "Ayush Bhardwaj, Allos AI",
   "source": "AI Engineer",
   "date": "2026-11-10T17:57:20Z",
   "labels": [
    "About the speaker's own free tool"
   ],
   "summary": "Agents often cut the output of a tool and miss an error. Learn to read old agent sessions and design output that shows failures."
  },
  {
   "id": "8c36e1ded97f",
   "title": "225,000 Lines of Tests, Written and Merged by Agents - Kush Agrawal, Duolingo",
   "url": "https://www.youtube.com/watch?v=D_4Rn6uLdQM",
   "image": "https://i.ytimg.com/vi/D_4Rn6uLdQM/maxresdefault.jpg",
   "minutes": 12.6,
   "author": "Kush Agrawal, Duolingo",
   "source": "AI Engineer",
   "date": "2026-11-11T21:00:23Z",
   "labels": [],
   "summary": "See a pipeline where agents write tests and repair failed checks. Engineers approve each merge. By Duolingo's figures, test coverage rose from 11% to 24%."
  },
  {
   "id": "19b4da3de5bc",
   "title": "How Anthropic Merges 30,000 Code Changes a Day - Manish Kapur, Sonar & Addy Osmani, Anthropic",
   "url": "https://www.youtube.com/watch?v=AnsXWH2_EBU",
   "image": "https://i.ytimg.com/vi/AnsXWH2_EBU/maxresdefault.jpg",
   "minutes": 18.9,
   "author": "Manish Kapur, Sonar & Addy Osmani, Anthropic",
   "source": "AI Engineer",
   "date": "2026-10-28T23:00:26Z",
   "labels": [
    "Vendor: about Anthropic and Sonar products"
   ],
   "summary": "How one company checks a large number of code changes from agents before they merge. The figures are the speakers' own."
  }
 ],
 "articles": [
  {
   "id": "a338f630c8da",
   "title": "Performance Prompts",
   "url": "https://www.brendangregg.com/blog//2026-12-29/performance-prompts.html",
   "image": null,
   "minutes": 6,
   "author": "Brendan Gregg",
   "source": "brendangregg.com",
   "date": "2026-12-29T00:00:00.000Z",
   "labels": [
    "Found through Hacker News",
    "Vendor: the author works at OpenAI"
   ],
   "summary": "Learn from one real prompt: ask for a ranked table with trade-offs before any code, then choose which changes the agent tests."
  },
  {
   "id": "e3c847f9d605",
   "title": "How to Build Your First Multi-Agent AI System in Python and LangGraph",
   "url": "https://www.freecodecamp.org/news/how-to-build-your-first-multi-agent-ai-system-in-python-and-langgraph/",
   "image": "https://cdn.hashnode.com/uploads/covers/5e1e335a7a1d3fcc59028c64/e31f27b0-dc4a-4a64-98d7-eca151b738ce.png",
   "minutes": 6,
   "author": "Darsh Shah",
   "source": "freeCodeCamp",
   "date": "2026-07-14T00:00:00.000Z",
   "labels": [
    "Python tutorial",
    "Part 2 of 2: from Step 3 to the end",
    "About 30 min to build",
    "Runs a model on your computer with Ollama",
    "Intermediate",
    "Free"
   ],
   "summary": "Part 2 builds the same three agents as a LangGraph graph. You learn what nodes, edges and shared state add to plain Python.",
   "tutorial": true,
   "part": 2,
   "level": "intermediate",
   "language": "Python"
  }
 ],
 "task": {
  "title": "Build a test report that an agent cannot misread",
  "why": "New Python idea: use the old value of a variable to give it a new value. AI job: write a short test report, with the failure on the last line, for a coding agent.",
  "minutes": 12,
  "language": "Python",
  "steps": [
   "Copy the code. Paste it into the online editor in place of the code there.",
   "Change only the part between START and END.",
   "Select Run and correct one FAIL at a time, until all three checks pass."
  ],
  "file": "practice/2027-01-01/task.py",
  "solutionFile": "practice/2027-01-01/solution.py",
  "hint": "Each line starts with the same name on both sides of the = sign. Look at how the example keeps \"Milk\" when it adds \"Bread\". Without the old value on the right, you lose the first part.",
  "code": "# Practice for 1 January 2027: build a test report that an agent cannot misread.\n# EXAMPLE: a variable can use its old value to get a new value. The old value is on the right.\n#   apples = 5\n#   apples = apples + 2                    # apples is now 7\n#   shopping = \"Milk\"\n#   shopping = shopping + \"\\n\" + \"Bread\"   # Bread is now on the line below Milk\n\n# A coding agent often reads only the last lines of a long test log.\n# If the failure is at the top, the agent can miss it. Put the failure at the end.\ntests = 40                # the tests in the first file\nmore_tests = 12           # the tests in the second file\nfailure = \"DID NOT PASS: test_refund. The date is empty.\"\nreport = \"TEST REPORT\"\n\n# ---------- START: change only this part ----------\n\n# TODO 1: add more_tests to tests, and save the sum in tests again.\ntests = tests\n\n# TODO 2: add \"\\n\", \"Tests run: \" and str(tests) to the end of report.\nreport = report\n\n# TODO 3: add \"\\n\" and failure to the end of report.\nreport = report\n\n# ---------- END ----------\n\n# You do not have to read the lines below. They check your work.\ngood_start = \"TEST REPORT\\nTests run: 52\"\ngood_report = good_start + \"\\nDID NOT PASS: test_refund. The date is empty.\"\nprint(\"PASS\" if tests == 52 else \"FAIL\", \"1: tests has the sum of the two files\")\nprint(\"PASS\" if report.startswith(good_start) else \"FAIL\", \"2: the report shows the number of tests\")\nprint(\"PASS\" if report == good_report else \"FAIL\", \"3: the failure is on the last line\")\nprint(\"Your report:\")\nprint(report)\n",
  "solutionCode": "# TODO 1: add more_tests to tests, and save the sum in tests again.\ntests = tests + more_tests\n\n# TODO 2: add \"\\n\", \"Tests run: \" and str(tests) to the end of report.\nreport = report + \"\\n\" + \"Tests run: \" + str(tests)\n\n# TODO 3: add \"\\n\" and failure to the end of report.\nreport = report + \"\\n\" + failure"
 },
 "quiz": [
  {
   "question": "In Gregg's prompt, what must the agent give before it writes code?",
   "options": [
    "A new flame graph tool",
    "A table of possible changes, sorted by expected speed-up",
    "A pull request for each change"
   ],
   "answer": 1,
   "why": "The prompt says not to write code yet. The table also has a column for trade-offs, so a person can choose which changes to continue.",
   "skill": "prompts"
  },
  {
   "question": "Why did Gregg tell the agent to search for work by other people?",
   "options": [
    "To copy their prompts",
    "To find more reviewers",
    "Because it found problems that a colleague had already fixed"
   ],
   "answer": 2,
   "why": "The fixes were written but not released yet, so the profile still showed the old problem. The agent needs this context to avoid double work.",
   "skill": "context"
  },
  {
   "question": "Gregg writes that AI analyzers need \"grading\". How did he test them?",
   "options": [
    "On hundreds of performance puzzles, to see how many each one solves",
    "By how clever the text sounds",
    "By the number of words in each report"
   ],
   "answer": 0,
   "why": "Output can sound clever and still be wrong. A fixed set of puzzles makes it possible to compare tools and to see if one becomes worse.",
   "skill": "evals"
  },
  {
   "question": "In Shah's LangGraph version, what do the edges do?",
   "options": [
    "They keep the text of the notes",
    "They set the order in which the nodes run",
    "They select the model"
   ],
   "answer": 1,
   "why": "Each agent is a node, and the shared data is the state. The edges connect the nodes: planner, teacher, then quiz writer.",
   "skill": "workflows"
  },
  {
   "question": "report is \"TEST REPORT\". What happens after the line report = failure?",
   "options": [
    "Python adds failure below the title",
    "Python shows an error",
    "The title is lost, and only the failure stays"
   ],
   "answer": 2,
   "why": "The = sign replaces the old value. To keep it, write the old value on the right too: report = report + \"\\n\" + failure.",
   "skill": "python"
  }
 ],
 "app": {
  "title": "Log to Last Line",
  "what": "A small web page that changes a long test log into a short report, with the failures at the end.",
  "steps": [
   "First evening: make a text box for the log. Show only the lines that contain FAIL or Error, and the number of lines in the log.",
   "Then: show the report in a fixed order: the totals, the failed tests, and one last line that says PASSED or FAILED. Add a copy button.",
   "Later: use five old logs with a known result as tests. Check that the last line is correct for each one, also for an empty log."
  ]
 },
 "skill": {
  "title": "loud-failure",
  "what": "A Claude Code skill that checks if the scripts in a project hide errors, and suggests output that an agent can read correctly.",
  "where": "Save it in your project as .claude/skills/loud-failure/SKILL.md. Then ask Claude Code to check your test and build commands.",
  "file": "---\nname: loud-failure\ndescription: Checks if test, build and check commands show their failures clearly to a person or an agent. Use when a command reported success but something was broken, or before an agent uses a new script.\n---\n\n# Loud failure\n\n1. List the test, build and check commands in this project. Look in the package file, the scripts folder and the CI settings. Ask me which ones to check.\n2. Read each command. Look for these problems: a pipe that hides the exit code of an earlier command, an error that the code catches and does not report, and a command that always ends with exit code 0.\n3. Make one safe failure for each command in a temporary copy of the project. For example, add a test that always fails. Do not change my files.\n4. Run the command in the copy. Record the exit code and the last five lines of the output.\n5. Show a table: the command, the exit code, and whether the last five lines name the failure.\n6. For each problem, suggest the smallest change. The last lines must say what failed, where it failed and how to run only that part again.\n7. Wait for my approval. Then make the change and run steps 3 to 5 again in a new copy.\n8. Delete only the temporary copies that you made.\n"
 },
 "focus": {
  "title": "Evals: small checks for model output",
  "why": "A change to a prompt or a model can break something that worked before. A small set of checks shows it early.",
  "goal": "At the end of the week, you can write five test cases for one AI feature and say how to check each one. Look for these signs of a good eval:",
  "signs": [
   "Each check asks one question that has a clear answer.",
   "Fixed code checks the facts. A judge model checks only what code cannot.",
   "A person compares some of the judge's answers with the real results."
  ]
 },
 "footer": "Claude selected these items, wrote the summaries and made the practice task, the quiz and the ideas. The items come from approved sources and passed the quality checks. Labels show when an author has a connection to the subject."
});
