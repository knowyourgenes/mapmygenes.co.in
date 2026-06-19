// Shared generators for /llms.txt and /llms-full.txt (see https://llmstxt.org).
//
// buildLlmsTxt()      -> concise markdown index of the whole site.
// buildLlmsFullTxt()  -> same structure but with full article bodies inlined.
//
// Both build absolute URLs from siteConfig.siteUrl and pull content from the
// existing Sanity-backed fetch layer.

import { siteConfig } from "./siteConfig";
import {
  getSiteContent,
  getTileIndex,
  getTileBySlug,
  getRowSlugs,
  getRowBySlug,
  type TileCard,
  type Row,
} from "../sanity/fetch";

// ---------- URL + text helpers ----------

/** Absolute URL from a site-root path. */
function abs(path: string): string {
  const base = siteConfig.siteUrl.replace(/\/$/, "");
  return path.startsWith("/") ? `${base}${path}` : `${base}/${path}`;
}

/** Strip a trailing " | Brand" / " - Brand" / " · Brand" suffix off meta titles. */
export function cleanTitle(title: string): string {
  return title.replace(/\s+[|·\-–—]\s+[^|·\-–—]*$/, "").trim() || title.trim();
}

// ---------- Portable Text -> markdown ----------
// Generic serializer for Sanity Portable Text. Handles headings, lists,
// blockquotes and paragraphs with bold/italic marks; images and embeds are
// skipped. `headingOffset` demotes body headings so they nest under the
// article title (pass 2 to push h1->h3, h2->h4, ...).

type PTSpan = { _type?: string; text?: string; marks?: string[] };
type PTBlock = {
  _type?: string;
  style?: string;
  listItem?: string;
  level?: number;
  children?: PTSpan[];
};

function serializeSpans(children: PTSpan[] | undefined): string {
  if (!Array.isArray(children)) return "";
  return children
    .map((span) => {
      let text = span?.text ?? "";
      if (!text) return "";
      const marks = span.marks ?? [];
      if (marks.includes("strong")) text = `**${text}**`;
      if (marks.includes("em")) text = `*${text}*`;
      return text;
    })
    .join("");
}

export function portableTextToMarkdown(blocks: unknown, headingOffset = 0): string {
  if (!Array.isArray(blocks)) return "";
  const out: string[] = [];

  for (const block of blocks as PTBlock[]) {
    if (!block || block._type !== "block") continue; // skip images/embeds/etc.
    const text = serializeSpans(block.children).trim();
    if (!text) continue;

    const style = block.style ?? "normal";

    if (/^h[1-6]$/.test(style)) {
      const level = Math.min(6, parseInt(style.slice(1), 10) + headingOffset);
      out.push(`${"#".repeat(level)} ${text}`);
    } else if (style === "blockquote") {
      out.push(`> ${text}`);
    } else if (block.listItem === "bullet") {
      out.push(`- ${text}`);
    } else if (block.listItem === "number") {
      out.push(`1. ${text}`);
    } else {
      out.push(text);
    }
  }

  return out.join("\n\n");
}

// ---------- project helpers ----------

/** Split a plain-text body (paragraphs separated by blank lines) into markdown. */
function bodyToMarkdown(body: unknown): string {
  if (typeof body !== "string") return "";
  return body
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean)
    .join("\n\n");
}

/** "1 June 2026"-style human date, or "" if missing/invalid. */
function formatDate(iso: string | undefined): string {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" });
}

/** First-sentence-ish excerpt used for the concise index. */
function excerpt(tile: TileCard): string {
  return cleanTitle(tile.shortAnswer ?? tile.hook ?? "").trim();
}

// ---------- llms.txt (concise index) ----------

export async function buildLlmsTxt(): Promise<string> {
  const [content, rows, tiles] = await Promise.all([
    getSiteContent().catch(() => null),
    getRowsWithSlugs(),
    getTileIndex(),
  ]);

  const summary =
    content?.missionLine?.trim() || content?.billboardLogline?.trim() || siteConfig.description;

  const lines: string[] = [];
  lines.push(`# ${siteConfig.siteName}`);
  lines.push("");
  lines.push(`> ${summary}`);
  lines.push("");

  lines.push("## Key Pages");
  lines.push(`- [Home](${abs("/")}): A browsable, streaming-style library of genetics.`);
  lines.push("");

  if (rows.length) {
    lines.push("## Library");
    for (const r of rows) {
      const blurb = (r.blurb ?? r.theme ?? "").trim();
      lines.push(`- [${cleanTitle(r.title)}](${abs(`/row/${r.slug}`)})${blurb ? `: ${blurb}` : ""}`);
    }
    lines.push("");
  }

  if (tiles.length) {
    lines.push("## Articles");
    for (const t of tiles) {
      lines.push(`- [${cleanTitle(t.title)}](${abs(`/title/${t.slug}`)}): ${excerpt(t)}`);
    }
    lines.push("");
  }

  return lines.join("\n").trim() + "\n";
}

// ---------- llms-full.txt (full content inlined) ----------

export async function buildLlmsFullTxt(): Promise<string> {
  const [content, rows, tiles] = await Promise.all([
    getSiteContent().catch(() => null),
    getRowsWithSlugs(),
    getTileIndex(),
  ]);

  const summary =
    content?.missionLine?.trim() || content?.billboardLogline?.trim() || siteConfig.description;

  const lines: string[] = [];
  lines.push(`# ${siteConfig.siteName}`);
  lines.push("");
  lines.push(`> ${summary}`);
  lines.push("");

  lines.push("## Key Pages");
  lines.push(`- [Home](${abs("/")})`);
  lines.push("");

  if (rows.length) {
    lines.push("## Library");
    for (const r of rows) {
      lines.push(`### ${cleanTitle(r.title)}`);
      lines.push(`URL: ${abs(`/row/${r.slug}`)}`);
      if (r.theme) lines.push(`Theme: ${r.theme}`);
      lines.push("");
      if (r.blurb) {
        lines.push(r.blurb.trim());
        lines.push("");
      }
    }
  }

  // Full article bodies. getTileBySlug returns the body as plain text; fetched
  // in parallel and kept in index order.
  if (tiles.length) {
    lines.push("## Articles");
    lines.push("");
    const full = await Promise.all(tiles.map((t) => getTileBySlug(t.slug).catch(() => null)));
    for (const item of full) {
      if (!item) continue;
      lines.push(`### ${cleanTitle(item.title)}`);
      lines.push(`URL: ${abs(`/title/${item.slug}`)}`);
      if (item.rowTitle) lines.push(`Library: ${item.rowTitle}`);
      const reviewed = formatDate(item.updatedAt);
      if (reviewed) lines.push(`Last reviewed: ${reviewed}`);
      if (item.reviewedBy) lines.push(`Reviewed by: ${item.reviewedBy}`);
      if (item.keywords?.length) lines.push(`Keywords: ${item.keywords.join(", ")}`);
      lines.push("");

      if (item.shortAnswer) {
        lines.push(item.shortAnswer.trim());
        lines.push("");
      }

      if (item.keyTakeaways?.length) {
        lines.push("**Key takeaways:**");
        for (const k of item.keyTakeaways) lines.push(`- ${k}`);
        lines.push("");
      }

      const body =
        bodyToMarkdown(item.body) || portableTextToMarkdown(item.body, 2);
      if (body) {
        lines.push(body);
        lines.push("");
      }

      const faqs = (item.faqs ?? []).filter((f) => f.q && f.a);
      if (faqs.length) {
        lines.push("**People also ask:**");
        lines.push("");
        for (const f of faqs) {
          lines.push(`#### ${f.q}`);
          lines.push(String(f.a));
          lines.push("");
        }
      }

      if (item.sources?.length) {
        lines.push("**Sources:**");
        for (const s of item.sources) lines.push(`- ${s}`);
        lines.push("");
      }
    }
  }

  return lines.join("\n").trim() + "\n";
}

// ---------- internal ----------

// Rows with their full content (title/theme/blurb/slug), ordered as on the site.
async function getRowsWithSlugs(): Promise<Row[]> {
  const slugs = await getRowSlugs();
  const rows = await Promise.all(slugs.map((slug) => getRowBySlug(slug).catch(() => null)));
  return rows.filter((r): r is Row => r !== null);
}
