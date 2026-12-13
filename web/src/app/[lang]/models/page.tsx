import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getModels } from "@/lib/data";
import { ModelCard } from "@/components/cards";
import { PageHeader } from "@/components/ui";

export default async function Models({ params }: PageProps<"/[lang]/models">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);
  return <>
    <PageHeader eyebrow="BİLGE" title={dict.models.title} intro={dict.models.intro} />
    <div className="grid gap-10 py-10 md:grid-cols-2 lg:grid-cols-3">
      {getModels().map(model => <ModelCard key={model.slug} model={model} locale={lang} dict={dict}/>)}
    </div>
  </>;
}
