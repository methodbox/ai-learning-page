// Checks data/draft.json and makes one edition from it.
// Run from this folder:  node scripts/publish.ts          (add --no-push to keep it on this computer)
// If a check fails, it changes nothing, so the last good edition stays.
import { execFileSync } from "node:child_process";
import { appendFileSync, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { isBeginnerPython, lessonReason, otherLanguages, planFor, tooDifficult } from "./lib/plan.ts";
import type { PastEdition, Plan } from "./lib/plan.ts";

interface Item { id: string; title: string; originalTitle?: string; url: string; image: string | null; minutes: number; author: string; source: string; date: string; updated?: string; labels: string[]; summary: string; tutorial?: boolean; part?: number; level?: string; language?: string }
interface Question { question: string; options: string[]; answer: number; why: string; skill: string }
interface Draft {
  date: string; title: string; intro: string; start: { kind: "video" | "article" | "task"; label: string; title: string; url?: string; minutes: number }[];
  videoNote: string; videos: Item[]; articleNote?: string; articles: Item[];
  task: { title: string; why: string; minutes: number; language: string; steps: string[]; file: string; solutionFile: string; hint: string; code?: string; solutionCode?: string };
  lesson?: { title: string; minutes: number; text: string[]; code: string; result: string; docs: string };
  quiz: Question[]; app: { title: string; what: string; steps: string[] }; skill: { title: string; what: string; where: string; file: string };
  focus: { title: string; why: string; goal: string; signs: string[] }; footer: string;
  review?: Review[];
}
/** The result of the quality checks for one new item. Only the id, the date and the result become public. */
interface Review { id: string; result: "keep" | "remove"; reason: string; topic?: string; author?: string; parts?: number; sponsored?: boolean; level?: string; language?: string; cost?: string }
interface Saved extends Pick<Item, "id" | "title" | "url" | "image" | "minutes" | "author" | "source" | "date" | "updated"> { kind: string; checked: string; reason: string; topic?: string; parts?: number; tutorial?: boolean; vendor?: boolean; sponsored?: boolean; trusted?: boolean; subscribed?: boolean; aiUse?: string; via?: string; level?: string; language?: string; cost?: string }
interface Shown { id: string; url: string; date: string; part?: number }

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const path = (...parts: string[]) => join(root, ...parts);
const read = <T>(file: string, other: T): T => (existsSync(path(file)) ? (JSON.parse(readFileSync(path(file), "utf8")) as T) : other);
const save = (file: string, value: unknown) => writeFileSync(path(file), JSON.stringify(value, null, 2) + "\n");

const { limits, channels } = read<{ limits: Record<"maxAgeDays" | "maxVideoMinutes" | "maxArticleMinutes" | "maxTutorialMinutes", number> & { tutorialsFrom: string }; channels?: { name: string; trusted?: boolean }[] }>("config/sources.json", { limits: { maxAgeDays: 90, tutorialsFrom: "2025-06-01", maxVideoMinutes: 30, maxArticleMinutes: 10, maxTutorialMinutes: 60 } });
const draft = read<Draft | null>("data/draft.json", null);
const errors: string[] = [];
const need = (ok: unknown, text: string) => { if (!ok) errors.push(text); };

if (!draft) {
  console.error("There is no data/draft.json.");
  process.exit(1);
}

const shown = read<Shown[]>("data/shown.json", []);
const items = [...draft.videos, ...draft.articles];
// The age counts from the first publication. For a tutorial, an update is also sufficient.
const when = (i: { date: string; updated?: string; tutorial?: boolean }) => Date.parse((i.tutorial && i.updated) || i.date);
// Tutorials have a longer limit, with a fixed date.
const inAge = (i: { date: string; updated?: string; tutorial?: boolean }) => (i.tutorial && when(i) >= Date.parse(limits.tutorialsFrom)) || Date.parse(draft.date) - when(i) <= limits.maxAgeDays * 86_400_000;
const words = (text: string) => text.trim().split(/\s+/).length;

need(/^\d{4}-\d{2}-\d{2}$/.test(draft.date), "date must be YYYY-MM-DD");
for (const key of ["title", "intro", "videoNote", "footer"] as const) need(draft[key]?.trim(), `${key} is empty`);
need(draft.videos.length <= 3, "more than three videos");
need(draft.articles.length <= 3, "more than three articles");
need(new Set(items.map((i) => i.url)).size === items.length, "the same item is there two times");
for (const [list, max] of [[draft.videos, () => limits.maxVideoMinutes], [draft.articles, (i: Item) => (i.tutorial ? limits.maxTutorialMinutes : limits.maxArticleMinutes)]] as [Item[], (i: Item) => number][]) {
  for (const i of list) {
    const name = `"${i.title}"`;
    need(/^https?:\/\//.test(i.url), `${name}: bad link`);
    need(i.image === null || /^https?:\/\//.test(i.image), `${name}: bad image link`);
    need(i.author?.trim(), `${name}: no author`);
    need(words(i.summary) <= 25, `${name}: the summary has ${words(i.summary)} words. 25 is the maximum`);
    need(i.minutes > 0 && i.minutes <= max(i) + 0.05, `${name}: ${i.minutes} minutes is not in the limit`);
    const age = (Date.parse(draft.date) - when(i)) / 86_400_000;
    need(age > -2 && inAge(i), `${name}: published or updated ${Math.round(age)} days before the edition`);
    const before = shown.find((s) => s.url === i.url && s.date !== draft.date && (s.part ?? 1) === (i.part ?? 1));
    need(!before, `${name}: already shown on ${before?.date}`);
  }
}
// Each item must come from the library, or pass the checks today.
const library = read<Saved[]>("data/library.json", []);
const fresh = read<{ items: Saved[] }>("data/new-items.json", { items: [] }).items;
const review = draft.review ?? [];
delete draft.review;
const LEVELS: Record<string, string> = { beginner: "Beginner", intermediate: "Intermediate", advanced: "Advanced" };
const COSTS: Record<string, string> = { free: "Free", "free-key": "Free API key needed", "claude-api": "Uses the Claude API (billed separately from a Claude plan)" };
const topics = ["development", "automation", "python", "other"];
for (const r of review) {
  need(fresh.some((i) => i.id === r.id), `review ${r.id}: not in data/new-items.json`);
  need(r.reason?.trim(), `review ${r.id}: no reason`);
  need(r.result === "remove" || (r.result === "keep" && topics.includes(r.topic ?? "")), `review ${r.id}: give keep or remove, and a topic for keep`);
  if (r.result === "keep" && fresh.find((i) => i.id === r.id)?.tutorial) {
    need(r.level && r.level in LEVELS, `review ${r.id}: a tutorial must have a level: ${Object.keys(LEVELS).join(", ")}`);
    need(["Python", "TypeScript", "JavaScript"].includes(r.language ?? ""), `review ${r.id}: a tutorial must have a language: Python, TypeScript or JavaScript`);
    need(r.cost && r.cost in COSTS, `review ${r.id}: a tutorial must have a cost: ${Object.keys(COSTS).join(", ")}. If it needs another payment, remove it`);
  }
}
need(new Set(review.map((r) => r.id)).size === review.length, "the same review is there two times");
const passed: Saved[] = review.filter((r) => r.result === "keep").flatMap((r) => {
  const i = fresh.find((f) => f.id === r.id);
  if (!i || library.some((l) => l.id === r.id)) return [];
  const { id, kind, source, title, url, date, updated, minutes, image, vendor, trusted, subscribed, tutorial, aiUse, via } = i;
  return [{ id, kind, source, title, url, author: r.author ?? i.author, date, updated, minutes, image, vendor: vendor || undefined, trusted, subscribed, tutorial: tutorial || undefined, aiUse, via, sponsored: r.sponsored || i.sponsored || undefined, checked: draft.date, reason: r.reason, topic: r.topic, parts: r.parts, level: tutorial ? r.level : undefined, language: tutorial ? r.language : undefined, cost: tutorial ? r.cost : undefined }];
});
const old = existsSync(path("editions", `${draft.date}.js`)) ? shown.filter((s) => s.date === draft.date).map((s) => s.id) : [];
for (const i of items) {
  const from = [...library, ...passed].find((l) => l.id === i.id);
  need(from || old.includes(i.id), `"${i.title}": not in the library, and no "keep" in the review`);
  if (from) need(from.url === i.url && from.date.slice(0, 10) === i.date.slice(0, 10) && from.updated?.slice(0, 10) === i.updated?.slice(0, 10), `"${i.title}": the link or the date is not the same as in the source data`);
  if (from?.parts) need(i.part && i.part <= from.parts, `"${i.title}": give the part, from 1 to ${from.parts}`);
  // The script adds the level and the cost, so that no tutorial goes on the page without them.
  if (from?.tutorial && from.level && from.cost) {
    i.level = from.level;
    i.language = from.language;
    const extra = [LEVELS[from.level], COSTS[from.cost]];
    i.labels = [...(i.labels ?? []).filter((l) => !extra.includes(l)), ...extra];
  }
}
// The reader must see which videos did not get the quality checks.
const UNCHECKED = "Accepted, not checked";
for (const v of draft.videos) if (channels?.some((c) => c.trusted && c.name === v.source)) {
  need(v.labels.includes(UNCHECKED), `"${v.title}": add the label "${UNCHECKED}"`);
  need(draft.footer.includes(UNCHECKED), `the footer must say that items with the label "${UNCHECKED}" did not get the quality checks`);
}
const total = draft.start.reduce((n, s) => n + s.minutes, 0);
need(total <= 45, `"Start here" is ${total} minutes. 45 is the maximum`);
for (const s of draft.start) need(s.kind === "task" || items.some((i) => i.url === s.url), `"Start here" has a link that is not in the edition: ${s.title}`);
need(draft.quiz.length >= 3, "fewer than three questions");
draft.quiz.forEach((q, n) => need(q.options.length >= 3 && Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length && q.why && q.skill, `question ${n + 1} is not complete`));

/** The part of a practice file between the START and END lines. */
function middle(file: string): string {
  if (!/^practice\/[\w./-]+\.(ts|js|py)$/.test(file) || file.includes("..") || !existsSync(path(file))) { errors.push(`practice file is missing: ${file}`); return ""; }
  const m = /(?:\/\/|#) -+ START[^\n]*\n([\s\S]*?)(?:\/\/|#) -+ END/.exec(readFileSync(path(file), "utf8"));
  need(m, `${file} has no START and END lines`);
  return m?.[1].trim() ?? "";
}
middle(draft.task.file);
draft.task.code = existsSync(path(draft.task.file)) ? readFileSync(path(draft.task.file), "utf8") : "";
const python = draft.task.language === "Python";
const ending = { TypeScript: ".ts", JavaScript: ".js", Python: ".py" }[draft.task.language];
need(ending, "the practice language must be TypeScript, JavaScript or Python");
need([draft.task.file, draft.task.solutionFile].every((f) => f.endsWith(ending ?? "?")), "the practice files do not agree with the language");
// The reader runs the task on a website, so it must work without files, packages or a network.
need(python ? !/\binput\(|\bopen\(|^\s*(import|from)\s+(os|subprocess|socket|urllib|http|requests|anthropic|openai)\b/m.test(draft.task.code) : !/^\s*import\b|\brequire\(|\bprocess\./m.test(draft.task.code), "the practice file must run on a website: no packages, files, network or user input");
need(draft.task.code.length <= 8000, "the practice file has more than 8000 characters, which is too long for the Playground link");
draft.task.solutionCode = middle(draft.task.solutionFile);

// The practice must agree with the level of the week.
const plan = read<Plan>("config/python-plan.json", { shiftDays: 0, end: "", weeks: [] });
const past = (existsSync(path("editions")) ? readdirSync(path("editions")) : []).filter((f) => /^\d/.test(f)).sort().slice(-14).map((f) => JSON.parse(readFileSync(path("editions", f), "utf8").replace(/^window\.addEdition\(|\);\s*$/g, "")) as PastEdition);
if (plan.weeks.length && draft.date >= plan.weeks[0].from) {
  const { now, number } = planFor(plan, draft.date);
  const code = draft.task.code;
  const todos = code.match(/(?:#|\/\/) TODO \d/g)?.length ?? 0;
  need(draft.task.minutes >= 10 && draft.task.minutes <= 15, `the practice must take 10 to 15 minutes, not ${draft.task.minutes}`);
  need(todos >= 1 && todos <= 3, `the practice has ${todos} TODO lines. Use one to three, such as "# TODO 1: ..."`);
  need(/(?:#|\/\/) EXAMPLE/.test(code), "the practice file must have a worked example. Start its line with # EXAMPLE or // EXAMPLE");
  need(code.trim().split("\n").length <= now.maxLines, `the practice file has ${code.trim().split("\n").length} lines. ${now.maxLines} is the maximum in week ${number}`);
  if (python) for (const file of [draft.task.file, draft.task.solutionFile]) {
    try {
      const found = JSON.parse(execFileSync("python3", ["-I", "-S", path("scripts/lib/syntax.py"), path(file)], { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] })) as string[];
      const hard = tooDifficult(plan, draft.date, found);
      need(!hard.length, `${file}: the part between START and END uses syntax that is not taught yet in week ${number}: ${hard.join(", ")}`);
    } catch (err) {
      errors.push(`${file}: Python cannot read the part between START and END (${((err as { stderr?: string }).stderr || (err as Error).message).trim().split("\n").at(-1)})`);
    }
  } else {
    need(otherLanguages(plan, past, draft.date) < 2, "two practice tasks in the last seven days used another language. Use Python today");
  }
}
if (draft.lesson) {
  const l = draft.lesson;
  const why = lessonReason(past, [...library, ...passed], draft.date);
  need(!why && !draft.articles.some(isBeginnerPython), `the lesson is not permitted: ${why || "this edition has a beginner Python tutorial"}`);
  need(l.title?.trim() && l.text?.length && l.code?.trim() && l.result?.trim(), "the lesson is not complete: give title, minutes, text, code, result and docs");
  need(l.minutes > 0 && l.minutes <= 10, "the lesson must take 10 minutes or less");
  need(/^https:\/\/docs\.python\.org\/3\//.test(l.docs ?? ""), "the lesson must have a link to docs.python.org/3/");
}
if (!errors.length) {
  // The solution must run and pass its own checks. The start file must not pass yet.
  const run = (file: string) => { try { return execFileSync(python ? "python3" : process.execPath, python ? ["-I", "-S", path(file)] : [path(file)], { cwd: root, encoding: "utf8", timeout: 30_000, stdio: ["ignore", "pipe", "pipe"] }); } catch (err) { return `ERROR ${(err as Error).message}`; } };
  const good = run(draft.task.solutionFile);
  need(/PASS/.test(good) && !/FAIL|ERROR/.test(good), "the solution does not pass its checks");
  need(/FAIL/.test(run(draft.task.file)), "the practice file has no FAIL, so there is nothing to do");
}

mkdirSync(path("logs"), { recursive: true });
const log = (text: string) => appendFileSync(path("logs/runs.log"), `${new Date().toISOString()}\tpublish\t${text}\n`);
if (errors.length) {
  log(`${draft.date}: not published. ${errors.join("; ")}`);
  console.error(`Not published. Correct these ${errors.length}:\n- ${errors.join("\n- ")}`);
  process.exit(1);
}

mkdirSync(path("editions"), { recursive: true });
writeFileSync(path("editions", `${draft.date}.js`), `window.addEdition(${JSON.stringify(draft, null, 1)});\n`);
const dates = readdirSync(path("editions")).flatMap((f) => /^(\d{4}-\d{2}-\d{2})\.js$/.exec(f)?.[1] ?? []).sort();
writeFileSync(path("editions/index.js"), `window.EDITIONS = ${JSON.stringify(dates)};\n`);

save("data/shown.json", [...shown.filter((s) => s.date !== draft.date), ...items.map((i) => ({ id: i.id, url: i.url, date: draft.date, ...(i.part ? { part: i.part } : {}) }))]);
const keep = [...library, ...passed].filter((l) => {
  const now = items.find((i) => i.url === l.url);
  const finished = now && (now.part ?? 1) >= (l.parts ?? 1);
  return !finished && inAge(l);
});
save("data/library.json", keep);
// Remember the checked items, so that the next run does not check them again.
const checked = read<{ id: string; date: string; result: string }[]>("data/checked.json", []);
save("data/checked.json", [...checked.filter((c) => !review.some((r) => r.id === c.id)), ...review.map((r) => ({ id: r.id, date: draft.date, result: r.result }))]);

const summary = `${draft.date}: ${draft.videos.length} videos, ${draft.articles.length} articles. Checked: ${review.length} new items. Library: ${keep.filter((l) => l.kind === "video").length} videos and ${keep.filter((l) => l.kind === "article").length} articles.`;
log(summary);
console.log(`Published ${summary}`);
if (!process.argv.includes("--no-push")) {
  const git = (...args: string[]) => execFileSync("git", args, { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
  try {
    git("add", "-A");
    // On a second try, the commit can already be there.
    if (git("status", "--porcelain").trim()) git("commit", "-q", "-m", `Edition ${draft.date}`);
    git("pull", "-q", "--rebase", "origin", "main");
    git("push", "-q", "origin", "HEAD:main");
    console.log("Sent to GitHub. The site updates in a few minutes.");
  } catch (err) {
    console.error(`The edition is ready, but it is not on GitHub: ${((err as { stderr?: string }).stderr || (err as Error).message).trim().split("\n")[0]}`);
    process.exit(1);
  }
}
