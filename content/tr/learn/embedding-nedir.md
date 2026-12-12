---
title: "Embedding nedir?"
description: "Metin vektörlerini, anlamsal aramayı ve benzerlik puanlarının sınırlarını BİLGE embedding modeliyle öğrenin."
order: 4
level: "başlangıç"
question: "Embedding modeli bana cevap mı yazar, metinleri mi karşılaştırır?"
updated: "2026-12-12"
tested: false
sources:
  - "https://huggingface.co/BILGEM-AI/Bilge-embedding-1B"
  - "https://bilge.gov.tr/license"
---

## Metni sayısal bir temsile dönüştürmek

Embedding, bir metni karşılaştırılabilir sayılardan oluşan bir vektörle temsil etme yaklaşımıdır. Uygulamada bu temsil, bir soruya yakın belgeleri bulmak veya iki cümlenin anlam ilişkisini incelemek için kullanılabilir. Vektörün kendisi okunabilir bir açıklama değildir. Sonuçları anlamlandırmak için asıl metne, göreve ve karşılaştırılan diğer örneklere dönmek gerekir.

`BILGEM-AI/Bilge-embedding-1B` metin üretmez. Bir soruyu verdiğinizde size paragraf biçiminde cevap yazmasını beklemeyin. Arama uygulamasında görevi, soru ile belge parçalarını karşılaştırmaya elverişli temsiller üretmektir. Cevabı yazma aşaması varsa bu, ayrıca tasarlanması gereken bir aşamadır. [RAG nedir?](/tr/learn/rag-nedir), bu görev ayrımını açıklar.

## BİLGE modelinin belgelenmiş özellikleri

Araştırma kaydına göre model çift yönlü dikkat, mean pooling ve L2 normalizasyon kullanır; çıktı vektörü 2048 boyutludur. Matryoshka desteği yoktur, bu yüzden tam 2048 boyut kullanılmalıdır. Boyutu keyfî biçimde kesmek, kartın tanımladığı kullanımdan uzaklaşır. Bu bilgilerden başka bir embedding modelinin aynı davranışı göstereceği sonucu çıkmaz.

Kartta 8192 token sınırı belirtilir; eğitim 2048 token ile yapılmıştır. Bu iki bilgiyi birbirine eşitlemeyin. Uzun belgeleri tek parça işlemek yerine anlamlı bölümlere ayırmayı değerlendirebilirsiniz. Bölme tercihinin etkisini kendi belge grubunuzda ölçün; belirli bir parça uzunluğunun her görevde üstün olduğunu varsaymayın. [Tokenizer rehberi](/tr/learn/tokenizer-nasil-calisir), token ile kelimenin neden ayrı ele alındığını anlatır.

## Arama ile simetrik karşılaştırma farklıdır

Arama görevinde soru ve belge aynı role sahip değildir. Model kartındaki kullanım, sorgu için `encode_query`, belgeler için `encode_document` yöntemlerini ayırır. Model yapılandırmasında görev prompt'ları kayıtlıdır. Düz `encode()` çağrısının otomatik olarak arama talimatı eklediğini varsaymayın; araştırma kaydında varsayılan prompt adının boş olduğu belirtilir.

İki cümleyi simetrik anlamsal benzerlik açısından karşılaştırırken ise iki tarafa da `prompt_name="sts"` uygulanır. Yalnız bir tarafa bu talimatı eklemek, aynı karşılaştırma düzenini korumaz. Görevi seçtikten sonra kayıtlarınızda kullanılan yöntemi ve prompt adını belirtin. Böylece farklı ayarlarla üretilen sonuçlar yanlışlıkla aynı deney gibi görünmez.

## Benzerlik puanını doğru okuyun

Cosine benzerliği bir doğruluk yüzdesi değildir. Göreli bir yakınlık ölçüsüdür; yüksek puan bir belgenin doğru, güncel veya soruyu tamamen yanıtlıyor olduğunu kanıtlamaz. Aynı konuyu anlatan fakat birbirine zıt ifadeler içeren metinler de yakın görünebilir. Önce beklenen ilgili belgeyi belirleyin, sonra sıralamanın bu beklentiyi karşılayıp karşılamadığına bakın.

Küçük bir değerlendirme grubuna olumsuzluk, deyim ve benzer sözcüklerle farklı anlam taşıyan örnekler eklemek yararlıdır. Tek bir eşik değeri her belge grubuna taşımayın. Başarılı sonuçların yanında başarısız eşleşmeleri de kaydedin. Çalıştırılmamış bir örneğe sayısal çıktı eklemeyin.

Model gated erişimlidir; lisans kabulünü Hugging Face'te kendiniz yapmalısınız. Kamuya açık kullanımda “Built with Bilge — https://bilge.gov.tr/license” atfı zorunludur. “Bilge” ürün markası yapılamaz; nominatif kullanım serbesttir. Bu hukuki tavsiye değildir. Uygulamaya geçmek için [Python rehberini](/tr/learn/python-ile-bilge-embedding) izleyin.

## Kaynaklar

- [https://huggingface.co/BILGEM-AI/Bilge-embedding-1B](https://huggingface.co/BILGEM-AI/Bilge-embedding-1B)
- [https://bilge.gov.tr/license](https://bilge.gov.tr/license)
