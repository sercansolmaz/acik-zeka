import "server-only";
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";
import { fromRoot } from "./data";
import { renderMarkdown } from "./markdown";
import type { Locale } from "@/i18n/config";

export const LearnFrontmatter = z.object({
  title: z.string().min(1),
  description: z.string().min(1).max(200),
  order: z.number().int().positive(),
  level: z.string(),
  question: z.string().min(1),
  updated: z
    .union([z.iso.date(), z.date()])
    .transform((v) => (v instanceof Date ? v.toISOString().slice(0, 10) : v)),
  tested: z.boolean(),
  sources: z.array(z.url()).min(1),
});
export type LearnFrontmatter = z.infer<typeof LearnFrontmatter>;

export type LearnArticle = LearnFrontmatter & { slug: string; locale: Locale; html: string };

function learnDir(locale: Locale) {
  return fromRoot("content", locale, "learn");
}

export function getLearnSlugs(locale: Locale): string[] {
  const dir = learnDir(locale);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => f.replace(/\.md$/, ""));
}

export async function getLearnArticle(locale: Locale, slug: string): Promise<LearnArticle | null> {
  if (!/^[a-z0-9-]+$/.test(slug)) return null;
  const file = path.join(/*turbopackIgnore: true*/ learnDir(locale), `${slug}.md`);
  if (!fs.existsSync(file)) return null;
  const { data, content } = matter(fs.readFileSync(file, "utf8"));
  const fm = LearnFrontmatter.safeParse(data);
  if (!fm.success) throw new Error(`content/${locale}/learn/${slug}.md: ${z.prettifyError(fm.error)}`);
  return { ...fm.data, slug, locale, html: await renderMarkdown(content) };
}

export async function getLearnArticles(locale: Locale): Promise<LearnArticle[]> {
  const all = await Promise.all(getLearnSlugs(locale).map((s) => getLearnArticle(locale, s)));
  return all.filter((a): a is LearnArticle => a !== null).sort((a, b) => a.order - b.order);
}

/* ------------------------------------------------------------- build recipes */

export type Recipe = { slug: string; title: string; summary: string; html: string; tested: boolean };

const RecipeMeta = z.object({
  title: z.object({ tr: z.string(), en: z.string() }),
  summary: z.object({ tr: z.string(), en: z.string() }),
  order: z.number().int(),
  tested: z.boolean(),
});

export async function getRecipes(locale: Locale): Promise<Recipe[]> {
  const root = fromRoot("examples");
  if (!fs.existsSync(root)) return [];
  const out: (Recipe & { order: number })[] = [];
  for (const slug of fs.readdirSync(root)) {
    const metaFile = path.join(/*turbopackIgnore: true*/ root, slug, "recipe.json");
    const readme = path.join(/*turbopackIgnore: true*/ root, slug, "README.md");
    if (!fs.existsSync(metaFile) || !fs.existsSync(readme)) continue;
    const meta = RecipeMeta.parse(JSON.parse(fs.readFileSync(metaFile, "utf8")));
    out.push({
      slug,
      order: meta.order,
      title: meta.title[locale],
      summary: meta.summary[locale],
      tested: meta.tested,
      html: await renderMarkdown(fs.readFileSync(readme, "utf8")),
    });
  }
  return out.sort((a, b) => a.order - b.order);
}

/** Render a repo document (docs/*.md) for pages like About and Privacy. */
export async function getRepoDoc(rel: string) {
  return renderMarkdown(fs.readFileSync(fromRoot(rel), "utf8"));
}
