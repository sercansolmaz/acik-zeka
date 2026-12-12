import type { Locale } from "./config";
import type { MeaningCategory } from "@/lib/schemas";

export const meaningCategoryLabels: Record<MeaningCategory, { tr: string; en: string }> = {
  idiom: { tr: "Deyimler", en: "Idioms" },
  proverb: { tr: "Atasözleri", en: "Proverbs" },
  "semantic-similarity": { tr: "Eş anlamlı cümleler", en: "Paraphrases" },
  negation: { tr: "Olumsuzluk", en: "Negation" },
  agglutination: { tr: "Ek yapısı", en: "Suffixes" },
  "cultural-context": { tr: "Kültürel ifadeler", en: "Cultural expressions" },
  colloquial: { tr: "Gündelik dil", en: "Colloquial" },
  polysemy: { tr: "Çok anlamlılık", en: "Polysemy" },
  "word-order": { tr: "Kelime sırası", en: "Word order" },
  typo: { tr: "Yazım hataları", en: "Typos" },
};

export function categoryOptions(locale: Locale) {
  return (Object.keys(meaningCategoryLabels) as MeaningCategory[]).map((value) => ({
    value,
    label: meaningCategoryLabels[value][locale],
  }));
}
