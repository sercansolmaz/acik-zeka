import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getCorpus, getSearchResults } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";
import { Notice, PageHeader } from "@/components/ui";
import { CosineNote, LabBreadcrumb, ModelAttribution, PendingResults, RunInfoPanel } from "@/components/lab";
import { SearchExplorer } from "@/components/lab-client";

export async function generateMetadata({ params }: PageProps<"/[lang]/lab/search">) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = getDictionary(lang);
  return pageMetadata({ locale: lang, path: "lab/search", title: dict.lab.search.title, description: dict.lab.search.body });
}

export default async function SearchPage({ params }: PageProps<"/[lang]/lab/search">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const corpus = getCorpus();
  const results = getSearchResults();
  const docs = Object.fromEntries(corpus.map((d) => [d.id, { title: d.title, text: d.text, topic: d.topic, source: d.source }]));

  return (
    <>
      <LabBreadcrumb locale={lang} dict={dict} />
      <PageHeader eyebrow="Lab · B" title={dict.lab.search.title} intro={dict.lab.search.body} />
      <div className="space-y-8 pt-10">
        <Notice>
          {dict.lab.search.corpusNote} ({corpus.length})
        </Notice>
        {results ? (
          <>
            <SearchExplorer
              queries={results.queries}
              docs={docs}
              labels={{ query: dict.lab.search.query, rank: dict.lab.search.rank, score: dict.lab.search.score, source: dict.common.source }}
            />
            <RunInfoPanel run={results.run} prompt={results.queryPrompt} locale={lang} dict={dict} />
            <CosineNote dict={dict} />
            <ModelAttribution locale={lang} dict={dict} />
          </>
        ) : (
          <PendingResults dict={dict} command={"python scripts/generate_embeddings.py search\n# → data/evaluations/search.bilge-embedding-1b.json"} />
        )}
      </div>
    </>
  );
}
