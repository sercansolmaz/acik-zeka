---
title: "Anlamsal arama uygulaması"
description: "BİLGE embedding ile sorgu ve belgeleri ayrı kodlayın; küçük bir arama sıralamasını dikkatle değerlendirin."
order: 10
level: "orta"
question: "Kendi belge listemde anlamca yakın metinleri nasıl sıralarım?"
updated: "2026-12-12"
tested: false
sources:
  - "https://huggingface.co/BILGEM-AI/Bilge-embedding-1B"
  - "https://bilge.gov.tr/license"
---

## Önce küçük ve gözden geçirilebilir bir kapsam seçin

Bu örneğin hedefi üç kısa metni tek bir soruya göre sıralamaktır. Veritabanı, web arayüzü veya cevap üreten bir model içermez. Küçük kapsam, hangi metnin neden getirildiğini insan olarak incelemeyi kolaylaştırır. Belge sayısını artırmadan önce doğru parçanın sıralamada bulunup bulunmadığını değerlendirin. Burada çalışan bir ürün veya ölçülmüş başarı oranı sunulmaz.

`Bilge-embedding-1B` metin üretmez; soruyu ve belgeleri vektörlerle temsil eder. Arama sonucu, cevap yerine kaynak metin listesi olarak gösterilir. Bu yaklaşım, kullanıcıya bulunan parçayı inceleme olanağı verir. Getirme ile üretimi birleştirmek isterseniz önce [RAG rehberindeki](/tr/learn/rag-nedir) görev ayrımını okuyun.

## Erişimi ve yüklemeyi hazırlayın

Model gated olduğundan lisansı Hugging Face'te kendi hesabınızla kendiniz kabul edin. Mevcut CLI ile `hf auth login` kullanarak kimlik doğrulayın. `HF_TOKEN` değerini ortam değişkeninde tutun; koda eklemeyin. Kartın gereksinimleri `torch>=2.5.0`, `transformers>=4.57.1` ve `sentence-transformers>=5.0.0` olarak kaydedilmiştir. Özel modelleme kodunu çalıştırmadan önce inceleyin. Hazırlık ayrıntıları [Python rehberindedir](/tr/learn/python-ile-bilge-embedding).

Aşağıdaki tek blok yükleme, temsil üretme ve sıralama adımlarını birlikte gösterir. Türkçe belge cümleleri öğretim için yazılmış örnek girdilerdir. Kod bu sitede modelle çalıştırılmadığından herhangi bir sıralamayı beklenen gerçek çıktı diye belirtmiyoruz.

> Bu örnek resmî model kartındaki kullanıma göre yazıldı; bu sitede henüz çalıştırılarak doğrulanmadı.

```python
import torch
from sentence_transformers import SentenceTransformer

model = SentenceTransformer(
    "BILGEM-AI/Bilge-embedding-1B",
    trust_remote_code=True,
    model_kwargs={"dtype": torch.bfloat16},
)
documents = [
    "Kütüphane hafta sonu da okuyuculara açıktır.",
    "Kitap ödünç almak için üyelik gerekir.",
    "Bahçedeki ağaçlar ilkbaharda çiçek açar.",
]
queries = ["Cumartesi kütüphaneye gidebilir miyim?"]
query_vectors = model.encode_query(queries)
document_vectors = model.encode_document(documents)
scores = query_vectors @ document_vectors.T
ranking = sorted(range(len(documents)), key=lambda i: float(scores[0, i]), reverse=True)
for index in ranking:
    print(float(scores[0, index]), documents[index])
```

## Puanın neyi anlattığını açık tutun

Modelin belgelenmiş L2 normalizasyonu nedeniyle iç çarpım burada cosine benzerliği olarak kullanılır. Puanı yüzde veya doğruluk oranı diye göstermeyin. Bu değer bir göreli yakınlık ölçüsüdür; belgenin doğru, güncel ya da yeterli olduğunu kanıtlamaz. İlk sıradaki metin de soruyu yanıtsız bırakabilir. Puanın yanında asıl belgeyi göstermek bu yüzden önemlidir.

Arama için `encode_query` ve `encode_document` ayrımı korunur. Simetrik karşılaştırmada kullanılan iki taraflı `sts` ayarını bu örneğe taşımayın. Tam 2048 boyutu kullanın; modelde Matryoshka desteği yoktur. Uzun belgeleri hazırlarken token sınırını kelime sayısı gibi okumayın; [tokenizer rehberi](/tr/learn/tokenizer-nasil-calisir) bu ayrımı açıklar.

Daha geniş bir belge listesine geçerken her parçaya kaynağını bulabileceğiniz kalıcı bir kimlik verin. Başlık, belge sürümü ve parça metnini bu kimlikle birlikte tutun. Sıralama değiştiğinde yalnızca listedeki konuma bakarak eski sonuçla eşleştirme yapmayın; karşılaştırılan parçanın aynı kaldığını da kontrol edin.

## Sonucu küçük bir değerlendirmeyle inceleyin

Her soru için ilgili olmasını beklediğiniz belgeyi önceden işaretleyin. Ardından cevabı belgelerde olmayan sorular, olumsuz ifadeler ve aynı sözcükleri farklı anlamda kullanan metinler ekleyin. Yalnızca olumlu bir örnek üzerinden genel başarı iddiası kurmayın. Belge grubu değiştiğinde eski puan eşiğinin aynı anlamı taşıdığını da varsaymayın.

Deney kaydında model revision bilgisi, sürümler, cihaz, dtype, kullanılan yöntemler ve tarih bulunsun. Ortak katkılarda kişisel veri paylaşmayın. Kamuya açık kullanımda “Built with Bilge — https://bilge.gov.tr/license” atfı zorunludur. “Bilge” ürün markası olamaz; nominatif kullanım serbesttir. Bu hukuki tavsiye değildir; lisans koşullarını kendi kullanımınız için okuyun.

## Kaynaklar

- [https://huggingface.co/BILGEM-AI/Bilge-embedding-1B](https://huggingface.co/BILGEM-AI/Bilge-embedding-1B)
- [https://bilge.gov.tr/license](https://bilge.gov.tr/license)
