---
title: "Katkı rehberi"
description: "Issue Forms ve PR akışıyla uygulama, test, eğitim ve çeviri katkısı yapın; lisans ve kişisel veri kurallarını izleyin."
order: 13
level: "başlangıç"
question: "Açık Zekâ topluluğuna nasıl katkı yapabilirim?"
updated: "2026-12-12"
tested: false
sources:
  - "https://github.com/sercansolmaz/acik-zeka/tree/main/data/meaning"
  - "https://bilge.gov.tr/license"
  - "https://huggingface.co/BILGEM-AI"
---

## Katkının amacını kısa anlatın

Açık Zekâ, TÜBİTAK BİLGEM'in BİLGE modelleri çevresinde gelişen bağımsız, açık kaynak topluluk platformudur; TÜBİTAK'ın resmî ürünü değildir. Katkınız kurum adına bir onay veya ortaklık bildirimi taşımaz. İlk adım, hangi sorunu çözdüğünüzü ve okurun ne kazanacağını kısa biçimde anlatmaktır. Büyük bir değişiklikten önce kapsamı görünür kılmak incelemeyi kolaylaştırır.

GitHub Issue Forms üzerinden katkı türünüzü seçin. Yeni uygulama, test sorusu, deyim, model hatası, eğitim, kod örneği, veri seti önerisi, doküman düzeltme ve çeviri katkıları bu akışa uygundur. Birden çok konu varsa her birinin beklenen sonucunu ayrı açıklayın. Yalnızca “çalışmıyor” demek yerine girdiyi, beklentiyi ve gözlemi birbirinden ayırın.

## Formu incelemeye elverişli doldurun

Yeni uygulama için amacı, kullandığınız modelin tam kimliğini, kaynak bağlantısını ve test durumunu belirtin. Topluluk türevini resmî model olarak sunmayın. Model hatasında mümkün olan en küçük, kişisel veri içermeyen örneği verin. Revision, kütüphane sürümleri, cihaz, dtype ve prompt bilgisi tekrar değerlendirme için yararlıdır; bunları biliyorsanız ekleyin, bilmiyorsanız tahmin etmeyin.

Test sorusu veya deyim önerisinde beklenen anlamı ve yanlış anlaşılabilecek noktayı açıklayın. Katalogdaki Open Turkish Meaning Dataset, taslak, inceleme bekliyor ve insan onaylı durumlarıyla tanımlanır. Öneri göndermek, içeriğin otomatik olarak insan onaylı olduğu anlamına gelmez. Örneklerin değerlendirme amacıyla kullanılabilmesi için anlaşılır gerekçe sunun.

Veri seti önerisinde kaynağı ve görünen lisansı belirtin. Katalogda bazı kayıtların lisans etiketi yoktur; etiketsiz veriyi sınırsız kullanım izni varmış gibi önermeyin. Model ve veri lisanslarının ayrımı için [lisans rehberini](/tr/learn/model-lisanslari) okuyun. Belgeler veya örnek çıktılar içindeki kişisel bilgileri de paylaşmadan önce ayıklayın.

## Değişikliği PR ile sunun

Dosya değişikliği gerekiyorsa ilgili Issue'ya bağlanan, dar kapsamlı bir pull request hazırlayın. Önce mevcut içeriği okuyun, sonra yalnızca katkıyla ilgili bölümü değiştirin. Açıklamada sorunu, yapılan değişikliği ve doğrulama yöntemini belirtin. İnceleme geri bildirimini aynı PR içinde ele alın; ilgisiz biçim değişiklikleri eklemeyin. Birleşme kararı bakımcı incelemesinin parçasıdır.

Eğitim ve kod katkılarında çalıştırma durumunu açık yazın. Çalıştırmadığınız örneğe başarılı çıktı veya doğrulanmış etiketi eklemeyin. Resmî kart bilgisiyle kendi ölçümünüzü ayırın. Embedding örneği hazırlıyorsanız [Python rehberindeki](/tr/learn/python-ile-bilge-embedding) görev ayrımını koruyun; modelin metin ürettiğini söylemeyin. Çeviride ise Türkçe ve İngilizce iç bağlantıların doğru dilde kalmasını kontrol edin.

## Lisans onayını ve gizliliği tamamlayın

Katkınızın içerik için CC BY 4.0, kod için MIT koşullarıyla paylaşılmasına açıkça onay verin. Paylaşma hakkınız olmayan metin veya kod eklemeyin. Bu katkı lisansları, kullanılan modelin lisansını değiştirmez. BİLGE modellerinin gated lisansını her kullanıcı Hugging Face'te kendisi kabul etmelidir.

Kişisel veri, erişim token'ı veya özel belge eklemeyin. `HF_TOKEN` koda yazılmamalı, ortam değişkeninde tutulmalıdır. Kamuya açık model kullanımında “Built with Bilge — https://bilge.gov.tr/license” atfı zorunludur. “Bilge” ürün markası olamaz; nominatif kullanım serbesttir. Bu özet hukuki tavsiye değildir. Katkıdan önce [BİLGE genel görünümünü](/tr/learn/bilge-nedir) de kontrol edin.

## Kaynaklar

- [https://github.com/sercansolmaz/acik-zeka/tree/main/data/meaning](https://github.com/sercansolmaz/acik-zeka/tree/main/data/meaning)
- [https://bilge.gov.tr/license](https://bilge.gov.tr/license)
- [https://huggingface.co/BILGEM-AI](https://huggingface.co/BILGEM-AI)
