import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatParams(n: number | null, locale: "tr" | "en"): string | null {
  if (n === null) return null;
  return new Intl.NumberFormat(locale === "tr" ? "tr-TR" : "en-US").format(n);
}

export function formatDate(iso: string, locale: "tr" | "en"): string {
  const d = new Date(iso.length === 10 ? `${iso}T00:00:00Z` : iso);
  return new Intl.DateTimeFormat(locale === "tr" ? "tr-TR" : "en-GB", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(d);
}

/** Path helper so every internal link carries the locale. */
export function href(locale: string, path = ""): string {
  const clean = path.replace(/^\/+/, "");
  return clean ? `/${locale}/${clean}` : `/${locale}`;
}
