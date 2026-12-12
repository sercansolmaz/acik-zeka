---
title: "Running on Apple Silicon"
description: "Inspect MPS device selection and distinguish unverified hardware expectations from tested BİLGE results."
order: 11
level: "intermediate"
question: "Can I run a BİLGE model on my Apple Silicon device?"
updated: "2026-12-12"
tested: false
sources:
  - "https://huggingface.co/BILGEM-AI/Bilge-embedding-1B"
  - "https://huggingface.co/BILGEM-AI/Bilge-gemma3-27b-translate"
  - "https://bilge.gov.tr/faq/"
---

## Read the testing status first

This article does not verify BİLGE execution on Apple Silicon. It has not yet been tested on this device; results will be published in `docs/hardware-results.md`. The research record identifies the embedding model as the first candidate for an M1 Max with 64 GB, but that expectation is not an execution guarantee. Loading a model also does not establish correct and stable behavior across all tasks.

Açık Zekâ is an independent community platform, not an official TÜBİTAK product. Plans for future experiments remain separate from completed measurements. This article supplies no speed, memory consumption, temperature or device-specific performance score. Results from a different machine cannot automatically be assigned to this device either.

## Device selection is only a starting point

The following example checks MPS availability through PyTorch. The requested selection expression chooses MPS when available and CPU otherwise. This check does not prove that the model supports every operation on that backend or that enough memory is available. Read the output only as the selected device label.

> This example follows the usage documented in the official model card; it has not yet been run and verified on this site.

```python
import torch

# Device selection is an additional, untested local preparation step.
device = "mps" if torch.backends.mps.is_available() else "cpu"
print(device)
```

The official model loading call appears in the [Python embedding guide](/en/learn/python-ile-bilge-embedding). Its `model_kwargs={"dtype": torch.bfloat16}` choice preserves the card's form; it does not claim Apple Silicon compatibility. Selecting a device does not mean that the model has automatically been placed there with a suitable dtype. This article does not present an unverified device-transfer recipe as a definitive solution.

## Check model selection and access separately

`Bilge-embedding-1B` produces representations for search, not text. The research record gives official BF16 VRAM values of 4 GB minimum and 8 GB recommended. Do not read these as measured unified-memory results for Apple Silicon. For `Bilge-9B-base`, the figures are 24 GB and 48 GB; for the Gemma 3 27B-based translation model, they are 80 GB and 96 GB+.

The research record does not expect the translation model to run in BF16 on an M1 Max with 64 GB. This article also does not verify that a community conversion resolves that limitation. `Bilge-1B-base` and the Instruct model `Bilge-gemma3-27B-it` have only been announced and have not been released. Do not plan an experiment as though they were already available.

## Community conversions are not official releases

Community MLX and GGUF conversions are unofficial and untested. A file format does not guarantee speed, accuracy or device compatibility. Assess the derivative's owner, source model, license and usage instructions separately. Do not treat converted-model results as equivalent to the official BF16 card results.

When experimenting, record the device, operating environment, model revision, library versions, dtype, prompt and error output. Do not share personal data or tokens. Accept the license through your own Hugging Face account and prepare access with `hf auth login`; keep `HF_TOKEN` in an environment variable. The [download guide](/en/learn/bilge-nasil-indirilir) explains the difference between access and execution.

Public use requires “Built with Bilge — https://bilge.gov.tr/license”. “Bilge” cannot be a product brand; nominative use is permitted. This is not legal advice.

## Sources

- [https://huggingface.co/BILGEM-AI/Bilge-embedding-1B](https://huggingface.co/BILGEM-AI/Bilge-embedding-1B)
- [https://huggingface.co/BILGEM-AI/Bilge-gemma3-27b-translate](https://huggingface.co/BILGEM-AI/Bilge-gemma3-27b-translate)
- [https://bilge.gov.tr/faq/](https://bilge.gov.tr/faq/)
