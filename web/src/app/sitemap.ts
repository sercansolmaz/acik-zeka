import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { locales } from "@/i18n/config";
import { getModels } from "@/lib/data";
import { getLearnSlugs } from "@/lib/content";

const staticPaths = ["", "models", "learn", "lab", "lab/similarity", "lab/search", "lab/human-vs-ai", "lab/tokenizer", "build", "datasets", "showcase", "contribute", "about", "privacy"];

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...staticPaths,
    ...getModels().map((m) => `models/${m.slug}`),
    ...getLearnSlugs("tr").map((s) => `learn/${s}`),
  ];
  const url = (l: string, p: string) => `${site.url}/${l}${p ? `/${p}` : ""}`;
  return paths.flatMap((p) =>
    locales.map((l) => ({
      url: url(l, p),
      alternates: { languages: Object.fromEntries(locales.map((x) => [x, url(x, p)])) },
    })),
  );
}
