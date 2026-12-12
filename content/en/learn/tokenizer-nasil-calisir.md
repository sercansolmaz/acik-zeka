---
title: "How does a tokenizer work?"
description: "Understand tokens, words and characters, and avoid unsupported claims about BİLGE tokenizer output."
order: 5
level: "beginner"
question: "Is a Turkish word always a single token?"
updated: "2026-12-12"
tested: false
sources:
  - "https://huggingface.co/BILGEM-AI/Bilge-embedding-1B"
  - "https://bilge.gov.tr/faq/"
---

## A token is not the same unit as a word

A tokenizer separates text into units that a model can process. These units are called tokens. Seeing a word does not establish that it will correspond to exactly one token. The number of words in a text and the number of tokens processed by the model are different concepts. This distinction matters when trying to understand input limits, especially for long documents.

When learning, first read the sentence as a person, then consider the representation produced by the tokenizer. A visible text fragment and its numerical identifier are different things too. Tokenizer output does not tell you whether a sentence is true or false. It is a technical representation of the units through which the model will process the input.

## Separate assumptions from measurements in Turkish examples

It may seem useful to predict exact token counts for a word with suffixes, punctuation or a different spelling. However, do not publish those numbers as results without measuring them using BİLGE's actual tokenizer files. The research record states that gated files could not be downloaded and that the Tokenizer Lab is awaiting model testing. This article therefore contains no token breakdown presented as a real output.

To prepare an experiment, choose a short sentence, its negated version and a version with different suffixes. These are suggested test inputs, not claims about exactly how the model will split them. Record the source text, tokenizer version and model revision together. This prevents outputs from two different installations from being mistaken for the same experiment.

## Interpret length limits correctly

The `Bilge-embedding-1B` card specifies an 8192-token limit and separately states that training used 2048 tokens. These numbers should not be read as character or word limits. A document's page count does not prove that it fits within the token limit. Measure with the actual tokenizer before deciding how to process a long text.

When planning to split a document, consider headings, paragraph boundaries and whether each passage remains understandable on its own. A separated negation or a phrase removed from context can make search results harder to interpret. Avoid assuming that one ideal length exists for every document. The [embedding guide](/en/learn/embedding-nedir) and [semantic search application](/en/learn/anlamsal-arama-uygulamasi) explain how these representations are used next.

## Accessing a file differs from executing code

The released BİLGE models are gated on Hugging Face. Accept the license through your own account before obtaining tokenizer files. Follow the [Hugging Face guide](/en/learn/hugging-face-kullanimi) for authentication. Do not write a token into shared notes, article text or source code; when needed, keep it in the `HF_TOKEN` environment variable.

The embedding model uses custom modeling code. The research record calls for inspecting that code before execution. A downloadable file does not establish that every execution option has been verified in your local environment. This article supplies no specific tokenizer API call or sample output, because usage details absent from the source should not be presented as a finished recipe.

Public model use requires “Built with Bilge — https://bilge.gov.tr/license”. “Bilge” cannot be a product brand; nominative use identifying the model is permitted. This summary is not legal advice.

## Sources

- [https://huggingface.co/BILGEM-AI/Bilge-embedding-1B](https://huggingface.co/BILGEM-AI/Bilge-embedding-1B)
- [https://bilge.gov.tr/faq/](https://bilge.gov.tr/faq/)
