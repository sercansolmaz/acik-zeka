#!/usr/bin/env python3
"""Interactive human review of Open Turkish Meaning records (terminal).

  python scripts/review_meaning.py --reviewer "Ad Soyad" [--category idiom] [--limit 20]

For each draft/pending record: shows anchor, options and reference answer.
  a = approve (human-reviewed)   d = dispute   s = skip   q = quit
Only a person may run this: approving marks the record as checked by that named reviewer.
"""
from __future__ import annotations

import argparse
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
F = ROOT / "data" / "meaning" / "meaning.jsonl"


def main() -> None:
    p = argparse.ArgumentParser()
    p.add_argument("--reviewer", required=True)
    p.add_argument("--category")
    p.add_argument("--limit", type=int, default=20)
    a = p.parse_args()
    rows = [json.loads(l) for l in F.read_text(encoding="utf-8").splitlines() if l.strip()]
    done = 0
    try:
        for r in rows:
            if done >= a.limit:
                break
            if r["status"] not in ("draft", "pending-review") or (a.category and r["category"] != a.category):
                continue
            print(f"\n{r['id']} · {r['category']}\n  “{r['anchor']}”")
            for i, o in enumerate(r["options"]):
                print(f"  {'*' if i == r['answer'] else ' '} {chr(65 + i)}) {o}")
            print(f"  → {r['explanation']['tr']}")
            choice = input("[a]pprove / [d]ispute / [s]kip / [q]uit: ").strip().lower()
            if choice == "q":
                break
            if choice in ("a", "d"):
                r["status"] = "human-reviewed" if choice == "a" else "disputed"
                if a.reviewer not in r["reviewers"]:
                    r["reviewers"].append(a.reviewer)
                done += 1
    finally:
        F.write_text("".join(json.dumps(r, ensure_ascii=False) + "\n" for r in rows), encoding="utf-8")
        print(f"\nsaved · {done} record(s) reviewed by {a.reviewer}")


if __name__ == "__main__":
    main()
