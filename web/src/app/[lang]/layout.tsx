import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import "../globals.css";
import { site } from "@/config/site";
import { isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { SiteFooter, SiteHeader } from "@/components/chrome";
import { ThemeProvider } from "@/components/client";

// IBM Plex covers Turkish (latin-ext: ç ğ ı İ ö ş ü â î û).
const plexSans = IBM_Plex_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-sans",
  display: "swap",
});
const plexMono = IBM_Plex_Mono({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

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
    <html lang={lang} suppressHydrationWarning className={`${plexSans.variable} ${plexMono.variable}`}>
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
