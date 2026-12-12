---
title: "Model licenses"
description: "Review gated access, BİLGE and Gemma license conditions, mandatory attribution and branding limits together."
order: 12
level: "beginner"
question: "Which license and attribution conditions apply when I use BİLGE?"
updated: "2026-12-12"
tested: false
sources:
  - "https://bilge.gov.tr/license"
  - "https://bilge.gov.tr/faq/"
  - "https://huggingface.co/BILGEM-AI/Bilge-embedding-1B"
  - "https://huggingface.co/BILGEM-AI/Bilge-gemma3-27b-translate"
---

## Separate access from terms of use

This article is not legal advice. Its purpose is to make conditions visible that might otherwise be missed when choosing a model. Being able to download a file does not establish unconditional permission for every use. Read the license for the model you actually use before making a decision. The research summary does not replace the license itself or provide a legal assessment of your circumstances.

All three released BİLGE models are gated on Hugging Face. You must accept the license yourself through your own account; Açık Zekâ does not do this on your behalf. Automatic approval does not remove acceptance. Local client authentication is prepared with `hf auth login`. If you use `HF_TOKEN`, keep it in an environment variable rather than code or shared records. The [download guide](/en/learn/bilge-nasil-indirilir) separates this process from execution testing.

## Do not assume one license covers the family

The research record lists `Bilge-embedding-1B` and `Bilge-9B-base` under `bilge-community-1.0`. It describes this license as an Apache 2.0 foundation with additional conditions. Seeing the Apache 2.0 reference is not a reason to skip those conditions. Review the repository's license text alongside the official license page.

`Bilge-gemma3-27b-translate` was developed from Gemma 3 27B; Gemma Terms of Use and the BİLGE additional conditions apply together. The research record states that Gemma's Prohibited Use Policy also applies to derivatives. Do not transfer another BİLGE model's license summary directly to this one. Its Gemma origin is more than a technical naming detail.

## Apply attribution and branding limits

Every public product or service must display the required attribution prominently: “Built with Bilge — https://bilge.gov.tr/license”. Removing the link and showing only the model name is not the attribution described by the research record. Account for this requirement when preparing the application's visible text.

The “Bilge” name or logo cannot serve as a primary or secondary brand for your product. Nominative use, meaning accurate identification of the model you use, is permitted. Do not imply institutional approval, support, certification or partnership. Açık Zekâ's status as an independent community platform is part of this distinction; it is not an official TÜBİTAK product.

Derivative model names have a separate restriction: they must start with your own name; “Bilge” and the “Bilge-” prefix are reserved for the institution. Do not broaden this rule into permission for product branding. Publication of a community conversion does not establish official approval. The [Apple Silicon guide](/en/learn/apple-silicon-uzerinde-calistirma) explains the testing status of MLX and GGUF derivatives.

## Read output and dataset conditions separately

The research summary states that outputs, including embeddings, may be used for lawful purposes, but must not be presented as TÜBİTAK's views. An acceptable-use violation automatically terminates the license. For commercial decisions, read the license instead of treating the FAQ's silence as either permission or prohibition.

Datasets do not automatically inherit a model's license. The catalog contains CC BY 4.0, Apache 2.0, MIT and CC BY-SA 4.0 labels, alongside records with no license specified. A missing label is not permission for unrestricted use. Platform contributions requiring CC BY 4.0 for content and MIT for code are a separate matter; the [contribution guide](/en/learn/katki-rehberi) explains that distinction.

## Sources

- [https://bilge.gov.tr/license](https://bilge.gov.tr/license)
- [https://bilge.gov.tr/faq/](https://bilge.gov.tr/faq/)
- [https://huggingface.co/BILGEM-AI/Bilge-embedding-1B](https://huggingface.co/BILGEM-AI/Bilge-embedding-1B)
- [https://huggingface.co/BILGEM-AI/Bilge-gemma3-27b-translate](https://huggingface.co/BILGEM-AI/Bilge-gemma3-27b-translate)
