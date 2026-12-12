import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import type { MeaningRecord, RunInfo, SimilarityResults } from "@/lib/schemas";
import { site } from "@/config/site";
import { formatDate, href } from "@/lib/utils";
import { Notice } from "./ui";

export function LabBreadcrumb({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <p className="pt-8 text-sm">
      <Link href={href(locale, "lab")} className="text-muted hover:text-ink">← {dict.lab.title}</Link>
    </p>
  );
}

export function PendingResults({ dict, command }: { dict: Dictionary; command: string }) {
  return (
    <section aria-labelledby="pending" className="border-2 border-dashed border-warn p-6 md:p-8">
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-warn">status: pending</p>
      <h2 id="pending" className="mt-2 text-2xl font-semibold">{dict.lab.pending}</h2>
      <p className="mt-3 max-w-2xl leading-relaxed text-muted">{dict.lab.pendingBody}</p>
      <p className="mt-6 text-sm font-semibold">{dict.lab.howToRun}</p>
      <pre className="mt-2 overflow-x-auto border border-rule bg-paper-2 p-4 font-mono text-sm leading-relaxed"><code>{command}</code></pre>
    </section>
  );
}

export function RunInfoPanel({ run, prompt, locale, dict }: { run: RunInfo; prompt?: string; locale: Locale; dict: Dictionary }) {
  return (
    <details className="border border-rule bg-paper-2 p-4 text-sm">
      <summary className="cursor-pointer font-medium">{dict.lab.provenance}</summary>
      <dl className="mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-[10rem_1fr]">
        <dt className="text-muted">{dict.lab.model}</dt>
        <dd className="font-mono">{run.model}</dd>
        <dt className="text-muted">{dict.lab.revision}</dt>
        <dd className="break-all font-mono">{run.revision}</dd>
        <dt className="text-muted">{dict.lab.device}</dt>
        <dd className="font-mono">{run.device}</dd>
        <dt className="text-muted">{dict.lab.dtype}</dt>
        <dd className="font-mono">{run.dtype}</dd>
        <dt className="text-muted">{dict.lab.ranAt}</dt>
        <dd>{formatDate(run.ranAt, locale)}</dd>
        <dt className="text-muted">{dict.lab.libraries}</dt>
        <dd className="font-mono">{Object.entries(run.libraries).map(([k, v]) => `${k} ${v}`).join(" · ")}</dd>
        {prompt !== undefined ? (
          <>
            <dt className="text-muted">{dict.lab.prompt}</dt>
            <dd className="whitespace-pre-wrap font-mono">{JSON.stringify(prompt)}</dd>
          </>
        ) : null}
        <dt className="text-muted">script</dt>
        <dd className="font-mono">{run.script}</dd>
      </dl>
    </details>
  );
}

export function ModelAttribution({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <p className="text-xs text-muted">
      {dict.common.attribution} {locale === "tr" ? site.attribution.tr : site.attribution.en} —{" "}
      <a className="underline" href={site.attribution.url}>bilge.gov.tr/license</a>
    </p>
  );
}

export function CosineNote({ dict }: { dict: Dictionary }) {
  return <Notice>{dict.lab.cosineNote}</Notice>;
}

/** Model accuracy: share of records where the reference option has the highest score. */
export function scoreModel(records: MeaningRecord[], results: SimilarityResults | null) {
  if (!results) return null;
  const byId = new Map(results.items.map((i) => [i.recordId, i.scores]));
  const tally = (subset: MeaningRecord[]) => {
    let hit = 0;
    let n = 0;
    for (const r of subset) {
      const s = byId.get(r.id);
      if (!s || s.length !== r.options.length) continue;
      n += 1;
      if (s.indexOf(Math.max(...s)) === r.answer) hit += 1;
    }
    return { hit, n };
  };
  return {
    official: tally(records.filter((r) => r.status === "human-reviewed")),
    unofficial: tally(records.filter((r) => r.status !== "human-reviewed")),
  };
}
