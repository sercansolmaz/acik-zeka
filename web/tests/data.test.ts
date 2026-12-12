import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { getCorpus, getDatasets, getMeaningRecords, getModels, getProjects, getSearchResults, getSimilarityResults, getTokenizerResults, meaningStats, repoRoot } from "@/lib/data";
import { getLearnArticles, getLearnSlugs, getRecipes } from "@/lib/content";

describe("data files", () => {
  it("all catalogs parse with the Zod schemas", () => {
    expect(getModels().length).toBeGreaterThanOrEqual(3);
    expect(getDatasets().length).toBeGreaterThan(0);
    expect(Array.isArray(getProjects())).toBe(true);
    expect(getCorpus().length).toBe(40);
  });

  it("released models carry license, revision and a Hugging Face id", () => {
    for (const m of getModels().filter((x) => x.status === "released")) {
      expect(m.license, m.slug).not.toBeNull();
      expect(m.revision, m.slug).toMatch(/^[0-9a-f]{40}$/);
      expect(m.hfId, m.slug).toMatch(/^BILGEM-AI\//);
    }
  });

  it("announced models make no released claims", () => {
    for (const m of getModels().filter((x) => x.status === "announced")) {
      expect(m.hfId).toBeNull();
      expect(m.revision).toBeNull();
      expect(m.officialBenchmarks).toEqual([]);
    }
  });

  it("meaning dataset: unique ids, no fake human review", () => {
    const records = getMeaningRecords();
    expect(new Set(records.map((r) => r.id)).size).toBe(records.length);
    for (const r of records) {
      if (r.status === "human-reviewed") expect(r.reviewers.length).toBeGreaterThan(0);
    }
    const stats = meaningStats(records);
    expect(stats.total).toBe(records.length);
  });

  it("precomputed results, when present, reference real records and carry provenance", () => {
    const ids = new Set(getMeaningRecords().map((r) => r.id));
    const sim = getSimilarityResults();
    if (sim) for (const i of sim.items) expect(ids.has(i.recordId)).toBe(true);
    const search = getSearchResults();
    if (search) expect(search.run.revision).toMatch(/^[0-9a-f]{40}$/);
    getTokenizerResults();
  });

  it("no mock or sample data in data/evaluations", () => {
    const dir = path.join(repoRoot(), "data", "evaluations");
    if (!fs.existsSync(dir)) return;
    for (const f of fs.readdirSync(dir).filter((x) => x.endsWith(".json"))) {
      const text = fs.readFileSync(path.join(dir, f), "utf8").toLowerCase();
      expect(text.includes('"mock"'), f).toBe(false);
    }
  });
});

describe("content", () => {
  it("every guide exists in both languages with valid frontmatter", async () => {
    const tr = getLearnSlugs("tr").sort();
    const en = getLearnSlugs("en").sort();
    expect(tr.length).toBeGreaterThanOrEqual(5);
    expect(en).toEqual(tr);
    const articles = await getLearnArticles("tr");
    const orders = articles.map((a) => a.order);
    expect(new Set(orders).size).toBe(orders.length);
  });

  it("model pages only link to guides that exist", () => {
    const slugs = new Set(getLearnSlugs("tr"));
    for (const m of getModels()) for (const s of m.relatedLearn) expect(slugs.has(s), `${m.slug} → ${s}`).toBe(true);
  });

  it("there are at least 3 build recipes", async () => {
    expect((await getRecipes("tr")).length).toBeGreaterThanOrEqual(3);
  });
});
