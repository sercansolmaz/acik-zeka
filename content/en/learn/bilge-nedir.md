---
title: "What is BİLGE?"
description: "Understand the BİLGE family of base, embedding and translation models, their release status and their limits."
order: 1
level: "beginner"
question: "What can I do with BİLGE?"
updated: "2026-12-12"
tested: false
sources:
  - "https://bilge.gov.tr/faq/"
  - "https://bilge.gov.tr/acik-modellerimiz/"
  - "https://bilge.gov.tr/license"
---

## A model family, rather than a single chat application

BİLGE is TÜBİTAK BİLGEM's family of language models focused on Turkish. Membership in the same family does not mean that every model performs the same task. A base model provides a starting point for text generation, an embedding model turns text into numerical representations, and the translation model serves a different purpose. Decide what problem you want to solve before deciding which model to download.

Açık Zekâ is an independent, open source community platform built around these models. It is not an official TÜBİTAK product and does not claim institutional approval, support or partnership. These articles support learning and the sharing of community experiments. Information reported in a model card must remain distinct from measurements made by this platform.

## Distinguish the released models

The research record dated 12 December 2026 lists three released models. `BILGEM-AI/Bilge-9B-base` is a pretrained base model. It is not presented as an instruction-following chat model and has no chat template. Typing a question and expecting a reliable assistant response does not match its stated purpose. Organizations are expected to adapt it using their own data.

`BILGEM-AI/Bilge-embedding-1B` produces vectors for text. It does not generate answers, summaries or translations. Semantic search can compare questions and documents through these vectors. A similarity score is not an accuracy percentage; it describes relative closeness between texts. Read the [embedding introduction](/en/learn/embedding-nedir) for the distinction in more detail.

`BILGEM-AI/Bilge-gemma3-27b-translate` is a translation model developed from Gemma 3 27B through continued pretraining on Turkish data. Its Gemma origin also matters when reviewing its license. The translation label does not establish verified performance on other tasks or guarantee that it will run on a particular device.

## An announcement is not a download

`Bilge-1B-base` and the Instruct model `Bilge-gemma3-27B-it` have only been announced; they have not been released. Do not treat either as having an available download or a ready usage recipe. Community Instruct fine-tunes are not the official Instruct release either. The guide to [Base and Instruct](/en/learn/base-ve-instruct-farki) explains how these names affect reasonable expectations.

## Plan a first experiment

Record your choice as a task statement, such as “I want to find a document relevant to my question.” This makes it easier to explain why a changed requirement calls for another model or an additional component. Evaluate each output separately rather than assigning one performance expectation to the entire family.

Choose a small goal, such as finding a relevant passage among a few documents. Write down the expected results first, including texts that look similar but are irrelevant. This helps prevent one successful result from becoming an unsupported claim about overall performance. Results reported by an official model card are not presented here as independently reproduced measurements.

All three released models are gated on Hugging Face. You must accept the license yourself through your own account; this platform cannot accept it for you. Public use requires the attribution “Built with Bilge — https://bilge.gov.tr/license”. “Bilge” cannot serve as your product brand; nominative use that accurately identifies the model is permitted. This summary is not legal advice. Continue with the [download guide](/en/learn/bilge-nasil-indirilir) and review the license itself.

## Sources

- [https://bilge.gov.tr/faq/](https://bilge.gov.tr/faq/)
- [https://bilge.gov.tr/acik-modellerimiz/](https://bilge.gov.tr/acik-modellerimiz/)
- [https://bilge.gov.tr/license](https://bilge.gov.tr/license)
