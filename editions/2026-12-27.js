window.addEdition({
 "date": "2026-12-27",
 "title": "Leave less for the model to guess",
 "intro": "When a request has gaps, the model fills them with guesses. Today you learn to close the gaps with a clear task, useful context and a limit. The Python practice also starts at the beginning today.",
 "start": [
  {
   "kind": "video",
   "label": "Watch",
   "title": "7 mistakes that AI coding agents make, and how to prevent them",
   "url": "https://www.youtube.com/watch?v=oFtTodDCbkE",
   "minutes": 14
  },
  {
   "kind": "article",
   "label": "Read",
   "title": "Local LLM development is here?",
   "url": "https://blog.klabbet.com/2026/12/07/local-llm-development-is-here/",
   "minutes": 5
  },
  {
   "kind": "task",
   "label": "Practice",
   "title": "Fill the gaps in a request for a coding agent",
   "minutes": 12
  }
 ],
 "videoNote": "Claude wrote these summaries from the video descriptions. It did not use transcripts, so the claims are the speakers' own.",
 "videos": [
  {
   "id": "459db0d68635",
   "title": "7 mistakes that AI coding agents make, and how to prevent them",
   "originalTitle": "7 Things AI Coding Agents Get Wrong (Because You Let Them)",
   "url": "https://www.youtube.com/watch?v=oFtTodDCbkE",
   "image": "https://i.ytimg.com/vi/oFtTodDCbkE/maxresdefault.jpg",
   "minutes": 13.9,
   "author": "Arjan Egges, ArjanCodes",
   "source": "ArjanCodes",
   "date": "2026-11-06",
   "labels": [],
   "summary": "Agents invent missing requirements, change unrelated code and say \"done\" too early. Learn practical ways to guide them and review their work."
  },
  {
   "id": "20e5ecd7aca0",
   "title": "Should This Merge? — Itamar Friedman, Qodo",
   "url": "https://www.youtube.com/watch?v=u97zh6Rx8to",
   "image": "https://i.ytimg.com/vi/u97zh6Rx8to/maxresdefault.jpg",
   "minutes": 11.7,
   "author": "Itamar Friedman, Qodo",
   "source": "AI Engineer",
   "date": "2026-12-04",
   "labels": [
    "Vendor: about a Qodo product"
   ],
   "summary": "Rate a pull request by possible damage, reach and complexity. Then decide if a person must review it."
  },
  {
   "id": "7ae36e902778",
   "title": "AI Engineer Roadmap Built From Real Job Postings",
   "url": "https://www.youtube.com/watch?v=Eci8MhJ_h6g",
   "image": "https://i.ytimg.com/vi/Eci8MhJ_h6g/maxresdefault.jpg",
   "minutes": 8.9,
   "author": "Jean Lee",
   "source": "Jean Lee",
   "date": "2026-11-23",
   "labels": [
    "Sponsored"
   ],
   "summary": "The speaker studied more than 300 job posts. Learn which skills they ask for, from basic Python to RAG and agents, through one sample project."
  }
 ],
 "articles": [
  {
   "id": "46a1a1054e10",
   "title": "Local LLM development is here?",
   "url": "https://blog.klabbet.com/2026/12/07/local-llm-development-is-here/",
   "image": "https://blog.klabbet.com/wp-content/uploads/2021/11/logo-grue.png?w=200",
   "minutes": 5,
   "author": "Mikael Lundin",
   "source": "blog.klabbet.com",
   "date": "2026-12-07",
   "labels": [
    "Found through Hacker News"
   ],
   "summary": "In the author's single test, a local model needed 10 corrections and a paid model needed 4. Learn why gaps in the requirements mattered."
  },
  {
   "id": "4a73ad76a365",
   "title": "How to Use Prompt Engineering and Context Engineering for AI Agents",
   "url": "https://www.freecodecamp.org/news/how-to-use-prompt-engineering-and-context-engineering-for-ai-agents/",
   "image": "https://cdn.hashnode.com/uploads/covers/5e1e335a7a1d3fcc59028c64/c0cfcdc1-7320-436b-aa9a-7c4f876fe2f2.png",
   "minutes": 6,
   "author": "Darsh Shah",
   "source": "freeCodeCamp",
   "date": "2026-07-24",
   "tutorial": true,
   "labels": [
    "Python tutorial",
    "About 30 min to build",
    "Runs a model on your computer with Ollama",
    "Beginner",
    "Free"
   ],
   "summary": "Ask a local model the same question three ways: plain, with clear instructions, and with reference text. Then compare the answers.",
   "level": "beginner",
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
   "part": 3,
   "labels": [
    "TypeScript tutorial",
    "Part 3 of 4: sections 5 and 6",
    "About 45 min to build",
    "Intermediate",
    "Free"
   ],
   "summary": "Part 3 limits how much history the model gets, and records events so that you can see what the agent did.",
   "level": "intermediate",
   "language": "TypeScript"
  }
 ],
 "task": {
  "title": "Fill the gaps in a request for a coding agent",
  "why": "New Python idea: put text in variables and join it with +. AI job: build a prompt from parts, so that a coding agent knows the feature, the page, the limit and when the work is done.",
  "minutes": 12,
  "language": "Python",
  "steps": [
   "Copy the code. Paste it into the online editor in place of the code there.",
   "Change only the part between START and END.",
   "Select Run and correct one FAIL at a time, until all three checks pass."
  ],
  "file": "practice/2026-12-27/task.py",
  "solutionFile": "practice/2026-12-27/solution.py",
  "hint": "Text in quotation marks stays the same. A name with no quotation marks gives the text in that variable. If two words touch, look for a missing space inside the quotation marks.",
  "code": "# Practice for 27 December 2026: fill the gaps in a request for a coding agent.\n# EXAMPLE: put text in a variable, then join the pieces with +\n#   city = \"Oslo\"\n#   note = \"Weather in \" + city + \".\"     # note is \"Weather in Oslo.\"\n#   full = note + \" \" + \"Use Celsius.\"    # the \" \" puts a space between them\n\nfeature = \"an export button\"\npage = \"the invoices page\"\nfile_type = \"CSV\"\ndone = \"Done means: all tests pass.\"\n\n# \"Add a button.\" is too short. The agent must guess the page and the file type.\n# Build a request that leaves less to guess.\n\n# ---------- START: change only this part ----------\n\n# TODO 1: join \"Add \", feature, \" to \", page and \".\" to make one sentence.\nrequest = \"\"\n\n# TODO 2: join \"Export only \", file_type and \" files.\" to make one sentence.\nlimit = \"\"\n\n# TODO 3: join request, limit and done. Put \" \" between them.\nprompt = \"\"\n\n# ---------- END ----------\n\n# You do not have to read the lines below. They check your work.\ngood_request = \"Add an export button to the invoices page.\"\ngood_limit = \"Export only CSV files.\"\ngood_prompt = good_request + \" \" + good_limit + \" \" + done\nprint(\"PASS\" if request == good_request else \"FAIL\", \"1: the request names the feature and the page\")\nprint(\"PASS\" if limit == good_limit else \"FAIL\", \"2: the limit names the file type\")\nprint(\"PASS\" if prompt == good_prompt else \"FAIL\", \"3: the prompt has all three parts\")\nprint(\"Your prompt:\", prompt)\n",
  "solutionCode": "# TODO 1: join \"Add \", feature, \" to \", page and \".\" to make one sentence.\nrequest = \"Add \" + feature + \" to \" + page + \".\"\n\n# TODO 2: join \"Export only \", file_type and \" files.\" to make one sentence.\nlimit = \"Export only \" + file_type + \" files.\"\n\n# TODO 3: join request, limit and done. Put \" \" between them.\nprompt = request + \" \" + limit + \" \" + done"
 },
 "quiz": [
  {
   "question": "In Lundin's test, why did the local model need more time than the paid model?",
   "options": [
    "It wrote its answers much more slowly",
    "It could not work on the frontend",
    "It needed more corrections, because it guessed the missing requirements less well"
   ],
   "answer": 2,
   "why": "He reports that the two models wrote at a similar speed. The local model needed 10 corrections and the paid model needed 4. This is one test, so it is not a general result.",
   "skill": "specifications"
  },
  {
   "question": "In the same test, where did the two security problems in the local model's code start?",
   "options": [
    "The plan did not include those security checks",
    "The review tool added them",
    "The author removed the checks to save time"
   ],
   "answer": 0,
   "why": "The plan did not have the checks, so the code did not have them. It is useful to read a plan for missing parts before an agent writes code.",
   "skill": "specifications"
  },
  {
   "question": "In Shah's tutorial, which change is context engineering?",
   "options": [
    "Ask for exactly three bullets",
    "Give the model a reference text about the subject",
    "Use a larger model"
   ],
   "answer": 1,
   "why": "A format or a word limit changes how you ask. A reference text changes what the model knows when it answers.",
   "skill": "context"
  },
  {
   "question": "The harness must shorten the message history. What must it do with a tool call and its results?",
   "options": [
    "Keep the call and remove the results",
    "Keep only the newest result",
    "Keep them all together, or remove them all together"
   ],
   "answer": 2,
   "why": "A call with only some of its results makes the conversation incorrect. The harness treats the message and all its results as one group.",
   "skill": "context"
  },
  {
   "question": "In Python, what is the result of \"Export\" + \"CSV\"?",
   "options": [
    "\"ExportCSV\"",
    "\"Export CSV\"",
    "An error, because you cannot add text"
   ],
   "answer": 0,
   "why": "The + sign joins two pieces of text exactly as they are. If you want a space, you must add it.",
   "skill": "python"
  }
 ],
 "app": {
  "title": "Prompt Side by Side",
  "what": "A small web page that sends two versions of a prompt to the same local model. It shows the two answers next to each other.",
  "steps": [
   "First evening: make a page with two text boxes, and send each text to a local model with Ollama.",
   "Then: show the two answers side by side, with the number of words in each.",
   "Later: save each pair with a short note about which version was better and why."
  ]
 },
 "skill": {
  "title": "find-the-gaps",
  "what": "A Claude Code skill that looks for missing requirements in a request. It asks questions before it changes code.",
  "where": "Save it in your project as .claude/skills/find-the-gaps/SKILL.md. Then ask Claude Code to find the gaps in a request before it starts.",
  "file": "---\nname: find-the-gaps\ndescription: Finds missing requirements in a feature request and asks about them. Use before work on a new feature, or when a request is short or not clear.\n---\n\n# Find the gaps\n\n1. Do not change files during these steps, except for the file in step 7.\n2. Say the request again in one sentence.\n3. Read the related code. Answer as many questions as you can from the code, and do not ask me about those.\n4. Look for gaps in these areas: users and permissions, input checks, errors, empty data, limits, security, and what must not change.\n5. For each gap, write the guess that you would make. Mark it as low cost or high cost if the guess is wrong.\n6. Ask me only about the high-cost gaps. Ask five questions at most, and suggest an answer for each one.\n7. Write the result to SPEC.md: the goal, the requirements, the guesses that you made, what is not included, and how to check that the work is done.\n8. Stop and wait for my approval before you write code.\n"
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
