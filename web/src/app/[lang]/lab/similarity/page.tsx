import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { categoryOptions } from "@/i18n/categories";
import { getMeaningRecords, getSimilarityResults } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/ui";
import { CosineNote, LabBreadcrumb, ModelAttribution, PendingResults, RunInfoPanel, scoreModel } from "@/components/lab";
import { SimilarityExplorer } from "@/components/lab-client";

export async function generateMetadata({ params }: PageProps<"/[lang]/lab/similarity">) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = getDictionary(lang);
  return pageMetadata({ locale: lang, path: "lab/similarity", title: dict.lab.similarity.title, description: dict.lab.similarity.body });
}

export default async function SimilarityPage({ params }: PageProps<"/[lang]/lab/similarity">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const records = getMeaningRecords();
  const results = getSimilarityResults();
  const scores = results ? Object.fromEntries(results.items.map((i) => [i.recordId, i.scores])) : null;
  const acc = scoreModel(records, results);
  const tr = lang === "tr";

  return (
    <>
      <LabBreadcrumb locale={lang} dict={dict} />
      <PageHeader eyebrow="Lab · A" title={dict.lab.similarity.title} intro={dict.lab.similarity.body} />
      <div className="space-y-8 pt-10">
        {results && acc ? (
          <>
            <dl className="grid gap-px border border-rule bg-rule sm:grid-cols-2">
              <div className="bg-paper p-5">
                <dt className="text-sm text-muted">{tr ? "Resmî skor (yalnız insan onaylı kayıtlar)" : "Official score (human-reviewed records only)"}</dt>
                <dd className="mt-1 font-mono text-3xl">{acc.official.n > 0 ? `${acc.official.hit} / ${acc.official.n}` : "—"}</dd>
                {acc.official.n === 0 ? <dd className="mt-1 text-sm text-muted">{tr ? "Henüz insan onaylı kayıt yok." : "No human-reviewed records yet."}</dd> : null}
              </div>
              <div className="bg-paper p-5">
                <dt className="text-sm text-muted">{tr ? "Gayriresmî (taslak kayıtlar)" : "Unofficial (draft records)"}</dt>
                <dd className="mt-1 font-mono text-3xl">{acc.unofficial.n > 0 ? `${acc.unofficial.hit} / ${acc.unofficial.n}` : "—"}</dd>
                <dd className="mt-1 text-sm text-muted">{tr ? "Referans seçeneğin ilk sırada olduğu kayıt sayısı." : "Records where the reference option ranks first."}</dd>
              </div>
            </dl>
            <RunInfoPanel run={results.run} prompt={results.prompt} locale={lang} dict={dict} />
            <CosineNote dict={dict} />
          </>
        ) : (
          <PendingResults dict={dict} command={"python scripts/generate_embeddings.py similarity\n# → data/evaluations/similarity.bilge-embedding-1b.json"} />
        )}
        {records.length > 0 ? (
          <SimilarityExplorer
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
            categories={categoryOptions(lang)}
            labels={{
              all: dict.lab.filters.all,
              reference: dict.lab.human.reference,
              modelTop: tr ? "modelin ilk tercihi" : "model's top choice",
              draft: dict.datasets.reviewStatus.draft,
              score: dict.lab.search.score,
              filter: dict.common.category,
            }}
          />
        ) : null}
        {results ? <ModelAttribution locale={lang} dict={dict} /> : null}
      </div>
    </>
  );
}
