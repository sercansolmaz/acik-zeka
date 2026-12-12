import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { issueFormUrl } from "@/config/site";
import { getProjects } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";
import { ButtonLink, ExternalLink, PageHeader } from "@/components/ui";

export async function generateMetadata({ params }: PageProps<"/[lang]/showcase">) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = getDictionary(lang);
  return pageMetadata({ locale: lang, path: "showcase", title: dict.showcase.title, description: dict.showcase.intro });
}

export default async function ShowcasePage({ params }: PageProps<"/[lang]/showcase">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const projects = getProjects();
  return (
    <>
      <PageHeader title={dict.showcase.title} intro={dict.showcase.intro} />
      {projects.length === 0 ? (
        <section className="mt-12 grid gap-8 border-2 border-dashed border-rule p-8 md:grid-cols-[1fr_auto] md:items-center md:p-12">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">{dict.showcase.emptyTitle}</h2>
            <p className="mt-3 max-w-2xl leading-relaxed text-muted">{dict.showcase.emptyBody}</p>
          </div>
          <ButtonLink href={issueFormUrl("new-project.yml")}>{dict.showcase.add}</ButtonLink>
        </section>
      ) : (
        <ul className="grid gap-8 pt-12 md:grid-cols-2">
          {projects.map((p) => (
            <li key={p.slug} className="border-t-2 border-ink pt-4">
              <h2 className="text-xl font-semibold">{p.name}</h2>
              <p className="mt-1 text-sm text-muted">
                {dict.showcase.developer}: {p.developer} · {dict.common.license}: {p.license} · {dict.common.lastVerified}: {p.lastVerified}
              </p>
              <p className="mt-3 leading-relaxed">{p.description[lang]}</p>
              <p className="mt-2 font-mono text-xs text-muted">{dict.showcase.model}: {p.models.join(", ")}</p>
              <p className="mt-3 flex gap-4 text-sm">
                {p.github ? <ExternalLink href={p.github}>GitHub</ExternalLink> : null}
                {p.demo ? <ExternalLink href={p.demo}>{dict.showcase.demo}</ExternalLink> : null}
              </p>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
