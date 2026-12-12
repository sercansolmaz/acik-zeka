---
title: "Contribution guide"
description: "Contribute applications, tests, tutorials and translations through Issue Forms and PRs, with clear licensing and privacy rules."
order: 13
level: "beginner"
question: "How can I contribute to the Açık Zekâ community?"
updated: "2026-12-12"
tested: false
sources:
  - "https://github.com/sercansolmaz/acik-zeka/tree/main/data/meaning"
  - "https://bilge.gov.tr/license"
  - "https://huggingface.co/BILGEM-AI"
---

## State the purpose of your contribution briefly

Açık Zekâ is an independent, open source community platform around TÜBİTAK BİLGEM's BİLGE models; it is not an official TÜBİTAK product. A contribution does not communicate institutional approval or partnership. Begin by explaining the problem you want to solve and what the reader will gain. Making the scope visible before a large change helps reviewers assess it.

Choose your contribution type through GitHub Issue Forms. Suitable categories include a new application, test question, idiom, model error, tutorial, code example, dataset suggestion, documentation correction or translation. If several topics are involved, describe the expected outcome for each. Rather than saying only that something does not work, separate the input, expectation and observation.

## Make the form useful for review

For a new application, state its purpose, the complete model identifier, source link and testing status. Do not present a community derivative as an official model. For a model error, provide the smallest useful example without personal data. Revision, library versions, device, dtype and prompt help others reassess the observation. Include them when known; do not guess missing information.

For a test question or idiom, explain the intended meaning and what could be misunderstood. The catalog describes the Open Turkish Meaning Dataset using draft, pending review and human-reviewed statuses. Submitting a suggestion does not automatically make the content human-reviewed. Give a clear rationale so that the example can serve an evaluation purpose.

For a dataset suggestion, identify the source and visible license. Some catalog entries have no license label; do not suggest unlabeled data as though unrestricted use were permitted. Read the [license guide](/en/learn/model-lisanslari) for the distinction between model and dataset licensing. Remove personal information from documents and sample outputs before sharing them too.

## Submit file changes through a PR

When file changes are needed, prepare a narrowly scoped pull request linked to the relevant Issue. Read the existing content first, then edit only the parts related to your contribution. Explain the problem, the change and its validation in the description. Address review feedback within the same PR and avoid unrelated formatting changes. Merging is part of the maintainers' review process.

For tutorials and code, state whether the example was executed. Do not add a successful output or a verified status to an example you did not run. Separate official card information from your own measurements. For embeddings, preserve the task distinction in the [Python guide](/en/learn/python-ile-bilge-embedding); do not say that the model generates text. For translations, check that Turkish and English internal links remain in the appropriate language.

## Complete licensing consent and privacy checks

Explicitly agree to share content contributions under CC BY 4.0 and code under MIT. Do not add text or code you lack permission to share. These contribution licenses do not change the license of a model being used. Each user must accept the gated BİLGE license themselves on Hugging Face.

Do not include personal data, access tokens or private documents. Keep `HF_TOKEN` in an environment variable rather than source code. Public model use requires “Built with Bilge — https://bilge.gov.tr/license”. “Bilge” cannot be a product brand; nominative use is permitted. This summary is not legal advice. Also check the [BİLGE overview](/en/learn/bilge-nedir) before contributing.

## Sources

- [https://github.com/sercansolmaz/acik-zeka/tree/main/data/meaning](https://github.com/sercansolmaz/acik-zeka/tree/main/data/meaning)
- [https://bilge.gov.tr/license](https://bilge.gov.tr/license)
- [https://huggingface.co/BILGEM-AI](https://huggingface.co/BILGEM-AI)
