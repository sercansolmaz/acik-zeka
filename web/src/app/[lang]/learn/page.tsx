import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getLearnArticles } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { href } from "@/lib/utils";
import { PageHeader } from "@/components/ui";

export async function generateMetadata({ params }: PageProps<"/[lang]/learn">) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = getDictionary(lang);
  return pageMetadata({ locale: lang, path: "learn", title: dict.learn.title, description: dict.learn.intro });
}

export default async function LearnIndex({ params }: PageProps<"/[lang]/learn">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const articles = await getLearnArticles(lang);
  return (
    <>
      <PageHeader title={dict.learn.title} intro={dict.learn.intro} />
      <ol className="pt-6">
        {articles.map((a) => (
          <li key={a.slug} className="border-b border-rule">
            <Link href={href(lang, `learn/${a.slug}`)} className="group grid gap-2 py-6 md:grid-cols-[4rem_1fr_10rem] md:gap-6">
              <span className="font-mono text-sm text-muted">{String(a.order).padStart(2, "0")}</span>
              <span>
                <span className="block text-xl font-medium tracking-tight group-hover:text-accent">{a.title}</span>
                <span className="mt-1 block text-muted">{a.description}</span>
              </span>
              <span className="font-mono text-xs uppercase tracking-wide text-muted md:text-right">{a.level}</span>
            </Link>
          </li>
        ))}
      </ol>
    </>
  );
}
