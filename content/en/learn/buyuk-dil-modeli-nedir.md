---
title: "What is a large language model?"
description: "Learn about language models, task adaptation and evaluation through the BİLGE model family."
order: 2
level: "beginner"
question: "How does a language model answer, and why can it be wrong?"
updated: "2026-12-12"
tested: false
sources:
  - "https://bilge.gov.tr/faq/"
  - "https://huggingface.co/BILGEM-AI/Bilge-9B-base"
  - "https://huggingface.co/BILGEM-AI/Bilge-embedding-1B"
---

## Think about a system that works with text

To understand a large language model, avoid treating it as an encyclopedia containing the answers to every question. What matters is the task it was trained for, how it represents the input and how its output will be evaluated. Fluent output alone does not establish that a statement is correct or supported by a source. Decide what you need to verify before using an output in an application.

The BİLGE family makes these distinctions concrete. According to the research record, `Bilge-9B-base` is a pretrained base model, not an instruction-following chat model. The embedding model, by contrast, produces numerical representations of text. Sending both the same question and expecting the same kind of answer confuses their roles. See [What is BİLGE?](/en/learn/bilge-nedir) for an overview of the family.

## Pretraining does not define a finished application

A pretrained base model can be a starting point for a particular application. The FAQ summary in the research record says that the base models were not designed for question-and-answer prompts and that organizations are expected to adapt them with their own data. A model's size therefore does not establish that a usable assistant is ready. Read its name, intended purpose and release status together.

Instruct describes a separate category oriented toward following instructions. However, BİLGE's `Bilge-gemma3-27B-it` has only been announced and has not been released. `Bilge-1B-base` is also at the announcement stage. Community fine-tunes do not change either status. The [Base and Instruct guide](/en/learn/base-ve-instruct-farki) examines these task expectations in more detail.

## The output is not always text

`Bilge-embedding-1B` does not generate text. It converts a sentence into a vector that can be compared with representations of other sentences. A search application can use these representations to rank relevant documents. Similarity is not a percentage measuring a document's truth or the model's confidence in an answer. Two closely related texts may even contain contradictory information.

The translation model `Bilge-gemma3-27b-translate` was developed from Gemma 3 27B through continued pretraining on Turkish data. That origin does not justify assigning it properties documented for other BİLGE models. Review each model's record separately before carrying over a requirement, license condition or evaluation result.

## Evaluate success through the task

For a learning experiment, write down the input, expected outcome and conditions that count as an error. For search, assess whether a relevant document was found. For translation, assess whether meaning was preserved. For a base-model adaptation, assess the behavior required by the target task. A small set of examples does not establish performance across all Turkish usage. Errors are useful observations too; record them without including personal information.

BİLGE files are gated, so you must accept the license through your own Hugging Face account. Access should not be confused with unrestricted permission to use a model. Public products require “Built with Bilge — https://bilge.gov.tr/license”; “Bilge” cannot be a product brand, while accurate nominative use is permitted. This article is not legal advice. If your application involves searching documents, continue with the [RAG introduction](/en/learn/rag-nedir).

## Sources

- [https://bilge.gov.tr/faq/](https://bilge.gov.tr/faq/)
- [https://huggingface.co/BILGEM-AI/Bilge-9B-base](https://huggingface.co/BILGEM-AI/Bilge-9B-base)
- [https://huggingface.co/BILGEM-AI/Bilge-embedding-1B](https://huggingface.co/BILGEM-AI/Bilge-embedding-1B)
