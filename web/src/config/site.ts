/**
 * Brand and deployment settings in one place.
 * To rename the project, change `name` / `shortName` here (and NEXT_PUBLIC_SITE_URL in the environment).
 */
export const site = {
  name: "Açık Zekâ",
  nameEn: "Open Intelligence",
  shortName: "Açık Zekâ",
  founder: "Sercan Solmaz",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  /** Public repository URL. */
  repoUrl: process.env.NEXT_PUBLIC_REPO_URL ?? "https://github.com/sercansolmaz/acik-zeka",
  discussionsUrl: (process.env.NEXT_PUBLIC_REPO_URL ?? "https://github.com/sercansolmaz/acik-zeka") + "/discussions",
  attribution: {
    en: "Built with Bilge",
    tr: "Bilge ile geliştirilmiştir",
    url: "https://bilge.gov.tr/license",
  },
  version: "0.1.0",
} as const;

export function issueFormUrl(template: string, title?: string) {
  const params = new URLSearchParams({ template });
  if (title) params.set("title", title);
  return `${site.repoUrl}/issues/new?${params.toString()}`;
}
