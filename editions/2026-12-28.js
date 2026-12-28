window.addEdition({
 "date": "2026-12-28",
 "title": "Check the facts, not the agent's story",
 "intro": "A model can say that a job is done when it is not. A second model that checks it can also be wrong. Today you learn to use small checks with clear answers, and to calculate what they cost.",
 "start": [
  {
   "kind": "video",
   "label": "Watch",
   "title": "Your LLM Judge Is Hallucinating Too — Brian Kennedy, ZoomInfo",
   "url": "https://www.youtube.com/watch?v=DQwcuXgAIA0",
   "minutes": 12
  },
  {
   "kind": "article",
   "label": "Read",
   "title": "Don't Write Markdown Files for Your Coding Agent. Write Scripts.",
   "url": "https://dev.to/dannwaneri/dont-write-markdown-files-for-your-coding-agent-write-scripts-j00",
   "minutes": 4
  },
  {
   "kind": "task",
   "label": "Practice",
   "title": "Calculate what a judge model costs",
   "minutes": 12
  }
 ],
 "videoNote": "Claude wrote these summaries from the video descriptions. It did not use transcripts, so the claims are the speakers' own.",
 "videos": [
  {
   "id": "b2c02cfee981",
   "title": "Your LLM Judge Is Hallucinating Too — Brian Kennedy, ZoomInfo",
   "url": "https://www.youtube.com/watch?v=DQwcuXgAIA0",
   "image": "https://i.ytimg.com/vi/DQwcuXgAIA0/maxresdefault.jpg",
   "minutes": 11.8,
   "author": "Brian Kennedy, ZoomInfo",
   "source": "AI Engineer",
   "date": "2026-11-28",
   "labels": [],
   "summary": "By the speaker's figures, one general judge was right 65% of the time. Learn to replace it with seven small yes-or-no questions."
  },
  {
   "id": "f2c6572ae943",
   "title": "5 Software Design Concepts Every (Vibe) Coder Needs to Know",
   "url": "https://www.youtube.com/watch?v=RwSXwlyuIpI",
   "image": "https://i.ytimg.com/vi/RwSXwlyuIpI/maxresdefault.jpg",
   "minutes": 15.4,
   "author": "Arjan Egges, ArjanCodes",
   "source": "ArjanCodes",
   "date": "2026-12-04",
   "labels": [],
   "summary": "Five design ideas, shown with Python code for a smart home. Learn which questions to ask before an agent's code becomes difficult to change."
  },
  {
   "id": "90e3a755cd2c",
   "title": "If We Can Code \"100x\" Faster With AI, Why Don’t We Ship 100x Faster?",
   "url": "https://www.youtube.com/watch?v=PZLC3WKuvK8",
   "image": "https://i.ytimg.com/vi/PZLC3WKuvK8/maxresdefault.jpg",
   "minutes": 12.7,
   "author": "Cole Medin",
   "source": "Cole Medin",
   "date": "2026-12-17",
   "labels": [
    "Sponsored"
   ],
   "summary": "Select one problem before an agent writes code. Then write at the top of the plan how you will measure success."
  }
 ],
 "articles": [
  {
   "id": "bad367a76340",
   "title": "Don't Write Markdown Files for Your Coding Agent. Write Scripts.",
   "url": "https://dev.to/dannwaneri/dont-write-markdown-files-for-your-coding-agent-write-scripts-j00",
   "image": "https://media2.dev.to/dynamic/image/width=1000,height=420,fit=cover,gravity=auto,format=auto/https%3A%2F%2Fdev-to-uploads.s3.us-east-2.amazonaws.com%2Fuploads%2Farticles%2F701t0c2zifz0n0n7667t.jpg",
   "minutes": 4,
   "author": "Daniel Nwaneri",
   "source": "DEV Community",
   "date": "2026-11-05",
   "labels": [
    "AI-assisted, says the author"
   ],
   "summary": "An agent can ignore a written rule. Learn to change rules into scripts that pass or fail, and to run them in hooks and CI."
  },
  {
   "id": "5fe8c3b3f929",
   "title": "How to Evaluate AI Agents with an LLM-as-a-Judge Harness in Python",
   "url": "https://www.freecodecamp.org/news/how-to-evaluate-ai-agents-with-an-llm-as-a-judge-harness-in-python/",
   "image": "https://cdn.hashnode.com/uploads/covers/5e1e335a7a1d3fcc59028c64/43678778-ab94-4ad0-92af-888376bea668.png",
   "minutes": 9,
   "author": "Darsh Shah",
   "source": "freeCodeCamp",
   "date": "2026-07-17",
   "tutorial": true,
   "labels": [
    "Python tutorial",
    "About 45 min to build",
    "Runs a model on your computer with Ollama",
    "Intermediate",
    "Free"
   ],
   "summary": "Test a small local agent with four cases. Simple Python rules check each answer first, then a second prompt judges it with YES or NO.",
   "level": "intermediate",
   "language": "Python"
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
   "part": 4,
   "labels": [
    "TypeScript tutorial",
    "Part 4 of 4: section 7 and the next steps",
    "About 40 min to build",
    "Intermediate",
    "Free"
   ],
   "summary": "The last part tests what happens when things go wrong: bad model replies, too many tool calls and tools that fail.",
   "level": "intermediate",
   "language": "TypeScript"
  }
 ],
 "task": {
  "title": "Calculate what a judge model costs",
  "why": "New Python idea: calculate with numbers in variables, with *, / and +. AI job: find the cost of a judge model for one check, and then for all the checks in one night.",
  "minutes": 12,
  "language": "Python",
  "steps": [
   "Copy the code. Paste it into the online editor in place of the code there.",
   "Change only the part between START and END.",
   "Select Run and correct one FAIL at a time, until all three checks pass."
  ],
  "file": "practice/2026-12-28/task.py",
  "solutionFile": "practice/2026-12-28/solution.py",
  "hint": "The price is for a million tokens, so look at how the example uses a price for a million pages. If only check 3 fails, look at which part Python calculates first.",
  "code": "# Practice for 28 December 2026: calculate what a judge model costs.\n# EXAMPLE: use * to multiply, / to divide and + to add. Part of a million costs part of the price.\n#   pages = 2000\n#   price = 4                              # dollars for 1,000,000 pages\n#   print_cost = pages * price / 1000000   # print_cost is 0.008\n#   ten_days = (print_cost + 0.002) * 10   # Python does the part in ( ) first: 0.1\n\n# A judge model reads each answer of a support agent and replies YES or NO.\n# A token is a small piece of text. The prices are examples, not real prices.\ntokens_in = 1200       # the judge reads this many tokens for one check\ntokens_out = 100       # the judge writes this many tokens for one check\nprice_in = 3           # dollars for 1,000,000 tokens that the model reads\nprice_out = 15         # dollars for 1,000,000 tokens that the model writes\nchecks = 500           # the number of checks each night\n\n# ---------- START: change only this part ----------\n\n# TODO 1: calculate the cost to read, from tokens_in and price_in.\ncost_in = 0\n\n# TODO 2: calculate the cost to write, from tokens_out and price_out.\ncost_out = 0\n\n# TODO 3: add the two costs, then multiply the sum by checks.\nnight_cost = 0\n\n# ---------- END ----------\n\n# You do not have to read the lines below. They check your work.\n# round() removes very small errors that computers make with decimal numbers.\nprint(\"PASS\" if round(cost_in, 6) == 0.0036 else \"FAIL\", \"1: the cost to read for one check\")\nprint(\"PASS\" if round(cost_out, 6) == 0.0015 else \"FAIL\", \"2: the cost to write for one check\")\nprint(\"PASS\" if round(night_cost, 6) == 2.55 else \"FAIL\", \"3: the cost of all checks for one night\")\nprint(\"One night costs\", round(night_cost, 2), \"dollars.\")\n",
  "solutionCode": "# TODO 1: calculate the cost to read, from tokens_in and price_in.\ncost_in = tokens_in * price_in / 1000000\n\n# TODO 2: calculate the cost to write, from tokens_out and price_out.\ncost_out = tokens_out * price_out / 1000000\n\n# TODO 3: add the two costs, then multiply the sum by checks.\nnight_cost = (cost_in + cost_out) * checks"
 },
 "quiz": [
  {
   "question": "Nwaneri made a script from a rule about sentence length. The agent ran it on 10 of its own replies. What did it find?",
   "options": [
    "All 10 replies obeyed the rule",
    "9 of the replies failed",
    "The script could not read the replies"
   ],
   "answer": 1,
   "why": "The agent had the written rule, but nothing made it obey. This is the author's own small test, from one session.",
   "skill": "verification"
  },
  {
   "question": "In the same article, CI passed a change that had an unused line. What does this show?",
   "options": [
    "A check finds only the things that it tests",
    "CI is not useful for code from an agent",
    "The agent changed the CI settings"
   ],
   "answer": 0,
   "why": "A person who reviewed the change found the line. Automatic checks and review find different problems.",
   "skill": "verification"
  },
  {
   "question": "In Shah's tutorial, which check is best for \"did the agent use the word_count tool?\"",
   "options": [
    "A judge model with a long rubric",
    "A person who reads each answer",
    "A simple rule in Python"
   ],
   "answer": 2,
   "why": "The tool was used or it was not, so a rule gives the same correct answer each time. Keep the judge for questions that a rule cannot answer.",
   "skill": "evals"
  },
  {
   "question": "In part 4 of the harness tutorial, a model asks for more tool calls than the limit permits. What does the corrected harness do?",
   "options": [
    "It runs calls until it gets to the limit",
    "It runs none of them, and keeps the request out of the message history",
    "It runs them all and records a warning"
   ],
   "answer": 1,
   "why": "Before the correction, the history kept tool calls that had no results. Now the harness checks the limit before it records the request.",
   "skill": "agent-safety"
  },
  {
   "question": "In Python, what is the result of (2 + 3) * 10?",
   "options": [
    "32",
    "23",
    "50"
   ],
   "answer": 2,
   "why": "Python calculates the part in ( ) first: 5, and then 5 * 10. Without the ( ), it multiplies first and the result is 32.",
   "skill": "python"
  }
 ],
 "app": {
  "title": "Token Price Tag",
  "what": "A small web page that shows what an AI feature costs in a month, before you build it.",
  "steps": [
   "First evening: make a page with boxes for the tokens in, the tokens out, the two prices and the number of calls each day.",
   "Then: show the cost for one call, one day and one month, and compare two models.",
   "Later: paste a real prompt, count its tokens and save each estimate with a name."
  ]
 },
 "skill": {
  "title": "rule-to-check",
  "what": "A Claude Code skill that reads your written rules and changes the ones that a script can test into checks.",
  "where": "Save it in your project as .claude/skills/rule-to-check/SKILL.md. Then ask Claude Code to change your project rules into checks.",
  "file": "---\nname: rule-to-check\ndescription: Finds written rules that a script can test, and makes small checks for them. Use when rules in CLAUDE.md or a style guide are often ignored.\n---\n\n# Rule to check\n\n1. Read CLAUDE.md, AGENTS.md and the contributor guide, if they are there. List each rule in one line.\n2. Put each rule in one group: a script can test it, a script can test a part of it, or it needs a person.\n3. Look at the linter, the tests and CI. Mark the rules that they already test. Do not make a second check for those.\n4. Show me the list. Recommend three rules at most, and say why. Wait for my approval.\n5. For each approved rule, write one small script. It must exit with 0 for a pass. For a failure, it must exit with a different number and print the file, the line and how to correct it.\n6. Test each script with one example that must pass and one that must fail. Show me both results.\n7. Run each script on the project. Report the failures, but do not correct them yet.\n8. Suggest where to run each check: a hook, a pre-commit step or CI. Do not change those settings before I approve.\n9. Say what each check cannot find.\n"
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
 "footer": "Claude selected these items, wrote the summaries and made the practice task, the quiz and the ideas. The items come from approved sources and passed the quality checks, except those with the label \"Accepted, not checked\". Labels show when an author has a connection to the subject."
});
