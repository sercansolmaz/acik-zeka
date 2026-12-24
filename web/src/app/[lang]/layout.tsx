import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import "@fontsource/ibm-plex-sans/latin-400.css";
import "@fontsource/ibm-plex-sans/latin-ext-400.css";
import "@fontsource/ibm-plex-sans/latin-500.css";
import "@fontsource/ibm-plex-sans/latin-ext-500.css";
import "@fontsource/ibm-plex-sans/latin-600.css";
import "@fontsource/ibm-plex-sans/latin-ext-600.css";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "@fontsource/ibm-plex-mono/latin-ext-400.css";
import "@fontsource/ibm-plex-mono/latin-500.css";
import "@fontsource/ibm-plex-mono/latin-ext-500.css";
import "../globals.css";
import { site } from "@/config/site";
import { isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { SiteFooter, SiteHeader } from "@/components/chrome";
import { ThemeProvider } from "@/components/client";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = getDictionary(lang);
  const name = lang === "tr" ? site.name : site.nameEn;
  return {
    metadataBase: new URL(site.url),
    title: { default: `${name} — ${dict.meta.tagline}`, template: `%s · ${name}` },
    description: dict.meta.description,
    applicationName: name,
    authors: [{ name: site.founder }],
    robots: { index: true, follow: true },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbfaf7" },
    { media: "(prefers-color-scheme: dark)", color: "#121210" },
  ],
};

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);
  return (
    <html lang={lang} suppressHydrationWarning>
      <body className="min-h-dvh bg-paper text-ink antialiased">
        <ThemeProvider>
          <SiteHeader locale={lang} dict={dict} />
          <main id="main" tabIndex={-1} className="mx-auto max-w-7xl px-5 outline-none md:px-8">
            {children}
          </main>
          <SiteFooter locale={lang} dict={dict} />
        </ThemeProvider>
      </body>
    </html>
  );
}
