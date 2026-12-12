import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, locales, otherLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getLearnArticle, getLearnSlugs } from "@/lib/content";
import { jsonLd, pageMetadata } from "@/lib/seo";
import { formatDate, href } from "@/lib/utils";
import { site } from "@/config/site";
import { Prose } from "@/components/client";
import { ExternalLink, Notice } from "@/components/ui";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((lang) => getLearnSlugs(lang).map((slug) => ({ lang, slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/learn/[slug]">) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) return {};
  const a = await getLearnArticle(lang, slug);
  if (!a) return {};
  return pageMetadata({ locale: lang, path: `learn/${slug}`, title: a.title, description: a.description, type: "article" });
}

export default async function LearnArticlePage({ params }: PageProps<"/[lang]/learn/[slug]">) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();
  const a = await getLearnArticle(lang, slug);
  if (!a) notFound();
  const dict = getDictionary(lang);
  const other = otherLocale(lang);
  const hasOther = getLearnSlugs(other).includes(slug);

  const ld = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: a.title,
    description: a.description,
    inLanguage: lang,
    dateModified: a.updated,
    url: `${site.url}/${lang}/learn/${slug}`,
    citation: a.sources,
    isPartOf: { "@type": "WebSite", name: site.name, url: site.url },
    mainEntity: { "@type": "Question", name: a.question },
  };

  return (
    <article className="pt-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(ld) }} />
      <p className="text-sm">
        <Link href={href(lang, "learn")} className="text-muted hover:text-ink">← {dict.learn.title}</Link>
      </p>
      <header className="border-b border-ink pb-8 pt-8">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
          {String(a.order).padStart(2, "0")} · {a.level}
        </p>
        <h1 className="mt-3 max-w-4xl text-4xl font-semibold leading-tight tracking-tight md:text-5xl">{a.title}</h1>
        <p className="mt-4 max-w-3xl text-lg text-muted">{a.description}</p>
      </header>

      <div className="grid gap-12 pt-10 lg:grid-cols-[1fr_16rem]">
        <div className="min-w-0 space-y-8">
          <Notice title={dict.learn.question}>{a.question}</Notice>
          {!a.tested ? <Notice tone="warn">{dict.learn.untestedCode}</Notice> : null}
          <Prose html={a.html} copyLabel={dict.common.copy} copiedLabel={dict.common.copied} />
        </div>
        <aside className="space-y-6 text-sm lg:sticky lg:top-6 lg:self-start">
          <dl className="space-y-3 border-t-2 border-ink pt-4">
            <div>
              <dt className="text-muted">{dict.learn.updated}</dt>
              <dd>{formatDate(a.updated, lang)}</dd>
            </div>
            <div>
              <dt className="text-muted">{dict.learn.level}</dt>
              <dd>{a.level}</dd>
            </div>
          </dl>
          <div className="border-t border-rule pt-4">
            <p className="mb-2 font-semibold">{dict.common.sources}</p>
            <ul className="space-y-1 break-all">
              {a.sources.map((s) => (
                <li key={s}><ExternalLink href={s}>{s.replace(/^https:\/\//, "")}</ExternalLink></li>
              ))}
            </ul>
          </div>
          {hasOther ? (
            <p className="border-t border-rule pt-4">
              <Link className="text-accent underline underline-offset-4" href={`/${other}/learn/${slug}`} hrefLang={other}>
                {dict.learn.otherLanguage}
              </Link>
            </p>
          ) : null}
        </aside>
      </div>
    </article>
  );
}
