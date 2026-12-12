---
title: "RAG nedir?"
description: "RAG akışında belge getirme ile cevap üretmenin rollerini ve BİLGE embedding modelinin yerini öğrenin."
order: 6
level: "başlangıç"
question: "Belgelerimden cevap almak için embedding modeli tek başına yeterli mi?"
updated: "2026-12-12"
tested: false
sources:
  - "https://huggingface.co/BILGEM-AI/Bilge-embedding-1B"
  - "https://bilge.gov.tr/faq/"
  - "https://bilge.gov.tr/acik-modellerimiz/"
---

## Önce ilgili metni bulmak

RAG, belge getirme ile cevap üretmeyi bir araya getiren uygulama yaklaşımıdır. Öğrenme açısından iki ayrı soruyla başlayın: kullanıcının sorusuyla ilgili kaynak metin bulunabiliyor mu ve bulunan metinden nasıl bir cevap hazırlanacak? Bu soruları ayırmak, hatanın hangi aşamada oluştuğunu görmeyi kolaylaştırır. Kaynak bulunamadığında akıcı bir cevap yazılması, belge getirme başarısı değildir.

Basit bir tasarımda belgeler anlamlı parçalara ayrılır. Soru ile parçaların temsilleri karşılaştırılır ve ilgili görünen parçalar seçilir. Üretim aşaması varsa bu parçalar cevap hazırlama sürecine bağlam olarak verilir. Bu anlatım bir tasarım çerçevesidir; burada çalıştırılmış bir BİLGE RAG sistemi veya doğrulanmış örnek cevap sunulmaz.

## BİLGE embedding modelinin rolü

`BILGEM-AI/Bilge-embedding-1B`, bu akışın getirme tarafında kullanılabilecek metin temsilleri üretir. Model metin üretmez; getirilen parçaları bir cevap paragrafına dönüştürmez. Arama için resmî kullanımda sorgular `encode_query`, belgeler `encode_document` ile işlenir. İki rolü düz bir metin benzerliği göreviyle karıştırmayın. Temel kavramlar için [embedding açıklamasına](/tr/learn/embedding-nedir) bakın.

Cosine benzerliği bir doğruluk yüzdesi veya cevaba güven puanı değildir. Sıralanan iki parça arasındaki göreli yakınlığı değerlendirmeye yardımcı olur. Yakın görünen parça yanlış, eski veya bağlam açısından yetersiz olabilir. Uygulama, kullanıcının kaynak metni açıp inceleyebilmesini sağlamalıdır. Puanı tek başına cevap gerekçesi olarak göstermek yeterli değildir.

## Cevap üreten modeli varsaymayın

Yayımlanmış `Bilge-9B-base`, talimat izleyen sohbet modeli değildir ve sohbet şablonu yoktur. Yalnızca bir RAG akışına bağlamak, onu doğrulanmış bir asistana dönüştürmez. `Bilge-gemma3-27B-it` Instruct modeli ile `Bilge-1B-base` yalnızca duyurulmuştur; yayımlanmamıştır. Bu yüzden bu makale duyurulan model üzerinden hazır cevap üretme tarifi vermez.

`Bilge-gemma3-27b-translate`, Gemma 3 27B tabanlı çeviri modelidir. Onun yayımlanmış olması da ayrı bir genel sohbet başarısının kanıtı değildir. Üretim bileşeni seçilirken göreve uygunluk ayrıca değerlendirilmeli, bilinmeyen davranışlar açık bırakılmalıdır. [Base ve Instruct farkı](/tr/learn/base-ve-instruct-farki), bu sınırı açıklığa kavuşturur.

## Küçük bir belge grubuyla değerlendirin

Önce birkaç belge ve bunlardan yanıtlanabilecek sorular seçin. Her soru için beklenen kaynak parçayı önceden işaretleyin. Cevabı belgelerde bulunmayan sorular da ekleyin. Getirme başarısını, üretilen cevabın diliyle karıştırmadan inceleyin. İlgili parça bulunmuş ama cevap yanlış yazılmışsa üretim aşamasını; parça bulunamamışsa arama aşamasını araştırın.

Belge sürümü, bölme kararı, model revision bilgisi ve kullanılan prompt'ları kaydedin. Değişiklikten sonra aynı soruları yeniden karşılaştırmak, gelişmeyi gözlemlemeyi kolaylaştırır. Özel belgeleri veya kişisel bilgileri ortak test kayıtlarına eklemeyin. Kod düzeyindeki küçük getirme örneği için [anlamsal arama uygulamasına](/tr/learn/anlamsal-arama-uygulamasi) geçin.

Model gated olduğundan lisansı Hugging Face'te kendiniz kabul etmelisiniz. Kamuya açık kullanımda “Built with Bilge — https://bilge.gov.tr/license” atfı zorunludur; “Bilge” ürün markası olamaz, nominatif kullanım serbesttir. Bu lisans özeti hukuki tavsiye değildir.

## Kaynaklar

- [https://huggingface.co/BILGEM-AI/Bilge-embedding-1B](https://huggingface.co/BILGEM-AI/Bilge-embedding-1B)
- [https://bilge.gov.tr/faq/](https://bilge.gov.tr/faq/)
- [https://bilge.gov.tr/acik-modellerimiz/](https://bilge.gov.tr/acik-modellerimiz/)
