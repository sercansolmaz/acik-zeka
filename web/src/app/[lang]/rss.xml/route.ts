import { site } from "@/config/site";
import { isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getLearnArticles } from "@/lib/content";

export const dynamic = "force-static";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export async function GET(_req: Request, { params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) return new Response("Not found", { status: 404 });
  const dict = getDictionary(lang);
  const articles = await getLearnArticles(lang);
  const items = articles
    .map(
      (a) => `<item><title>${esc(a.title)}</title><link>${esc(`${site.url}/${lang}/learn/${a.slug}`)}</link><guid>${esc(`${site.url}/${lang}/learn/${a.slug}`)}</guid><pubDate>${new Date(`${a.updated}T00:00:00Z`).toUTCString()}</pubDate><description>${esc(a.description)}</description></item>`,
    )
    .join("");
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${esc(lang === "tr" ? site.name : site.nameEn)}</title><link>${esc(`${site.url}/${lang}`)}</link><description>${esc(dict.meta.description)}</description><language>${lang}</language>${items}</channel></rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
