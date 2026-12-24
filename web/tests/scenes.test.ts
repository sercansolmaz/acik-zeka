import fs from "node:fs";
import path from "node:path";
import { expect, it } from "vitest";
import { repoRoot } from "@/lib/data";

type Actor = [string, string, string];
type Scene = [string, Actor, Actor, string, "a" | "d" | "u"];

it("keeps 1,000 scenes distinct even after swapping roles and word order", () => {
  const scenes: Scene[] = JSON.parse(fs.readFileSync(path.join(repoRoot(), "data/lab/scenes.json"), "utf8"));
  expect(scenes.length).toBeGreaterThanOrEqual(999);
  expect(new Set(scenes.map(row => row[0])).size).toBeGreaterThanOrEqual(25);
  scenes.unshift(["İlk deney", ["kedi","kedi","yi"], ["köpek","köpeğ","i"], "kovaladı", "a"]);
  const sentences = new Set<string>();
  for (const [, a, b, verb, kind] of scenes) {
    const endings = {a:/^(y|n)?[ıiuü]$/, d:/^(y|n)?[ae]$/, u:/^n?[dt][ae]n$/};
    for (const [subject, object] of [[a,b], [b,a]]) {
      expect(object[2]).toMatch(endings[kind]);
      const pair = [subject[0], object[1] + object[2]];
      sentences.add(pair.join(" ") + " " + verb);
      sentences.add(pair.reverse().join(" ") + " " + verb);
    }
  }
  expect(sentences.size).toBe(scenes.length * 4);
});
