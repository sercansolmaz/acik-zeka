---
title: "Base and Instruct: the difference"
description: "Understand the difference between base and instruction models and what the BİLGE Instruct announcement means."
order: 3
level: "beginner"
question: "Can I use a base model directly as a chat assistant?"
updated: "2026-12-12"
tested: false
sources:
  - "https://bilge.gov.tr/faq/"
  - "https://bilge.gov.tr/acik-modellerimiz/"
  - "https://huggingface.co/BILGEM-AI/Bilge-9B-base"
---

## The names imply different expectations

Base and Instruct do not describe the same user experience. Base identifies a pretrained foundation. Instruct describes a model category adapted for instruction-oriented use. Clarify that distinction before designing an application: a foundation that continues text and an assistant expected to carry out a user's task need different evaluations.

The verified situation for BİLGE is more specific. The released `BILGEM-AI/Bilge-9B-base` is not an instruction-following chat model and has no chat template. The FAQ summary in the research record says that the base models were not designed for question-and-answer prompts. Expecting a finished chat experience directly from this model goes beyond the use described in its documentation.

## Do not count the announced Instruct model as released

`Bilge-gemma3-27B-it` has only been announced as the official Instruct model; it has not been released. `Bilge-1B-base` has also only been announced. This article supplies no download command, sample output or verified execution result for either model. Appearing in a catalog does not mean that model files are available. The [BİLGE family guide](/en/learn/bilge-nedir) lists the three released models separately.

You may encounter community Instruct or chat fine-tunes. These are not official releases. The research record states that they have not been tested and that their quality has not been verified. When reviewing a derivative, inspect its owner, base model and individual model card. Information about the official family is not evidence of that derivative's performance.

## Separate the other tasks from chat

`Bilge-embedding-1B` is not an Instruct chat model; it does not generate text. It converts text into vectors for comparison tasks such as search. Turning a user's question into a vector does not mean that it has written an answer. [What is an embedding?](/en/learn/embedding-nedir) explains how to interpret this output.

`Bilge-gemma3-27b-translate` is a translation model developed from Gemma 3 27B through continued pretraining on Turkish data. Its release does not make it the same model as the announced `Bilge-gemma3-27B-it`. Distinguish these similar names by checking the complete repository identifier before downloading files. A card documenting a translation task does not establish general chat behavior.

## A short checklist for choosing

First describe the output you need: a list of relevant documents, translated text or a foundation to adapt. Then check whether the model has been released. Avoid choosing a model simply because its name is familiar when its purpose does not match the task. For document search, the [RAG guide](/en/learn/rag-nedir) is a useful next step in separating responsibilities.

If you plan to adapt a base model, define evaluation examples and error criteria first. A few fluent continuations do not demonstrate instruction-following performance. In your results, distinguish the official model, a community derivative and your own adaptation. Do not present untested behavior as a completed measurement.

The released models are gated; you must accept the license yourself on Hugging Face. Public use requires “Built with Bilge — https://bilge.gov.tr/license”. “Bilge” cannot be your product brand; nominative use that accurately identifies the source is permitted. This license summary is not legal advice.

## Sources

- [https://bilge.gov.tr/faq/](https://bilge.gov.tr/faq/)
- [https://bilge.gov.tr/acik-modellerimiz/](https://bilge.gov.tr/acik-modellerimiz/)
- [https://huggingface.co/BILGEM-AI/Bilge-9B-base](https://huggingface.co/BILGEM-AI/Bilge-9B-base)
