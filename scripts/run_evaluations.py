#!/usr/bin/env python3
"""Score the precomputed model results. Reads only files produced by generate_embeddings.py.

- Meaning choice accuracy: the reference option must have the highest cosine score.
  Official score uses human-reviewed records only; drafts are reported separately.
- Search: recall@1 / recall@3 / MRR against data/search/queries.json `relevant` ids.
  Those labels were written with an LLM and are not yet human-reviewed, so the
  search numbers are labelled "unofficial".

Writes data/evaluations/summary.json. Exits 0 with a message if no results exist yet.
"""
from __future__ import annotations

import json
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
EV = ROOT / "data" / "evaluations"


def main() -> None:
    sim_f = EV / "similarity.bilge-embedding-1b.json"
    search_f = EV / "search.bilge-embedding-1b.json"
    if not sim_f.exists() and not search_f.exists():
        print("No precomputed results yet (model test pending). Nothing to score.")
        return
    summary: dict = {"model": None, "revision": None}
    if sim_f.exists():
        sim = json.loads(sim_f.read_text(encoding="utf-8"))
        summary["model"], summary["revision"] = sim["run"]["model"], sim["run"]["revision"]
        recs = {json.loads(l)["id"]: json.loads(l) for l in (ROOT / "data/meaning/meaning.jsonl").read_text(encoding="utf-8").splitlines() if l.strip()}
        buckets: dict[str, dict] = defaultdict(lambda: {"hit": 0, "n": 0})
        for it in sim["items"]:
            r = recs.get(it["recordId"])
            if not r or len(r["options"]) != len(it["scores"]):
                continue
            top = max(range(len(it["scores"])), key=lambda i: it["scores"][i])
            official = r["status"] == "human-reviewed"
            for key in (("official" if official else "unofficial"), f"category:{r['category']}"):
                buckets[key]["n"] += 1
                buckets[key]["hit"] += int(top == r["answer"])
        summary["meaningChoice"] = {
            k: {**v, "accuracy": round(v["hit"] / v["n"], 4) if v["n"] else None} for k, v in sorted(buckets.items())
        }
        summary["meaningChoice"]["note"] = "official = human-reviewed records only"
    if search_f.exists():
        res = json.loads(search_f.read_text(encoding="utf-8"))
        gold = {q["id"]: set(q["relevant"]) for q in json.loads((ROOT / "data/search/queries.json").read_text(encoding="utf-8"))}
        r1 = r3 = mrr = 0.0
        for q in res["queries"]:
            ranked = [x["docId"] for x in q["results"]]
            rel = gold.get(q["id"], set())
            r1 += any(d in rel for d in ranked[:1])
            r3 += any(d in rel for d in ranked[:3])
            mrr += next((1 / (i + 1) for i, d in enumerate(ranked) if d in rel), 0.0)
        n = len(res["queries"]) or 1
        summary["search"] = {
            "queries": len(res["queries"]),
            "recall@1": round(r1 / n, 4),
            "recall@3": round(r3 / n, 4),
            "mrr@10": round(mrr / n, 4),
            "note": "unofficial: relevance labels are LLM-drafted and not human-reviewed",
        }
    (EV / "summary.json").write_text(json.dumps(summary, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(summary, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
