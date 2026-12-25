// Checks data/draft.json and makes one edition from it.
// Run from this folder:  node scripts/publish.ts          (add --no-push to keep it on this computer)
// If a check fails, it changes nothing, so the last good edition stays.
import { execFileSync } from "node:child_process";
import { appendFileSync, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

interface Item { id: string; title: string; originalTitle?: string; url: string; image: string | null; minutes: number; author: string; source: string; date: string; labels: string[]; summary: string; tutorial?: boolean; part?: number }
interface Question { question: string; options: string[]; answer: number; why: string; skill: string }
interface Draft {
  date: string; title: string; intro: string; start: { kind: "video" | "article" | "task"; label: string; title: string; url?: string; minutes: number }[];
  videoNote: string; videos: Item[]; articleNote?: string; articles: Item[];
  task: { title: string; why: string; minutes: number; language: string; steps: string[]; file: string; solutionFile: string; hint: string; code?: string; solutionCode?: string };
  quiz: Question[]; app: { title: string; what: string; steps: string[] }; skill: { title: string; what: string; where: string; file: string };
  focus: { title: string; why: string; goal: string; signs: string[] }; footer: string;
}
interface Shown { id: string; url: string; date: string; part?: number }

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const path = (...parts: string[]) => join(root, ...parts);
const read = <T>(file: string, other: T): T => (existsSync(path(file)) ? (JSON.parse(readFileSync(path(file), "utf8")) as T) : other);
const save = (file: string, value: unknown) => writeFileSync(path(file), JSON.stringify(value, null, 2) + "\n");

const { limits } = read<{ limits: Record<"maxAgeDays" | "maxVideoMinutes" | "maxArticleMinutes" | "maxTutorialMinutes", number> }>("config/sources.json", { limits: { maxAgeDays: 90, maxVideoMinutes: 30, maxArticleMinutes: 10, maxTutorialMinutes: 60 } });
const draft = read<Draft | null>("data/draft.json", null);
const errors: string[] = [];
const need = (ok: unknown, text: string) => { if (!ok) errors.push(text); };

if (!draft) {
  console.error("There is no data/draft.json.");
  process.exit(1);
}

const shown = read<Shown[]>("data/shown.json", []);
const items = [...draft.videos, ...draft.articles];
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
    const age = (Date.parse(draft.date) - Date.parse(i.date)) / 86_400_000;
    need(age > -2 && age <= limits.maxAgeDays, `${name}: published ${Math.round(age)} days before the edition`);
    const before = shown.find((s) => s.url === i.url && s.date !== draft.date && (s.part ?? 1) === (i.part ?? 1));
    need(!before, `${name}: already shown on ${before?.date}`);
  }
}
const total = draft.start.reduce((n, s) => n + s.minutes, 0);
need(total <= 45, `"Start here" is ${total} minutes. 45 is the maximum`);
for (const s of draft.start) need(s.kind === "task" || items.some((i) => i.url === s.url), `"Start here" has a link that is not in the edition: ${s.title}`);
need(draft.quiz.length >= 3, "fewer than three questions");
draft.quiz.forEach((q, n) => need(q.options.length >= 3 && Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length && q.why && q.skill, `question ${n + 1} is not complete`));

/** The part of a practice file between the START and END lines. */
function middle(file: string): string {
  if (!/^practice\/[\w./-]+\.(ts|py)$/.test(file) || file.includes("..") || !existsSync(path(file))) { errors.push(`practice file is missing: ${file}`); return ""; }
  const m = /(?:\/\/|#) -+ START[^\n]*\n([\s\S]*?)(?:\/\/|#) -+ END/.exec(readFileSync(path(file), "utf8"));
  need(m, `${file} has no START and END lines`);
  return m?.[1].trim() ?? "";
}
middle(draft.task.file);
draft.task.code = existsSync(path(draft.task.file)) ? readFileSync(path(draft.task.file), "utf8") : "";
const python = draft.task.language === "Python";
need(python || draft.task.language === "TypeScript", "the practice language must be TypeScript or Python");
need([draft.task.file, draft.task.solutionFile].every((f) => f.endsWith(python ? ".py" : ".ts")), "the practice files do not agree with the language");
// The reader runs the task on a website, so it must work without files, packages or a network.
need(python ? !/\binput\(|\bopen\(|^\s*(import|from)\s+(os|subprocess|socket|urllib|http|requests|anthropic|openai)\b/m.test(draft.task.code) : !/^\s*import\b|\brequire\(|\bprocess\./m.test(draft.task.code), "the practice file must run on a website: no packages, files, network or user input");
need(draft.task.code.length <= 8000, "the practice file has more than 8000 characters, which is too long for the Playground link");
draft.task.solutionCode = middle(draft.task.solutionFile);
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
const library = read<(Item & { parts?: number })[]>("data/library.json", []);
const keep = library.filter((l) => {
  const now = items.find((i) => i.url === l.url);
  const finished = now && (now.part ?? 1) >= (l.parts ?? 1);
  return !finished && Date.parse(draft.date) - Date.parse(l.date) <= limits.maxAgeDays * 86_400_000;
});
save("data/library.json", keep);

const summary = `${draft.date}: ${draft.videos.length} videos, ${draft.articles.length} articles. Library: ${keep.length} items.`;
log(summary);
console.log(`Published ${summary}`);
if (!process.argv.includes("--no-push")) {
  const git = (...args: string[]) => execFileSync("git", args, { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
  try {
    git("add", "-A");
    git("commit", "-q", "-m", `Edition ${draft.date}`);
    git("push", "-q", "origin", "HEAD:main");
    console.log("Sent to GitHub. The site updates in a few minutes.");
  } catch (err) {
    console.error(`The edition is ready, but it is not on GitHub: ${((err as { stderr?: string }).stderr || (err as Error).message).trim().split("\n")[0]}`);
    process.exit(1);
  }
}
