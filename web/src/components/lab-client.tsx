"use client";

import { useEffect, useMemo, useState } from "react";
import { cn } from "@/lib/utils";

export type LabRecord = {
  id: string;
  category: string;
  anchor: string;
  options: string[];
  answer: number;
  explanation: string;
  status: string;
};

type Scores = Record<string, number[]>;

/** Rank option indices by score, highest first. */
export function rankOptions(scores: number[]): number[] {
  return scores.map((s, i) => [s, i] as const).sort((a, b) => b[0] - a[0]).map(([, i]) => i);
}

function ScoreBar({ value, highlight }: { value: number; highlight: boolean }) {
  // Cosine can be negative; bars show the raw value on a fixed 0..1 axis, clipped at 0.
  const width = Math.max(0, Math.min(1, value)) * 100;
  return (
    <span className="flex items-center gap-3">
      <span aria-hidden className="relative h-2 w-28 shrink-0 bg-rule sm:w-40">
        <span className={cn("absolute inset-y-0 left-0", highlight ? "bg-accent" : "bg-ink/60")} style={{ width: `${width}%` }} />
      </span>
      <span className="font-mono text-sm tabular-nums">{value.toFixed(4)}</span>
    </span>
  );
}

export function SimilarityExplorer({
  records,
  scores,
  categories,
  labels,
}: {
  records: LabRecord[];
  scores: Scores | null;
  categories: { value: string; label: string }[];
  labels: { all: string; reference: string; modelTop: string; draft: string; score: string; filter: string };
}) {
  const [cat, setCat] = useState<string>("all");
  const shown = cat === "all" ? records : records.filter((r) => r.category === cat);
  return (
    <div>
      <div role="group" aria-label={labels.filter} className="flex flex-wrap gap-2 border-b border-rule pb-4">
        {[{ value: "all", label: labels.all }, ...categories].map((c) => (
          <button
            key={c.value}
            type="button"
            aria-pressed={cat === c.value}
            onClick={() => setCat(c.value)}
            className={cn(
              "min-h-9 border px-3 text-sm",
              cat === c.value ? "border-ink bg-ink text-paper" : "border-rule text-muted hover:border-ink hover:text-ink",
            )}
          >
            {c.label}
          </button>
        ))}
      </div>
      <ul className="divide-y divide-rule">
        {shown.map((r) => {
          const s = scores?.[r.id];
          const top = s ? rankOptions(s)[0] : null;
          return (
            <li key={r.id} className="py-6">
              <p className="mb-2 flex flex-wrap items-center gap-2 font-mono text-xs text-muted">
                <span>{r.id}</span>
                <span>·</span>
                <span>{categories.find((c) => c.value === r.category)?.label}</span>
                {r.status !== "human-reviewed" ? <span className="border border-warn px-1.5 text-warn">{labels.draft}</span> : null}
              </p>
              <p className="text-lg font-medium">“{r.anchor}”</p>
              <ol className="mt-3 space-y-2">
                {r.options.map((o, i) => (
                  <li key={i} className="grid gap-1 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-6">
                    <span className={cn("text-[0.95rem]", i === r.answer && "font-medium")}>
                      {o}
                      {i === r.answer ? <span className="ml-2 font-mono text-xs text-ok">← {labels.reference}</span> : null}
                      {top === i ? <span className="ml-2 font-mono text-xs text-accent">← {labels.modelTop}</span> : null}
                    </span>
                    {s ? <ScoreBar value={s[i]} highlight={top === i} /> : null}
                  </li>
                ))}
              </ol>
              <p className="mt-3 text-sm text-muted">{r.explanation}</p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

type HumanLabels = {
  yourAnswer: string;
  reference: string;
  modelRanking: string;
  explanation: string;
  correct: string;
  wrong: string;
  modelMissed: string;
  modelHit: string;
  next: string;
  share: string;
  shareCopied: string;
  suggest: string;
  pending: string;
  score: string;
  draft: string;
};

function readHash(): { q: string | null; a: number | null } {
  if (typeof window === "undefined") return { q: null, a: null };
  const p = new URLSearchParams(window.location.hash.slice(1));
  const a = p.get("a");
  return { q: p.get("q"), a: a !== null && /^\d$/.test(a) ? Number(a) : null };
}

export function HumanVsAi({
  records,
  scores,
  labels,
  suggestUrl,
}: {
  records: LabRecord[];
  scores: Scores | null;
  labels: HumanLabels;
  suggestUrl: string;
}) {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [tally, setTally] = useState({ right: 0, total: 0 });
  const [copied, setCopied] = useState(false);

  // Open a shared result: #q=otm-0001&a=2
  useEffect(() => {
    const { q, a } = readHash();
    if (!q) return;
    const i = records.findIndex((r) => r.id === q);
    if (i < 0) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reading the URL hash is a one-off sync with the browser
    setIndex(i);
    if (a !== null && a < records[i].options.length) setPicked(a);
  }, [records]);

  const r = records[index];
  const s = scores?.[r.id] ?? null;
  const ranking = useMemo(() => (s ? rankOptions(s) : null), [s]);
  if (!r) return null;

  const answer = (i: number) => {
    if (picked !== null) return;
    setPicked(i);
    setTally((t) => ({ right: t.right + (i === r.answer ? 1 : 0), total: t.total + 1 }));
  };

  const next = () => {
    setPicked(null);
    setCopied(false);
    setIndex((i) => (i + 1) % records.length);
    history.replaceState(null, "", window.location.pathname);
  };

  const share = async () => {
    const url = `${window.location.origin}${window.location.pathname}#q=${r.id}&a=${picked}`;
    await navigator.clipboard.writeText(url);
    setCopied(true);
  };

  return (
    <section aria-live="polite" className="border-2 border-ink">
      <header className="flex flex-wrap items-center justify-between gap-2 border-b border-ink px-5 py-3 font-mono text-xs text-muted">
        <span>
          {index + 1} / {records.length} · {r.id} {r.status !== "human-reviewed" ? `· ${labels.draft}` : ""}
        </span>
        <span>
          {labels.score}: {tally.right}/{tally.total}
        </span>
      </header>
      <div className="p-5 md:p-8">
        <p className="text-2xl font-medium leading-snug md:text-3xl">“{r.anchor}”</p>
        <ol className="mt-6 grid gap-2">
          {r.options.map((o, i) => {
            const isPicked = picked === i;
            const reveal = picked !== null;
            return (
              <li key={i}>
                <button
                  type="button"
                  onClick={() => answer(i)}
                  disabled={reveal}
                  aria-pressed={isPicked}
                  className={cn(
                    "flex w-full items-start gap-3 border px-4 py-3 text-left text-[1rem] disabled:cursor-default",
                    !reveal && "border-rule hover:border-ink",
                    reveal && i === r.answer && "border-ok",
                    reveal && isPicked && i !== r.answer && "border-warn",
                    reveal && !isPicked && i !== r.answer && "border-rule opacity-70",
                  )}
                >
                  <span className="font-mono text-sm text-muted">{String.fromCharCode(65 + i)}</span>
                  <span className="flex-1">{o}</span>
                  {reveal && i === r.answer ? <span className="font-mono text-xs text-ok">{labels.reference}</span> : null}
                  {reveal && isPicked ? <span className="font-mono text-xs">{labels.yourAnswer}</span> : null}
                </button>
              </li>
            );
          })}
        </ol>

        {picked !== null ? (
          <div className="mt-8 grid gap-8 border-t border-rule pt-6 md:grid-cols-2">
            <div>
              <p className={cn("font-semibold", picked === r.answer ? "text-ok" : "text-warn")}>
                {picked === r.answer ? labels.correct : labels.wrong}
              </p>
              <p className="mt-3 text-sm font-semibold">{labels.explanation}</p>
              <p className="mt-1 leading-relaxed text-muted">{r.explanation}</p>
            </div>
            <div>
              <p className="text-sm font-semibold">{labels.modelRanking}</p>
              {ranking && s ? (
                <>
                  <ol className="mt-2 space-y-1.5">
                    {ranking.map((i, rank) => (
                      <li key={i} className="grid grid-cols-[1.5rem_1fr_auto] items-center gap-2 text-sm">
                        <span className="font-mono text-muted">{rank + 1}.</span>
                        <span className={cn(i === r.answer && "font-medium")}>{String.fromCharCode(65 + i)} — {r.options[i]}</span>
                        <span className="font-mono tabular-nums">{s[i].toFixed(4)}</span>
                      </li>
                    ))}
                  </ol>
                  <p className={cn("mt-3 text-sm", ranking[0] === r.answer ? "text-ok" : "text-warn")}>
                    {ranking[0] === r.answer ? labels.modelHit : labels.modelMissed}
                  </p>
                </>
              ) : (
                <p className="mt-2 text-sm text-warn">{labels.pending}</p>
              )}
            </div>
          </div>
        ) : null}
      </div>
      <footer className="flex flex-wrap gap-2 border-t border-ink px-5 py-3">
        <button type="button" onClick={next} className="min-h-10 bg-ink px-4 text-sm font-medium text-paper hover:bg-accent">
          {labels.next}
        </button>
        {picked !== null ? (
          <button type="button" onClick={share} className="min-h-10 border border-ink px-4 text-sm">
            {copied ? labels.shareCopied : labels.share}
          </button>
        ) : null}
        <a href={suggestUrl} className="ml-auto inline-flex min-h-10 items-center text-sm text-accent underline underline-offset-4" target="_blank" rel="noopener noreferrer">
          {labels.suggest}
        </a>
      </footer>
    </section>
  );
}

export function SearchExplorer({
  queries,
  docs,
  labels,
}: {
  queries: { id: string; text: string; results: { docId: string; score: number }[] }[];
  docs: Record<string, { title: string; text: string; topic: string; source: string }>;
  labels: { query: string; rank: string; score: string; source: string };
}) {
  const [qid, setQid] = useState(queries[0]?.id);
  const q = queries.find((x) => x.id === qid) ?? queries[0];
  if (!q) return null;
  return (
    <div className="grid gap-8 lg:grid-cols-[18rem_1fr]">
      <fieldset>
        <legend className="mb-3 text-sm font-semibold">{labels.query}</legend>
        <div className="flex flex-col gap-1">
          {queries.map((x) => (
            <label key={x.id} className={cn("flex cursor-pointer gap-2 border px-3 py-2 text-sm", x.id === q.id ? "border-ink bg-paper-2" : "border-transparent hover:border-rule")}>
              <input type="radio" name="query" value={x.id} checked={x.id === q.id} onChange={() => setQid(x.id)} className="mt-1 accent-[var(--accent)]" />
              <span>{x.text}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <ol aria-live="polite" className="divide-y divide-rule border-t-2 border-ink">
        {q.results.slice(0, 5).map((res, i) => {
          const d = docs[res.docId];
          return (
            <li key={res.docId} className="grid grid-cols-[2.5rem_1fr] gap-3 py-4">
              <span className="font-mono text-2xl text-muted">{i + 1}</span>
              <div>
                <p className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-medium">{d?.title ?? res.docId}</span>
                  <span className="font-mono text-sm tabular-nums">
                    {labels.score} {res.score.toFixed(4)}
                  </span>
                </p>
                <p className="mt-1 text-[0.95rem] leading-relaxed text-muted">{d?.text}</p>
                <p className="mt-1 font-mono text-xs text-muted">
                  {res.docId} · {d?.topic} · {labels.source}: {d?.source}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
