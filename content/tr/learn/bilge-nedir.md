---
title: "BİLGE nedir?"
description: "BİLGE ailesindeki temel, embedding ve çeviri modellerini, yayımlanma durumlarını ve kullanım sınırlarını tanıyın."
order: 1
level: "başlangıç"
question: "BİLGE ile ne yapabilirim?"
updated: "2026-12-12"
tested: false
sources:
  - "https://bilge.gov.tr/faq/"
  - "https://bilge.gov.tr/acik-modellerimiz/"
  - "https://bilge.gov.tr/license"
---

## Bir model ailesi, tek bir sohbet uygulaması değil

BİLGE, TÜBİTAK BİLGEM'in Türkçe odaklı dil modeli ailesidir. Aynı ailede bulunmaları, bütün modellerin aynı işi yaptığı anlamına gelmez. Bazıları metnin devamını üretmek için temel oluşturur; embedding modeli metinleri sayısal temsillere dönüştürür; çeviri modeli ise ayrı bir kullanım alanına yönelir. İlk karar, hangi modeli indireceğinizden önce hangi sorunu çözmek istediğinizdir.

Açık Zekâ, bu modeller çevresinde geliştirilen bağımsız, açık kaynak topluluk platformudur. TÜBİTAK'ın resmî ürünü değildir; kurum adına onay, destek veya ortaklık bildirmez. Buradaki açıklamalar öğrenmeyi ve topluluk deneylerinin paylaşılmasını amaçlar. Model kartındaki bir bilgiyle platformun kendi ölçümünü birbirinden ayırmak gerekir.

## Yayımlanmış modelleri ayırın

12 Aralık 2026 tarihli araştırma kaydında üç yayımlanmış model vardır. `BILGEM-AI/Bilge-9B-base`, ön eğitimli temel modeldir. Talimat izleyen bir sohbet modeli olarak sunulmaz ve sohbet şablonu yoktur. Soru yazıp güvenilir bir asistan cevabı beklemek, bu modelin açıklanan amacıyla örtüşmez. Kurumların kendi verileriyle uyarlama yapması beklenir.

`BILGEM-AI/Bilge-embedding-1B`, metin için vektör üretir. Yeni bir cevap, özet veya çeviri metni üretmez. Anlamsal aramada soru ve belgeler bu vektörlerle karşılaştırılabilir. Benzerlik puanı doğruluk yüzdesi değildir; metinler arasındaki göreli yakınlığı gösterir. Ayrıntılar için [embedding açıklamasını](/tr/learn/embedding-nedir) okuyun.

`BILGEM-AI/Bilge-gemma3-27b-translate`, Gemma 3 27B tabanından Türkçe verisiyle sürekli ön eğitim yoluyla geliştirilmiş çeviri modelidir. Gemma kökenini lisans değerlendirmesinde de hesaba katmak gerekir. Adındaki çeviri ifadesinden hareketle farklı görevlerde doğrulanmış başarı veya belirli cihazlarda çalışma garantisi çıkarılamaz.

## Duyuru, indirme olanağı değildir

`Bilge-1B-base` ve Instruct modeli `Bilge-gemma3-27B-it` yalnızca duyurulmuştur; yayımlanmamıştır. Bu iki model için hazır bir indirme veya kullanım tarifi varmış gibi davranmayın. Topluluk tarafından yayımlanan Instruct ince ayarları da resmî Instruct sürümü değildir. [Base ve Instruct farkı](/tr/learn/base-ve-instruct-farki), bu adların hangi beklentileri değiştirdiğini açıklar.

## İlk denemeyi planlayın

Model seçimini bir görev cümlesiyle kaydetmek yararlıdır: “Sorumla ilgili belgeyi bulmak istiyorum” gibi. Bu ifade, ihtiyaç değiştiğinde neden başka bir modele veya ek bir bileşene yöneldiğinizi açıklamayı kolaylaştırır. Aynı ailedeki modelleri tek bir başarı beklentisi altında toplamak yerine her birinin çıktısını ayrı değerlendirin.

Küçük bir hedef seçin: birkaç belge içinde ilgili pasajı bulmak gibi. Beklenen sonuçları önceden yazın; olumlu örneklerin yanına benzer görünen ama ilgisiz metinler ekleyin. Böylece tek bir başarılı çıktıyı genel başarı sanmazsınız. Resmî kartta bildirilen sonuçlar, burada yeniden üretilmiş ölçümler olarak gösterilmez.

Yayımlanmış üç model de Hugging Face'te gated durumundadır. Lisansı kendi hesabınızla kendiniz kabul etmelisiniz; platform sizin adınıza kabul etmez. Kamuya açık kullanımda zorunlu atıf “Built with Bilge — https://bilge.gov.tr/license” biçimindedir. “Bilge” ürün markanız olamaz; modeli doğru tanımlayan nominatif kullanım serbesttir. Bu özet hukuki tavsiye değildir. Sonraki adım olarak [indirme rehberini](/tr/learn/bilge-nasil-indirilir) ve lisans metnini birlikte inceleyin.

## Kaynaklar

- [https://bilge.gov.tr/faq/](https://bilge.gov.tr/faq/)
- [https://bilge.gov.tr/acik-modellerimiz/](https://bilge.gov.tr/acik-modellerimiz/)
- [https://bilge.gov.tr/license](https://bilge.gov.tr/license)
