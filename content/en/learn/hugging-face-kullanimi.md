---
title: "Using Hugging Face"
description: "Learn to read BİLGE model pages, gated access conditions, token handling and dataset licenses."
order: 8
level: "beginner"
question: "What should I check on a Hugging Face page?"
updated: "2026-12-12"
tested: false
sources:
  - "https://huggingface.co/BILGEM-AI"
  - "https://huggingface.co/BILGEM-AI/Bilge-embedding-1B"
  - "https://huggingface.co/datasets/BILGEM-AI/GSM8K-TR"
  - "https://bilge.gov.tr/license"
---

## Start with the repository identifier

When inspecting a model page on Hugging Face, first read the owner and complete repository identifier. The released BİLGE models verified in the research record belong to the `BILGEM-AI` account. Seeing the word “bilge” in a search result does not prove that it belongs to this family. The research record notes that the word is also a common name and produces unrelated results.

The model card, files, license and revision answer different questions. The card explains purpose and usage; files identify the components to be executed; the license sets the terms of use. A revision helps identify which version an experiment used. Keeping these details in a structured record is more useful for later review than relying on a screenshot.

## Check account identity for gated access

All three released BİLGE models are gated. You must accept the relevant model's license yourself through your own account. Another person's acceptance does not grant access to your account, and this platform does not accept on your behalf. Automatic approval in the research record should not be interpreted as removing this step.

The authentication step below assumes an existing local CLI. This command prepares access; it is not a model test. This article does not provide a verified installation recipe for an environment that lacks the CLI.

> This example follows the usage documented in the official model card; it has not yet been run and verified on this site.

```bash
hf auth login
```

Do not write the value of `HF_TOKEN` into source code; keep it in an environment variable when needed. Tokens must also be absent from screenshots, error output and terminal recordings you share. When an access error occurs, first check the account identity and license acceptance. Read the [download guide](/en/learn/bilge-nasil-indirilir) before obtaining model files.

## Preserve the task described in the card

The `Bilge-embedding-1B` card requires custom modeling code. Inspect it before running with `trust_remote_code=True`. Search examples distinguish query and document methods. Avoid casually mixing examples from one card with parameters taken from another model. The [Python embedding guide](/en/learn/python-ile-bilge-embedding) shows the official calling pattern used here.

`Bilge-9B-base` is not a ready chat model. `Bilge-gemma3-27b-translate` is a translation model based on Gemma 3 27B. `Bilge-1B-base` and `Bilge-gemma3-27B-it` have only been announced and have not been released. Community derivatives are not official releases; assess their cards and licenses separately. Similar repository names do not guarantee compatible execution.

## Assess dataset pages separately

A publicly accessible dataset does not necessarily share a model's license terms. The permitted catalog labels `BILGE-Wiki-Tr-Plus` as CC BY 4.0 and `GSM8K-TR` as MIT. It supplies no license label for `Hellaswag-TR`, `PIQA-TR` or `TURPAT-Logo-3K`; check the source before use. A missing label is not unrestricted permission.

Size ranges in the catalog are not exact record counts. Also, `GSM8K-TR` is intended for evaluation, not training. Read purpose, license and size independently before downloading files. Model use requires “Built with Bilge — https://bilge.gov.tr/license”; “Bilge” cannot be a product brand, while nominative use is permitted. This is not legal advice. Continue with the [license guide](/en/learn/model-lisanslari).

## Sources

- [https://huggingface.co/BILGEM-AI](https://huggingface.co/BILGEM-AI)
- [https://huggingface.co/BILGEM-AI/Bilge-embedding-1B](https://huggingface.co/BILGEM-AI/Bilge-embedding-1B)
- [https://huggingface.co/datasets/BILGEM-AI/GSM8K-TR](https://huggingface.co/datasets/BILGEM-AI/GSM8K-TR)
- [https://bilge.gov.tr/license](https://bilge.gov.tr/license)
