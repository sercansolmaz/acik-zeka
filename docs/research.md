# Araştırma bulguları — Faz 0

Erişim tarihi (aksi belirtilmedikçe): **2026-12-12**. Hazırlayan: Açık Zekâ ekibi.
Bu belge yalnızca kaynaklardan doğrulanan bilgileri içerir. Doğrulanamayan her şey "doğrulanmadı" olarak işaretlidir.

## 1. Özet

- BİLGE, TÜBİTAK BİLGEM'in Türkçe odaklı dil modeli ailesidir. Hugging Face'te `BILGEM-AI` hesabında **3 model yayımlanmış** durumdadır; 2 model "yakında" olarak duyurulmuştur.
- Üç yayımlı modelin üçü de Hugging Face'te **gated (otomatik onaylı)**: dosyaları indirmek için kullanıcının kendi HF hesabıyla lisansı kabul etmesi ve token kullanması gerekir. Bu proje lisansı kimsenin adına kabul etmez.
- Modellerin lisansı `bilge-community-1.0` (Apache 2.0 + ek şartlar) ya da Gemma Kullanım Şartları + BİLGE ek şartlarıdır. Ek şartlar **"Built with Bilge" atfını** ve **isimlendirme kısıtlarını** zorunlu kılar.
- İsimlendirme politikası "Bilge" adının ürün/hizmet markasının birincil ya da ikincil unsuru olarak kullanılmasını yasaklar. Bu yüzden platform adı "Açık Zekâ"dır ve "Bilge" yalnızca modelleri tanımlamak (nominatif kullanım) için geçer.
- Henüz resmî bir Instruct/Chat modeli yayımlanmadı. Topluluk tarafından üretilmiş türevler (GGUF, MLX, LoRA, "Instruct" ince ayarları) 11 Aralık 2026'dan itibaren Hugging Face'te görünüyor; bunlar resmî değildir.

## 2. Yayımlanmış modeller (doğrulandı)

Kaynak: Hugging Face API (`/api/models?author=BILGEM-AI`, `/api/models/<id>`), model kartları, bilge.gov.tr/acik-modellerimiz.

| Model | Tür | Parametre (safetensors) | Lisans | Resmî VRAM (BF16) min / önerilen | HF revision (2026-12-12) |
|---|---|---|---|---|---|
| `BILGEM-AI/Bilge-embedding-1B` | Embedding (çift yönlü dikkat, mean pooling, L2 norm, 2048 boyut) | 1.268.058.112 (BF16; kartta "1.3B") | bilge-community-1.0 | 4 GB / 8 GB | `fe3d333f21dca7dc28d62bffc9d9a8660f2efd16` |
| `BILGEM-AI/Bilge-9B-base` | Base (ön eğitimli, sohbet şablonu yok) | 9.031.693.312 (BF16) | bilge-community-1.0 | 24 GB / 48 GB | `80a1afcddd45b33cebad7924d3233316d33dde88` |
| `BILGEM-AI/Bilge-gemma3-27b-translate` | Çeviri (Gemma 3 27B'den sürekli ön eğitim; HF etiketi `image-text-to-text`) | 27.432.406.640 (BF16) | Gemma Terms of Use + BİLGE Ek Şartları | 80 GB / 96 GB+ | `e9e6fcf101e386ae7d7c8f7b82dffa9afcb0a103` |

Duyurulan ama **yayımlanmayan** modeller (bilge.gov.tr/acik-modellerimiz, "Takipte kalın"): `Bilge-1B-base`, `Bilge-gemma3-27B-it`. Sitede bunlar için indirme bağlantısı yoktur; katalogda "duyuruldu" olarak gösterilir.

### 2.1 Bilge-embedding-1B ayrıntıları (model kartı)

- Gereksinimler: `torch>=2.5.0`, `transformers>=4.57.1`, `sentence-transformers>=5.0.0`.
- Özel modelleme kodu kullanır (`modeling_llama_bidirect.py`, 23.142 bayt) → `trust_remote_code=True` gerekir. Bu dosya çalıştırılmadan önce incelenmelidir (bkz. `docs/licensing.md` ve `services/inference/README.md`).
- Görev prompt'ları (model config'inde kayıtlı):
  - `query`: `Yönerge: Bir soru verildiğinde, soruyu yanıtlayan pasajları getirin\nSorgu: `
  - `document`: talimatsız (tek boşluk, Sentence Transformers tarafından kırpılır)
  - `sts`: `Yönerge: Anlamsal olarak benzer metni getirin\nSorgu: ` — simetrik görevlerde iki tarafa da uygulanır.
  - `classification`, `clustering`: kartta listelenir.
- `default_prompt_name` = `null`: düz `encode()` talimat eklemez.
- 8192 token sınırı (eğitim 2048 token ile yapılmış). Matryoshka desteği yok; 2048 boyut tam kullanılmalı.
- Kartta verilen benzerlik değerleri `torch 2.5.0 / transformers 4.57.1 / sentence-transformers 5.0.0`, bfloat16 ile üretilmiştir.
- Resmî benchmark: TR-TEB (LREC 2026), 47 veri seti. Kartta Bilge-embedding-1B için **Mean (type) 68.22, Mean (dataset) 70.44** bildirilir. Bu değerler **resmî model kartı iddiasıdır**; bu proje bunları yeniden üretmemiştir.

### 2.2 Bilge-9B-base

- Base model: talimat takip etmez, sohbet şablonu yoktur. Kart `transformers>=5` ister.
- SSS'ye göre 9B ve 1B "soru-cevap gibi istemler için tasarlanmamış" temel modellerdir; kurumların kendi verisiyle uyarlaması beklenir.

### 2.3 Bilge-gemma3-27b-translate

- Gemma 3 27B'den Türkçe verisiyle sürekli ön eğitim (SSS). Gemma Yasaklı Kullanım Politikası türevlere de geçer.
- 80 GB+ VRAM gerektirir; bu projenin donanımında (M1 Max 64 GB) BF16 olarak çalıştırılması beklenmez. Topluluk nicemlemeleri (MLX/GGUF) resmî değildir ve test edilmemiştir.

## 3. Lisans ve marka (özet; ayrıntı `docs/licensing.md`)

Kaynaklar: model deposundaki `LICENSE` (Bilge Community License 1.0, son değişiklik 10 Aralık 2026), https://bilge.gov.tr/license, https://bilge.gov.tr/faq/.

- **Atıf zorunlu**: Modeli kullanan kamuya açık her ürün/hizmet "Built with Bilge" (veya "Bilge ile geliştirilmiştir") notunu https://bilge.gov.tr/license bağlantısıyla belirgin biçimde göstermelidir.
- **İsimlendirme**: "Bilge" adı ve "Bilge-" ön eki TÜBİTAK BİLGEM'e ayrılmıştır. Türev model adı kendi adınızla başlamalıdır (izinli örnek: "Acme-Bilge-Instruct-TR"; yasak örnek: "Bilge-Vision").
- **Marka**: "Bilge" ya da logosu kendi ürününüzün birincil/ikincil markası olarak kullanılamaz. Yalnızca nominatif (kaynağı doğru tanımlayan) kullanım serbesttir. Onay, destek, sertifika ya da ortaklık ima edilemez.
- **Çıktılar**: Embedding dahil çıktılar her yasal amaçla kullanılabilir; TÜBİTAK'ın görüşü olarak sunulamaz.
- **Kabul edilebilir kullanım** ihlali lisansı kendiliğinden sona erdirir.
- Uygulanacak hukuk: Türkiye Cumhuriyeti; yetkili mahkeme Ankara.
- SSS ticari kullanımı açıkça ele almaz; lisans metni Apache 2.0 tabanlı geniş bir hak verir. Ticari kullanım kararı için lisans metninin kendisi okunmalıdır (hukuki görüş değildir).

## 4. BİLGEM veri setleri (Hugging Face, doğrulandı)

Kaynak: `https://huggingface.co/api/datasets?author=BILGEM-AI&full=true`. Lisans ve boyut etiketleri HF metaverisinden alınmıştır; boyut aralığı HF'nin `size_categories` etiketidir, kesin sayı değildir.

| Veri seti | Lisans etiketi | Boyut etiketi | Gated |
|---|---|---|---|
| BILGEM-AI/BILGE-Wiki-Tr-Plus | cc-by-4.0 | 100K<n<1M | hayır |
| BILGEM-AI/BILGE-Synthetic-Stories | apache-2.0 | 1M<n<10M | hayır |
| BILGEM-AI/BILGE-Synthetic-Math | apache-2.0 | 1M<n<10M | hayır |
| BILGEM-AI/BILGE-Synthetic-Web | apache-2.0 | 1M<n<10M | hayır |
| BILGEM-AI/GSM8K-TR | mit | 1K<n<10K | hayır |
| BILGEM-AI/Bilge-Tiny-MathQs | apache-2.0 | n<1K | hayır |
| BILGEM-AI/ARC-Challenge-TR | cc-by-sa-4.0 | 1K<n<10K | hayır |
| BILGEM-AI/EA-MT-Benchmark-1375 | cc-by-sa-4.0 | 1K<n<10K | hayır |
| BILGEM-AI/Hellaswag-TR | etiket yok | 1K<n<10K | hayır |
| BILGEM-AI/PIQA-TR | etiket yok | 1K<n<10K | hayır |
| BILGEM-AI/TURPAT-Logo-3K | etiket yok | 1K<n<10K | hayır |

Lisans etiketi olmayan veri setleri katalogda "lisans belirtilmemiş — kullanmadan önce kaynağı kontrol edin" olarak gösterilir. Hiçbir veri seti bu depoya kopyalanmaz; yalnızca bağlantı verilir.

## 5. Bağımsız topluluk projeleri (gözlem, 2026-12-12)

HF araması (`search=bilge`, `filter=base_model:BILGEM-AI/...`) 11 Aralık 2026 itibarıyla onlarca türev gösteriyor: GGUF/MLX/ONNX/OpenVINO nicemlemeleri (ör. `risorc/*`, `yusufpapurcu/*`, `mesutfelat/*-Bilge-embedding-1B-MLX-*`, `BTX24/*-Bilge-Embedding-1B-INT*`), LoRA ve topluluk "Instruct/Sohbet" ince ayarları (ör. `merterbak/Mert-Bilge-9B-Instruct-TR`, `AlperKTS/KTS-Bilge-9B-Sohbet`), bir gayriresmî demo Space'i (`tamerkanak/Bilge-9B-base-unofficial-demo`). GitHub'da `FatihAltunel/bilge-embedding-1b-tr-test` (MIT) bulundu.

Bu projeler **test edilmedi, kaliteleri doğrulanmadı**. Showcase kataloğuna yalnızca sahibi tarafından katkı formuyla eklenen ve bakımcılar tarafından doğrulanan projeler girer; bu liste otomatik olarak vitrine konmaz.

Not: "bilge" kelimesi Türkçede yaygın bir ad olduğu için aramada BİLGE ile ilgisiz pek çok sonuç çıkar (ör. 2023–2025 tarihli kişisel depolar). Bunlar listelenmedi.

## 6. İlham alınan projeler

- **prompts.chat** (github.com/f/prompts.chat, 2026-12-12): Next.js; kod MIT, veri (prompts.csv) CC0 olarak ayrı lisanslanır (`LICENSE-MIT`, `LICENSE-CC0`); marka/ayarlar merkezi bir config dosyasında (`prompts.config.ts`); veri repoda düz dosya; katkı PR ve issue şablonlarıyla. Aldığımız fikirler: kod/veri lisans ayrımı, merkezi marka ayarı, veriyi repoda düz dosya olarak tutma, self-host için Docker. Tasarım ve içerik kopyalanmadı.
- Hugging Face (model/veri kartı formatı), shadcn/ui (kopyalanabilir bileşen yaklaşımı), Ollama (yerel çalıştırma odaklı dokümantasyon), Papers with Code (sonuçları kaynaklı ve yeniden üretilebilir gösterme).

## 7. Model çalıştırma stratejisi (karar)

- İlk model `Bilge-embedding-1B`. M1 Max 64 GB'ta (MPS ve CPU) çalıştırılması beklenir; bu **test edilene kadar iddia edilmez**. Sonuçlar `docs/hardware-results.md` dosyasına yazılır.
- Halka açık sürüm **precomputed** modunda: sonuçlar gerçek model çalıştırılarak üretilir, repo içine JSON olarak konur, her kayıtta model, revision, kütüphane sürümleri, cihaz, dtype, prompt ve tarih bulunur.
- Model ağırlıkları repoya girmez. GitHub Actions modeli indirmez; model testleri ayrı ve elle tetiklenir.

## 8. Model değerlendirmesi

Model dosyalarına erişim için Hugging Face yetkilendirmesi gerekir. Model kodu incelendikten ve erişim sağlandıktan sonra `scripts/generate_embeddings.py` ile sonuçlar üretilebilir. Doğrulanmış sonuçlar yayımlanana kadar laboratuvarda “model testi bekleniyor” ifadesi gösterilir.

## 9. Kaynaklar

| Kaynak | Erişim |
|---|---|
| https://www.bilge.gov.tr/ | 2026-12-12 |
| https://bilge.gov.tr/acik-modellerimiz/ | 2026-12-12 |
| https://bilge.gov.tr/faq/ | 2026-12-12 |
| https://bilge.gov.tr/license | 2026-12-12 |
| https://huggingface.co/BILGEM-AI (API: models, datasets) | 2026-12-12 |
| https://huggingface.co/BILGEM-AI/Bilge-embedding-1B (model kartı, LICENSE) | 2026-12-12 |
| https://huggingface.co/BILGEM-AI/Bilge-9B-base | 2026-12-12 |
| https://huggingface.co/BILGEM-AI/Bilge-gemma3-27b-translate (API metaverisi) | 2026-12-12 |
| https://github.com/f/prompts.chat | 2026-12-12 |
| https://lrec.elra.info/lrec2026-main-862 (TR-TEB; kartta atıf, içeriği okunmadı) | — |

`https://bilge.gov.tr/lisans/` sayfası `license` sayfasının Türkçe karşılığı olarak bağlantılandı; ayrıca ayrıntılı karşılaştırılmadı.
