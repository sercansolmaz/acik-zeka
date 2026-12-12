---
title: "Base ve Instruct farkı"
description: "Temel model ile talimat izleyen modelin farkını ve BİLGE Instruct duyurusunun sınırlarını öğrenin."
order: 3
level: "başlangıç"
question: "Base modeli doğrudan sohbet asistanı olarak kullanabilir miyim?"
updated: "2026-12-12"
tested: false
sources:
  - "https://bilge.gov.tr/faq/"
  - "https://bilge.gov.tr/acik-modellerimiz/"
  - "https://huggingface.co/BILGEM-AI/Bilge-9B-base"
---

## Adlar farklı beklentiler taşır

Base ve Instruct, aynı kullanım deneyimini anlatan iki etiket değildir. Base, ön eğitimli temel modeli belirtir. Instruct ise talimat odaklı kullanım için uyarlanmış model kategorisini ifade eder. Uygulama tasarlarken önce bu farkı netleştirin: metnin devamını üretmeye dayanan bir temel ile kullanıcının görevini yerine getirmesi beklenen bir asistan aynı değerlendirmeden geçirilmez.

BİLGE bağlamında doğrulanmış durum daha özeldir. Yayımlanmış `BILGEM-AI/Bilge-9B-base`, talimat takip eden sohbet modeli değildir ve sohbet şablonu yoktur. Araştırma kaydındaki SSS özeti, temel modellerin soru-cevap gibi istemler için tasarlanmadığını belirtir. Bu modelden doğrudan hazır bir sohbet deneyimi beklemek, kartın tanımladığı kullanım sınırını aşar.

## Duyurulan Instruct modelini yayımlanmış saymayın

`Bilge-gemma3-27B-it`, resmî Instruct modeli olarak yalnızca duyurulmuştur; yayımlanmamıştır. `Bilge-1B-base` de yalnızca duyurulmuştur. Bu makale ikisi için indirme komutu, örnek çıktı veya doğrulanmış çalışma sonucu sunmaz. Adlarının katalogda yer alması, dosyalarının erişime açıldığı anlamına gelmez. [BİLGE ailesi rehberi](/tr/learn/bilge-nedir), yayımlanan üç modeli ayrı listeler.

Topluluk tarafından hazırlanmış Instruct veya sohbet ince ayarları görülebilir. Bunlar resmî sürüm değildir; araştırma kaydında kalitelerinin doğrulanmadığı ve test edilmedikleri belirtilir. Bir türevi değerlendirirken sahibini, temel modeli ve kendi model kartını ayrı okuyun. Resmî aile adına ait bilgileri, türevin performansının kanıtı olarak göstermeyin.

## Diğer iki görevi sohbetten ayırın

`Bilge-embedding-1B` bir Instruct sohbet modeli değildir; metin üretmez. Metinleri vektörlere dönüştürür ve arama gibi karşılaştırma görevlerinde kullanılır. Kullanıcının sorusunu vektöre çevirmesi, soruya cevap yazdığı anlamına gelmez. [Embedding nedir?](/tr/learn/embedding-nedir) makalesi, bu çıktının nasıl yorumlanacağını anlatır.

`Bilge-gemma3-27b-translate` ise Gemma 3 27B tabanından Türkçe verisiyle sürekli ön eğitimle geliştirilmiş çeviri modelidir. Yayımlanmış olması, duyurulan `Bilge-gemma3-27B-it` ile aynı model olduğu anlamına gelmez. Benzer adları dosya indirmeden önce tam depo kimliği üzerinden ayırt edin. Çeviri görevi için yayımlanan bir karttan genel sohbet davranışı çıkarmayın.

## Bir seçim yapmak için küçük kontrol listesi

Önce çıktının ne olmasını istediğinizi yazın: ilgili belge listesi mi, çevrilmiş metin mi, uyarlanacak bir temel mi? Sonra modelin yayımlanma durumunu kontrol edin. Kullanım amacına uymayan modeli yalnızca adı tanıdık olduğu için seçmeyin. Belge arama hedefinde [RAG rehberi](/tr/learn/rag-nedir), görevleri ayırmak için yararlı bir sonraki adımdır.

Temel model uyarlaması düşünüyorsanız, değerlendirme örneklerini ve hata ölçütlerini baştan belirleyin. Birkaç akıcı devam, talimat izleme başarısını kanıtlamaz. Kaydettiğiniz sonuçlarda resmî model, topluluk türevi ve kendi uyarlamanızı açıkça ayırın; test edilmeyen davranışı yapılmış bir ölçüm gibi sunmayın.

Yayımlanmış modeller gated erişimlidir; lisansı Hugging Face'te kendiniz kabul etmelisiniz. Kamuya açık kullanımda “Built with Bilge — https://bilge.gov.tr/license” atfı gerekir. “Bilge” ürün markanız olamaz; kaynağı doğru tanımlayan nominatif kullanım serbesttir. Bu lisans özeti hukuki tavsiye değildir.

## Kaynaklar

- [https://bilge.gov.tr/faq/](https://bilge.gov.tr/faq/)
- [https://bilge.gov.tr/acik-modellerimiz/](https://bilge.gov.tr/acik-modellerimiz/)
- [https://huggingface.co/BILGEM-AI/Bilge-9B-base](https://huggingface.co/BILGEM-AI/Bilge-9B-base)
