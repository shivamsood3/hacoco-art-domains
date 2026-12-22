import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

import { marked } from "marked";
import { parse } from "yaml";

/** Articles are the Markdown files in content/articles. The file name is the address. */
export const articlesPath = "/market-intelligence";
const folder = path.join(process.cwd(), "content", "articles");

export const topics = ["Land", "Delhi", "Goa", "Dubai", "New projects", "Planning"] as const;
export type Topic = (typeof topics)[number];

export type Article = {
  slug: string;
  title: string;
  description: string;
  date: string;
  updated?: string;
  topic: Topic;
  image?: string;
  imageAlt?: string;
  keywords: string[];
  summary: string[];
  checklist: string[];
  related: string[];
  minutes: number;
  headings: Array<{ id: string; text: string }>;
  html: string;
};

function readArticle(file: string): Article | null {
  const slug = file.replace(/\.md$/, "");
  const fail = (problem: string): never => {
    throw new Error(`content/articles/${file}: ${problem}`);
  };
  if (!/^[a-z0-9-]+$/.test(slug)) fail("use only small letters, numbers and hyphens in the file name");

  const source = readFileSync(path.join(folder, file), "utf8").replace(/\r\n/g, "\n");
  const parts = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(source);
  if (!parts) return fail("the details at the top must sit between two lines of ---");

  const details = parse(parts[1]) as Record<string, unknown>;
  if (details.draft === true) return null;

  const text = (name: string, required = true) => {
    const value = details[name];
    if (value === undefined && !required) return undefined;
    return typeof value === "string" && value.trim() ? value.trim() : fail(`"${name}" is missing`);
  };
  const list = (name: string) => {
    const value = details[name] ?? [];
    return Array.isArray(value) ? value.map(String) : fail(`"${name}" must be a list`);
  };
  const day = (name: string, required: boolean) => {
    const value = text(name, required);
    if (value && (!/^\d{4}-\d{2}-\d{2}$/.test(value) || Number.isNaN(Date.parse(value)))) {
      fail(`"${name}" must look like 2026-12-31`);
    }
    return value;
  };

  const topic = text("topic") as Topic;
  if (!topics.includes(topic)) fail(`"topic" must be one of: ${topics.join(", ")}`);
  const image = text("image", false);
  if (image && !image.startsWith("/images/")) fail(`"image" must start with /images/`);
  if (image && !details.imageAlt) fail(`"imageAlt" must say what the picture shows`);

  const headings: Article["headings"] = [];
  const renderer = new marked.Renderer();
  renderer.heading = function ({ tokens, depth, text: raw }) {
    // The title is the page's only h1.
    const level = Math.max(2, depth);
    const label = this.parser.parseInline(tokens, this.parser.textRenderer);
    const base = raw.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "part";
    const same = headings.filter((item) => item.id.startsWith(base)).length;
    const id = same ? `${base}-${same + 1}` : base;
    if (level === 2) headings.push({ id, text: label });
    return `<h${level} id="${id}">${this.parser.parseInline(tokens)}</h${level}>\n`;
  };
  renderer.image = ({ href, text: alt }) => {
    const label = alt.replace(/"/g, "&quot;");
    if (!href.startsWith("/images/")) return `<img alt="${label}" loading="lazy" src="${href}">`;
    const at = (width: number) => `/_next/image?url=${encodeURIComponent(href)}&w=${width}&q=75`;
    return `<img alt="${label}" loading="lazy" sizes="(max-width: 800px) 90vw, 720px" src="${at(1080)}" srcset="${at(640)} 640w, ${at(1080)} 1080w, ${at(1920)} 1920w">`;
  };
  renderer.table = function (token) {
    return `<div class="table" tabindex="0">${marked.Renderer.prototype.table.call(this, token)}</div>`;
  };

  return {
    slug,
    title: text("title")!,
    description: text("description")!,
    date: day("date", true)!,
    updated: day("updated", false),
    topic,
    image,
    imageAlt: text("imageAlt", false),
    keywords: list("keywords"),
    summary: list("summary"),
    checklist: list("checklist"),
    related: list("related"),
    minutes: Math.max(1, Math.round(parts[2].split(/\s+/).length / 220)),
    html: marked.parse(parts[2], { renderer, async: false }),
    headings,
  };
}

/** Newest first. Articles from the same day follow the order of the topics. */
export const articles: Article[] = readdirSync(folder)
  .filter((file) => file.endsWith(".md") && file !== "README.md")
  .map(readArticle)
  .filter((article) => article !== null)
  .sort(
    (a, b) => b.date.localeCompare(a.date) || topics.indexOf(a.topic) - topics.indexOf(b.topic),
  );

export function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug);
}

export function articleHref(article: { slug: string }) {
  return `${articlesPath}/${article.slug}`;
}

export function longDate(date: string) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(date));
}
