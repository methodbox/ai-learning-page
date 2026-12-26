// The Python plan and the weekly rules. collect.ts shows them to Claude, and publish.ts checks them.

export interface Week { from: string; teach: string; ai: string; maxLines: number; syntax: string[]; review?: boolean }
export interface Plan { shiftDays: number; end: string; weeks: Week[] }
export interface PastEdition { date: string; articles: { tutorial?: boolean; level?: string; language?: string }[]; task: { language: string }; lesson?: unknown }

const DAY = 86_400_000;
export const daysBetween = (from: string, to: string) => Math.round((Date.parse(to.slice(0, 10)) - Date.parse(from.slice(0, 10))) / DAY);

/** The week for a date, and all the weeks before it. After the last week, the level stays the same. */
export function planFor(plan: Plan, date: string): { now: Week; before: Week[]; number: number } {
  const day = new Date(Date.parse(date) - plan.shiftDays * DAY).toISOString().slice(0, 10);
  const index = Math.max(0, plan.weeks.findLastIndex((w) => w.from <= day));
  return { now: plan.weeks[index], before: plan.weeks.slice(0, index), number: index + 1 };
}

// These words are not necessary for daily use at this level, so no week permits them.
const NEVER = ["AsyncFunctionDef", "Await", "Global", "Nonlocal", "NamedExpr", "Yield", "YieldFrom", "Match"];

/** The syntax in the practice part that the plan did not teach yet. */
export function tooDifficult(plan: Plan, date: string, found: string[]): string[] {
  const { now, before } = planFor(plan, date);
  const taught = new Set([...before, now].flatMap((w) => w.syntax));
  const later = new Set([...plan.weeks.flatMap((w) => w.syntax), ...NEVER]);
  return found.filter((f) => later.has(f) && !taught.has(f));
}

/** At least five of seven practice tasks use Python. The count starts on the first day of the plan. */
export function otherLanguages(plan: Plan, past: PastEdition[], date: string): number {
  return past.filter((e) => e.date >= plan.weeks[0].from && e.date < date && daysBetween(e.date, date) < 7 && e.task.language !== "Python").length;
}

export const isBeginnerPython = (a: { tutorial?: boolean; level?: string; language?: string }) => Boolean(a.tutorial && a.level === "beginner" && a.language === "Python");

/** Claude's own lesson is only for a week with no beginner tutorial on the page or in the library. */
export function lessonReason(past: PastEdition[], library: { tutorial?: boolean; level?: string; language?: string }[], date: string): string {
  const week = past.filter((e) => e.date < date && daysBetween(e.date, date) < 7);
  if (week.some((e) => e.lesson)) return "there was a lesson in the last seven days";
  if (week.some((e) => e.articles.some(isBeginnerPython))) return "there was a beginner Python tutorial in the last seven days";
  if (library.some(isBeginnerPython)) return "the library has a beginner Python tutorial. Use it";
  return "";
}
