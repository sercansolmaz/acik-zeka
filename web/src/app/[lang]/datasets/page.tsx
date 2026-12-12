import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { meaningCategoryLabels } from "@/i18n/categories";
import { site } from "@/config/site";
import { getDatasets, getMeaningRecords, meaningStats } from "@/lib/data";
import type { MeaningCategory } from "@/lib/schemas";
import { jsonLd, pageMetadata } from "@/lib/seo";
import { DatasetRow } from "@/components/cards";
import { ExternalLink, PageHeader, SectionTitle } from "@/components/ui";

export async function generateMetadata({ params }: PageProps<"/[lang]/datasets">) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = getDictionary(lang);
  return pageMetadata({ locale: lang, path: "datasets", title: dict.datasets.title, description: dict.datasets.intro });
}

export default async function DatasetsPage({ params }: PageProps<"/[lang]/datasets">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const datasets = getDatasets().filter((d) => d.category !== "meaning");
  const stats = meaningStats(getMeaningRecords());
  const statuses = ["human-reviewed", "pending-review", "draft", "disputed"] as const;

  const ld = {
    "@context": "https://schema.org",
    "@type": "Dataset",
    name: dict.datasets.meaningTitle,
    description: dict.datasets.meaningBody,
    license: "https://creativecommons.org/licenses/by/4.0/",
    inLanguage: "tr",
    url: `${site.url}/${lang}/datasets`,
    creator: { "@type": "Organization", name: site.name },
    distribution: [
      { "@type": "DataDownload", encodingFormat: "application/jsonl", contentUrl: `${site.repoUrl}/blob/main/data/meaning/meaning.jsonl` },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(ld) }} />
      <PageHeader title={dict.datasets.title} intro={dict.datasets.intro} />

      <section aria-labelledby="otm" className="pt-14">
        <SectionTitle id="otm">{dict.datasets.meaningTitle}</SectionTitle>
        <div className="grid gap-10 md:grid-cols-[1fr_1fr]">
          <div>
            <p className="max-w-xl leading-relaxed text-muted">{dict.datasets.meaningBody}</p>
            <p className="mt-4 text-sm">
              {dict.common.license}: <span className="font-mono">CC BY 4.0</span> ·{" "}
              <ExternalLink href={`${site.repoUrl}/tree/main/data/meaning`}>{dict.datasets.download} (JSONL / JSON)</ExternalLink>
            </p>
          </div>
          <div>
            <p className="mb-3 text-sm font-semibold">{dict.datasets.byStatus}</p>
            <dl className="grid grid-cols-2 gap-px border border-rule bg-rule">
              {statuses.map((s) => (
                <div key={s} className="bg-paper p-4">
                  <dt className="text-sm text-muted">{dict.datasets.reviewStatus[s]}</dt>
                  <dd className="mt-1 font-mono text-2xl">{stats.byStatus[s]}</dd>
                </div>
              ))}
            </dl>
            <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-muted">
              {Object.entries(stats.byCategory).map(([c, n]) => (
                <li key={c}>
                  {meaningCategoryLabels[c as MeaningCategory]?.[lang] ?? c}: {n}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="catalog" className="pt-16">
        <SectionTitle id="catalog">TÜBİTAK BİLGEM · Hugging Face</SectionTitle>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[46rem] border-collapse">
            <thead>
              <tr className="border-b-2 border-ink text-left text-sm">
                <th scope="col" className="py-2 pr-4 font-semibold">{dict.common.source}</th>
                <th scope="col" className="py-2 pr-4 font-semibold">{dict.common.category}</th>
                <th scope="col" className="py-2 pr-4 font-semibold">{dict.datasets.size}</th>
                <th scope="col" className="py-2 pr-4 font-semibold">{dict.common.license}</th>
                <th scope="col" className="py-2 font-semibold">{dict.common.lastVerified}</th>
              </tr>
            </thead>
            <tbody>
              {datasets.map((d) => (
                <DatasetRow key={d.slug} ds={d} locale={lang} dict={dict} />
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
