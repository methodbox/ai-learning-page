// Practice for 22 December 2026: turn five small tools into one useful tool.
// Select Run, then open the Logs tab to see the results.
// The checks at the end tell you what is still wrong.

const TODAY = "2026-12-22";

interface Task { id: string; title: string; owner: string; due: string; status: "open" | "done"; notes: string }

const tasks: Task[] = [
  { id: "t1", title: "Renew the domain", owner: "ana", due: "2026-12-15", status: "open", notes: "Registrar login is in the vault." },
  { id: "t2", title: "Send the invoice", owner: "ben", due: "2026-12-20", status: "open", notes: "Use the new template." },
  { id: "t3", title: "Fix the login page", owner: "ana", due: "2026-12-21", status: "open", notes: "Only fails in Safari." },
  { id: "t4", title: "Update the FAQ", owner: "ana", due: "2026-12-10", status: "done", notes: "Published." },
  { id: "t5", title: "Plan the January release", owner: "ben", due: "2027-01-08", status: "open", notes: "Draft exists." },
];

interface Tool {
  name: string;
  description: string;
  inputSchema: { type: "object"; properties: Record<string, { type: string; enum?: string[]; description?: string }>; required?: string[] };
  run(args: Record<string, unknown>): unknown;
}

// The usual first version: one small tool for each step. To answer "What is Ana late with?",
// an agent must call several of these and put the answer together itself.
const id = { type: "string", description: "The id of the task, for example t1. Get it from list_tasks first." };
const smallTools: Tool[] = [
  { name: "list_tasks", description: "Lists the ids of all tasks in the system. Use this before the other task tools.", inputSchema: { type: "object", properties: {} }, run: () => tasks.map((t) => t.id) },
  { name: "get_task", description: "Gets the full record of one task, with every field, for the given id.", inputSchema: { type: "object", properties: { id }, required: ["id"] }, run: (a) => tasks.find((t) => t.id === a.id) },
  { name: "get_task_owner", description: "Gets the name of the person who owns the task with the given id.", inputSchema: { type: "object", properties: { id }, required: ["id"] }, run: (a) => tasks.find((t) => t.id === a.id)?.owner },
  { name: "get_task_due_date", description: "Gets the due date of the task with the given id, as YYYY-MM-DD.", inputSchema: { type: "object", properties: { id }, required: ["id"] }, run: (a) => tasks.find((t) => t.id === a.id)?.due },
  { name: "get_today", description: "Gets the date of today, so that you can compare it with a due date.", inputSchema: { type: "object", properties: {} }, run: () => TODAY },
];

const daysLate = (due: string) => Math.round((Date.parse(TODAY) - Date.parse(due)) / 86_400_000);

// ---------- START: one good solution ----------

const OWNERS = ["ana", "ben", "all"];

const usefulTools: Tool[] = [
  {
    name: "find_overdue_tasks",
    description: "Finds open tasks that are past their due date, the most overdue first. Use it for any question about late work.",
    inputSchema: {
      type: "object",
      properties: { owner: { type: "string", enum: OWNERS } },
      required: ["owner"],
    },
    run(args) {
      const owner = args.owner;
      // The schema tells the model what is permitted. Your code must still check it.
      if (typeof owner !== "string" || !OWNERS.includes(owner)) return `owner must be one of: ${OWNERS.join(", ")}`;
      return tasks
        .filter((t) => t.status === "open" && daysLate(t.due) > 0 && (owner === "all" || t.owner === owner))
        .map((t) => ({ id: t.id, title: t.title, daysLate: daysLate(t.due) }))
        .sort((a, b) => b.daysLate - a.daysLate);
    },
  },
];

// ---------- END ----------

const size = (tools: Tool[]) => JSON.stringify(tools.map(({ name, description, inputSchema }) => ({ name, description, inputSchema }))).length;
const tool = usefulTools[0];
const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);
const wrong = tool.run({ owner: "everyone" });

const checks: [string, boolean][] = [
  ["There is one tool", usefulTools.length === 1],
  ["The description is written, and has 200 characters or fewer", !tool.description.includes("TODO") && tool.description.length >= 20 && tool.description.length <= 200],
  ["The owner parameter permits only ana, ben and all", same([...(tool.inputSchema.properties.owner?.enum ?? [])].sort(), ["all", "ana", "ben"])],
  ["Ana has two late tasks, the latest one first", same(tool.run({ owner: "ana" }), [{ id: "t1", title: "Renew the domain", daysLate: 7 }, { id: "t3", title: "Fix the login page", daysLate: 1 }])],
  ["The owner \"all\" finds three late tasks", (tool.run({ owner: "all" }) as unknown[]).length === 3],
  ["A wrong owner gets a text that names the permitted values", typeof wrong === "string" && ["ana", "ben", "all"].every((o) => wrong.includes(o))],
];
for (const [name, ok] of checks) console.log(`${ok ? "PASS" : "FAIL"}  ${name}`);

const before = size(smallTools);
const after = size(usefulTools);
console.log(`\nTool definitions: ${before} characters before, ${after} after (${Math.round((1 - after / before) * 100)}% smaller).`);
console.log(checks.every(([, ok]) => ok) ? "All checks passed. Tick the task on the page." : "Not finished yet. Fix the first FAIL.");
