---
title: "What is RAG?"
description: "Learn how retrieval and answer generation fit into RAG and where the BİLGE embedding model belongs."
order: 6
level: "beginner"
question: "Is an embedding model enough to answer questions from my documents?"
updated: "2026-12-12"
tested: false
sources:
  - "https://huggingface.co/BILGEM-AI/Bilge-embedding-1B"
  - "https://bilge.gov.tr/faq/"
  - "https://bilge.gov.tr/acik-modellerimiz/"
---

## Find relevant text first

RAG is an application approach that combines retrieval with answer generation. For learning, begin with two separate questions: can the system find source text relevant to the user's question, and how will it prepare an answer from that text? Keeping these questions separate makes failures easier to locate. A fluent answer written without finding a source is not evidence of successful retrieval.

In a simple design, documents are divided into meaningful passages. Representations of the question and passages are compared, then passages that appear relevant are selected. If there is a generation stage, those passages provide context for preparing the answer. This is a design outline, not a BİLGE RAG system executed here or a verified sample answer.

## The role of the BİLGE embedding model

`BILGEM-AI/Bilge-embedding-1B` produces text representations that can serve the retrieval side of this workflow. It does not generate text or turn retrieved passages into an answer paragraph. The official search usage processes queries with `encode_query` and documents with `encode_document`. Do not confuse these distinct roles with a symmetric text similarity task. See the [embedding introduction](/en/learn/embedding-nedir) for the underlying concepts.

Cosine similarity is not an accuracy percentage or a confidence score for an answer. It helps assess relative closeness when ranking passages. A passage that appears close may be incorrect, outdated or insufficient in context. An application should let the reader open and inspect the source text. Displaying a score alone is not enough to justify an answer.

## Do not assume an answer generator is available

The released `Bilge-9B-base` is not an instruction-following chat model and has no chat template. Connecting it to a RAG workflow does not turn it into a verified assistant. The Instruct model `Bilge-gemma3-27B-it` and `Bilge-1B-base` have only been announced; they have not been released. This article therefore gives no ready answer-generation recipe built around an announced model.

`Bilge-gemma3-27b-translate` is a translation model based on Gemma 3 27B. Its release does not establish general chat performance either. A generation component needs a separate assessment of suitability, with unknown behavior left explicit. The [Base and Instruct guide](/en/learn/base-ve-instruct-farki) clarifies this boundary.

## Evaluate with a small document collection

Start with a few documents and questions that those documents can answer. Mark the expected source passage for each question in advance. Include questions whose answers are absent from the collection. Evaluate retrieval independently of the language quality of a generated answer. If the relevant passage was found but the answer is wrong, inspect generation; if the passage was missed, inspect search.

Record document versions, splitting decisions, model revision and prompts. Repeating the same questions after a change makes it easier to observe progress. Do not add private documents or personal information to shared test records. Continue with the [semantic search application](/en/learn/anlamsal-arama-uygulamasi) for a small retrieval example in code.

The model is gated, so you must accept its license yourself on Hugging Face. Public use requires “Built with Bilge — https://bilge.gov.tr/license”; “Bilge” cannot be a product brand, while nominative use is permitted. This license summary is not legal advice.

## Sources

- [https://huggingface.co/BILGEM-AI/Bilge-embedding-1B](https://huggingface.co/BILGEM-AI/Bilge-embedding-1B)
- [https://bilge.gov.tr/faq/](https://bilge.gov.tr/faq/)
- [https://bilge.gov.tr/acik-modellerimiz/](https://bilge.gov.tr/acik-modellerimiz/)
