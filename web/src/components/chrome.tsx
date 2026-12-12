import Link from "next/link";
import { site } from "@/config/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { href } from "@/lib/utils";
import { LanguageSwitch, ThemeToggle } from "./client";

export function SiteHeader({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const primary = [
    { path: "learn", label: dict.nav.learn },
    { path: "lab", label: dict.nav.lab },
    { path: "build", label: dict.nav.build },
    { path: "contribute", label: dict.nav.contribute },
  ];
  const secondary = [
    { path: "models", label: dict.nav.models },
    { path: "datasets", label: dict.nav.datasets },
    { path: "showcase", label: dict.nav.showcase },
    { path: "about", label: dict.nav.about },
  ];
  const themeLabels = { theme: dict.nav.theme, light: dict.nav.themeLight, dark: dict.nav.themeDark, system: dict.nav.themeSystem };
  return (
    <header className="border-b border-ink bg-paper">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-3 focus:py-2 focus:text-paper">
        {dict.nav.skip}
      </a>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 md:px-8">
        <Link href={href(locale)} className="flex items-baseline gap-2 whitespace-nowrap font-semibold tracking-tight">
          <span aria-hidden className="inline-block h-3 w-3 translate-y-[1px] bg-accent" />
          <span className="text-lg">{locale === "tr" ? site.name : site.nameEn}</span>
          <span className="hidden font-mono text-[0.7rem] font-normal text-muted sm:inline">v{site.version}</span>
        </Link>

        <nav aria-label="Ana / Main" className="hidden items-center gap-1 whitespace-nowrap lg:flex">
          {primary.map((item) => (
            <Link key={item.path} href={href(locale, item.path)} className="px-3 py-2 text-[0.95rem] font-medium hover:text-accent">
              {item.label}
            </Link>
          ))}
          <span aria-hidden className="mx-2 hidden h-5 w-px bg-rule xl:block" />
          {secondary.map((item) => (
            <Link key={item.path} href={href(locale, item.path)} className="hidden px-2.5 py-2 text-sm text-muted hover:text-ink xl:block">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitch current={locale} label={dict.nav.language} />
          <div className="hidden sm:block">
            <ThemeToggle labels={themeLabels} />
          </div>
          {/* No-JS friendly mobile menu */}
          <details className="relative xl:hidden">
            <summary className="grid h-9 cursor-pointer list-none place-items-center border border-ink px-3 text-sm font-medium [&::-webkit-details-marker]:hidden">
              {dict.nav.menu}
            </summary>
            <div className="absolute right-0 z-40 mt-2 w-64 border border-ink bg-paper p-2 shadow-[6px_6px_0_0_var(--ink)]">
              <ul className="flex flex-col">
                {[...primary, ...secondary].map((item) => (
                  <li key={item.path}>
                    <Link href={href(locale, item.path)} className="block px-3 py-2.5 hover:bg-paper-2">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-2 border-t border-rule px-3 pt-3 sm:hidden">
                <ThemeToggle labels={themeLabels} />
              </div>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <footer className="mt-24 border-t border-ink bg-paper-2">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 md:grid-cols-[2fr_1fr_1fr] md:px-8">
        <div className="space-y-4">
          <p className="font-semibold">{locale === "tr" ? site.name : site.nameEn}</p>
          <p className="max-w-xl text-sm leading-relaxed text-muted">{dict.footer.independent}</p>
          <p className="max-w-xl text-sm leading-relaxed text-muted">{dict.footer.license}</p>
          <p className="text-sm">
            <a href={site.attribution.url} className="underline underline-offset-4 hover:text-accent" rel="noopener noreferrer" target="_blank">
              {locale === "tr" ? `${site.attribution.tr} · ${site.attribution.en}` : site.attribution.en}
            </a>
          </p>
        </div>
        <ul className="space-y-2 text-sm">
          {(["learn", "lab", "build", "models", "datasets"] as const).map((k) => (
            <li key={k}>
              <Link className="hover:text-accent" href={href(locale, k)}>
                {k === "lab" ? dict.nav.lab : dict.nav[k]}
              </Link>
            </li>
          ))}
        </ul>
        <ul className="space-y-2 text-sm">
          <li><Link className="hover:text-accent" href={href(locale, "showcase")}>{dict.nav.showcase}</Link></li>
          <li><Link className="hover:text-accent" href={href(locale, "contribute")}>{dict.nav.contribute}</Link></li>
          <li><Link className="hover:text-accent" href={href(locale, "about")}>{dict.nav.about}</Link></li>
          <li><Link className="hover:text-accent" href={href(locale, "privacy")}>{dict.footer.privacy}</Link></li>
          <li><a className="hover:text-accent" href={`/${locale}/rss.xml`}>{dict.footer.rss}</a></li>
          <li><a className="hover:text-accent" href={site.repoUrl} rel="noopener noreferrer" target="_blank">{dict.footer.source}</a></li>
        </ul>
      </div>
    </footer>
  );
}
