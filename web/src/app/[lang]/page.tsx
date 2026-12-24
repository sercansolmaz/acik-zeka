import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { site, issueFormUrl } from "@/config/site";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getDatasets, getModels, getProjects } from "@/lib/data";
import { getLearnArticles } from "@/lib/content";
import { href } from "@/lib/utils";
import { jsonLd, pageMetadata } from "@/lib/seo";
import { ModelCard } from "@/components/cards";
import { ButtonLink, Notice, SectionTitle } from "@/components/ui";

export async function generateMetadata({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = getDictionary(lang);
  return pageMetadata({ locale: lang, path: "", title: dict.meta.tagline, description: dict.meta.description });
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const models = getModels();
  const datasets = getDatasets();
  const projects = getProjects();
  const guides = (await getLearnArticles(lang)).slice(0, 6);

  const pillars = [
    { key: "learn", path: "learn", n: "01" },
    { key: "lab", path: "lab", n: "02" },
    { key: "build", path: "build", n: "03" },
    { key: "contribute", path: "contribute", n: "04" },
  ] as const;

  const ld = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: lang === "tr" ? site.name : site.nameEn,
    url: `${site.url}/${lang}`,
    inLanguage: lang,
    description: dict.meta.description,
    founder: { "@type": "Person", name: site.founder },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(ld) }} />

      <section className="grid gap-10 border-b border-ink pb-14 pt-12 lg:grid-cols-12 md:pt-20">
        <div className="lg:col-span-9">
          <p className="mb-6 font-mono text-xs uppercase tracking-[0.18em] text-muted">{dict.home.eyebrow}</p>
          <h1 className="text-5xl font-semibold leading-[1.02] tracking-tight md:text-7xl">{dict.home.heroTitle}</h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted md:text-xl">{dict.home.heroBody}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href={href(lang, "lab")}>
              {dict.home.labTitle} <ArrowRight aria-hidden className="h-4 w-4" />
            </ButtonLink>
            <ButtonLink href={href(lang, "learn")} variant="outline">
              {dict.home.guidesTitle}
            </ButtonLink>
          </div>
        </div>
        <aside className="max-w-md self-end lg:col-span-3 lg:max-w-none">
          <Notice>{dict.footer.independent}</Notice>
        </aside>
      </section>

      <nav aria-label={dict.nav.menu} className="grid border-b border-ink sm:grid-cols-2 lg:grid-cols-4">
        {pillars.map((p, i) => (
          <Link
            key={p.key}
            href={href(lang, p.path)}
            className={`group flex flex-col gap-3 border-rule p-6 hover:bg-paper-2 ${i > 0 ? "lg:border-l" : ""} ${i % 2 === 1 ? "sm:border-l" : ""} ${i > 1 ? "border-t lg:border-t-0" : i === 1 ? "border-t sm:border-t-0" : ""}`}
          >
            <span className="font-mono text-xs text-muted">{p.n}</span>
            <span className="flex items-center justify-between text-2xl font-semibold tracking-tight group-hover:text-accent">
              {dict.home.pillars[p.key].title}
              <ArrowRight aria-hidden className="h-5 w-5 -translate-x-1 transition-transform group-hover:translate-x-0" />
            </span>
            <span className="text-[0.95rem] leading-relaxed text-muted">{dict.home.pillars[p.key].body}</span>
          </Link>
        ))}
      </nav>

      <section aria-labelledby="models" className="pt-16">
        <SectionTitle id="models" action={<Link className="text-sm text-accent underline underline-offset-4" href={href(lang, "models")}>{dict.home.seeAll}</Link>}>
          {dict.home.modelsTitle}
        </SectionTitle>
        <p className="mb-8 max-w-3xl text-muted">{dict.home.modelsBody}</p>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {models.map((m) => (
            <ModelCard key={m.slug} model={m} locale={lang} dict={dict} />
          ))}
        </div>
      </section>

      <section aria-labelledby="lab" className="mt-20 grid gap-8 bg-ink p-8 text-paper md:grid-cols-12 md:p-12">
        <div className="md:col-span-7">
          <h2 id="lab" className="text-3xl font-semibold tracking-tight md:text-4xl">{dict.home.labTitle}</h2>
          <p className="mt-4 max-w-xl leading-relaxed text-paper/80">{dict.home.labBody}</p>
        </div>
        <ul className="grid gap-px self-end bg-paper/20 md:col-span-5">
          {(["similarity", "search", "human", "tokenizer"] as const).map((k) => (
            <li key={k} className="bg-ink">
              <Link href={href(lang, `lab/${k === "human" ? "human-vs-ai" : k}`)} className="flex items-center justify-between px-4 py-3 hover:text-accent">
                <span>{dict.lab[k].title}</span>
                <ArrowRight aria-hidden className="h-4 w-4" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="guides" className="pt-20">
        <SectionTitle id="guides" action={<Link className="text-sm text-accent underline underline-offset-4" href={href(lang, "learn")}>{dict.home.seeAll}</Link>}>
          {dict.home.guidesTitle}
        </SectionTitle>
        <ol className="grid gap-x-10 md:grid-cols-2">
          {guides.map((g) => (
            <li key={g.slug} className="border-b border-rule">
              <Link href={href(lang, `learn/${g.slug}`)} className="grid grid-cols-[3rem_1fr] gap-2 py-4 hover:text-accent">
                <span className="font-mono text-sm text-muted">{String(g.order).padStart(2, "0")}</span>
                <span>
                  <span className="block font-medium">{g.title}</span>
                  <span className="mt-1 block text-sm text-muted">{g.question}</span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="grid gap-12 pt-20 md:grid-cols-2">
        <div aria-labelledby="datasets">
          <SectionTitle id="datasets">{dict.home.datasetsTitle}</SectionTitle>
          <p className="text-muted">{dict.home.datasetsBody}</p>
          <p className="mt-4 font-mono text-4xl">{datasets.length}</p>
          <ButtonLink className="mt-6" variant="outline" href={href(lang, "datasets")}>{dict.home.seeAll}</ButtonLink>
        </div>
        <div aria-labelledby="showcase">
          <SectionTitle id="showcase">{dict.home.showcaseTitle}</SectionTitle>
          {projects.length === 0 ? (
            <>
              <p className="font-medium">{dict.showcase.emptyTitle}</p>
              <p className="mt-2 text-muted">{dict.showcase.emptyBody}</p>
              <ButtonLink className="mt-6" variant="outline" href={issueFormUrl("new-project.yml")}>{dict.showcase.add}</ButtonLink>
            </>
          ) : (
            <ButtonLink variant="outline" href={href(lang, "showcase")}>{dict.home.seeAll}</ButtonLink>
          )}
        </div>
      </section>

      <section aria-labelledby="contribute" className="mt-20 border-t-2 border-ink pt-10">
        <div className="grid gap-6 md:grid-cols-12">
          <h2 id="contribute" className="text-3xl font-semibold tracking-tight md:col-span-5">{dict.home.contributeTitle}</h2>
          <div className="md:col-span-7">
            <p className="text-lg leading-relaxed text-muted">{dict.home.contributeBody}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href={href(lang, "contribute")}>{dict.nav.contribute}</ButtonLink>
              <ButtonLink variant="outline" href={site.repoUrl}>GitHub</ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
