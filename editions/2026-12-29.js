window.addEdition({
 "date": "2026-12-29",
 "title": "Save the reason with the decision",
 "intro": "An AI system can say no to a person today, and the person can ask why months later. By then, the prompt and the rules can be different. Today you learn what to save at the moment of the decision, and which decisions to keep in fixed code.",
 "start": [
  {
   "kind": "video",
   "label": "Watch",
   "title": "Why a One-Line Change Can Break Your Whole Stack - Cole Gannaway, Qodo",
   "url": "https://www.youtube.com/watch?v=YqxpPI7YUjE",
   "minutes": 15
  },
  {
   "kind": "article",
   "label": "Read",
   "title": "Can you prove why your AI declined a customer?",
   "url": "https://dev.to/startupcafe/can-you-prove-why-your-ai-declined-a-customer-2p00",
   "minutes": 4
  },
  {
   "kind": "task",
   "label": "Practice",
   "title": "Write a record of one AI decision",
   "minutes": 12
  }
 ],
 "videoNote": "Claude wrote these summaries from the video descriptions. It did not use transcripts, so the claims are the speakers' own.",
 "videos": [
  {
   "id": "ba9a590fcb0a",
   "title": "Why a One-Line Change Can Break Your Whole Stack - Cole Gannaway, Qodo",
   "url": "https://www.youtube.com/watch?v=YqxpPI7YUjE",
   "image": "https://i.ytimg.com/vi/YqxpPI7YUjE/maxresdefault.jpg",
   "minutes": 14.9,
   "author": "Cole Gannaway, Qodo",
   "source": "AI Engineer",
   "date": "2026-10-29",
   "labels": [
    "Vendor: about a Qodo product"
   ],
   "summary": "A small change to data can break other programs that use it. Learn which review rules can find this before release."
  },
  {
   "id": "0247398ac06d",
   "title": "The Home Repo: The effortless multi-repo agent setup",
   "url": "https://www.youtube.com/watch?v=hWe-j78vNpc",
   "image": "https://i.ytimg.com/vi/hWe-j78vNpc/maxresdefault.jpg",
   "minutes": 8.9,
   "author": "Matt Pocock",
   "source": "Matt Pocock",
   "date": "2026-11-12",
   "labels": [],
   "summary": "Keep shared skills in one repository, with pointers to your other projects. An agent can then find its way between them."
  },
  {
   "id": "be7e80d16dd9",
   "title": "Connect Claude agents to Slack in seven steps",
   "url": "https://www.youtube.com/watch?v=PL0rKzb-0K0",
   "image": "https://i.ytimg.com/vi/PL0rKzb-0K0/maxresdefault.jpg",
   "minutes": 13.6,
   "author": "AI Edge",
   "source": "AI Edge",
   "date": "2026-10-15",
   "labels": [],
   "originalTitle": "How 5 AI Agents Run My Company While I Sleep",
   "summary": "The speaker shows seven steps to set up Claude agents that work through Slack."
  }
 ],
 "articles": [
  {
   "id": "3155b5aca52c",
   "title": "Can you prove why your AI declined a customer?",
   "url": "https://dev.to/startupcafe/can-you-prove-why-your-ai-declined-a-customer-2p00",
   "image": "https://media2.dev.to/dynamic/image/width=1000,height=420,fit=cover,gravity=auto,format=auto/https%3A%2F%2Fdev-to-uploads.s3.us-east-2.amazonaws.com%2Fuploads%2Farticles%2Fnxzmhdp0mtr1rfbc3gxs.png",
   "minutes": 4,
   "author": "Nnamdi Felix Ibe",
   "source": "DEV Community",
   "date": "2026-12-19",
   "labels": [
    "AI-assisted, says the author"
   ],
   "summary": "A small Python function saves four things for each AI decision: the input, the version, the result and the reason."
  },
  {
   "id": "fc98d343b72f",
   "title": "Over 400 comments fixed my AI audit record",
   "url": "https://dev.to/startupcafe/over-400-comments-fixed-my-ai-audit-record-2en7",
   "image": "https://media2.dev.to/dynamic/image/width=1000,height=420,fit=cover,gravity=auto,format=auto/https%3A%2F%2Fdev-to-uploads.s3.us-east-2.amazonaws.com%2Fuploads%2Farticles%2Frp6ssff2asllmku6xs7z.png",
   "minutes": 6,
   "author": "Nnamdi Felix Ibe",
   "source": "DEV Community",
   "date": "2026-12-27",
   "labels": [
    "AI-assisted, says the author"
   ],
   "summary": "Readers found weak points in the first record. Learn to save the rule itself, mark each document version and keep the record safe from changes."
  },
  {
   "id": "1875fdf8e33e",
   "title": "How to Stop an AI Agent from Inventing Nigerian Postcodes",
   "url": "https://www.freecodecamp.org/news/how-to-stop-an-ai-agent-from-inventing-nigerian-postcodes/",
   "image": "https://cdn.hashnode.com/uploads/covers/5e1e335a7a1d3fcc59028c64/fc6aa940-cdca-4307-8416-682b5d660091.png",
   "minutes": 14,
   "author": "Kayode Adeniyi",
   "source": "freeCodeCamp",
   "date": "2026-10-14",
   "tutorial": true,
   "labels": [
    "Python tutorial",
    "About 45 min to build",
    "Uses the author's own free package",
    "Live lookups need a free key, but are optional",
    "Intermediate",
    "Free"
   ],
   "summary": "A model can invent a postcode that looks correct. Use fixed code to check its format, and ask the user before you correct it.",
   "level": "intermediate",
   "language": "Python"
  }
 ],
 "task": {
  "title": "Write a record of one AI decision",
  "why": "New Python idea: change a number into text with str(), so that + can join it. AI job: save the version, the result and the reason for one decision by a model.",
  "minutes": 12,
  "language": "Python",
  "steps": [
   "Copy the code. Paste it into the online editor in place of the code there.",
   "Change only the part between START and END.",
   "Select Run and correct one FAIL at a time, until all three checks pass."
  ],
  "file": "practice/2026-12-29/task.py",
  "solutionFile": "practice/2026-12-29/solution.py",
  "hint": "If you see a TypeError, + has text on one side and a number on the other. Find the number and look at how the example changes it. If a check says FAIL, compare the spaces in your text.",
  "code": "# Practice for 29 December 2026: write a record of one AI decision.\n# EXAMPLE: + joins text only. str() changes a number into text, so that + can join it.\n#   seats = 4\n#   note = \"Seats: \" + str(seats)          # note is \"Seats: 4\"\n#   full = note + \" | \" + \"Table: A\"       # full is \"Seats: 4 | Table: A\"\n\n# A model gives each refund request a score. A low score means no refund.\n# In March, the customer asks why. The record must have the answer.\nprompt_version = 11    # the version of the prompt that ran\nscore = 41             # the score that the model gave\nlimit = 60             # the lowest score for a refund on that day\ndecision = \"declined\"\n\n# ---------- START: change only this part ----------\n\n# TODO 1: join \"Prompt version: \" and prompt_version. Use str() for the number.\nversion = \"\"\n\n# TODO 2: join \"Score \", score, \" is below the limit of \" and limit. Use str() two times.\nreason = \"\"\n\n# TODO 3: join version, decision and reason. Put \" | \" between them.\nrecord = \"\"\n\n# ---------- END ----------\n\n# You do not have to read the lines below. They check your work.\ngood_version = \"Prompt version: 11\"\ngood_reason = \"Score 41 is below the limit of 60\"\ngood_record = good_version + \" | declined | \" + good_reason\nprint(\"PASS\" if version == good_version else \"FAIL\", \"1: the record names the version that ran\")\nprint(\"PASS\" if reason == good_reason else \"FAIL\", \"2: the reason has the real numbers\")\nprint(\"PASS\" if record == good_record else \"FAIL\", \"3: the record has all three parts\")\nprint(\"Your record:\", record)\n",
  "solutionCode": "# TODO 1: join \"Prompt version: \" and prompt_version. Use str() for the number.\nversion = \"Prompt version: \" + str(prompt_version)\n\n# TODO 2: join \"Score \", score, \" is below the limit of \" and limit. Use str() two times.\nreason = \"Score \" + str(score) + \" is below the limit of \" + str(limit)\n\n# TODO 3: join version, decision and reason. Put \" | \" between them.\nrecord = version + \" | \" + decision + \" | \" + reason"
 },
 "quiz": [
  {
   "question": "In Ibe's first article, which four things go into the record of each decision?",
   "options": [
    "The input, the version, the result and the reason",
    "The name, the email, the date and the price",
    "The full prompt, the response time, the status code and the cost"
   ],
   "answer": 0,
   "why": "Normal logs show the time and the status code. They do not show why the system said no.",
   "skill": "records"
  },
  {
   "question": "Why does Ibe say not to ask the model for its reason and save that answer?",
   "options": [
    "The answer uses too many tokens",
    "The law does not permit it",
    "The explanation can leave out what really changed the result"
   ],
   "answer": 2,
   "why": "He refers to a 2023 study by Turpin and others. Save things that you can check, such as the prompt version and the rule.",
   "skill": "records"
  },
  {
   "question": "In the second article, why is the name of a rule not sufficient in the record?",
   "options": [
    "Names are too long for a log",
    "The rule can change later, but its name stays the same",
    "A model cannot read the name"
   ],
   "answer": 1,
   "why": "Save the values that the rule used and the result of each part. Then a later change to the rule does not change the record.",
   "skill": "records"
  },
  {
   "question": "In the postcode tutorial, the code finds a typing error and a probable correction. What does it do?",
   "options": [
    "It corrects the postcode and continues",
    "It asks the model to decide",
    "It refuses the postcode and asks the user to confirm the correction"
   ],
   "answer": 2,
   "why": "A correction is a guess. It must not go into a database or a paid call before the user confirms it.",
   "skill": "agent-safety"
  },
  {
   "question": "In Python, what does \"Version \" + str(7) give?",
   "options": [
    "An error, because 7 is a number",
    "The text \"Version 7\"",
    "The text \"Version str(7)\""
   ],
   "answer": 1,
   "why": "str(7) changes the number into the text \"7\". Then + can join the two pieces of text. Without str(), Python shows a TypeError.",
   "skill": "python"
  }
 ],
 "app": {
  "title": "Rebuild the Decision",
  "what": "A small web page that tests your decision records. It hides the result, and you try to find it from the other fields.",
  "steps": [
   "First evening: put five invented records in a JSON file. Show one record on the page with its result hidden.",
   "Then: add buttons for approved, declined and needs review. Show the real result after each choice.",
   "Later: count the records that you could not rebuild, and list the fields that were missing."
  ]
 },
 "skill": {
  "title": "decision-record",
  "what": "A Claude Code skill that finds the places where your code uses a model's answer to make a decision, and adds a record there.",
  "where": "Save it in your project as .claude/skills/decision-record/SKILL.md. Then ask Claude Code to check the decision records in your project.",
  "file": "---\nname: decision-record\ndescription: Finds code that uses a model's output to make a decision, and adds a record of each decision. Use when a feature approves, declines, ranks or routes something with AI.\n---\n\n# Decision record\n\n1. Find each place where a model's output changes what the program does. List the file, the line and the decision.\n2. For each place, say which of these the code saves now: the input that the model used, the model and prompt version, the result, and the rule with its values.\n3. Show me the list. Recommend the one place where a missing record matters most. Wait for my approval.\n4. Add one small function that writes one record for each decision, at the time of the decision. Do not change the decision.\n5. Do not save names, emails, keys or full prompts. If a customer id is necessary, ask me how to protect it.\n6. Save \"needs review\" as a result of its own. Do not leave it empty.\n7. Write a test that makes one decision, reads the record and finds the same result from the saved values.\n8. Tell me who can change or delete the records, and how long they stay.\n"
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
