import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { issueFormUrl, site } from "@/config/site";
import { pageMetadata } from "@/lib/seo";
import { Notice, PageHeader } from "@/components/ui";

/** Issue form file for each contribution type (.github/ISSUE_TEMPLATE). */
const forms = {
  app: "new-project.yml",
  question: "meaning-question.yml",
  idiom: "idiom.yml",
  bug: "model-error.yml",
  tutorial: "tutorial.yml",
  code: "code-example.yml",
  dataset: "dataset.yml",
  docs: "docs-fix.yml",
  translation: "translation.yml",
} as const;

export async function generateMetadata({ params }: PageProps<"/[lang]/contribute">) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = getDictionary(lang);
  return pageMetadata({ locale: lang, path: "contribute", title: dict.contribute.title, description: dict.contribute.intro });
}

export default async function ContributePage({ params }: PageProps<"/[lang]/contribute">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);
  return (
    <>
      <PageHeader title={dict.contribute.title} intro={dict.contribute.intro} />
      <div className="pt-8">
        <Notice tone="accent">{dict.contribute.licenseNote}</Notice>
      </div>
      <ul className="grid border-b border-rule pt-10 sm:grid-cols-2 lg:grid-cols-3">
        {(Object.keys(forms) as (keyof typeof forms)[]).map((k) => (
          <li key={k} className="border-t border-rule sm:[&:nth-child(even)]:border-l lg:[&:nth-child(even)]:border-l-0 lg:[&:not(:nth-child(3n+1))]:border-l">
            <a
              href={issueFormUrl(forms[k])}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col gap-2 p-6 hover:bg-paper-2"
            >
              <span className="flex items-start justify-between gap-4 text-lg font-semibold group-hover:text-accent">
                {dict.contribute.types[k].title}
                <ArrowUpRight aria-hidden className="h-5 w-5 shrink-0" />
              </span>
              <span className="text-muted">{dict.contribute.types[k].body}</span>
              <span className="sr-only">({dict.contribute.open}, GitHub)</span>
            </a>
          </li>
        ))}
      </ul>
      <p className="pt-8">
        <a className="text-accent underline underline-offset-4" href={site.discussionsUrl} target="_blank" rel="noopener noreferrer">
          {dict.contribute.discussions}
        </a>
      </p>
    </>
  );
}
