---
title: "Hugging Face kullanımı"
description: "BİLGE model sayfalarını, gated erişimi, token güvenliğini ve veri seti lisanslarını okumayı öğrenin."
order: 8
level: "başlangıç"
question: "Hugging Face sayfasında hangi bilgilere bakmalıyım?"
updated: "2026-12-12"
tested: false
sources:
  - "https://huggingface.co/BILGEM-AI"
  - "https://huggingface.co/BILGEM-AI/Bilge-embedding-1B"
  - "https://huggingface.co/datasets/BILGEM-AI/GSM8K-TR"
  - "https://bilge.gov.tr/license"
---

## Depo kimliği ile başlayın

Hugging Face'te bir model sayfasını incelerken önce sahibi ve tam depo kimliğini okuyun. BİLGE'nin araştırmada doğrulanan yayımlanmış modelleri `BILGEM-AI` hesabındadır. Bir aramada “bilge” sözcüğünün görünmesi, sonucun bu aileye ait olduğunu kanıtlamaz. Araştırma kaydı, bu sözcüğün yaygın bir ad olduğu için ilgisiz sonuçlar da getirdiğini belirtir.

Model kartı, dosyalar, lisans ve revision bilgisi farklı soruları yanıtlar. Kart kullanım amacını ve örnekleri anlatır; dosyalar çalıştırılacak bileşenleri gösterir; lisans kullanım koşullarını belirler. Revision ise deney kaydında hangi sürümün kullanıldığını tanımlamaya yardımcı olur. Bir ekran görüntüsü yerine bu bilgileri düzenli not almak, sonucu daha sonra incelemeyi kolaylaştırır.

## Gated erişimde hesap eşleşmesini kontrol edin

Yayımlanmış üç BİLGE modeli de gated erişimlidir. Kendi hesabınızla ilgili modelin lisansını kendiniz kabul etmelisiniz. Başkasının kabulü, sizin hesabınıza erişim sağlamaz; platform da lisansı sizin adınıza kabul etmez. Araştırma kaydındaki otomatik onay bilgisi, bu adımın gereksiz olduğu şeklinde yorumlanmamalıdır.

Yerel ortamda mevcut CLI ile kimlik doğrulama adımı aşağıdadır. Bu komut bir model testi değildir; erişim hazırlığıdır. Henüz CLI bulunmayan bir ortam için bu makale doğrulanmış kurulum tarifi sunmaz.

> Bu örnek resmî model kartındaki kullanıma göre yazıldı; bu sitede henüz çalıştırılarak doğrulanmadı.

```bash
hf auth login
```

`HF_TOKEN` değerini koda yazmayın; gerekiyorsa ortam değişkeninde saklayın. Ekran görüntüsü, hata çıktısı ve paylaşılacak terminal kaydı içinde de token bulunmamalıdır. Bir erişim hatasında önce hesap eşleşmesini ve lisans kabulünü kontrol edin. Model dosyalarına geçmeden [indirme rehberini](/tr/learn/bilge-nasil-indirilir) okuyabilirsiniz.

## Model kartındaki görevi koruyun

`Bilge-embedding-1B` kartı özel modelleme kodu gerektirir; `trust_remote_code=True` ile çalıştırmadan önce kodu inceleyin. Arama örneklerinde sorgu ve belge yöntemleri ayrılır. Karttaki örnekleri başka bir modelin parametreleriyle gelişigüzel birleştirmeyin. [Python embedding rehberi](/tr/learn/python-ile-bilge-embedding), burada kullanılan resmî çağrı düzenini gösterir.

`Bilge-9B-base` hazır sohbet modeli değildir. `Bilge-gemma3-27b-translate`, Gemma 3 27B tabanlı çeviri modelidir. `Bilge-1B-base` ve `Bilge-gemma3-27B-it` yalnızca duyurulmuştur, yayımlanmamıştır. Topluluk türevleri resmî sürüm sayılmaz; kartlarını ve lisanslarını ayrı değerlendirin. Benzer depo adlarından çalışma garantisi çıkarmayın.

## Veri seti sayfasını ayrıca değerlendirin

Veri setinin erişime açık olması, model lisansıyla aynı koşullara sahip olduğu anlamına gelmez. İzin verilen katalogda `BILGE-Wiki-Tr-Plus` için CC BY 4.0, `GSM8K-TR` için MIT etiketi vardır. `Hellaswag-TR`, `PIQA-TR` ve `TURPAT-Logo-3K` için lisans etiketi belirtilmemiştir; kullanmadan önce kaynağı kontrol edin. Etiket yokluğunu sınırsız izin saymayın.

Katalogdaki boyut aralıkları kesin kayıt sayısı değildir. Ayrıca `GSM8K-TR` değerlendirme içindir, eğitim verisi olarak amaçlanmaz. Dosyayı indirmeden önce amaç, lisans ve boyut bilgisini ayrı okuyun. Model kullanımında “Built with Bilge — https://bilge.gov.tr/license” atfı zorunludur; “Bilge” ürün markası yapılamaz, nominatif kullanım serbesttir. Bu hukuki tavsiye değildir; [lisans rehberi](/tr/learn/model-lisanslari) ile devam edin.

## Kaynaklar

- [https://huggingface.co/BILGEM-AI](https://huggingface.co/BILGEM-AI)
- [https://huggingface.co/BILGEM-AI/Bilge-embedding-1B](https://huggingface.co/BILGEM-AI/Bilge-embedding-1B)
- [https://huggingface.co/datasets/BILGEM-AI/GSM8K-TR](https://huggingface.co/datasets/BILGEM-AI/GSM8K-TR)
- [https://bilge.gov.tr/license](https://bilge.gov.tr/license)
