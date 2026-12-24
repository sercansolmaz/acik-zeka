import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getModels, getModel } from "@/lib/data";
import { getLearnArticle } from "@/lib/content";
import { PageHeader, Notice } from "@/components/ui";
export const dynamicParams = false;
export function generateStaticParams() {
  return getModels().map(({slug}) => ({slug}));
}
export default async function Model({params}: PageProps<"/[lang]/models/[slug]">) {
  const {lang,slug} = await params;
  const m = getModel(slug);
  if (!m || !isLocale(lang)) notFound();
  const d = getDictionary(lang), t = d.models;
  const guides = await Promise.all(m.relatedLearn.map(s=>getLearnArticle(lang,s)));
  return <div className="max-w-3xl space-y-6 wrap-anywhere [&_a]:underline [&_h2]:mt-8 [&_h2]:text-xl">
    <Link href={`/${lang}/models`}>← {t.title}</Link>
    <PageHeader eyebrow={d.status[m.status]} title={m.name} intro={m.description[lang]} />
    {m.license && m.hardware && m.links.huggingface ? <>
      <Notice>{t.licenseNote} <a href={m.license.url}>{m.license.name}</a></Notice>
      <p>{t.useCases} · {m.useCases.map(x=>x[lang]).join(", ")}</p>
      <p>{t.notFor} · {m.notFor.map(x=>x[lang]).join(", ")}</p>
      <h2>{t.hardware}</h2>
      <p>{t.minimum} {m.hardware.minVramBf16} · {t.recommended} {m.hardware.recommendedVramBf16}</p>
      <p>{d.common.parameters} · {m.parameters?.toLocaleString(lang)}</p>
      {!!m.requirements.length && <p>{t.requirements} · {m.requirements.join(", ")}</p>}
      <a href={m.links.huggingface}>{d.common.openOnHf}</a>
      <p>{t.revision} · <code>{m.revision}</code></p>
      {!!m.officialBenchmarks.length && <><h2>{t.benchmarks}</h2><Notice>{t.benchmarksNote}</Notice>
      {m.officialBenchmarks.map(b=><p key={b.metric}><a href={b.source}>{b.name} · {b.metric}</a> {b.value}</p>)}</>}
    </> : <Notice>{t.notReleased}</Notice>}
    <p><a href={m.links.official}>{d.common.official}</a> · {d.common.lastVerified} {m.lastVerified}</p>
    <h2>{t.related}</h2>
    {guides.map(g=>g && <p key={g.slug}><Link href={`/${lang}/learn/${g.slug}`}>{g.title}</Link></p>)}
  </div>;
}
