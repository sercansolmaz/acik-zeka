import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getRepoDoc } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { Prose } from "@/components/client";
import { PageHeader } from "@/components/ui";

export async function generateMetadata({ params }: PageProps<"/[lang]/privacy">) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = getDictionary(lang);
  return pageMetadata({ locale: lang, path: "privacy", title: dict.privacy.title, description: dict.meta.description });
}

export default async function Page({ params }: PageProps<"/[lang]/privacy">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const html = await getRepoDoc(`content/${lang}/pages/privacy.md`);
  return (
    <>
      <PageHeader title={dict.privacy.title} />
      <div className="pt-10">
        <Prose html={html} copyLabel={dict.common.copy} copiedLabel={dict.common.copied} />
      </div>
    </>
  );
}
