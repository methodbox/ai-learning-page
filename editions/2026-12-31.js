window.addEdition({
 "date": "2026-12-31",
 "title": "Measure before you choose",
 "intro": "A guess about AI often sounds exact. Today you see time estimates that are far too long, and a gain that is only noise. You learn to measure, and to repeat the measurement before you choose.",
 "start": [
  {
   "kind": "video",
   "label": "Watch",
   "title": "Stop Shipping LLM Settings That Only Win on Paper - Rohan Pandey & Balaji Varadarajan, DigitalOcean",
   "url": "https://www.youtube.com/watch?v=cWrYEBlWpcY",
   "minutes": 6
  },
  {
   "kind": "article",
   "label": "Read",
   "title": "What Actually Determines AI Agent Runtime",
   "url": "https://dev.to/dannwaneri/what-actually-determines-ai-agent-runtime-2nl8",
   "minutes": 5
  },
  {
   "kind": "task",
   "label": "Practice",
   "title": "Find out if a new prompt is really better",
   "minutes": 12
  }
 ],
 "videoNote": "Claude wrote these summaries from the video descriptions and public notes about the talks. It did not use transcripts of its own, so the claims are the speakers' own.",
 "videos": [
  {
   "id": "c980a50a8614",
   "title": "Stop Shipping LLM Settings That Only Win on Paper - Rohan Pandey & Balaji Varadarajan, DigitalOcean",
   "url": "https://www.youtube.com/watch?v=cWrYEBlWpcY",
   "image": "https://i.ytimg.com/vi/cWrYEBlWpcY/maxresdefault.jpg",
   "minutes": 5.6,
   "author": "Rohan Pandey & Balaji Varadarajan, DigitalOcean",
   "source": "AI Engineer",
   "date": "2026-11-12T00:00:27Z",
   "labels": [
    "Vendor: about DigitalOcean systems"
   ],
   "summary": "An agent changes the settings of a model server, measures each change and restores bad ones. One 4% gain was only noise."
  },
  {
   "id": "1e20a595663c",
   "title": "When Running Your Own AI Models Beats Paying for APIs - Steven Latré, imec",
   "url": "https://www.youtube.com/watch?v=9-Y_oS9OBLc",
   "image": "https://i.ytimg.com/vi/9-Y_oS9OBLc/maxresdefault.jpg",
   "minutes": 18.5,
   "author": "Steven Latré, imec",
   "source": "AI Engineer",
   "date": "2026-10-31T08:00:24Z",
   "labels": [],
   "summary": "Compare the cost of your own GPUs with the cost of an API. In imec's figures, it depends on how busy the GPUs are."
  },
  {
   "id": "051360c800b1",
   "title": "How to Go From Software Engineer to AI Engineer in 2026",
   "url": "https://www.youtube.com/watch?v=apRd42OdRi0",
   "image": "https://i.ytimg.com/vi/apRd42OdRi0/maxresdefault.jpg",
   "minutes": 10.7,
   "author": "Jean Lee",
   "source": "Jean Lee",
   "date": "2026-11-04T15:07:21Z",
   "labels": [
    "Sponsored"
   ],
   "summary": "A learning order for software engineers who want to build with AI: context, document search (RAG), agents and evals."
  }
 ],
 "articles": [
  {
   "id": "9ece3ebc280f",
   "title": "What Actually Determines AI Agent Runtime",
   "url": "https://dev.to/dannwaneri/what-actually-determines-ai-agent-runtime-2nl8",
   "image": "https://media2.dev.to/dynamic/image/width=1000,height=420,fit=cover,gravity=auto,format=auto/https%3A%2F%2Fdev-to-uploads.s3.us-east-2.amazonaws.com%2Fuploads%2Farticles%2Ffzdafzqb2wg17ox7oj2s.jpg",
   "minutes": 5,
   "author": "Daniel Nwaneri",
   "source": "DEV Community",
   "date": "2026-12-09T09:06:38Z",
   "labels": [
    "AI-assisted, says the author"
   ],
   "summary": "In the author's small test, a model's time estimates were 3 to 8.5 times too long. Learn to measure agent runs instead."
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
    "Part 1 of 2: from the start to Step 2",
    "About 40 min to build",
    "Runs a model on your computer with Ollama",
    "Intermediate",
    "Free"
   ],
   "summary": "Part 1 connects three small agents in plain Python: one plans, one teaches and one writes a quiz. It also times each step.",
   "tutorial": true,
   "part": 1,
   "level": "intermediate",
   "language": "Python"
  }
 ],
 "task": {
  "title": "Find out if a new prompt is really better",
  "why": "New Python idea: subtract with -, and use it with an average. AI job: compare the gain from a new prompt with the noise between two equal runs.",
  "minutes": 12,
  "language": "Python",
  "steps": [
   "Copy the code. Paste it into the online editor in place of the code there.",
   "Change only the part between START and END.",
   "Select Run and correct one FAIL at a time, until all three checks pass."
  ],
  "file": "practice/2026-12-31/task.py",
  "solutionFile": "practice/2026-12-31/solution.py",
  "hint": "For an average, Python must add before it divides, so look at the ( ) in the example. For the other two gaps, the order is important: the number that you take away comes last.",
  "code": "# Practice for 31 December 2026: find out if a new prompt is really better.\n# EXAMPLE: - takes one number away from another. Python does the part in ( ) first.\n#   monday = 12\n#   friday = 20\n#   change = friday - monday            # change is 8\n#   middle = (monday + friday) / 2      # the average of two numbers: 16.0\n\n# The same 100 test cases ran two times with the old prompt.\n# Nothing changed between the two runs, but the score moved. This is called noise.\nold_run_1 = 76         # test cases that passed in the first run\nold_run_2 = 80         # test cases that passed in the second run\n\n# The new prompt also ran two times. This is the average of its two scores.\nnew_average = 81\n\n# ---------- START: change only this part ----------\n\n# TODO 1: calculate the average of old_run_1 and old_run_2.\nold_average = 0\n\n# TODO 2: calculate the gain: take old_average away from new_average.\ngain = 0\n\n# TODO 3: calculate the noise: take old_run_1 away from old_run_2.\nnoise = 0\n\n# ---------- END ----------\n\n# You do not have to read the lines below. They check your work.\nprint(\"PASS\" if old_average == 78 else \"FAIL\", \"1: the average score of the old prompt\")\nprint(\"PASS\" if gain == 3 else \"FAIL\", \"2: the gain from the new prompt\")\nprint(\"PASS\" if noise == 4 else \"FAIL\", \"3: the change with no new prompt\")\nprint(\"Gain:\", gain, \"points. Noise:\", noise, \"points.\")\nprint(\"If the gain is not larger than the noise, do more runs before you choose.\")\n",
  "solutionCode": "# TODO 1: calculate the average of old_run_1 and old_run_2.\nold_average = (old_run_1 + old_run_2) / 2\n\n# TODO 2: calculate the gain: take old_average away from new_average.\ngain = new_average - old_average\n\n# TODO 3: calculate the noise: take old_run_1 away from old_run_2.\nnoise = old_run_2 - old_run_1"
 },
 "quiz": [
  {
   "question": "In Nwaneri's test, how did the model's time estimates compare with the real times?",
   "options": [
    "They were too short",
    "They were 3 to 8.5 times too long",
    "They were correct for short tasks"
   ],
   "answer": 1,
   "why": "The model does not see a clock. It repeats patterns from text about human work. The test was small: one model, one repository and five tasks.",
   "skill": "measurement"
  },
  {
   "question": "Nwaneri split the time of each run into parts. Which part was the largest?",
   "options": [
    "The time of the model",
    "The time of the tools",
    "The time to start Claude Code"
   ],
   "answer": 0,
   "why": "The model used 59% to 90% of each run in this test. All the tasks only read files, so a slow build or test can change the result.",
   "skill": "agents"
  },
  {
   "question": "In Shah's study guide program, what does the teacher agent get as its input?",
   "options": [
    "The quiz questions",
    "The finished study guide",
    "The outline from the planner agent"
   ],
   "answer": 2,
   "why": "Each agent does one job and gives its result to the next one: plan, notes, then quiz.",
   "skill": "workflows"
  },
  {
   "question": "When does Shah recommend more than one agent?",
   "options": [
    "When separate jobs clearly make the result better",
    "For each task, because more agents are faster",
    "Only when you use a paid model"
   ],
   "answer": 0,
   "why": "If one agent can do the task well, more agents only add delay and more parts that can fail.",
   "skill": "workflows"
  },
  {
   "question": "The same prompt gets 76 and then 80 points. A new prompt has an average that is 3 points higher than the old average. What is the best next step?",
   "options": [
    "Release the new prompt",
    "Remove the new prompt",
    "Do more runs with both prompts"
   ],
   "answer": 2,
   "why": "The score moved 4 points with no change, so a gain of 3 points can be noise. More runs give a clearer answer.",
   "skill": "evals"
  }
 ],
 "app": {
  "title": "Guess and Clock",
  "what": "A small web page that saves two times for each agent task: the time that the model estimated, and the real time.",
  "steps": [
   "First evening: make a form with the task name, the estimate and the real time in minutes. Save the rows in the browser.",
   "Then: add a start and stop button, so that the page measures the real time. Show how many times too long or too short each estimate was.",
   "Later: group the rows by type of task. Show the shortest and longest real time, and use them to set a time limit for the next run."
  ]
 },
 "skill": {
  "title": "fair-comparison",
  "what": "A Claude Code skill that compares two prompts, models or settings with repeated runs, and says if the difference is larger than the noise.",
  "where": "Save it in your project as .claude/skills/fair-comparison/SKILL.md. Then tell Claude Code which two versions to compare.",
  "file": "---\nname: fair-comparison\ndescription: Compares two prompts, models or settings with repeated runs, and reports if the difference is larger than the noise. Use before you replace one version with another.\n---\n\n# Fair comparison\n\n1. Ask me for version A, version B and the one number that decides, such as passed test cases, time or cost.\n2. Find the differences between A and B. If there is more than one, list them and ask me which one to test.\n3. Find the test cases. Use the same cases, in the same order, for both versions.\n4. Tell me the number of runs and the expected cost. Start with three runs of each version. Wait for my approval.\n5. Run A and B in turns: A, B, A, B, A, B. Save each result in a file. Do not remove a bad run. If a run has an error, record it.\n6. Show a table with each run, the average, the lowest and the highest result of each version.\n7. Compare the two ranges. If they overlap, write \"No clear difference\" and say how many more runs can help.\n8. If one version is clearly better, also show the test cases that became worse.\n9. Recommend A, B or more runs. Do not change the project until I approve it.\n"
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
