window.addEdition({
 "date": "2027-01-02",
 "title": "Put the cheap check first",
 "intro": "A large model or a careful person is an expensive check. Today you learn to put a small, cheap check first, to choose its limit, and to know when a person must look.",
 "start": [
  {
   "kind": "video",
   "label": "Watch",
   "title": "The Agents Were Fine. Everything Around Them Broke. - Joey Wang, Harvey",
   "url": "https://www.youtube.com/watch?v=ktbAVYsAxpk",
   "minutes": 13
  },
  {
   "kind": "article",
   "label": "Read",
   "title": "Not Everything Needs an LLM",
   "url": "https://newsletter.posthog.com/p/decision-models",
   "minutes": 7
  },
  {
   "kind": "task",
   "label": "Practice",
   "title": "Calculate what a cheap first check saves",
   "minutes": 12
  }
 ],
 "videoNote": "Claude wrote these summaries from the video descriptions, not from transcripts, so the claims are the speakers' own.",
 "videos": [
  {
   "id": "df8646c2418a",
   "title": "The Agents Were Fine. Everything Around Them Broke. - Joey Wang, Harvey",
   "url": "https://www.youtube.com/watch?v=ktbAVYsAxpk",
   "image": "https://i.ytimg.com/vi/ktbAVYsAxpk/maxresdefault.jpg",
   "minutes": 13,
   "author": "Joey Wang, Harvey",
   "source": "AI Engineer",
   "date": "2026-11-10T02:00:24Z",
   "labels": [
    "About the speaker's own internal tool"
   ],
   "summary": "Three stories from a company where agents write many changes. Learn what broke around them, such as alerts and the merge queue, and the fixes."
  },
  {
   "id": "3fd9b55737e9",
   "title": "Every Correction You Give Your Agent Is Data - Brian Douglas, Paper Compute",
   "url": "https://www.youtube.com/watch?v=vg3JdjGuJwM",
   "image": "https://i.ytimg.com/vi/vg3JdjGuJwM/maxresdefault.jpg",
   "minutes": 12.8,
   "author": "Brian Douglas, Paper Compute",
   "source": "AI Engineer",
   "date": "2026-11-10T17:57:20Z",
   "labels": [
    "Vendor: shows the speaker's own products"
   ],
   "summary": "Save your agent sessions and label the moments when you correct the agent. Then turn those corrections into a skill that you can test."
  },
  {
   "id": "362c9eec9baf",
   "title": "How to Build an AI Agent for Every Part of Your Life",
   "url": "https://www.youtube.com/watch?v=SJywU4UQryQ",
   "image": "https://i.ytimg.com/vi/SJywU4UQryQ/maxresdefault.jpg",
   "minutes": 27.9,
   "author": "Dan Martell",
   "source": "Dan Martell",
   "date": "2026-10-28T13:00:28Z",
   "labels": [
    "Accepted, not checked"
   ],
   "summary": "How to set up a first agent with no code, then build more agents for email, travel and business numbers."
  }
 ],
 "articles": [
  {
   "id": "233f4988e8c3",
   "title": "Not Everything Needs an LLM",
   "url": "https://newsletter.posthog.com/p/decision-models",
   "image": "https://substackcdn.com/image/fetch/$s_!wD8h!,w_1200,h_675,c_fill,f_jpg,q_auto:good,fl_progressive:steep,g_auto/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Ff406379a-4ff2-4e21-aaac-69cda7d7b37e_1200x630.png",
   "minutes": 7,
   "author": "Jina Yoon",
   "source": "newsletter.posthog.com",
   "date": "2026-11-09T00:00:00.000Z",
   "labels": [
    "Found through Hacker News",
    "Vendor: about PostHog's own products"
   ],
   "summary": "Use a small decision model for simple questions, and choose its limit by the mistake that costs more. Includes failures from real use."
  },
  {
   "id": "fdb3c1f197ba",
   "title": "How the Claude Code team thinks about verification",
   "url": "https://claude.dev/blog/how-the-claude-code-team-thinks-about-verification/",
   "image": "https://claude.dev/blog/how-the-claude-code-team-thinks-about-verification/og.png",
   "minutes": 10,
   "author": "Addy Osmani",
   "source": "claude.dev",
   "date": "2026-11-16T00:00:00.000Z",
   "labels": [
    "Found through Hacker News",
    "Vendor: about an Anthropic product"
   ],
   "summary": "Learn three types of tests for code from agents, when to call a person, and how to protect a check from the change it judges."
  }
 ],
 "task": {
  "title": "Calculate what a cheap first check saves",
  "why": "New Python idea: float() changes text into a decimal number. AI job: calculate the daily cost when a small model decides which messages go to a large model.",
  "minutes": 12,
  "language": "Python",
  "steps": [
   "Copy the code. Paste it into the online editor in place of the code there.",
   "Change only the part between START and END.",
   "Select Run and correct one FAIL at a time, until all three checks pass."
  ],
  "file": "practice/2027-01-02/task.py",
  "solutionFile": "practice/2027-01-02/solution.py",
  "hint": "The quotes around 0.02 make it text. Look at how the example makes height from height_text. Do TODO 1 first, because TODO 2 needs the number.",
  "code": "# Practice for 2 January 2027: calculate what a cheap first check saves.\n# EXAMPLE: float() changes text into a decimal number, so that you can calculate with it.\n#   height_text = \"1.5\"                    # the quotes show that this is text\n#   height = float(height_text)            # height is the number 1.5\n#   two_walls = height * 2                 # two_walls is 3.0\n\n# A small, cheap model checks each message first.\n# Only the messages that it flags go to the large model.\n# A tool gives the flagged part as text: \"0.02\" means 2 of each 100 messages.\n# The prices are examples, not real prices.\nflagged_text = \"0.02\"\nmessages = 10000       # the number of messages each day\nsmall_price = 0.0001   # dollars for one message to the small model\nlarge_price = 0.01     # dollars for one message to the large model\n\n# ---------- START: change only this part ----------\n\n# TODO 1: use float() to change flagged_text into a number.\nflagged = 0\n\n# TODO 2: multiply messages by flagged, then by large_price.\nlarge_cost = 0\n\n# TODO 3: multiply messages by small_price, then add large_cost.\ntotal_cost = 0\n\n# ---------- END ----------\n\n# You do not have to read the lines below. They check your work.\n# round() removes very small errors that computers make with decimal numbers.\nprint(\"PASS\" if flagged == 0.02 else \"FAIL\", \"1: the flagged part is a number\")\nprint(\"PASS\" if round(large_cost, 6) == 2 else \"FAIL\", \"2: the cost of the large model for the flagged messages\")\nprint(\"PASS\" if round(total_cost, 6) == 3 else \"FAIL\", \"3: the cost of the two models together\")\nprint(\"With the cheap check:\", round(total_cost, 2), \"dollars each day.\")\nprint(\"With only the large model:\", round(messages * large_price, 2), \"dollars each day.\")\n",
  "solutionCode": "# TODO 1: use float() to change flagged_text into a number.\nflagged = float(flagged_text)\n\n# TODO 2: multiply messages by flagged, then by large_price.\nlarge_cost = messages * flagged * large_price\n\n# TODO 3: multiply messages by small_price, then add large_cost.\ntotal_cost = messages * small_price + large_cost"
 },
 "quiz": [
  {
   "question": "PostHog's check for personal data has a low limit of 0.4. Why?",
   "options": [
    "A missed name costs more than one extra call to the large model",
    "The small model cannot give a score above 0.5",
    "A low limit sends fewer summaries to the large model"
   ],
   "answer": 0,
   "why": "A false alarm costs one extra call. A miss stores personal data as clean. The more costly mistake sets the limit.",
   "skill": "evals"
  },
  {
   "question": "PostHog changed to a new version of the same decision model. What happened to the limits?",
   "options": [
    "They stayed correct, because the questions were the same",
    "The new version did not need limits",
    "They had to be set again, with examples labeled by people"
   ],
   "answer": 2,
   "why": "The same score can mean something different in a new version. Set the limit for each task and each model, and test it with labeled data.",
   "skill": "models"
  },
  {
   "question": "In Osmani's article, a check still fails after three rounds of corrections by Claude. What happens next?",
   "options": [
    "Claude removes the check",
    "Claude stops and brings in a person",
    "A second agent approves the change"
   ],
   "answer": 1,
   "why": "Nobody can read every change. The team uses failures as one way to decide which changes need a person.",
   "skill": "workflows"
  },
  {
   "question": "Why does the code reviewer read its rules from the main code and not from the proposed change?",
   "options": [
    "A change must not be able to edit the check that judges it",
    "The main code is faster to read",
    "The proposed change cannot contain text files"
   ],
   "answer": 0,
   "why": "If a change can edit its own rules, a pass proves nothing. Keep the rules in a place that the change cannot reach.",
   "skill": "code review"
  },
  {
   "question": "In Python, score is \"0.5\". What does float(score) * 2 give?",
   "options": [
    "\"0.50.5\"",
    "1.0",
    "An error"
   ],
   "answer": 1,
   "why": "float() changes the text into the number 0.5, and then * multiplies it. Without float(), Python repeats the text: \"0.50.5\".",
   "skill": "python"
  }
 ],
 "app": {
  "title": "Limit Finder",
  "what": "A small web page that helps you choose the limit for a yes/no check. You move a slider and see the cost of each type of mistake.",
  "steps": [
   "First evening: make a table with 20 examples. Each one has a score from 0 to 1 and the correct answer, yes or no. Add a slider for the limit.",
   "Then: count the false alarms and the misses at each position of the slider. Let the user give a price for each mistake, and show the total cost.",
   "Later: mark the limit with the lowest cost. Keep ten other examples apart, and show if the same limit also works for them."
  ]
 },
 "skill": {
  "title": "observe-first",
  "what": "A Claude Code skill that adds a new automatic check in a safe way: it first records what the check would block, and blocks nothing.",
  "where": "Save it in your project as .claude/skills/observe-first/SKILL.md. Then tell Claude Code which check you want to add.",
  "file": "---\nname: observe-first\ndescription: Adds a new automatic check to a project in observe mode, so that it records problems before it can block work. Use when adding a commit check, a CI check or a limit for a model's output.\n---\n\n# Observe first\n\n1. Ask me what the check must find, and which mistake costs more: a false alarm or a miss.\n2. Look for a check in this project that already does this job. If there is one, show it and stop.\n3. Write the check with three modes: off, observe and enforce. Start in observe mode.\n4. In observe mode, the check must never block. It records the date, the item, the result and the reason. Do not record secrets or personal data.\n5. Run the check on ten old examples with a known result, if the project has them. Show a table: the example, the correct result and the result of the check.\n6. Show me each false alarm and each miss. Suggest the smallest change to the rule. Do not change the examples to make the check pass.\n7. Tell me how to read the record, and suggest a date to look at it again.\n8. Change the mode to enforce only when I approve it. Keep the mode setting in a place that the checked change cannot edit. Each block must say what failed and how to correct it.\n"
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
