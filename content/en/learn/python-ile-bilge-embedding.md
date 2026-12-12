---
title: "BİLGE embeddings with Python"
description: "Inspect the official loading call and a Python similarity example that applies the sts prompt to both sides."
order: 9
level: "intermediate"
question: "How can I compare the embeddings of two sentences in Python?"
updated: "2026-12-12"
tested: false
sources:
  - "https://huggingface.co/BILGEM-AI/Bilge-embedding-1B"
  - "https://bilge.gov.tr/license"
---

## Prepare the environment and access

This guide follows the usage pattern documented for `BILGEM-AI/Bilge-embedding-1B` in the official model card. The examples have not been verified by running the model on this site, so no numerical outputs or timing results are supplied. Checking code syntax does not establish a successful execution with model weights. Evaluate the results separately in your own environment.

The recorded requirements are `torch>=2.5.0`, `transformers>=4.57.1` and `sentence-transformers>=5.0.0`. The model is gated. Accept its license yourself through your own Hugging Face account, then authenticate with `hf auth login` in an existing CLI environment. If you use `HF_TOKEN`, keep the value in an environment variable rather than source code or shared output. The [download guide](/en/learn/bilge-nasil-indirilir) explains access preparation.

## Preserve the official loading call

The model uses custom modeling code. Setting `trust_remote_code=True` permits that code to execute, so inspect it first. The following call preserves the card's `torch.bfloat16` choice. Do not interpret this as an execution mode supported on every device. Device compatibility and memory behavior were not measured for this article.

> This example follows the usage documented in the official model card; it has not yet been run and verified on this site.

```python
import torch
from sentence_transformers import SentenceTransformer

model = SentenceTransformer(
    "BILGEM-AI/Bilge-embedding-1B",
    trust_remote_code=True,
    model_kwargs={"dtype": torch.bfloat16},
)
```

## Treat both sides equally for symmetric similarity

Examining the semantic similarity of two sentences is different from searching documents with a question. Apply `prompt_name="sts"` to both sides for symmetric comparison. The following section continues from the loading code above. The Turkish sentences are sample inputs only; no expected score or verified ranking is claimed for this pair.

> This example follows the usage documented in the official model card; it has not yet been run and verified on this site.

```python
left = model.encode(["Toplantı yarına ertelendi."], prompt_name="sts")
right = model.encode(["Görüşme bir sonraki gün yapılacak."], prompt_name="sts")
similarity = left @ right.T
print(similarity)
```

The research record states that the model applies L2 normalization. The inner product of the vectors is therefore interpreted here as cosine similarity. Do not convert it into a percentage labeled as accuracy. The value describes relative closeness in this representation space; it does not prove that the statements are equivalent in every context. Add a negated sentence and an unrelated sentence to broaden the evaluation.

Keep the identity of both texts clear in each row of a comparison table. If you later change the sentences, do not associate old vectors with the new text. When evaluating several pairs, record the expected relationship for each instead of selecting only the highest score. This record lets you revisit unsuccessful examples later.

## Change methods when moving to search

Official search usage distinguishes `encode_query` from `encode_document` for questions and documents. A plain `encode()` call adds no default instruction, and `sts` should not replace the search task. The [semantic search application](/en/learn/anlamsal-arama-uygulamasi) demonstrates the distinction in code. The output is a vector; the embedding model does not generate text or answers.

Keep all 2048 dimensions; the model has no Matryoshka support. Record the model identifier, revision, library versions, device, dtype, prompt and date. Do not combine results produced with different settings as though they belonged to the same experiment. Avoid sharing personal text or access tokens in an error report.

Public use requires “Built with Bilge — https://bilge.gov.tr/license”. “Bilge” cannot be a product brand; nominative use that accurately identifies the model is permitted. This license summary is not legal advice. Return to the [embedding guide](/en/learn/embedding-nedir) to revisit the concepts.

## Sources

- [https://huggingface.co/BILGEM-AI/Bilge-embedding-1B](https://huggingface.co/BILGEM-AI/Bilge-embedding-1B)
- [https://bilge.gov.tr/license](https://bilge.gov.tr/license)
