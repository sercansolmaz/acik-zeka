---
title: "Tokenizer nasıl çalışır?"
description: "Token, kelime ve karakter ayrımını öğrenin; BİLGE tokenizer çıktıları için doğrulanmamış sonuçlardan kaçının."
order: 5
level: "başlangıç"
question: "Bir Türkçe kelime her zaman tek token mı olur?"
updated: "2026-12-12"
tested: false
sources:
  - "https://huggingface.co/BILGEM-AI/Bilge-embedding-1B"
  - "https://bilge.gov.tr/faq/"
---

## Token, kelime ile aynı birim değildir

Tokenizer, metni modelin işleyebileceği birimlere ayıran bileşendir. Bu birimlere token denir. Bir kelimeyi gördüğünüzde onun mutlaka tek token olacağını varsaymayın. Metindeki kelime sayısı ile modelin işleyeceği token sayısı farklı kavramlardır. Bu ayrım, özellikle uzun belgelerle çalışırken girdinin sınırlarını anlamak için önemlidir.

Öğrenirken cümleyi önce insan olarak okuyun, sonra tokenizer çıktısının nasıl bir temsil sunduğunu düşünün. Görünen bir parça ile modelin kullandığı sayısal kimlik de aynı şey değildir. Tokenizer çıktısı, cümlenin doğru veya yanlış olduğunu söylemez. Yalnızca modelin girdiyi hangi birimlerle işleyeceğini gösteren teknik katmandır.

## Türkçe örneklerde varsayımı ölçümden ayırın

Ek almış bir sözcük, noktalama işareti veya farklı yazım biçimi için belirli token sayıları tahmin etmek öğretici görünebilir. Ancak BİLGE'nin tokenizer dosyalarıyla gerçekten ölçüm yapılmadıysa bu sayıları sonuç olarak yayımlamayın. Araştırma kaydında gated dosyaların indirilemediği ve Tokenizer Lab'in model testi beklediği belirtilir. Bu nedenle burada gerçek çıktıymış gibi sunulan bir token dökümü yoktur.

Bir deneme hazırlarken kısa bir cümle, aynı cümlenin olumsuzu ve ekleri değişmiş bir sürümünü seçebilirsiniz. Bunlar önerilen test girdileridir; modelin kesin olarak nasıl böleceğine ilişkin iddia değildir. Sonuçları kaydederken kaynak metni, kullanılan tokenizer sürümünü ve model revision bilgisini birlikte tutun. Böylece iki farklı kurulumun çıktısını yanlışlıkla aynı deney saymazsınız.

## Uzunluk sınırını doğru yorumlayın

`Bilge-embedding-1B` kartında 8192 token sınırı belirtilir; eğitimde 2048 token kullanıldığı bilgisi de ayrıca verilir. Bu sayılar karakter veya kelime sınırı olarak okunmamalıdır. Bir belgenin kaç sayfa olduğu, token sınırının altında kaldığını tek başına kanıtlamaz. Uzun metni işleme kararı vermeden önce gerçek tokenizer ile ölçüm gerekir.

Belgeyi parçalara ayırmayı planlıyorsanız başlıkları, paragraf bütünlüğünü ve parçanın tek başına anlaşılabilirliğini değerlendirin. Kesilen bir olumsuzluk veya bağlamından kopan bir ifade, arama sonucunu yorumlamayı zorlaştırabilir. Her belge için tek bir ideal uzunluk varmış gibi davranmayın. [Embedding rehberi](/tr/learn/embedding-nedir) ile [anlamsal arama uygulaması](/tr/learn/anlamsal-arama-uygulamasi), bu temsilin sonraki kullanımını anlatır.

## Dosyaya erişmek ile kodu çalıştırmak ayrıdır

Yayımlanmış BİLGE modelleri Hugging Face'te gated durumundadır. Tokenizer dosyalarını edinmeden önce lisansı kendi hesabınızla kabul etmelisiniz. Kimlik doğrulama ayrıntıları için [Hugging Face kullanımı](/tr/learn/hugging-face-kullanimi) makalesini izleyin. Token'ı metne, paylaşılan notlara veya kod içine yazmayın; gerekiyorsa `HF_TOKEN` ortam değişkeninde tutun.

Embedding modeli özel modelleme kodu kullanır. Araştırma kaydı, bu kodun çalıştırılmadan önce incelenmesini ister. Bir dosyanın indirilebilir olması, her çalıştırma seçeneğinin yerel ortamınızda doğrulandığı anlamına gelmez. Bu makale belirli bir tokenizer API çağrısı veya örnek çıktı sunmaz; kaynakta olmayan kullanım ayrıntısını tamamlanmış tarif gibi göstermemeyi amaçlar.

Kamuya açık model kullanımında “Built with Bilge — https://bilge.gov.tr/license” atfı zorunludur. “Bilge” ürün markası yapılamaz; modeli tanımlayan nominatif kullanım serbesttir. Bu özet hukuki tavsiye değildir.

## Kaynaklar

- [https://huggingface.co/BILGEM-AI/Bilge-embedding-1B](https://huggingface.co/BILGEM-AI/Bilge-embedding-1B)
- [https://bilge.gov.tr/faq/](https://bilge.gov.tr/faq/)
