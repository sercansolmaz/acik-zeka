import type { Metadata } from "next";
import { site } from "@/config/site";
import { locales, type Locale } from "@/i18n/config";

/** Canonical + hreflang + Open Graph for a page that exists in both languages at the same path. */
export function pageMetadata({
  locale,
  path,
  title,
  description,
  type = "website",
}: {
  locale: Locale;
  path: string; // without locale, e.g. "models/bilge-embedding-1b" or ""
  title: string;
  description: string;
  type?: "website" | "article";
}): Metadata {
  const clean = path.replace(/^\/+|\/+$/g, "");
  const urlFor = (l: Locale) => `${site.url}/${l}${clean ? `/${clean}` : ""}`;
  const languages: Record<string, string> = Object.fromEntries(locales.map((l) => [l, urlFor(l)]));
  languages["x-default"] = urlFor("tr");
  const ogImage = `${site.url}/og?title=${encodeURIComponent(title)}&locale=${locale}`;
  return {
    title,
    description,
    alternates: {
      canonical: urlFor(locale),
      languages,
      types: { "application/rss+xml": `${site.url}/${locale}/rss.xml` },
    },
    openGraph: {
      type,
      title,
      description,
      url: urlFor(locale),
      siteName: locale === "tr" ? site.name : site.nameEn,
      locale: locale === "tr" ? "tr_TR" : "en_US",
      alternateLocale: locale === "tr" ? ["en_US"] : ["tr_TR"],
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description, images: [ogImage] },
  };
}

/** Serialize JSON-LD safely for a <script> tag. */
export function jsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
