// Reads feeds and article pages without packages.

const NAMED: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", rsquo: "’", lsquo: "‘", rdquo: "”", ldquo: "“", mdash: "—", ndash: "–", hellip: "…" };

export function decode(text: string): string {
  return text.replace(/&(#x[\da-f]+|#\d+|\w+);/gi, (all, code: string) => {
    if (code[0] !== "#") return NAMED[code] ?? all;
    const n = /^#x/i.test(code) ? parseInt(code.slice(2), 16) : Number(code.slice(1));
    return n > 0 && n <= 0x10ffff ? String.fromCodePoint(n) : "";
  });
}

const clean = (s: string) => decode(s.replace(/<[^>]*>/g, " ")).replace(/\s+/g, " ").trim();

export interface FeedItem { title: string; url: string; date: string | null; updated: string | null; author: string; html: string }

/** Reads RSS and Atom. "date" is the first publication date, or null. "updated" is the last change. */
export function parseFeed(xml: string, base: string): FeedItem[] {
  const blocks = xml.match(/<(item|entry)[\s>][\s\S]*?<\/\1>/g) ?? [];
  return blocks.flatMap((block) => {
    const tag = (name: string) => {
      const m = new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`).exec(block);
      if (!m) return "";
      const cdata = /^\s*<!\[CDATA\[([\s\S]*?)\]\]>\s*$/.exec(m[1]);
      return cdata ? cdata[1] : decode(m[1]);
    };
    const links = [...block.matchAll(/<link\s([^>]*?)\/?>/g)].map((m) => m[1]);
    const alternate = links.find((l) => /rel=["']alternate["']/.test(l)) ?? links.find((l) => !/rel=/.test(l));
    const href = tag("link").trim() || decode(/href=["']([^"']+)["']/.exec(alternate ?? "")?.[1] ?? "") || tag("guid").trim();
    let url: string;
    try { url = new URL(href, base).href; } catch { return []; }
    const author = /<author>[\s\S]*?<name>([\s\S]*?)<\/name>/.exec(block)?.[1] ?? tag("dc:creator") ?? "";
    return [{ title: clean(tag("title")), url, date: toIso(tag("published") || tag("pubDate") || tag("dc:date")), updated: toIso(tag("updated")), author: clean(author || tag("author")), html: tag("content:encoded") || tag("content") }];
  });
}

/** Reads a sitemap. "children" holds the links to other sitemaps. */
export function parseSitemap(xml: string): { pages: { url: string; changed: string | null }[]; children: { url: string; changed: string | null }[] } {
  const read = (tag: string) => [...xml.matchAll(new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`, "g"))].flatMap(([, block]) => {
    const url = decode(/<loc>\s*(?:<!\[CDATA\[)?\s*([^<\]\s]+)/.exec(block)?.[1] ?? "");
    return url ? [{ url, changed: toIso(/<lastmod>\s*(?:<!\[CDATA\[)?\s*([^<\]]+)/.exec(block)?.[1]) }] : [];
  });
  return { pages: read("url"), children: read("sitemap") };
}

/** Finds the feed that a page names in its head. */
export function findFeedLink(html: string, base: string): string | null {
  for (const [link] of html.matchAll(/<link\s[^>]*>/gi)) {
    if (!/application\/(rss|atom)\+xml/i.test(link)) continue;
    const href = /href=["']([^"']+)["']/i.exec(link)?.[1];
    if (href) return new URL(decode(href), base).href;
  }
  return null;
}

export function toIso(raw: string | undefined | null): string | null {
  const t = Date.parse((raw ?? "").trim());
  return Number.isNaN(t) ? null : new Date(t).toISOString();
}

export function earliest(a: string | null, b: string | null): string | null {
  return a && b ? (Date.parse(a) <= Date.parse(b) ? a : b) : (a ?? b);
}

export function latest(...dates: (string | null)[]): string | null {
  return dates.reduce((a, b) => (a && b ? (Date.parse(a) >= Date.parse(b) ? a : b) : (a ?? b)), null);
}

const MONTHS = "jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec";

/**
 * Finds a date that stands on its own short line near the top, such as "December 17, 2026".
 * With "updated", it finds only a date with a word such as "Updated". Without it, it ignores those dates.
 */
export function shownDate(text: string, updated = false): string | null {
  const lines = text.split("\n").slice(0, 60);
  for (const [n, line] of lines.entries()) {
    if (line.length > (updated ? 80 : 45)) continue;
    const isUpdate = /\b(updated|modified|revised)\b/i.test(line) || /\b(updated|modified|revised)( on)?:?$/i.test(lines[n - 1] ?? "");
    if (isUpdate !== updated) continue;
    const a = new RegExp(`\\b(${MONTHS})[a-z]*\\.? (\\d{1,2})(?:st|nd|rd|th)?,? (20\\d\\d)\\b`, "i").exec(line);
    const b = new RegExp(`\\b(\\d{1,2})(?:st|nd|rd|th)? (${MONTHS})[a-z]*\\.?,? (20\\d\\d)\\b`, "i").exec(line);
    const c = /\b(20\d\d)[-./](\d{1,2})[-./](\d{1,2})\b/.exec(line);
    const [y, m, d] = a ? [a[3], a[1], a[2]] : b ? [b[3], b[2], b[1]] : c ? [c[1], c[2], c[3]] : [];
    if (!y || !m) continue;
    const month = /^\d/.test(m) ? Number(m) - 1 : MONTHS.split("|").indexOf(m.slice(0, 3).toLowerCase());
    if (month < 0 || month > 11 || Number(d) < 1 || Number(d) > 31) continue;
    return new Date(Date.UTC(Number(y), month, Number(d))).toISOString();
  }
  return null;
}

const SKIP = new Set(["script", "style", "noscript", "template", "svg", "nav", "header", "footer", "aside", "form", "button", "pre", "iframe", "select"]);

/** Text of a piece of HTML, without menus and code blocks. */
export function htmlToText(html: string): string {
  let out = "";
  let skipTag = "";
  let depth = 0;
  let last = 0;
  const src = html.replace(/<!--[\s\S]*?-->/g, "").replace(/<(script|style)[\s>][\s\S]*?<\/\1\s*>/gi, " ");
  for (const m of src.matchAll(/<(\/?)([a-zA-Z][\w-]*)(?:"[^"]*"|'[^']*'|[^'">])*?(\/?)>/g)) {
    if (!depth) out += src.slice(last, m.index);
    last = m.index + m[0].length;
    const name = m[2].toLowerCase();
    if (depth) {
      if (name === skipTag && !m[3]) depth += m[1] ? -1 : 1;
    } else if (!m[1] && !m[3] && SKIP.has(name)) {
      skipTag = name;
      depth = 1;
    } else {
      out += /^(p|div|li|h\d|br|tr|section|blockquote)$/.test(name) ? "\n" : "";
    }
  }
  if (!depth) out += src.slice(last);
  return decode(out).replace(/[ \t\u00a0]+/g, " ").replace(/\s*\n\s*/g, "\n").trim();
}

export const countWords = (text: string) => text.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;

export interface Article { title: string; author: string; date: string | null; updated: string | null; image: string | null; text: string; words: number; statedMinutes: number }

export function parseArticle(html: string, url: string): Article {
  const metas = new Map<string, string>();
  for (const [tag] of html.matchAll(/<meta\s[^>]*>/gi)) {
    const attr = (n: string) => new RegExp(`\\b${n}=(?:"([^"]*)"|'([^']*)')`, "i").exec(tag)?.slice(1).find((v) => v !== undefined);
    const key = (attr("property") ?? attr("name") ?? attr("itemprop"))?.toLowerCase();
    const value = attr("content");
    if (key && value && !metas.has(key)) metas.set(key, decode(value).trim());
  }
  const ld = [...html.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1]).join("\n");
  const ldAuthor = /"author"\s*:\s*\[?\s*\{[^{}]*?"name"\s*:\s*"([^"]+)"/.exec(ld)?.[1];
  const ldDate = /"datePublished"\s*:\s*"([^"]+)"/.exec(ld)?.[1];
  const ldUpdated = /"dateModified"\s*:\s*"([^"]+)"/.exec(ld)?.[1];
  const timeTag = /<time[^>]*datetime=["']([^"']+)["']/i.exec(html)?.[1];

  // Use <article> or <main> only if it holds at least half of the words on the page.
  // Some sites also use <article> for small "related" cards.
  const part = (n: string) => { const a = html.search(new RegExp(`<${n}[\\s>]`, "i")); const b = html.toLowerCase().lastIndexOf(`</${n}>`); return a >= 0 && b > a ? html.slice(a, b) : ""; };
  const full = htmlToText(part("body") || html);
  const text = [part("article"), part("main")].map(htmlToText).find((t) => countWords(t) >= Math.max(120, countWords(full) / 2)) ?? full;
  const author = metas.get("author") ?? ldAuthor ?? metas.get("article:author") ?? "";
  let image = metas.get("og:image") ?? metas.get("og:image:url") ?? metas.get("twitter:image") ?? null;
  try { image = image && new URL(image, url).href; } catch { image = null; }
  return {
    title: metas.get("og:title") ?? clean(/<title[^>]*>([\s\S]*?)<\/title>/i.exec(html)?.[1] ?? ""),
    author: /^https?:/.test(author) ? "" : author,
    date: earliest(toIso(metas.get("article:published_time") ?? ldDate ?? metas.get("datepublished") ?? metas.get("date") ?? timeTag), shownDate(text)),
    updated: latest(toIso(metas.get("article:modified_time")), toIso(metas.get("og:updated_time")), toIso(ldUpdated), shownDate(text, true)),
    image, text, words: countWords(text),
    statedMinutes: Number(/\b(\d{1,3})[\s-]*min(?:ute)?s?\.?\s+read/i.exec(full.slice(0, 3000))?.[1] ?? /(?:^|\n)(\d{1,3})\s*mins?(?:\n|$)/.exec(full.slice(0, 3000))?.[1] ?? 0),
  };
}

/** "PT1H2M3S" becomes 3723. */
export function isoDurationSeconds(d: string): number {
  const m = /^P(?:(\d+)D)?T?(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/.exec(d);
  return m ? Number(m[1] ?? 0) * 86400 + Number(m[2] ?? 0) * 3600 + Number(m[3] ?? 0) * 60 + Number(m[4] ?? 0) : 0;
}
