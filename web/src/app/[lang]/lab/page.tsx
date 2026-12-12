import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getSearchResults, getSimilarityResults, getTokenizerResults } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";
import { href } from "@/lib/utils";
import { Badge, PageHeader, SectionTitle } from "@/components/ui";

export async function generateMetadata({ params }: PageProps<"/[lang]/lab">) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = getDictionary(lang);
  return pageMetadata({ locale: lang, path: "lab", title: dict.lab.title, description: dict.lab.intro });
}

export default async function LabIndex({ params }: PageProps<"/[lang]/lab">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const sim = getSimilarityResults();
  const modules = [
    { key: "similarity" as const, path: "lab/similarity", ready: sim !== null },
    { key: "search" as const, path: "lab/search", ready: getSearchResults() !== null },
    { key: "human" as const, path: "lab/human-vs-ai", ready: sim !== null },
    { key: "tokenizer" as const, path: "lab/tokenizer", ready: getTokenizerResults() !== null },
  ];
  return (
    <>
      <PageHeader eyebrow="Lab" title={dict.lab.title} intro={dict.lab.intro} />
      <div className="grid border-b border-rule md:grid-cols-2">
        {modules.map((m, i) => (
          <Link
            key={m.key}
            href={href(lang, m.path)}
            className={`group flex flex-col gap-3 border-rule p-6 hover:bg-paper-2 md:p-8 ${i % 2 === 1 ? "md:border-l" : ""} ${i > 0 ? "border-t" : ""} ${i === 1 ? "md:border-t-0" : ""}`}
          >
            <span className="flex items-center gap-3">
              <span className="font-mono text-xs text-muted">{String.fromCharCode(65 + i)}</span>
              <Badge tone={m.ready ? "ok" : "warn"}>{m.ready ? "precomputed" : dict.lab.pending}</Badge>
            </span>
            <span className="flex items-center justify-between text-2xl font-semibold tracking-tight group-hover:text-accent">
              {dict.lab[m.key].title}
              <ArrowRight aria-hidden className="h-5 w-5" />
            </span>
            <span className="leading-relaxed text-muted">{dict.lab[m.key].body}</span>
          </Link>
        ))}
      </div>

      <section aria-labelledby="modes" className="pt-14">
        <SectionTitle id="modes">{dict.lab.modes.title}</SectionTitle>
        <ol className="grid gap-6 md:grid-cols-3">
          {(["precomputed", "local", "live"] as const).map((k, i) => (
            <li key={k} className="border-t-2 border-ink pt-3">
              <span className="font-mono text-xs text-muted">{i + 1}</span>
              <p className="mt-1 leading-relaxed">{dict.lab.modes[k]}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
