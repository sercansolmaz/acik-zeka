#!/usr/bin/env python3
"""Export the Open Turkish Meaning Dataset for Hugging Face.

Writes dist/open-turkish-meaning/ with:
  data/all.jsonl            every record (drafts included, with their status)
  data/human-reviewed.jsonl only records that count toward official scores
  data/all.json             the same records as a JSON array
  README.md                 the dataset card (copied from data/meaning/DATASET_CARD.md)
  CITATION.cff, LICENSE     CC BY 4.0 notice
Nothing is uploaded; publishing to Hugging Face is a manual step.
"""
from __future__ import annotations

import json
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "data" / "meaning"
OUT = ROOT / "dist" / "open-turkish-meaning"


def main() -> None:
    rows = [json.loads(l) for l in (SRC / "meaning.jsonl").read_text(encoding="utf-8").splitlines() if l.strip()]
    reviewed = [r for r in rows if r["status"] == "human-reviewed"]
    (OUT / "data").mkdir(parents=True, exist_ok=True)
    dump = lambda rs: "".join(json.dumps(r, ensure_ascii=False) + "\n" for r in rs)  # noqa: E731
    (OUT / "data" / "all.jsonl").write_text(dump(rows), encoding="utf-8")
    (OUT / "data" / "human-reviewed.jsonl").write_text(dump(reviewed), encoding="utf-8")
    (OUT / "data" / "all.json").write_text(json.dumps(rows, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    shutil.copy(SRC / "DATASET_CARD.md", OUT / "README.md")
    shutil.copy(SRC / "CITATION.cff", OUT / "CITATION.cff")
    shutil.copy(SRC / "LICENSE", OUT / "LICENSE")
    print(f"exported {len(rows)} records ({len(reviewed)} human-reviewed) to {OUT.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
