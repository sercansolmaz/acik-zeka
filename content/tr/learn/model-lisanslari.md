---
title: "Model lisansları"
description: "Gated erişimi, BİLGE ve Gemma lisans koşullarını, zorunlu atfı ve marka sınırlarını birlikte okuyun."
order: 12
level: "başlangıç"
question: "BİLGE kullanırken hangi lisans ve atıf koşullarına uymalıyım?"
updated: "2026-12-12"
tested: false
sources:
  - "https://bilge.gov.tr/license"
  - "https://bilge.gov.tr/faq/"
  - "https://huggingface.co/BILGEM-AI/Bilge-embedding-1B"
  - "https://huggingface.co/BILGEM-AI/Bilge-gemma3-27b-translate"
---

## Erişim izni ile kullanım koşulunu ayırın

Bu makale hukuki tavsiye değildir. Amaç, model seçerken gözden kaçabilecek koşulları görünür kılmaktır. Bir dosyayı indirebilmeniz, her kullanım biçiminin koşulsuz izinli olduğunu göstermez. Karar vermeden önce kullandığınız modelin lisans metnini okuyun. Araştırma kaydındaki özet, lisansın kendisinin yerine geçmez ve size özel hukuki değerlendirme sunmaz.

Yayımlanmış üç BİLGE modeli Hugging Face'te gated durumundadır. Lisansı kendi hesabınızla kendiniz kabul etmelisiniz; Açık Zekâ bunu sizin adınıza yapmaz. Erişimin otomatik onaylı olması kabul adımını kaldırmaz. Yerel istemcide `hf auth login` ile kimlik doğrulama hazırlanır. `HF_TOKEN` gerekiyorsa ortam değişkeninde tutulmalı, koda veya paylaşılacak kayıtlara yazılmamalıdır. [İndirme rehberi](/tr/learn/bilge-nasil-indirilir), bu süreci kullanım testinden ayırır.

## Model ailesinde tek lisans varsaymayın

`Bilge-embedding-1B` ve `Bilge-9B-base`, araştırma kaydında `bilge-community-1.0` lisansıyla listelenir. Bu lisans Apache 2.0 tabanı ve ek şartlarla açıklanır. Yalnızca Apache 2.0 ifadesini görüp ek şartları atlamayın. Depodaki lisans metniyle resmî lisans sayfasını birlikte değerlendirin.

`Bilge-gemma3-27b-translate`, Gemma 3 27B tabanından geliştirilmiştir; Gemma Kullanım Şartları ve BİLGE ek şartları birlikte geçerlidir. Araştırma kaydı, Gemma Yasaklı Kullanım Politikası'nın türevlere de geçtiğini belirtir. Başka bir BİLGE modelinin lisans özetini bu modele doğrudan taşımayın. Modelin Gemma kökeni yalnızca teknik bir adlandırma ayrıntısı değildir.

## Atfı ve marka sınırını uygulayın

Kamuya açık her ürün veya hizmette zorunlu atfı belirgin biçimde gösterin: “Built with Bilge — https://bilge.gov.tr/license”. Bağlantıyı koparıp yalnızca model adını yazmak, araştırma kaydında açıklanan atıf koşulunu karşılayan tarif değildir. Uygulamanın görünür metnini hazırlarken bu gereksinimi baştan hesaba katın.

“Bilge” adı veya logosu ürününüzün birincil ya da ikincil markası olarak kullanılamaz. Nominatif kullanım, yani hangi modeli kullandığınızı doğru tanımlamak serbesttir. Kurumsal onay, destek, sertifika veya ortaklık ima etmeyin. Açık Zekâ'nın bağımsız topluluk platformu olması da bu ayrımın parçasıdır; TÜBİTAK'ın resmî ürünü değildir.

Türev model adları için de sınırlama vardır: ad kendi adınızla başlamalıdır; “Bilge” adı ve “Bilge-” ön eki kuruma ayrılmıştır. Bu kuralı ürün markası izni gibi genişletmeyin. Bir topluluk dönüşümünün yayımlanması, resmî onay aldığı anlamına gelmez. [Apple Silicon rehberi](/tr/learn/apple-silicon-uzerinde-calistirma), MLX ve GGUF türevlerinin test durumunu açıklar.

## Çıktı ve veri setini ayrı okuyun

Araştırma özeti, embedding dahil çıktıların yasal amaçlarla kullanılabileceğini, ancak TÜBİTAK'ın görüşü olarak sunulamayacağını belirtir. Kabul edilebilir kullanım ihlali lisansı kendiliğinden sona erdirir. Ticari kullanım kararı için SSS'deki sessizliği izin veya yasak saymak yerine lisans metnini inceleyin.

Veri setleri model lisansını otomatik olarak devralmaz. Katalogda CC BY 4.0, Apache 2.0, MIT ve CC BY-SA 4.0 etiketleri yanında lisansı belirtilmemiş kayıtlar da bulunur. Eksik etiketi serbest kullanım izni saymayın. Platform katkılarındaki içerik CC BY 4.0, kod MIT onayı ise ayrı bir konudur; [katkı rehberi](/tr/learn/katki-rehberi) bu ayrımı anlatır.

## Kaynaklar

- [https://bilge.gov.tr/license](https://bilge.gov.tr/license)
- [https://bilge.gov.tr/faq/](https://bilge.gov.tr/faq/)
- [https://huggingface.co/BILGEM-AI/Bilge-embedding-1B](https://huggingface.co/BILGEM-AI/Bilge-embedding-1B)
- [https://huggingface.co/BILGEM-AI/Bilge-gemma3-27b-translate](https://huggingface.co/BILGEM-AI/Bilge-gemma3-27b-translate)
