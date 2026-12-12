---
title: "What is an embedding?"
description: "Learn about text vectors, semantic search and the limits of similarity scores with the BİLGE embedding model."
order: 4
level: "beginner"
question: "Does an embedding model write answers or compare texts?"
updated: "2026-12-12"
tested: false
sources:
  - "https://huggingface.co/BILGEM-AI/Bilge-embedding-1B"
  - "https://bilge.gov.tr/license"
---

## Turning text into a numerical representation

An embedding represents text as a vector: a sequence of numbers that can be compared with other vectors. In an application, this representation can help find documents related to a question or examine the semantic relationship between two sentences. The vector itself is not a readable explanation. Interpreting the result requires returning to the original text, the task and the other examples being compared.

`BILGEM-AI/Bilge-embedding-1B` does not generate text. Giving it a question should not lead you to expect a paragraph answering that question. Its role in search is to produce representations suitable for comparing a question with document passages. If the application also writes an answer, that requires a separately designed stage. [What is RAG?](/en/learn/rag-nedir) explains this division of responsibilities.

## Documented properties of the BİLGE model

According to the research record, the model uses bidirectional attention, mean pooling and L2 normalization, with a 2048-dimensional output vector. It has no Matryoshka support, so the full 2048 dimensions should be used. Arbitrarily truncating the vector departs from the documented usage. These properties do not establish that another embedding model behaves in the same way.

The card specifies an 8192-token limit and states that training used 2048 tokens. Those are different facts. For long documents, consider splitting the text into meaningful passages rather than processing everything as one piece. Evaluate the effect on your own document collection; do not assume that one passage length is best for every task. The [tokenizer guide](/en/learn/tokenizer-nasil-calisir) explains why tokens and words need separate treatment.

## Search differs from symmetric comparison

In search, a question and a document have different roles. The model card's usage distinguishes `encode_query` for queries from `encode_document` for documents. Task prompts are registered in the model configuration. Do not assume that a plain `encode()` call automatically adds the search instruction: the research record states that the default prompt name is unset.

For symmetric semantic similarity between two sentences, apply `prompt_name="sts"` to both sides. Adding it to only one side does not preserve the same comparison setup. Once you choose a task, record the method and prompt name. This prevents results produced under different settings from being mistaken for the same experiment.

## Read similarity scores carefully

Cosine similarity is not an accuracy percentage. It measures relative closeness; a high score does not prove that a document is correct, current or a complete answer to the question. Texts about the same topic can be close even when they contradict each other. Identify the expected relevant document first, then check whether the ranking meets that expectation.

Include negation, idioms and examples with similar words but different meanings in a small evaluation set. Avoid carrying one threshold into every document collection. Record failed matches alongside successful ones. Do not add numerical outputs to an example that has not been run.

The model is gated, so you must accept its license yourself on Hugging Face. Public use requires “Built with Bilge — https://bilge.gov.tr/license”. “Bilge” cannot be a product brand; nominative use is permitted. This is not legal advice. Continue with the [Python guide](/en/learn/python-ile-bilge-embedding) to prepare an implementation.

## Sources

- [https://huggingface.co/BILGEM-AI/Bilge-embedding-1B](https://huggingface.co/BILGEM-AI/Bilge-embedding-1B)
- [https://bilge.gov.tr/license](https://bilge.gov.tr/license)
