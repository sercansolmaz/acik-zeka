---
title: "A semantic search application"
description: "Encode queries and documents separately with BİLGE embeddings and carefully evaluate a small search ranking."
order: 10
level: "intermediate"
question: "How can I rank semantically related texts in my own document list?"
updated: "2026-12-12"
tested: false
sources:
  - "https://huggingface.co/BILGEM-AI/Bilge-embedding-1B"
  - "https://bilge.gov.tr/license"
---

## Choose a small scope that can be reviewed

The goal of this example is to rank three short texts against one question. It includes no database, web interface or answer-generating model. A small scope makes it easier to inspect which text was retrieved and why. Evaluate whether the relevant passage appears in the ranking before increasing the document count. This article presents neither a running product nor a measured success rate.

`Bilge-embedding-1B` does not generate text; it represents the question and documents as vectors. The search result is displayed as source text rather than an answer. This lets the reader inspect the retrieved passage. If you want to combine retrieval with generation, first read the division of responsibilities in the [RAG guide](/en/learn/rag-nedir).

## Prepare access and loading

The model is gated, so accept its license yourself through your own Hugging Face account. Authenticate using `hf auth login` with an existing CLI. Keep `HF_TOKEN` in an environment variable rather than source code. The card's recorded requirements are `torch>=2.5.0`, `transformers>=4.57.1` and `sentence-transformers>=5.0.0`. Inspect the custom modeling code before execution. Preparation details appear in the [Python guide](/en/learn/python-ile-bilge-embedding).

The single block below combines loading, representation and ranking. The Turkish document sentences are sample inputs written for teaching. Because the code has not been run with the model on this site, no ranking is presented as an expected real output.

> This example follows the usage documented in the official model card; it has not yet been run and verified on this site.

```python
import torch
from sentence_transformers import SentenceTransformer

model = SentenceTransformer(
    "BILGEM-AI/Bilge-embedding-1B",
    trust_remote_code=True,
    model_kwargs={"dtype": torch.bfloat16},
)
documents = [
    "Kütüphane hafta sonu da okuyuculara açıktır.",
    "Kitap ödünç almak için üyelik gerekir.",
    "Bahçedeki ağaçlar ilkbaharda çiçek açar.",
]
queries = ["Cumartesi kütüphaneye gidebilir miyim?"]
query_vectors = model.encode_query(queries)
document_vectors = model.encode_document(documents)
scores = query_vectors @ document_vectors.T
ranking = sorted(range(len(documents)), key=lambda i: float(scores[0, i]), reverse=True)
for index in ranking:
    print(float(scores[0, index]), documents[index])
```

## Keep the meaning of the score explicit

The model's documented L2 normalization allows the inner product to be used here as cosine similarity. Do not display the score as a percentage or accuracy rate. It measures relative closeness; it does not prove that a document is true, current or sufficient. Even the first-ranked text may leave the question unanswered. Showing the original document alongside the score therefore matters.

Preserve the distinction between `encode_query` and `encode_document` for search. Do not transplant the two-sided `sts` setting used for symmetric comparison into this example. Use the full 2048 dimensions; the model has no Matryoshka support. When preparing long documents, do not read a token limit as a word count. The [tokenizer guide](/en/learn/tokenizer-nasil-calisir) explains the distinction.

When moving to a larger document collection, give each passage a stable identifier that lets you find its source. Keep the title, document version and passage text with that identifier. If the ranking changes, do not match an old result using its list position alone; check that the passage being compared is still the same.

## Inspect the result with a small evaluation

Mark the expected relevant document for each question in advance. Then add questions whose answers are absent, negated statements and texts using the same words with different meanings. One successful example does not support a general performance claim. When the document collection changes, do not assume that an old score threshold retains the same meaning.

Record the model revision, versions, device, dtype, methods and date. Do not share personal data in community contributions. Public use requires “Built with Bilge — https://bilge.gov.tr/license”. “Bilge” cannot be a product brand; nominative use is permitted. This is not legal advice; read the license terms for your own use.

## Sources

- [https://huggingface.co/BILGEM-AI/Bilge-embedding-1B](https://huggingface.co/BILGEM-AI/Bilge-embedding-1B)
- [https://bilge.gov.tr/license](https://bilge.gov.tr/license)
