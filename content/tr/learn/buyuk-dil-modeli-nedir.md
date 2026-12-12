---
title: "Büyük dil modeli nedir?"
description: "Dil modeli, görev uyarlaması ve değerlendirme kavramlarını BİLGE ailesi üzerinden öğrenin."
order: 2
level: "başlangıç"
question: "Bir dil modeli nasıl cevap verir ve neden yanılabilir?"
updated: "2026-12-12"
tested: false
sources:
  - "https://bilge.gov.tr/faq/"
  - "https://huggingface.co/BILGEM-AI/Bilge-9B-base"
  - "https://huggingface.co/BILGEM-AI/Bilge-embedding-1B"
---

## Metinle çalışan bir model düşünün

Büyük dil modeli kavramını anlamak için onu bütün soruların cevaplarını saklayan bir ansiklopedi gibi düşünmeyin. Metinle çalışan bir sistemin hangi görev için eğitildiği, girdiyi nasıl temsil ettiği ve çıktının nasıl değerlendirildiği önemlidir. Akıcı görünen bir çıktı, kaynağa dayandığını veya doğru olduğunu tek başına göstermez. Bir uygulamada çıktıyı kullanmadan önce neyi doğrulayacağınızı belirlemek gerekir.

BİLGE ailesi bu ayrımları somutlaştırır. Araştırma kaydına göre `Bilge-9B-base`, ön eğitimli temel modeldir; talimat izleyen bir sohbet modeli değildir. Buna karşılık embedding modeli metnin sayısal temsilini üretir. İkisine aynı soruyu yöneltip aynı tür cevap beklemek, görevleri birbirine karıştırır. Ailenin genel görünümü için [BİLGE nedir?](/tr/learn/bilge-nedir) makalesine bakın.

## Ön eğitim ile kullanım amacı aynı şey değildir

Ön eğitimli bir temel model, belirli bir uygulama için başlangıç noktası olabilir. Araştırmadaki SSS özeti, temel modellerin soru-cevap gibi istemler için tasarlanmadığını ve kurumların kendi verileriyle uyarlama yapmasının beklendiğini belirtir. Bu nedenle modelin büyüklüğünden hareketle bir asistanın hazır olduğunu varsaymayın. Model adı, kullanım amacı ve yayımlanma durumu birlikte okunmalıdır.

Instruct adı, talimat odaklı kullanımı anlatan ayrı bir kategoridir. Ancak BİLGE'nin `Bilge-gemma3-27B-it` modeli yalnızca duyurulmuştur; yayımlanmamıştır. `Bilge-1B-base` de aynı şekilde duyuru aşamasındadır. Topluluk ince ayarları bu durumu değiştirmez. [Base ve Instruct farkı](/tr/learn/base-ve-instruct-farki), görev beklentisini daha ayrıntılı ele alır.

## Her çıktı metin değildir

`Bilge-embedding-1B` metin üretmez. Bir cümleyi başka cümlelerle karşılaştırmak için vektöre dönüştürür. Bu temsil, bir arama uygulamasında ilgili belgeleri sıralamak için kullanılabilir. Benzerlik değeri, belgedeki bilginin doğruluğunu veya modelin cevaba güvenini ölçen bir yüzde değildir. Birbiriyle ilişkili iki metin, birbiriyle çelişen bilgiler de içerebilir.

Çeviri modeli `Bilge-gemma3-27b-translate`, Gemma 3 27B tabanından Türkçe verisiyle sürekli ön eğitimle geliştirilmiştir. Bu köken, başka BİLGE modellerine ait özellikleri ona aktarmamızı sağlamaz. Bir modelin kartındaki gereksinim, lisans veya değerlendirme sonucunu diğer modele taşımadan önce ilgili kaydı ayrı inceleyin.

## Başarıyı görev üzerinden değerlendirin

Bir öğrenme denemesinde önce girdiyi, beklenen sonucu ve hata sayacağınız durumu yazın. Arama için ilgili belgenin bulunmasını, çeviri için anlamın korunmasını, bir temel model uyarlamasında ise hedef görevin gerektirdiği davranışı ayrı değerlendirin. Küçük bir örnek grubundan bütün Türkçe kullanımlara ilişkin başarı sonucu çıkarmayın. Hata örnekleri de öğrenme çıktısıdır; bunları kişisel bilgi içermeden kaydedin.

BİLGE dosyalarına erişim gated olduğundan lisansı kendi Hugging Face hesabınızla kabul etmeniz gerekir. Açık erişim beklentisini, sınırsız kullanım izniyle karıştırmayın. Kamuya açık ürünlerde “Built with Bilge — https://bilge.gov.tr/license” atfı zorunludur; “Bilge” ürün markası yapılamaz, doğru nominatif kullanım serbesttir. Bu metin hukuki tavsiye değildir. Uygulama fikriniz belge aramaksa [RAG açıklaması](/tr/learn/rag-nedir) ile devam edebilirsiniz.

## Kaynaklar

- [https://bilge.gov.tr/faq/](https://bilge.gov.tr/faq/)
- [https://huggingface.co/BILGEM-AI/Bilge-9B-base](https://huggingface.co/BILGEM-AI/Bilge-9B-base)
- [https://huggingface.co/BILGEM-AI/Bilge-embedding-1B](https://huggingface.co/BILGEM-AI/Bilge-embedding-1B)
