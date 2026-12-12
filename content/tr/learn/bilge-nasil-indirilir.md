---
title: "BİLGE nasıl indirilir?"
description: "Doğru BİLGE deposunu seçin, gated erişim için lisansı kabul edin ve kimlik doğrulamayı hazırlayın."
order: 7
level: "başlangıç"
question: "Model dosyalarına erişmek için hangi adımları izlemeliyim?"
updated: "2026-12-12"
tested: false
sources:
  - "https://huggingface.co/BILGEM-AI/Bilge-embedding-1B"
  - "https://bilge.gov.tr/faq/"
  - "https://bilge.gov.tr/license"
  - "https://bilge.gov.tr/acik-modellerimiz/"
  - "https://huggingface.co/BILGEM-AI"
---

## Önce tam model kimliğini seçin

İndirme hazırlığının ilk adımı görev seçmektir. bilge.gov.tr'deki model sayfasına göre yayımlanmış üç depo vardır: `BILGEM-AI/Bilge-embedding-1B`, `BILGEM-AI/Bilge-9B-base` ve `BILGEM-AI/Bilge-gemma3-27b-translate`. Depo sahibinin `BILGEM-AI` olduğunu ve model adının tamamını kontrol edin. Benzer isim taşıyan topluluk türevleri, resmî dosyalarla aynı kaynak değildir.

Embedding modeli metin üretmez; arama ve karşılaştırma için vektör üretir. Base model talimat izleyen hazır sohbet modeli değildir. Translate modeli Gemma 3 27B tabanlıdır ve çeviri amacıyla yayımlanmıştır. `Bilge-1B-base` ile Instruct modeli `Bilge-gemma3-27B-it` yalnızca duyurulmuştur, yayımlanmamıştır. Bunlar için hazır indirme bağlantısı varsaymayın. Seçim için [BİLGE nedir?](/tr/learn/bilge-nedir) makalesine dönün.

## Lisansı kendiniz kabul edin

Yayımlanmış üç model de Hugging Face'te gated, yani erişim koşullu durumdadır. Hugging Face sayfasına göre erişim otomatik onaylıdır; bu, lisans kabulünün atlanabileceği anlamına gelmez. Kendi Hugging Face hesabınızla ilgili model sayfasına gidin ve koşulları kendiniz okuyup kabul edin. Açık Zekâ sizin adınıza kabul işlemi yapmaz.

Kabul ettikten sonra yerel istemcinin de doğru hesapla kimlik doğrulaması gerekir. Aşağıdaki komut mevcut Hugging Face CLI ortamı içindir; bu makale paket kurulumu yapmaz. Komutun başarılı olması, modelin indirildiğini veya çalıştığını tek başına kanıtlamaz.

> Bu örnek resmî model kartındaki kullanıma göre yazıldı; bu sitede henüz çalıştırılarak doğrulanmadı.

```bash
hf auth login
```

Token'ı koda, Markdown dosyasına veya hata raporuna yapıştırmayın. `HF_TOKEN` gerekiyorsa ortam değişkeninde tutun. Erişim sorunu yaşarsanız kabul işlemini yaptığınız hesapla yerel istemcinin kullandığı hesabın aynı olduğunu kontrol edin. Kimlik doğrulama çıktısını paylaşırken gizli bilgileri ayıklayın. Ayrıntılar [Hugging Face kullanımı](/tr/learn/hugging-face-kullanimi) makalesindedir.

## İndirmeden önce çalışma koşullarını okuyun

Embedding kartının gereksinimleri `torch>=2.5.0`, `transformers>=4.57.1` ve `sentence-transformers>=5.0.0` olarak kaydedilmiştir. Bu sürüm koşulları, her cihazda doğrulanmış uyumluluk garantisi değildir. Model özel modelleme kodu kullanır ve `trust_remote_code=True` ister. İlgili kodu çalıştırmadan önce inceleyin; ağırlıkları almak ile kod yürütmeye izin vermek ayrı kararlardır.

Resmî BF16 VRAM bilgileri de görev ve modelle birlikte okunmalıdır. bilge.gov.tr'deki model sayfasına göre embedding için minimum 4 GB, önerilen 8 GB; base için 24 GB ve 48 GB; translate için 80 GB ve 96 GB+ verilir. Bu değerler belirli bir dizüstü bilgisayarda çalışma garantisi değildir. Apple Silicon için ayrıca [cihaz rehberini](/tr/learn/apple-silicon-uzerinde-calistirma) inceleyin.

## İndirme sonrası kaydı hazırlayın

Resmî embedding yükleme örneği [Python rehberinde](/tr/learn/python-ile-bilge-embedding) bulunur. Model kimliği, revision, kütüphane sürümleri, cihaz ve dtype bilgisini deney kaydına ekleyin. Ağırlıkları bu repoya koymayın. Burada indirme veya model çalıştırma testi yapılmadı.

Kamuya açık kullanımda “Built with Bilge — https://bilge.gov.tr/license” atfı zorunludur. “Bilge” ürün markası yapılamaz; nominatif kullanım serbesttir. Bu özet hukuki tavsiye değildir; modelin kendi lisansını ayrıca okuyun.

## Kaynaklar

- [https://huggingface.co/BILGEM-AI/Bilge-embedding-1B](https://huggingface.co/BILGEM-AI/Bilge-embedding-1B)
- [https://bilge.gov.tr/faq/](https://bilge.gov.tr/faq/)
- [https://bilge.gov.tr/license](https://bilge.gov.tr/license)
