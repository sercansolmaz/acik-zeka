import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { issueFormUrl } from "@/config/site";
import { getMeaningRecords, getSimilarityResults } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";
import { Notice, PageHeader } from "@/components/ui";
import { LabBreadcrumb, ModelAttribution, RunInfoPanel } from "@/components/lab";
import { HumanVsAi } from "@/components/lab-client";

export async function generateMetadata({ params }: PageProps<"/[lang]/lab/human-vs-ai">) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = getDictionary(lang);
  return pageMetadata({ locale: lang, path: "lab/human-vs-ai", title: dict.lab.human.title, description: dict.lab.human.body });
}

export default async function HumanVsAiPage({ params }: PageProps<"/[lang]/lab/human-vs-ai">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const records = getMeaningRecords();
  const results = getSimilarityResults();
  const scores = results ? Object.fromEntries(results.items.map((i) => [i.recordId, i.scores])) : null;
  const anyDraft = records.some((r) => r.status !== "human-reviewed");

  return (
    <>
      <LabBreadcrumb locale={lang} dict={dict} />
      <PageHeader eyebrow="Lab · C" title={dict.lab.human.title} intro={dict.lab.human.body} />
      <div className="space-y-6 pt-10">
        <Notice>{dict.lab.human.embedNote}</Notice>
        {anyDraft ? <Notice tone="warn">{dict.lab.human.draftWarning}</Notice> : null}
        {records.length > 0 ? (
          <HumanVsAi
            records={records.map((r) => ({
              id: r.id,
              category: r.category,
              anchor: r.anchor,
              options: r.options,
              answer: r.answer,
              explanation: r.explanation[lang],
              status: r.status,
            }))}
            scores={scores}
            suggestUrl={issueFormUrl("meaning-question.yml")}
            labels={{
              ...dict.lab.human,
              pending: dict.lab.pending,
              draft: dict.datasets.reviewStatus.draft,
            }}
          />
        ) : (
          <Notice tone="warn">{dict.lab.pending}</Notice>
        )}
        {results ? (
          <>
            <RunInfoPanel run={results.run} prompt={results.prompt} locale={lang} dict={dict} />
            <ModelAttribution locale={lang} dict={dict} />
          </>
        ) : null}
      </div>
    </>
  );
}
