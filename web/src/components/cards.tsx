import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import type { DatasetEntry, ModelEntry } from "@/lib/schemas";
import { href } from "@/lib/utils";
import { Badge } from "./ui";

export function ModelCard({ model, locale, dict }: { model: ModelEntry; locale: Locale; dict: Dictionary }) {
  const released = model.status === "released";
  return (
    <article className="group relative flex h-full flex-col border-t-2 border-ink pt-4">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <Badge tone={released ? "ok" : "warn"}>{dict.status[model.status]}</Badge>
        <Badge>{dict.category[model.category]}</Badge>
      </div>
      <h3 className="font-mono text-lg font-medium">
        <Link href={href(locale, `models/${model.slug}`)} className="after:absolute after:inset-0 group-hover:text-accent">
          {model.name}
        </Link>
      </h3>
      <p className="mt-2 line-clamp-3 text-[0.95rem] leading-relaxed text-muted">{model.description[locale]}</p>
      <dl className="mt-auto grid grid-cols-2 gap-x-4 pt-4 font-mono text-xs text-muted">
        <dt>{dict.common.parameters}</dt>
        <dd className="text-ink">{model.parametersLabel ?? "—"}</dd>
        <dt>{dict.common.license}</dt>
        <dd className="truncate text-ink">{model.license?.id ?? "—"}</dd>
      </dl>
    </article>
  );
}

export function DatasetRow({ ds, locale, dict }: { ds: DatasetEntry; locale: Locale; dict: Dictionary }) {
  return (
    <tr className="border-b border-rule align-top">
      <th scope="row" className="py-3 pr-4 text-left font-normal">
        <a href={ds.source} target="_blank" rel="noopener noreferrer" className="font-mono text-sm text-ink underline-offset-4 hover:text-accent hover:underline">
          {ds.name}
        </a>
        <p className="mt-1 max-w-xl text-sm text-muted">{ds.description[locale]}</p>
      </th>
      <td className="py-3 pr-4 text-sm">{ds.category}</td>
      <td className="py-3 pr-4 font-mono text-sm">{ds.size ?? "—"}</td>
      <td className="py-3 pr-4 text-sm">
        {ds.license ? <span className="font-mono">{ds.license}</span> : <span className="text-warn">{dict.datasets.noLicense}</span>}
      </td>
      <td className="py-3 font-mono text-xs text-muted">{ds.lastVerified}</td>
    </tr>
  );
}
