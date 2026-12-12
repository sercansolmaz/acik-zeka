import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getTokenizerResults } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/utils";
import { PageHeader } from "@/components/ui";
import { LabBreadcrumb, PendingResults } from "@/components/lab";

export async function generateMetadata({ params }: PageProps<"/[lang]/lab/tokenizer">) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = getDictionary(lang);
  return pageMetadata({ locale: lang, path: "lab/tokenizer", title: dict.lab.tokenizer.title, description: dict.lab.tokenizer.body });
}

export default async function TokenizerPage({ params }: PageProps<"/[lang]/lab/tokenizer">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const results = getTokenizerResults();
  const L = dict.lab.tokenizer;

  return (
    <>
      <LabBreadcrumb locale={lang} dict={dict} />
      <PageHeader eyebrow="Lab · D" title={L.title} intro={L.body} />
      <div className="space-y-10 pt-10">
        {!results ? (
          <PendingResults dict={dict} command={"python scripts/generate_embeddings.py tokenizer\n# → data/evaluations/tokenizer.json"} />
        ) : (
          <>
            <p className="text-sm text-muted">
              {dict.lab.ranAt}: {formatDate(results.ranAt, lang)} · script: <code className="font-mono">{results.script}</code> ·{" "}
              {results.tokenizers.map((t) => `${t.label}${t.revision ? ` @ ${t.revision.slice(0, 7)}` : ""}`).join(" · ")}
            </p>
            {results.items.map((item) => (
              <section key={item.text} className="border-t-2 border-ink pt-4">
                <p className="text-xl font-medium">“{item.text}”</p>
                <div className="mt-4 space-y-5">
                  {results.tokenizers.map((tk) => {
                    const r = item.byTokenizer[tk.id];
                    if (!r) return null;
                    return (
                      <div key={tk.id}>
                        <p className="mb-2 flex flex-wrap gap-x-6 gap-y-1 font-mono text-xs text-muted">
                          <span className="text-ink">{tk.label}</span>
                          <span>{L.characters}: {item.characters}</span>
                          <span>{L.words}: {item.words}</span>
                          <span>{L.tokens}: {r.count}</span>
                          <span>{L.perWord}: {(r.count / Math.max(1, item.words)).toFixed(2)}</span>
                        </p>
                        <p className="flex flex-wrap gap-1">
                          {r.tokens.map((tok, i) => (
                            <span key={i} className="border border-rule bg-paper-2 px-1.5 py-0.5 font-mono text-sm">
                              {tok.replace(/ /g, "·")}
                            </span>
                          ))}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </section>
            ))}
          </>
        )}
      </div>
    </>
  );
}
