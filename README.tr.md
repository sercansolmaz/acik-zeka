# Açık Zekâ

> **Açık Zekâ bağımsız bir açık kaynak projesidir. TÜBİTAK veya TÜBİTAK BİLGEM ile resmî bir bağlantısı yoktur.** Bu kurumlar projeyi hazırlamamış, onaylamamış veya desteklememiştir.

[Siteyi aç](https://sercansolmaz.github.io/acik-zeka/) · [English README](README.md) · [Kurulum ve kapsam](docs/portable-tr.md)

Tarayıcınızda Türkçe alıştırmaları yapabilir, belgelerde arama yapabilir ve metinleri karşılaştırabilirsiniz. Bu araçlar BİLGE çalıştırmaz. Sitedeki simülasyonlar eğitim amaçlıdır. Bu sürümde proje tarafından üretilmiş BİLGE test sonuçları yoktur.

BİLGE adı, TÜBİTAK BİLGEM’in geliştirdiği modelleri tanımlamak için kullanılır. Model dosyaları burada dağıtılmaz. [Resmî model bilgileri](https://www.bilge.gov.tr/) · [Model lisansları](https://www.bilge.gov.tr/lisans/)

## Durum: v0.1.0 ön sürüm — "BİLGE model entegrasyonu bekleniyor"

| Alan | Durum |
|---|---|
| Web sitesi (TR/EN): modeller, öğren, dene, geliştir, veri setleri, vitrin, katkı | ✅ derleniyor, test edildi |
| Model ve veri seti katalogları | ✅ kaynaklı, 2026-12-12'de doğrulandı |
| Eğitimler | ✅ TR ve EN 13'er yazı (kodları bu sitede henüz çalıştırılmadı; öyle işaretli) |
| Kod tarifleri | ✅ 4 adet (modelsiz birim testleri geçiyor) |
| Türkçe Anlam Laboratuvarı arayüzü | ✅ — gerçek sonuç gelene kadar **"model testi bekleniyor"** yazar |
| Gerçek Bilge-embedding-1B çalıştırması | ⛔ bekliyor: yetkili model erişimi gerekiyor |
| Open Turkish Meaning Dataset | 100 kayıt, **hepsi taslak** (LLM ile hazırlandı, henüz insan incelemesinden geçmedi) |

Tarayıcıdaki alıştırma puanları kullanıcı yanıtlarına dayanır. BİLGE ölçümleri için ayrıca yetkili erişim ve doğrulanmış bir model çalıştırması gerekir.

## 5 dakikada başla

Gereksinimler: Node 22+ (24 önerilir), Python 3.12 (yalnızca veri/model araçları için), isteğe bağlı [uv](https://docs.astral.sh/uv/).

```bash
git clone https://github.com/sercansolmaz/acik-zeka.git && cd acik-zeka
cd web && npm ci && npm run dev            # http://localhost:3000 → /tr veya /en'e yönlenir
```

[Yerel kontrolleri](docs/local-checks.md) `bash scripts/check-local.sh` ile çalıştırın. Push ve çekme istekleri GitHub CI sürecini başlatmaz. Tek tek denetlemek için aşağıdaki komutları kullanabilirsiniz.

```bash
cd web && npm run lint && npm run typecheck && npm test && npm run build
cd .. && uv venv --python 3.12 .venv && uv pip install --python .venv/bin/python -r services/inference/requirements.txt
.venv/bin/python scripts/validate_data.py && .venv/bin/python -m pytest
```

Gerçek modeli çalıştır (isteğe bağlı, ~2,5 GB indirme, kendi Hugging Face hesabınla):

```bash
# 1) lisansı https://huggingface.co/BILGEM-AI/Bilge-embedding-1B adresinde kendin kabul et
hf auth login
.venv/bin/python scripts/generate_embeddings.py check            # önce uzak kodu incele
.venv/bin/python scripts/generate_embeddings.py check --approve-remote-code --reviewer "Ad Soyad"
.venv/bin/python scripts/generate_embeddings.py all
.venv/bin/python scripts/run_evaluations.py
```

## Katkı

Bizim tarafta hesap yok: her şey GitHub issue formları ve pull request'lerle. Teknik olmayan katkılar (bir deyim, bir test sorusu, bir yazım düzeltmesi) çok değerli. [CONTRIBUTING.md](CONTRIBUTING.md) ve [docs/good-first-issues.md](docs/good-first-issues.md).

## Lisanslar

- Kod: [MIT](LICENSE)
- Özgün veri ve içerik (`data/meaning`, `data/search`, `content/`): CC BY 4.0
- BİLGE modelleri: kendi lisansları (bilge-community-1.0; çeviri modeli için Gemma şartları) — [docs/licensing.md](docs/licensing.md). Model ağırlıkları bu depoda asla tutulmaz.
- Üçüncü taraflar: [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)

Kurucu: Sercan Solmaz. Atıf için [CITATION.cff](CITATION.cff).
