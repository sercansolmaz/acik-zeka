/**
 * Single source of truth for every data file in ../data.
 * `npm run schemas` exports these to ../data/schemas/*.schema.json so the Python
 * tools (scripts/validate_data.py) validate against exactly the same rules.
 */
import { z } from "zod";

const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "YYYY-MM-DD");
const httpsUrl = z.url({ protocol: /^https$/ });
const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);

/** Text that exists in both site languages. */
export const LocalizedText = z.object({ tr: z.string().min(1), en: z.string().min(1) });
export type LocalizedText = z.infer<typeof LocalizedText>;

/* ------------------------------------------------------------------ models */

export const ModelStatus = z.enum(["released", "announced"]);
export const ModelCategory = z.enum(["base", "instruct", "embedding", "translation"]);

export const ModelEntry = z.object({
  slug,
  name: z.string(),
  hfId: z.string().nullable(),
  status: ModelStatus,
  category: ModelCategory,
  /** Exact parameter count from the safetensors metadata, when published. */
  parameters: z.number().int().positive().nullable(),
  /** The name the publisher uses (e.g. "1.3B"). */
  parametersLabel: z.string().nullable(),
  license: z.object({
    id: z.string(),
    name: z.string(),
    url: httpsUrl,
  }).nullable(),
  gated: z.boolean().nullable(),
  revision: z.string().regex(/^[0-9a-f]{40}$/).nullable(),
  description: LocalizedText,
  useCases: z.array(LocalizedText),
  notFor: z.array(LocalizedText),
  hardware: z.object({
    minVramBf16: z.string().nullable(),
    recommendedVramBf16: z.string().nullable(),
    source: httpsUrl,
  }).nullable(),
  requirements: z.array(z.string()),
  install: z.string().nullable(),
  links: z.object({
    huggingface: httpsUrl.nullable(),
    official: httpsUrl,
  }),
  relatedLearn: z.array(slug),
  officialBenchmarks: z.array(z.object({
    name: z.string(),
    metric: z.string(),
    value: z.number(),
    source: httpsUrl,
  })),
  lastVerified: isoDate,
});
export type ModelEntry = z.infer<typeof ModelEntry>;
export const ModelCatalog = z.array(ModelEntry);

/* ---------------------------------------------------------------- datasets */

export const DatasetEntry = z.object({
  slug,
  name: z.string(),
  description: LocalizedText,
  owner: z.string(),
  source: httpsUrl,
  languages: z.array(z.string().min(2)),
  category: z.enum(["pretraining", "benchmark", "instruction", "translation", "vision", "embedding", "meaning"]),
  format: z.string().nullable(),
  /** Hugging Face size bucket or an exact count when verified. */
  size: z.string().nullable(),
  /** SPDX id or null when the publisher gives no license. */
  license: z.string().nullable(),
  gated: z.boolean(),
  lastVerified: isoDate,
});
export type DatasetEntry = z.infer<typeof DatasetEntry>;
export const DatasetCatalog = z.array(DatasetEntry);

/* ---------------------------------------------------------------- projects */

export const ProjectEntry = z.object({
  slug,
  name: z.string(),
  developer: z.string(),
  description: LocalizedText,
  models: z.array(z.string()).min(1),
  github: httpsUrl.nullable(),
  demo: httpsUrl.nullable(),
  license: z.string(),
  category: z.enum(["search", "rag", "chat", "education", "tooling", "research", "other"]),
  lastVerified: isoDate,
});
export type ProjectEntry = z.infer<typeof ProjectEntry>;
export const ProjectCatalog = z.array(ProjectEntry);

/* ----------------------------------------------- Open Turkish Meaning Dataset */

export const MeaningCategory = z.enum([
  "idiom",
  "proverb",
  "semantic-similarity",
  "negation",
  "agglutination",
  "cultural-context",
  "colloquial",
  "polysemy",
  "word-order",
  "typo",
]);
export type MeaningCategory = z.infer<typeof MeaningCategory>;

export const ReviewStatus = z.enum(["draft", "pending-review", "human-reviewed", "disputed"]);
export type ReviewStatus = z.infer<typeof ReviewStatus>;

export const MeaningRecord = z.object({
  id: z.string().regex(/^otm-\d{4}$/),
  language: z.literal("tr"),
  /** `choice`: pick the option closest in meaning to the anchor. */
  task: z.literal("choice"),
  category: MeaningCategory,
  anchor: z.string().min(2).max(400),
  options: z.array(z.string().min(1).max(400)).min(2).max(5),
  /** Index into options. */
  answer: z.number().int().min(0),
  explanation: LocalizedText,
  source: z.enum(["original", "public-domain"]),
  /** Who or what wrote the record. Never a private person's data. */
  contributor: z.object({
    type: z.enum(["human", "llm-assisted", "llm-generated"]),
    name: z.string(),
  }),
  license: z.literal("CC-BY-4.0"),
  status: ReviewStatus,
  reviewers: z.array(z.string()),
  createdAt: isoDate,
  version: z.string().regex(/^\d+\.\d+\.\d+$/),
}).refine((r) => r.answer < r.options.length, { message: "answer index out of range", path: ["answer"] })
  .refine((r) => r.status !== "human-reviewed" || r.reviewers.length > 0, {
    message: "human-reviewed records need at least one reviewer",
    path: ["reviewers"],
  })
  .refine((r) => new Set(r.options).size === r.options.length, { message: "duplicate options", path: ["options"] });
export type MeaningRecord = z.infer<typeof MeaningRecord>;

/* ------------------------------------------------------------ search corpus */

export const CorpusDocument = z.object({
  id: z.string().regex(/^doc-\d{3}$/),
  title: z.string(),
  text: z.string().min(20).max(1200),
  topic: z.string(),
  source: z.string(),
  license: z.literal("CC-BY-4.0"),
});
export type CorpusDocument = z.infer<typeof CorpusDocument>;

/* -------------------------------------------------- precomputed model results */

/** Provenance every precomputed result must carry. */
export const RunInfo = z.object({
  model: z.string(),
  revision: z.string().regex(/^[0-9a-f]{40}$/),
  libraries: z.record(z.string(), z.string()),
  device: z.string(),
  dtype: z.string(),
  ranAt: z.string(),
  script: z.string(),
});
export type RunInfo = z.infer<typeof RunInfo>;

export const SimilarityResults = z.object({
  kind: z.literal("similarity"),
  run: RunInfo,
  promptName: z.literal("sts"),
  prompt: z.string(),
  items: z.array(z.object({
    recordId: z.string(),
    /** Cosine similarity between the anchor and each option, in option order. */
    scores: z.array(z.number().min(-1).max(1)),
  })),
});
export type SimilarityResults = z.infer<typeof SimilarityResults>;

export const SearchResults = z.object({
  kind: z.literal("search"),
  run: RunInfo,
  queryPrompt: z.string(),
  documentPrompt: z.string(),
  queries: z.array(z.object({
    id: z.string(),
    text: z.string(),
    results: z.array(z.object({ docId: z.string(), score: z.number().min(-1).max(1) })),
  })),
});
export type SearchResults = z.infer<typeof SearchResults>;

export const TokenizerResults = z.object({
  kind: z.literal("tokenizer"),
  tokenizers: z.array(z.object({
    id: z.string(),
    label: z.string(),
    revision: z.string().nullable(),
    library: z.string(),
  })),
  ranAt: z.string(),
  script: z.string(),
  items: z.array(z.object({
    text: z.string(),
    characters: z.number().int(),
    words: z.number().int(),
    byTokenizer: z.record(z.string(), z.object({ tokens: z.array(z.string()), count: z.number().int() })),
  })),
});
export type TokenizerResults = z.infer<typeof TokenizerResults>;

export const schemasForExport = {
  "model-catalog": ModelCatalog,
  "dataset-catalog": DatasetCatalog,
  "project-catalog": ProjectCatalog,
  "meaning-record": MeaningRecord,
  "corpus-document": CorpusDocument,
  "similarity-results": SimilarityResults,
  "search-results": SearchResults,
  "tokenizer-results": TokenizerResults,
} as const;
