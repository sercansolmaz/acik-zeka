---
title: "How do I download BİLGE?"
description: "Choose the correct BİLGE repository, accept the license for gated access and prepare authentication."
order: 7
level: "beginner"
question: "What steps do I need to access the model files?"
updated: "2026-12-12"
tested: false
sources:
  - "https://huggingface.co/BILGEM-AI/Bilge-embedding-1B"
  - "https://bilge.gov.tr/faq/"
  - "https://bilge.gov.tr/license"
  - "https://bilge.gov.tr/acik-modellerimiz/"
  - "https://huggingface.co/BILGEM-AI"
---

## Choose the complete model identifier first

Start download preparation by choosing the task. According to the model page on bilge.gov.tr, three repositories are released: `BILGEM-AI/Bilge-embedding-1B`, `BILGEM-AI/Bilge-9B-base` and `BILGEM-AI/Bilge-gemma3-27b-translate`. Check that the owner is `BILGEM-AI` and read the complete model name. Community derivatives with similar names are different sources from the official files.

The embedding model produces vectors for search and comparison; it does not generate text. The base model is not a ready instruction-following chat model. The Translate model is based on Gemma 3 27B and was released for translation. `Bilge-1B-base` and the Instruct model `Bilge-gemma3-27B-it` have only been announced and have not been released. Do not assume a download is available for either. Return to [What is BİLGE?](/en/learn/bilge-nedir) when choosing.

## Accept the license yourself

All three released models are gated on Hugging Face, meaning that access is conditional. The Hugging Face page describes automatic approval, but that does not remove the license acceptance step. Visit the relevant model page through your own Hugging Face account, read the terms and accept them yourself. Açık Zekâ does not perform acceptance on your behalf.

After acceptance, the local client also needs to authenticate with the correct account. The following command assumes an existing Hugging Face CLI environment; this article does not install packages. A successful login alone does not prove that the model has been downloaded or executed.

> This example follows the usage documented in the official model card; it has not yet been run and verified on this site.

```bash
hf auth login
```

Do not paste a token into source code, Markdown files or an error report. If you use `HF_TOKEN`, keep it in an environment variable. For access problems, check that the account used for license acceptance is the one used by the local client. Remove secrets before sharing authentication output. See the [Hugging Face guide](/en/learn/hugging-face-kullanimi) for more detail.

## Read execution requirements before downloading

The model card requires `torch>=2.5.0`, `transformers>=4.57.1` and `sentence-transformers>=5.0.0`. These version requirements do not guarantee verified compatibility on every device. The model uses custom modeling code and requires `trust_remote_code=True`. Inspect that code before executing it; obtaining weights and permitting code execution are separate decisions.

Read official BF16 VRAM figures in the context of the model and task. The model page on bilge.gov.tr gives minimum and recommended values of 4 GB and 8 GB for embedding, 24 GB and 48 GB for base, and 80 GB and 96 GB+ for translation. These figures do not guarantee operation on a particular laptop. For Apple Silicon, also read the [device guide](/en/learn/apple-silicon-uzerinde-calistirma).

## Prepare the experiment record

The official embedding loading pattern appears in the [Python guide](/en/learn/python-ile-bilge-embedding). Record the model identifier, revision, library versions, device and dtype. Do not add weights to this repository. No download or model execution test was performed here.

Public use requires “Built with Bilge — https://bilge.gov.tr/license”. “Bilge” cannot be a product brand; nominative use is permitted. This summary is not legal advice; read the individual model license as well.

## Sources

- [https://huggingface.co/BILGEM-AI/Bilge-embedding-1B](https://huggingface.co/BILGEM-AI/Bilge-embedding-1B)
- [https://bilge.gov.tr/faq/](https://bilge.gov.tr/faq/)
- [https://bilge.gov.tr/license](https://bilge.gov.tr/license)
