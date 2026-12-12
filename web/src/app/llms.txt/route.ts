import { site } from "@/config/site";
import { getModels } from "@/lib/data";
import { getLearnArticles } from "@/lib/content";

export const dynamic = "force-static";

/** llms.txt: a plain index of the site for language-model crawlers (https://llmstxt.org). */
export async function GET() {
  const models = getModels();
  const tr = await getLearnArticles("tr");
  const en = await getLearnArticles("en");
  const lines = [
    `# ${site.name} (${site.nameEn})`,
    "",
    "> Independent, open-source community platform around TÜBİTAK BİLGEM's BİLGE Turkish language models. Not an official TÜBİTAK product.",
    "",
    "Facts on this site come from official model cards and bilge.gov.tr, with verification dates. Benchmark numbers from model cards are labelled as official claims; this project's own results are labelled separately and carry model revision, library versions and run dates.",
    "",
    "## Models",
    ...models.map((m) => `- [${m.name}](${site.url}/en/models/${m.slug}): ${m.status}, ${m.category}. ${m.description.en}`),
    "",
    "## Guides (English)",
    ...en.map((a) => `- [${a.title}](${site.url}/en/learn/${a.slug}): ${a.description}`),
    "",
    "## Rehberler (Türkçe)",
    ...tr.map((a) => `- [${a.title}](${site.url}/tr/learn/${a.slug}): ${a.description}`),
    "",
    "## Optional",
    `- [Turkish Meaning Lab](${site.url}/en/lab)`,
    `- [Datasets](${site.url}/en/datasets)`,
    `- [Source code](${site.repoUrl})`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
