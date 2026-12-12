import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { site } from "@/config/site";
import { getRecipes } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { Prose } from "@/components/client";
import { Badge, ExternalLink, PageHeader } from "@/components/ui";

export async function generateMetadata({ params }: PageProps<"/[lang]/build">) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = getDictionary(lang);
  return pageMetadata({ locale: lang, path: "build", title: dict.build.title, description: dict.build.intro });
}

export default async function BuildPage({ params }: PageProps<"/[lang]/build">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const recipes = await getRecipes(lang);
  return (
    <>
      <PageHeader title={dict.build.title} intro={dict.build.intro} />
      <nav aria-label={dict.build.title} className="border-b border-rule py-6">
        <ol className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-sm">
          {recipes.map((r, i) => (
            <li key={r.slug}>
              <a href={`#${r.slug}`} className="hover:text-accent">
                {String(i + 1).padStart(2, "0")} {r.title}
              </a>
            </li>
          ))}
        </ol>
      </nav>
      <div className="divide-y divide-ink">
        {recipes.map((r, i) => (
          <section key={r.slug} id={r.slug} aria-labelledby={`${r.slug}-title`} className="scroll-mt-6 py-14">
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
              <h2 id={`${r.slug}-title`} className="text-3xl font-semibold tracking-tight">{r.title}</h2>
              <Badge tone={r.tested ? "ok" : "warn"}>{r.tested ? dict.common.tested : dict.common.notTested}</Badge>
            </div>
            <p className="mb-6 max-w-3xl text-lg text-muted">{r.summary}</p>
            <details className="border border-rule p-4 md:p-6" open={i === 0}>
              <summary className="cursor-pointer font-medium">README</summary>
              <Prose className="mt-4" html={r.html} copyLabel={dict.common.copy} copiedLabel={dict.common.copied} />
            </details>
            <p className="mt-4 text-sm">
              <ExternalLink href={`${site.repoUrl}/tree/main/examples/${r.slug}`}>{dict.build.viewSource}</ExternalLink>
            </p>
          </section>
        ))}
      </div>
    </>
  );
}
