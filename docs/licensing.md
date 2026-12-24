# Licensing

> Summary for contributors, not legal advice. The license texts are authoritative.

## What this repository is licensed under

| Part | License |
|---|---|
| Source code (web/, scripts/, services/, examples/) | MIT (`LICENSE`) |
| Open Turkish Meaning Dataset (`data/meaning/`) | CC BY 4.0 |
| Search corpus (`data/search/`) | CC BY 4.0 |
| Guides and pages (`content/`) | CC BY 4.0 |
| Catalog metadata (`data/models`, `data/datasets`) | facts with sources; CC BY 4.0 for our wording |

We chose CC BY 4.0 over CC0 for original data so that reuse credits the community, consistent with the attribution culture of the BİLGE license. Contributors agree to these licenses in the issue forms.

## BİLGE models (not in this repository)

Source: `LICENSE` in the model repositories (Bilge Community License 1.0, last modified 2026-12-10) and https://bilge.gov.tr/license, read 2026-12-12.

- `Bilge-embedding-1B`, `Bilge-9B-base`: **bilge-community-1.0** = Apache-2.0 + Additional Terms. Not "Apache-2.0" for SPDX purposes.
- `Bilge-gemma3-27b-translate`: **Gemma Terms of Use + Gemma Prohibited Use Policy + Bilge Additional Terms (Gemma-based models)**.
- All three are gated on Hugging Face. Each user accepts the terms with their own account. This project never accepts terms on anyone's behalf and does not redistribute weights.

### Obligations that affect this project

| Term | What we do |
|---|---|
| Attribution (§2): public products using the model must show "Built with Bilge" + link | The published site does not run BİLGE. Apply the notice and license link when distributing a model or publishing a product that uses it. |
| Naming (§1): "Bilge" / "Bilge-" reserved; derivatives start with your own name | We publish no derived models. Our project name is "Açık Zekâ" |
| Trademark: "Bilge" or its logo may not be primary or secondary branding of your product | "Bilge" appears only to identify the models (nominative use). No official logos. Domain names should not contain "bilge" |
| No endorsement (§3) | Independence notice on the home page, in the footer, About page, README and NOTICE |
| Outputs (§7): may be used for any legal purpose; must not be presented as TÜBİTAK's statements | No project-generated BİLGE results are published in this release. |
| Acceptable use (§8) | Lab content is benign language data; contribution review rejects harmful content |
| Governing law: Türkiye, courts of Ankara | noted |

## Third parties

See `THIRD_PARTY_NOTICES.md`. Dataset catalog entries link to sources only; no third-party data is copied.
