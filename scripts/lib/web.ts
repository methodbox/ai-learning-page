// Polite web access: one request each second for each site, a clear name, and robots.txt.

const AGENT = "AILearningPage/0.1 (personal reading list; runs one time each day)";
const MAX_BYTES = 5_000_000;
const nextFree = new Map<string, number>();
const robotsCache = new Map<string, Promise<string | null>>();

export interface Page { status: number; url: string; body: string; error?: string }

const sleep = (ms: number) => new Promise<void>((done) => setTimeout(done, ms));

/** True for a normal public web address. Links from Hacker News can point anywhere. */
export function isPublicUrl(raw: string): boolean {
  try {
    const { protocol, hostname } = new URL(raw);
    if (protocol !== "https:" && protocol !== "http:") return false;
    return hostname.includes(".") && !/^[\d.]+$/.test(hostname) && !hostname.startsWith("[") && !/\.(local|internal|localhost)$/.test(hostname);
  } catch {
    return false;
  }
}

export async function get(url: string, headers: Record<string, string> = {}): Promise<Page> {
  if (!isPublicUrl(url)) return { status: 0, url, body: "", error: "not a public address" };
  const host = new URL(url).host;
  const start = Math.max(Date.now(), nextFree.get(host) ?? 0);
  nextFree.set(host, start + 1000);
  await sleep(start - Date.now());
  try {
    const res = await fetch(url, { headers: { "User-Agent": AGENT, ...headers }, signal: AbortSignal.timeout(20_000) });
    if (Number(res.headers.get("content-length") ?? 0) > MAX_BYTES) return { status: res.status, url, body: "", error: "too large" };
    const body = await res.text();
    return { status: res.status, url: res.url || url, body: body.slice(0, MAX_BYTES) };
  } catch (err) {
    const e = err as Error & { cause?: { code?: string } };
    return { status: 0, url, body: "", error: e.cause?.code ?? e.name };
  }
}

/** Applies robots.txt rules for one program name. The longest matching rule wins. */
export function robotsAllows(robots: string, agent: string, path: string): boolean {
  const groups: { agents: string[]; rules: { allow: boolean; path: string }[] }[] = [];
  let open = false;
  for (const line of robots.split(/\r?\n/)) {
    const m = /^\s*(user-agent|allow|disallow)\s*:\s*([^#]*)/i.exec(line);
    if (!m) continue;
    const key = m[1].toLowerCase();
    const value = m[2].trim();
    if (key === "user-agent") {
      if (!open) groups.push({ agents: [], rules: [] });
      open = true;
      groups.at(-1)!.agents.push(value.toLowerCase());
    } else {
      open = false;
      if (value) groups.at(-1)?.rules.push({ allow: key === "allow", path: value });
    }
  }
  const name = agent.toLowerCase();
  const own = groups.filter((g) => g.agents.includes(name));
  const used = own.length ? own : groups.filter((g) => g.agents.includes("*"));
  let best = { length: -1, allow: true };
  for (const rule of used.flatMap((g) => g.rules)) {
    const pattern = rule.path.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*").replace(/\\\$$/, "$");
    if (!new RegExp("^" + pattern).test(path)) continue;
    if (rule.path.length > best.length || (rule.path.length === best.length && rule.allow)) best = { length: rule.path.length, allow: rule.allow };
  }
  return best.allow;
}

/**
 * Finds out if this program may read an address.
 * Claude reads the text later, so the site must also permit "Claude-User",
 * the name for pages that Claude opens when a person asks.
 */
export async function mayRead(url: string): Promise<{ ok: boolean; reason: string }> {
  if (!isPublicUrl(url)) return { ok: false, reason: "not a public address" };
  const { origin, pathname, search } = new URL(url);
  if (!robotsCache.has(origin)) {
    robotsCache.set(origin, get(origin + "/robots.txt").then((r) => (r.status === 200 ? r.body : r.status >= 400 && r.status < 500 ? "" : null)));
  }
  const robots = await robotsCache.get(origin)!;
  if (robots === null) return { ok: false, reason: "robots.txt not available" };
  for (const agent of ["AILearningPage", "Claude-User"]) {
    if (!robotsAllows(robots, agent, pathname + search)) return { ok: false, reason: `robots.txt blocks ${agent}` };
  }
  return { ok: true, reason: "" };
}
