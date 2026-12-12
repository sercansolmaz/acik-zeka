import "server-only";
import fs from "node:fs";
import path from "node:path";
import { z } from "zod";
import {
  CorpusDocument,
  DatasetCatalog,
  MeaningRecord,
  ModelCatalog,
  ProjectCatalog,
  SearchResults,
  SimilarityResults,
  TokenizerResults,
  type MeaningRecord as MeaningRecordT,
} from "./schemas";

/** Repository root: the folder that holds data/ and content/. */
export function repoRoot(): string {
  if (process.env.REPO_ROOT) return process.env.REPO_ROOT;
  const cwd = /*turbopackIgnore: true*/ process.cwd();
  const candidates = [cwd, path.join(/*turbopackIgnore: true*/ cwd, "..")];
  for (const dir of candidates) {
    if (fs.existsSync(path.join(/*turbopackIgnore: true*/ dir, "data", "models", "models.json"))) return dir;
  }
  throw new Error(`Cannot find data/ from ${process.cwd()}; set REPO_ROOT`);
}

/** Absolute path inside the repository (excluded from file tracing; data is copied explicitly). */
export function fromRoot(...parts: string[]): string {
  return path.join(/*turbopackIgnore: true*/ repoRoot(), ...parts);
}

function readJson<T>(rel: string, schema: z.ZodType<T>): T {
  const file = fromRoot(rel);
  const parsed = schema.safeParse(JSON.parse(fs.readFileSync(file, "utf8")));
  if (!parsed.success) throw new Error(`${rel} is invalid: ${z.prettifyError(parsed.error)}`);
  return parsed.data;
}

function readOptionalJson<T>(rel: string, schema: z.ZodType<T>): T | null {
  const file = fromRoot(rel);
  if (!fs.existsSync(file)) return null;
  return readJson(rel, schema);
}

function readJsonl<T>(rel: string, schema: z.ZodType<T>): T[] {
  const file = fromRoot(rel);
  if (!fs.existsSync(file)) return [];
  return fs
    .readFileSync(file, "utf8")
    .split("\n")
    .filter((line) => line.trim() !== "")
    .map((line, i) => {
      const parsed = schema.safeParse(JSON.parse(line));
      if (!parsed.success) throw new Error(`${rel}:${i + 1} is invalid: ${z.prettifyError(parsed.error)}`);
      return parsed.data;
    });
}

export const getModels = () => readJson("data/models/models.json", ModelCatalog);
export const getModel = (slug: string) => getModels().find((m) => m.slug === slug) ?? null;
export const getDatasets = () => readJson("data/datasets/datasets.json", DatasetCatalog);
export const getProjects = () => readJson("data/projects/projects.json", ProjectCatalog);
export const getMeaningRecords = (): MeaningRecordT[] => readJsonl("data/meaning/meaning.jsonl", MeaningRecord);
export const getCorpus = () => readJsonl("data/search/corpus.jsonl", CorpusDocument);

/** Precomputed results. `null` means the real model has not been run yet. */
export const getSimilarityResults = () =>
  readOptionalJson("data/evaluations/similarity.bilge-embedding-1b.json", SimilarityResults);
export const getSearchResults = () =>
  readOptionalJson("data/evaluations/search.bilge-embedding-1b.json", SearchResults);
export const getTokenizerResults = () => readOptionalJson("data/evaluations/tokenizer.json", TokenizerResults);

export function meaningStats(records: MeaningRecordT[]) {
  const byStatus = { draft: 0, "pending-review": 0, "human-reviewed": 0, disputed: 0 };
  const byCategory: Record<string, number> = {};
  for (const r of records) {
    byStatus[r.status] += 1;
    byCategory[r.category] = (byCategory[r.category] ?? 0) + 1;
  }
  return { total: records.length, byStatus, byCategory };
}
