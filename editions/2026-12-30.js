window.addEdition({
 "date": "2026-12-30",
 "title": "Check the rule, not only the result",
 "intro": "A check can pass while the result is still wrong, because the check asks the wrong question. Today you see this in a parser, in medical reports and in an agent that obeys each instruction. You learn how to test the rule itself.",
 "start": [
  {
   "kind": "video",
   "label": "Watch",
   "title": "Find old rules in your Claude Code setup and test them",
   "url": "https://www.youtube.com/watch?v=-K91f75tYjU",
   "minutes": 13
  },
  {
   "kind": "article",
   "label": "Read",
   "title": "Three bugs in Anthropic's verified Rattle parser",
   "url": "https://modulovalue.com/blog/bugs-in-a-verified-parser/",
   "minutes": 4
  },
  {
   "kind": "task",
   "label": "Practice",
   "title": "Build a prompt for a judge model",
   "minutes": 12
  }
 ],
 "videoNote": "Claude wrote these summaries from the video descriptions. It did not use transcripts, so the claims are the speakers' own.",
 "videos": [
  {
   "id": "2613e2550160",
   "title": "Find old rules in your Claude Code setup and test them",
   "originalTitle": "Claude Has Outgrown Your Claude Code Setup (Fix This Now)",
   "url": "https://www.youtube.com/watch?v=-K91f75tYjU",
   "image": "https://i.ytimg.com/vi/-K91f75tYjU/maxresdefault.jpg",
   "minutes": 12.7,
   "author": "Cole Medin",
   "source": "Cole Medin",
   "date": "2026-12-07T23:43:04Z",
   "labels": [
    "Sponsored"
   ],
   "summary": "A newer model can make old instructions unnecessary. The speaker runs an audit on a real setup and questions some of its results."
  },
  {
   "id": "047eb04d1800",
   "title": "How to build an agent that builds the culture — Zach Bruggeman, Ramp",
   "url": "https://www.youtube.com/watch?v=MDI81OaZAD4",
   "image": "https://i.ytimg.com/vi/MDI81OaZAD4/maxresdefault.jpg",
   "minutes": 14.5,
   "author": "Zach Bruggeman, Ramp",
   "source": "AI Engineer",
   "date": "2026-11-20T20:00:36Z",
   "labels": [
    "Vendor: about a Ramp product"
   ],
   "summary": "A team shares its coding agent sessions and shows how each change was checked. One example is a telemetry bug that people debug together."
  },
  {
   "id": "8b762a80bda3",
   "title": "Unlimited SVG - Every Line is Code",
   "url": "https://www.youtube.com/watch?v=Fz2aDazr-B4",
   "image": "https://i.ytimg.com/vi/Fz2aDazr-B4/maxresdefault.jpg",
   "minutes": 9.2,
   "author": "Sam Witteveen",
   "source": "Sam Witteveen",
   "date": "2026-12-06T14:00:13Z",
   "labels": [],
   "summary": "The speaker tests a model that changes images into SVG code, and shows its limits."
  }
 ],
 "articles": [
  {
   "id": "b57b68ee5697",
   "title": "Three bugs in Anthropic's verified Rattle parser",
   "url": "https://modulovalue.com/blog/bugs-in-a-verified-parser/",
   "image": "https://modulovalue.com/assets/posts/bugs-in-a-verified-parser/social_preview.png",
   "minutes": 4,
   "author": "Modestas Valauskas",
   "source": "modulovalue.com",
   "date": "2026-12-18T23:00:00.000Z",
   "labels": [
    "Found through Hacker News"
   ],
   "summary": "A proof shows that code agrees with its specification. Three small examples show that the specification itself can be wrong."
  },
  {
   "id": "f9eb557b5387",
   "title": "Are radiologists out of a job? I tested 8 AI models to find out",
   "url": "https://radaibench.org/articles/why-impressive-radiology-ai-scores-fall-apart-on-real-ct-reports/",
   "image": "https://radaibench.org/og-card.png",
   "minutes": 8,
   "author": "Dr Mark Bekhit",
   "source": "radaibench.org",
   "date": "2026-12-09T00:00:00.000Z",
   "labels": [
    "Found through Hacker News",
    "About evals, not medical advice"
   ],
   "summary": "Models did well on some checklists, but most full reports had a major error. Test the complete task. The numbers are the author's own."
  },
  {
   "id": "a1256c26adc9",
   "title": "AI Agent Guardrails: The Café's New Barista Did Exactly What It Was Told",
   "url": "https://dev.to/thethirdcup/ai-agent-guardrails-the-cafes-new-barista-did-exactly-what-it-was-told-430",
   "image": "https://media2.dev.to/dynamic/image/width=1000,height=420,fit=cover,gravity=auto,format=auto/https%3A%2F%2Fdev-to-uploads.s3.us-east-2.amazonaws.com%2Fuploads%2Farticles%2Fbnrhpw8wnkxc4z4obqjq.png",
   "minutes": 7,
   "author": "Shubhra Pokhariya",
   "source": "DEV Community",
   "date": "2026-12-18T15:17:01Z",
   "labels": [
    "AI-assisted, says the author"
   ],
   "summary": "An agent obeys three instructions and causes damage. Learn four limits to put in code, and a test that needs no model."
  }
 ],
 "task": {
  "title": "Build a prompt for a judge model",
  "why": "New Python idea: start a new line inside text with \\n. AI job: build a prompt for a judge model, with a clear place for the rule, the facts and the answer.",
  "minutes": 12,
  "language": "Python",
  "steps": [
   "Copy the code. Paste it into the online editor in place of the code there.",
   "Change only the part between START and END.",
   "Select Run and correct one FAIL at a time, until all three checks pass."
  ],
  "file": "practice/2026-12-30/task.py",
  "solutionFile": "practice/2026-12-30/solution.py",
  "hint": "Look at the prompt that the program prints. If two parts are on one line, a \\n is missing. If there is no empty line between two parts, count the \\n between them. Do not add spaces next to \\n.",
  "code": "# Practice for 30 December 2026: build a prompt for a judge model.\n# EXAMPLE: \\n inside quotes starts a new line. \"\\n\\n\" also leaves one empty line.\n#   title = \"MENU\" + \"\\n\" + \"Soup\"       # Soup is on the line below MENU\n#   price = \"PRICE\" + \"\\n\" + \"4 euros\"\n#   card = title + \"\\n\\n\" + price        # an empty line is between the two parts\n\n# A judge model reads one answer and decides if it is correct.\n# Each part of the prompt has its own lines, so that the parts do not mix.\nrule = \"Reply PASS only if the date AND the price are correct.\"\nfacts = \"The date is 4 May. The price is 30 dollars.\"\nanswer = \"Your visit is on 4 May and costs 20 dollars.\"\n\n# ---------- START: change only this part ----------\n\n# TODO 1: join \"RULE:\" and rule. Put \"\\n\" between them.\nrule_part = \"\"\n\n# TODO 2: join \"ANSWER:\" and answer. Put \"\\n\" between them.\nanswer_part = \"\"\n\n# TODO 3: join rule_part, facts and answer_part. Put \"\\n\\n\" between them.\nprompt = \"\"\n\n# ---------- END ----------\n\n# You do not have to read the lines below. They check your work.\ngood_rule = \"RULE:\\nReply PASS only if the date AND the price are correct.\"\ngood_answer = \"ANSWER:\\nYour visit is on 4 May and costs 20 dollars.\"\ngood_prompt = good_rule + \"\\n\\n\" + facts + \"\\n\\n\" + good_answer\nprint(\"PASS\" if rule_part == good_rule else \"FAIL\", \"1: the rule starts on its own line\")\nprint(\"PASS\" if answer_part == good_answer else \"FAIL\", \"2: the answer starts on its own line\")\nprint(\"PASS\" if prompt == good_prompt else \"FAIL\", \"3: empty lines divide the three parts\")\nprint(\"Your prompt:\")\nprint(prompt)\n",
  "solutionCode": "# TODO 1: join \"RULE:\" and rule. Put \"\\n\" between them.\nrule_part = \"RULE:\" + \"\\n\" + rule\n\n# TODO 2: join \"ANSWER:\" and answer. Put \"\\n\" between them.\nanswer_part = \"ANSWER:\" + \"\\n\" + answer\n\n# TODO 3: join rule_part, facts and answer_part. Put \"\\n\\n\" between them.\nprompt = rule_part + \"\\n\\n\" + facts + \"\\n\\n\" + answer_part"
 },
 "quiz": [
  {
   "question": "In Valauskas's article, the proof of the Rattle parser is correct. How can the parser still have bugs?",
   "options": [
    "The proof checked only a small part of the code",
    "The specification says something different from what its authors meant",
    "The computer made an error when it checked the proof"
   ],
   "answer": 1,
   "why": "A proof shows that the code agrees with the specification. It cannot show that the specification agrees with the intention.",
   "skill": "specifications"
  },
  {
   "question": "Valauskas shows each bug next to a program that is almost the same and is accepted. Why is this useful?",
   "options": [
    "It makes the parser faster",
    "It proves that the parser has no other bugs",
    "It shows which small difference causes the problem"
   ],
   "answer": 2,
   "why": "This second program is a control. When only a few characters are different, you know where to look.",
   "skill": "specifications"
  },
  {
   "question": "In Bekhit's first test of 70 full CT reports, how many reports from the strongest model had no major error?",
   "options": [
    "13",
    "35",
    "63"
   ],
   "answer": 0,
   "why": "Models had good scores on short checklists with yes or no questions. A complete report gives many more places for an error, so test the task that people really do.",
   "skill": "evals"
  },
  {
   "question": "In the café article, the agent sends approved: true with a request to cancel an order. What does the guard do?",
   "options": [
    "It cancels the order, because the request has an approval",
    "It asks the model if it is sure",
    "It refuses, because only the owner can approve"
   ],
   "answer": 2,
   "why": "The approval must come from a person through a different path. The model's own arguments are not proof.",
   "skill": "agent-safety"
  },
  {
   "question": "In Python, what does print(\"RULE:\" + \"\\n\" + \"Be short.\") show?",
   "options": [
    "One line: RULE:\\nBe short.",
    "Two lines: RULE: and then Be short.",
    "An error, because \\n is not text"
   ],
   "answer": 1,
   "why": "Inside quotes, \\n means \"start a new line\". You type two characters, but Python reads them as one.",
   "skill": "python"
  }
 ],
 "app": {
  "title": "Two Scores",
  "what": "A small web page that scores the same AI answers in two ways: with a short checklist, and as a complete answer. It shows where the two scores do not agree.",
  "steps": [
   "First evening: put five invented answers in a JSON file. Show each answer with three yes or no questions.",
   "Then: add one more question, \"Can a person use this answer with no changes?\" Save both results in the browser.",
   "Later: list the answers that pass the checklist but fail as a complete answer. Write one new checklist question for each."
  ]
 },
 "skill": {
  "title": "test-the-rule",
  "what": "A Claude Code skill that tests a rule or a check with pairs of examples, to find where the rule does not say what you mean.",
  "where": "Save it in your project as .claude/skills/test-the-rule/SKILL.md. Then give Claude Code one rule or one check, and ask it to test the rule.",
  "file": "---\nname: test-the-rule\ndescription: Tests a rule, a validation or an eval check with pairs of examples, to find where it does not agree with its purpose. Use before you trust a new check.\n---\n\n# Test the rule\n\n1. Ask me for one rule or check, and find its code or text. Read it. Do not change it.\n2. Write its purpose in one sentence. Ask me if the sentence is correct. Wait for my answer.\n3. Write five pairs of examples. The two examples in a pair have only one small difference. By the purpose, one must pass and one must fail.\n4. Include an empty value, a very long value, and a result that agrees with the words of the rule but not with its purpose.\n5. Run the check on all ten examples. If a person or a model does the check, show me the examples and ask before you use a paid model.\n6. Show a table: the example, the result that the purpose needs, and the real result.\n7. For each difference, say which one is wrong: the code, the rule or my purpose.\n8. Recommend one change. After I approve it, change the rule and keep the pairs as tests.\n"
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
