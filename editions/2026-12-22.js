window.addEdition({
 "date": "2026-12-22",
 "title": "Give your agent fewer, better tools",
 "intro": "Each tool that you give an agent takes space in its context on every call. Today you learn to replace many small tools with a few that finish a job.",
 "start": [
  {
   "kind": "video",
   "label": "Watch",
   "title": "Your Spec Has Bugs. Catch Them Before Your Agent Codes.",
   "url": "https://www.youtube.com/watch?v=0EnLxIbAvYk",
   "minutes": 8
  },
  {
   "kind": "article",
   "label": "Read",
   "title": "MCP Token Cost: I Cut My MCP Server From 15 Tools to 4",
   "url": "https://dev.to/aws-builders/mcp-token-cost-i-cut-my-mcp-server-from-15-tools-to-4-cek",
   "minutes": 9
  },
  {
   "kind": "task",
   "label": "Practice",
   "title": "Turn five small tools into one",
   "minutes": 25
  }
 ],
 "videoNote": "Claude wrote these summaries from the video descriptions. It did not have the transcripts, so the numbers are the speakers' own.",
 "videos": [
  {
   "id": "5cf0220679f0",
   "title": "Your Spec Has Bugs. Catch Them Before Your Agent Codes.",
   "url": "https://www.youtube.com/watch?v=0EnLxIbAvYk",
   "image": "https://i.ytimg.com/vi/0EnLxIbAvYk/maxresdefault.jpg",
   "minutes": 7.8,
   "author": "Rajath Mahendrappa Kotyal, AWS",
   "source": "AI Engineer",
   "date": "2026-11-11",
   "labels": [
    "Vendor: about an AWS product"
   ],
   "summary": "A logic solver checks a spec for rules that conflict or have two meanings, before an agent writes any code."
  },
  {
   "id": "8b1c8c5114ca",
   "title": "Stop Giving Your Agent Tools. Give It a Sandbox",
   "url": "https://www.youtube.com/watch?v=dAoOYFx7ZYw",
   "image": "https://i.ytimg.com/vi/dAoOYFx7ZYw/maxresdefault.jpg",
   "minutes": 14.6,
   "author": "Mikyo King, Arize AI",
   "source": "AI Engineer",
   "date": "2026-10-27",
   "labels": [
    "Vendor: about an Arize product"
   ],
   "summary": "The agent writes code to find and combine tools. In Arize's own test, this used 43% fewer tokens and cost 31% less."
  },
  {
   "id": "345d3de606dd",
   "title": "Use Jev with Claude for small, low-cost decisions",
   "originalTitle": "Claude Opus 5.5 + Jev = 10x Power (I'm Never Going Back)",
   "url": "https://www.youtube.com/watch?v=JcGOyimL30A",
   "image": "https://i.ytimg.com/vi/JcGOyimL30A/maxresdefault.jpg",
   "minutes": 10.1,
   "author": "Miles Deutscher, AI Edge",
   "source": "AI Edge",
   "date": "2026-09-24",
   "labels": [
    "Affiliate links"
   ],
   "summary": "Jev answers with probabilities, not text. See its cost next to Opus, where it helps and how to set it up."
  }
 ],
 "articles": [
  {
   "id": "fc2c8ec79fc8",
   "title": "MCP Token Cost: I Cut My MCP Server From 15 Tools to 4",
   "url": "https://dev.to/aws-builders/mcp-token-cost-i-cut-my-mcp-server-from-15-tools-to-4-cek",
   "image": "https://media2.dev.to/dynamic/image/width=1200,height=627,fit=cover,gravity=auto,format=auto/https%3A%2F%2Fdev-to-uploads.s3.us-east-2.amazonaws.com%2Fuploads%2Farticles%2F4qgkbjxhfzhet61ya4m0.png",
   "minutes": 9,
   "author": "Sarvar Nadaf",
   "source": "DEV Community",
   "date": "2026-10-26",
   "labels": [
    "AI-assisted, says the author"
   ],
   "summary": "The same AWS server, built two times. With 4 tools, one question took 2 calls, not 7, and the tool descriptions were 88% smaller."
  },
  {
   "id": "528c78818480",
   "title": "What is Codemode",
   "url": "https://lucumr.pocoo.org/2026/10/6/codemode/",
   "image": "https://lucumr.pocoo.org/social/2026-10-06-codemode-social.png",
   "minutes": 9,
   "author": "Armin Ronacher",
   "source": "Armin Ronacher",
   "date": "2026-10-06",
   "labels": [
    "Vendor: works on Pi, the tool in the examples"
   ],
   "summary": "An agent can combine tool calls in a short script, so large results stay out of its context. With real examples and open problems."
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
   "part": 1,
   "labels": [
    "TypeScript tutorial",
    "Part 1 of 4: sections 1 and 2",
    "About 45 min to build"
   ],
   "summary": "Build the program around an agent. Part 1 makes the loop and checks each tool call. No API key is necessary."
  }
 ],
 "task": {
  "title": "Turn five small tools into one",
  "why": "You get five small tools for a task list. An agent needs several calls to answer \"What is Ana late with?\" Write one tool that answers it in one call.",
  "minutes": 25,
  "language": "TypeScript",
  "steps": [
   "Open the code in the Playground. Change only the part between START and END.",
   "Select Run, then open the Logs tab.",
   "Correct one FAIL at a time, until all six checks pass."
  ],
  "file": "practice/2026-12-22/task.ts",
  "solutionFile": "practice/2026-12-22/solution.ts",
  "hint": "Start with the parameter: { type: \"string\", enum: [\"ana\", \"ben\", \"all\"] }. The enum tells the model what is permitted, but a model can still send a wrong value. For this reason, run() must check it again before it filters the tasks.",
  "solutionCode": "const OWNERS = [\"ana\", \"ben\", \"all\"];\n\nconst usefulTools: Tool[] = [\n  {\n    name: \"find_overdue_tasks\",\n    description: \"Finds open tasks that are past their due date, the most overdue first. Use it for any question about late work.\",\n    inputSchema: {\n      type: \"object\",\n      properties: { owner: { type: \"string\", enum: OWNERS } },\n      required: [\"owner\"],\n    },\n    run(args) {\n      const owner = args.owner;\n      // The schema tells the model what is permitted. Your code must still check it.\n      if (typeof owner !== \"string\" || !OWNERS.includes(owner)) return `owner must be one of: ${OWNERS.join(\", \")}`;\n      return tasks\n        .filter((t) => t.status === \"open\" && daysLate(t.due) > 0 && (owner === \"all\" || t.owner === owner))\n        .map((t) => ({ id: t.id, title: t.title, daysLate: daysLate(t.due) }))\n        .sort((a, b) => b.daysLate - a.daysLate);\n    },\n  },\n];",
  "code": "// Practice for 22 December 2026: turn five small tools into one useful tool.\n// Select Run, then open the Logs tab to see the results.\n// The checks at the end tell you what is still wrong.\n\nconst TODAY = \"2026-12-22\";\n\ninterface Task { id: string; title: string; owner: string; due: string; status: \"open\" | \"done\"; notes: string }\n\nconst tasks: Task[] = [\n  { id: \"t1\", title: \"Renew the domain\", owner: \"ana\", due: \"2026-12-15\", status: \"open\", notes: \"Registrar login is in the vault.\" },\n  { id: \"t2\", title: \"Send the invoice\", owner: \"ben\", due: \"2026-12-20\", status: \"open\", notes: \"Use the new template.\" },\n  { id: \"t3\", title: \"Fix the login page\", owner: \"ana\", due: \"2026-12-21\", status: \"open\", notes: \"Only fails in Safari.\" },\n  { id: \"t4\", title: \"Update the FAQ\", owner: \"ana\", due: \"2026-12-10\", status: \"done\", notes: \"Published.\" },\n  { id: \"t5\", title: \"Plan the January release\", owner: \"ben\", due: \"2027-01-08\", status: \"open\", notes: \"Draft exists.\" },\n];\n\ninterface Tool {\n  name: string;\n  description: string;\n  inputSchema: { type: \"object\"; properties: Record<string, { type: string; enum?: string[]; description?: string }>; required?: string[] };\n  run(args: Record<string, unknown>): unknown;\n}\n\n// The usual first version: one small tool for each step. To answer \"What is Ana late with?\",\n// an agent must call several of these and put the answer together itself.\nconst id = { type: \"string\", description: \"The id of the task, for example t1. Get it from list_tasks first.\" };\nconst smallTools: Tool[] = [\n  { name: \"list_tasks\", description: \"Lists the ids of all tasks in the system. Use this before the other task tools.\", inputSchema: { type: \"object\", properties: {} }, run: () => tasks.map((t) => t.id) },\n  { name: \"get_task\", description: \"Gets the full record of one task, with every field, for the given id.\", inputSchema: { type: \"object\", properties: { id }, required: [\"id\"] }, run: (a) => tasks.find((t) => t.id === a.id) },\n  { name: \"get_task_owner\", description: \"Gets the name of the person who owns the task with the given id.\", inputSchema: { type: \"object\", properties: { id }, required: [\"id\"] }, run: (a) => tasks.find((t) => t.id === a.id)?.owner },\n  { name: \"get_task_due_date\", description: \"Gets the due date of the task with the given id, as YYYY-MM-DD.\", inputSchema: { type: \"object\", properties: { id }, required: [\"id\"] }, run: (a) => tasks.find((t) => t.id === a.id)?.due },\n  { name: \"get_today\", description: \"Gets the date of today, so that you can compare it with a due date.\", inputSchema: { type: \"object\", properties: {} }, run: () => TODAY },\n];\n\nconst daysLate = (due: string) => Math.round((Date.parse(TODAY) - Date.parse(due)) / 86_400_000);\n\n// ---------- START: change only this part ----------\n\nconst usefulTools: Tool[] = [\n  {\n    name: \"find_overdue_tasks\",\n    description: \"TODO: say what the tool returns and when to use it, in one or two short sentences\",\n    inputSchema: {\n      type: \"object\",\n      properties: {\n        // TODO: add one parameter, \"owner\". Permit only \"ana\", \"ben\" and \"all\".\n      },\n      required: [\"owner\"],\n    },\n    run(args) {\n      // TODO 1: if args.owner is not permitted, return a text that names the permitted values.\n      // TODO 2: find the open tasks with a due date before today. daysLate() helps.\n      // TODO 3: return only id, title and daysLate for each task. Put the latest one first.\n      return [];\n    },\n  },\n];\n\n// ---------- END ----------\n\nconst size = (tools: Tool[]) => JSON.stringify(tools.map(({ name, description, inputSchema }) => ({ name, description, inputSchema }))).length;\nconst tool = usefulTools[0];\nconst same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);\nconst wrong = tool.run({ owner: \"everyone\" });\n\nconst checks: [string, boolean][] = [\n  [\"There is one tool\", usefulTools.length === 1],\n  [\"The description is written, and has 200 characters or fewer\", !tool.description.includes(\"TODO\") && tool.description.length >= 20 && tool.description.length <= 200],\n  [\"The owner parameter permits only ana, ben and all\", same([...(tool.inputSchema.properties.owner?.enum ?? [])].sort(), [\"all\", \"ana\", \"ben\"])],\n  [\"Ana has two late tasks, the latest one first\", same(tool.run({ owner: \"ana\" }), [{ id: \"t1\", title: \"Renew the domain\", daysLate: 7 }, { id: \"t3\", title: \"Fix the login page\", daysLate: 1 }])],\n  [\"The owner \\\"all\\\" finds three late tasks\", (tool.run({ owner: \"all\" }) as unknown[]).length === 3],\n  [\"A wrong owner gets a text that names the permitted values\", typeof wrong === \"string\" && [\"ana\", \"ben\", \"all\"].every((o) => wrong.includes(o))],\n];\nfor (const [name, ok] of checks) console.log(`${ok ? \"PASS\" : \"FAIL\"}  ${name}`);\n\nconst before = size(smallTools);\nconst after = size(usefulTools);\nconsole.log(`\\nTool definitions: ${before} characters before, ${after} after (${Math.round((1 - after / before) * 100)}% smaller).`);\nconsole.log(checks.every(([, ok]) => ok) ? \"All checks passed. Tick the task on the page.\" : \"Not finished yet. Fix the first FAIL.\");\n"
 },
 "quiz": [
  {
   "question": "Your agent has 40 tools and uses 3 of them. What do the other 37 cost?",
   "options": [
    "Nothing, because the agent does not call them",
    "Context space, because their definitions still go to the model",
    "Only the time that it takes to start the server"
   ],
   "answer": 1,
   "why": "Usually, all tool definitions go into the context on each call, used or not. Some systems load definitions only when they are necessary.",
   "skill": "tool-design"
  },
  {
   "question": "In Nadaf's test, why did the server with 4 tools need fewer calls?",
   "options": [
    "It used a faster model with a larger context",
    "It stored the answer from the first server",
    "One tool did all the checks and returned the findings"
   ],
   "answer": 2,
   "why": "find_waste did all the checks inside one call. The first server made the agent call seven tools and combine the results itself.",
   "skill": "tool-design"
  },
  {
   "question": "An agent sends a wrong value to your tool. Which answer helps it most?",
   "options": [
    "\"scope must be one of: account, region, service\"",
    "\"No results\"",
    "\"Error 400\" with the full stack trace"
   ],
   "answer": 0,
   "why": "The agent can correct itself from the first answer. With \"No results\", it can believe that the value was correct and try again without a reason.",
   "skill": "error-design"
  },
  {
   "question": "In Ronacher's description, where does a Codemode script run?",
   "options": [
    "In the same place as the bash commands",
    "In the harness, inside its own sandbox",
    "On the server of the model provider"
   ],
   "answer": 1,
   "why": "It runs in the harness. In Pi, the script has no network and no file system. It can only call more tools.",
   "skill": "agent-architecture"
  },
  {
   "question": "In the harness tutorial, what does the model do when it wants to use a tool?",
   "options": [
    "It asks for the call, and the harness runs it",
    "It runs the tool and tells the harness the result",
    "It sends the call directly to the operating system"
   ],
   "answer": 0,
   "why": "The model proposes and the harness executes. This gives your code the chance to check the arguments and refuse the call.",
   "skill": "agent-architecture"
  }
 ],
 "app": {
  "title": "Tool Diet",
  "what": "A small TypeScript program that shows how much space your tools take. You give it a JSON file with tool definitions, and it shows the largest ones and those that look the same.",
  "steps": [
   "First evening: read the JSON file and print the size of each definition, the largest first.",
   "Then: mark tools whose names or descriptions share most of their words.",
   "Later: get the list directly from an MCP server, and compare it with last week."
  ]
 },
 "skill": {
  "title": "tool-review",
  "what": "A Claude Code skill that reviews your tools each time you add one. It uses the same rules as the practice task.",
  "where": "Save it in your project as .claude/skills/tool-review/SKILL.md. Then ask Claude Code to review your tools.",
  "file": "---\nname: tool-review\ndescription: Reviews the tools of an agent or MCP server for size, overlap and errors. Use when adding or changing a tool, or when an agent picks the wrong tool.\n---\n\n# Tool review\n\n1. List each tool with its name, description and parameters. Count the characters of each definition.\n2. Name the questions that users really ask. For each one, count the tool calls that it needs now.\n3. Find tools that are easy to mix up, and tools that only wrap one API call.\n4. Propose fewer tools. Each one must complete a job, not a step.\n5. For each tool, check these points:\n   - The description says what it returns and when to use it, in two sentences or fewer.\n   - Parameters with a fixed set of values use an enum.\n   - The code checks each value again. An error names the permitted values.\n   - The result has only the fields that the agent needs.\n6. Show a table: tool, keep or merge or remove, and the reason. Do not change code before I approve it.\n"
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
 "footer": "Claude selected these items, wrote the summaries and made the practice task, the quiz and the ideas. The items come from approved sources and passed the quality checks. Labels show when an author has a connection to the subject."
});
