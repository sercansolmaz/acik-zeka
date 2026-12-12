---
title: "Python ile BİLGE embedding"
description: "Resmî yükleme çağrısını ve iki tarafa sts prompt uygulayan benzerlik örneğini Python ile inceleyin."
order: 9
level: "orta"
question: "Python ile iki cümlenin embedding temsilini nasıl karşılaştırırım?"
updated: "2026-12-12"
tested: false
sources:
  - "https://huggingface.co/BILGEM-AI/Bilge-embedding-1B"
  - "https://bilge.gov.tr/license"
---

## Ortamı ve erişimi hazırlayın

Bu rehber `BILGEM-AI/Bilge-embedding-1B` için resmî kartta belirtilen kullanım düzenini izler. Örnekler bu sitede model çalıştırılarak doğrulanmadı; burada sayısal sonuç veya süre ölçümü verilmez. Kodun sözdizimi bakımından incelenmesi, model ağırlıklarıyla başarılı bir çalıştırma yapıldığı anlamına gelmez. Kendi ortamınızda sonucu ayrıca değerlendirmeniz gerekir.

Araştırma kaydındaki gereksinimler `torch>=2.5.0`, `transformers>=4.57.1` ve `sentence-transformers>=5.0.0` şeklindedir. Model gated erişimlidir. Lisansı Hugging Face'te kendi hesabınızla kabul edin, ardından mevcut CLI ortamında `hf auth login` ile kimlik doğrulayın. `HF_TOKEN` kullanıyorsanız değeri ortam değişkeninde tutun; koda veya paylaşılan çıktıya yazmayın. [İndirme rehberi](/tr/learn/bilge-nasil-indirilir), erişim adımlarını açıklar.

## Resmî yükleme çağrısını koruyun

Model özel modelleme kodu kullanır. `trust_remote_code=True`, bu kodun çalıştırılmasına izin veren bir tercihtir; önce kodu inceleyin. Aşağıdaki çağrıda karttaki `torch.bfloat16` seçimi korunur. Bunu her cihazda desteklenen bir çalışma biçimi olarak yorumlamayın. Cihaz uyumluluğu ve bellek davranışı bu makalede ölçülmedi.

> Bu örnek resmî model kartındaki kullanıma göre yazıldı; bu sitede henüz çalıştırılarak doğrulanmadı.

```python
import torch
from sentence_transformers import SentenceTransformer

model = SentenceTransformer(
    "BILGEM-AI/Bilge-embedding-1B",
    trust_remote_code=True,
    model_kwargs={"dtype": torch.bfloat16},
)
```

## Simetrik benzerlikte iki tarafı eşit işleyin

İki cümlenin anlamsal benzerliğini incelemek, soru ile belge aramakla aynı görev değildir. Simetrik karşılaştırmada iki tarafa da `prompt_name="sts"` uygulanır. Aşağıdaki bölüm önceki yükleme kodunun devamıdır. Türkçe cümleler yalnızca örnek girdilerdir; bu eşleşme için beklenen bir puan veya doğrulanmış sıralama iddia edilmez.

> Bu örnek resmî model kartındaki kullanıma göre yazıldı; bu sitede henüz çalıştırılarak doğrulanmadı.

```python
left = model.encode(["Toplantı yarına ertelendi."], prompt_name="sts")
right = model.encode(["Görüşme bir sonraki gün yapılacak."], prompt_name="sts")
similarity = left @ right.T
print(similarity)
```

Araştırma kaydına göre model L2 normalizasyon uygular. Bu nedenle burada vektörlerin iç çarpımı cosine benzerliği olarak okunur. Sonucu yüzdeye çevirip doğruluk diye sunmayın. Değer, bu temsil uzayındaki göreli yakınlığı anlatır; iki ifadenin bütün bağlamlarda eşdeğer olduğunu kanıtlamaz. Karşılaştırmaya olumsuz bir cümle ve konuyla ilgisiz bir cümle ekleyerek değerlendirme kapsamını genişletebilirsiniz.

Karşılaştırma tablosunda her satırın hangi iki metne ait olduğunu açık tutun. Cümleleri sonradan değiştirirseniz eski vektörlerle yeni metinleri eşleştirmeyin. Birden fazla çifti değerlendirirken yalnızca en yüksek puanı seçmek yerine her çiftin beklenen ilişkisini ayrıca not edin. Bu kayıt, başarısız örnekleri daha sonra yeniden incelemenizi sağlar.

## Arama görevine geçerken yöntemi değiştirin

Soru ve belge için resmî kullanım `encode_query` ve `encode_document` yöntemlerini ayırır. Düz `encode()` çağrısı varsayılan bir talimat eklemez; `sts` de arama görevinin yerine geçirilmemelidir. [Anlamsal arama uygulaması](/tr/learn/anlamsal-arama-uygulamasi) bu ayrımı kod üzerinde gösterir. Modelin çıktısı vektördür; embedding modeli metin veya cevap üretmez.

Tam 2048 boyutu koruyun; modelde Matryoshka desteği yoktur. Deney kaydınıza model kimliğini, revision bilgisini, kütüphane sürümlerini, cihazı, dtype seçimini, prompt'u ve tarihi yazın. Başka ayarlarla üretilen sonuçları aynı deneymiş gibi birleştirmeyin. Hata raporunda kişisel metinler veya erişim token'ları paylaşmayın.

Kamuya açık kullanımda “Built with Bilge — https://bilge.gov.tr/license” atfı zorunludur. “Bilge” ürün markası olamaz; modeli doğru tanımlayan nominatif kullanım serbesttir. Bu lisans özeti hukuki tavsiye değildir. Kavramları tekrar etmek için [embedding rehberine](/tr/learn/embedding-nedir) dönebilirsiniz.

## Kaynaklar

- [https://huggingface.co/BILGEM-AI/Bilge-embedding-1B](https://huggingface.co/BILGEM-AI/Bilge-embedding-1B)
- [https://bilge.gov.tr/license](https://bilge.gov.tr/license)
