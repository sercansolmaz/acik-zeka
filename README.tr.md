# Açık Zekâ

**Tek dosyalık Türkçe sürüm** · [Kurulum ve kapsam](docs/portable-tr.md). Node 24+ ile web klasöründe `npm ci` ve `npm run portable` çalıştır. Ardından `out/index.html` dosyasını aç.

> Bir model yayımlandı. Şimdi sıra birlikte geliştirmekte.

TÜBİTAK BİLGEM'in Türkçe odaklı dil modeli ailesi **BİLGE** etrafında bağımsız, ücretsiz ve açık kaynak bir topluluk platformu: modellerin ne olduğunu öğren, zor Türkçe ifadelerde gerçekte nasıl davrandıklarını gör, onlarla uygulama geliştir ve katkıda bulun.

**[English README](README.md)**

> **Bağımsızlık bildirimi.** Bu proje **TÜBİTAK veya TÜBİTAK BİLGEM'in resmî ürünü değildir**; onlar tarafından onaylanmamış, desteklenmemiş veya sertifikalandırılmamıştır. "Bilge" adı yalnızca modelleri tanımlamak için kullanılır. Resmî kanallar: [bilge.gov.tr](https://bilge.gov.tr), [huggingface.co/BILGEM-AI](https://huggingface.co/BILGEM-AI).
>
> **Bilge ile geliştirilmiştir** · Built with Bilge — https://bilge.gov.tr/license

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

Sitede hiçbir skor elle yazılmaz. Laboratuvar sayıları ancak `scripts/generate_embeddings.py` gerçek modeli çalıştırdıktan sonra görünür ve her sonuç model revision'ı, kütüphane sürümleri, cihaz, dtype ve tarihle birlikte gelir.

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
