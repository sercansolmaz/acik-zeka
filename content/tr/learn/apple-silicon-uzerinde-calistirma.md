---
title: "Apple Silicon üzerinde çalıştırma"
description: "MPS cihaz seçimini inceleyin; BİLGE için doğrulanmamış donanım ve topluluk dönüşümü iddialarından kaçının."
order: 11
level: "orta"
question: "BİLGE modelini Apple Silicon cihazımda çalıştırabilir miyim?"
updated: "2026-12-12"
tested: false
sources:
  - "https://huggingface.co/BILGEM-AI/Bilge-embedding-1B"
  - "https://huggingface.co/BILGEM-AI/Bilge-gemma3-27b-translate"
  - "https://bilge.gov.tr/faq/"
---

## Önce test durumunu okuyun

BİLGE modellerinin Apple Silicon üzerinde çalışması bu makalede doğrulanmış değildir. Bu cihazda henüz test edilmedi; sonuçlar `docs/hardware-results.md` dosyasında yayımlanacak. Araştırma kaydı, M1 Max 64 GB için embedding modelinin ilk deneme adayı olduğunu belirtir; bu beklenti çalışma garantisi değildir. Model açılması, bütün görevlerin doğru ve kararlı çalışması anlamına da gelmez.

Açık Zekâ bağımsız bir topluluk platformudur, TÜBİTAK'ın resmî ürünü değildir. Burada gelecekte yapılacak bir denemenin planı ile yapılmış bir ölçüm ayrı tutulur. Bu yazıda hız, bellek tüketimi, sıcaklık veya donanıma özgü başarı puanı verilmez. Başka bir makinenin sonucu da aynı cihaz adına otomatik olarak taşınamaz.

## Cihaz seçimi yalnızca bir başlangıçtır

Aşağıdaki örnek PyTorch üzerinden MPS kullanılabilirliğini sorgular. İstenen cihaz seçimi ifadesi MPS varsa onu, yoksa CPU'yu seçer. Bu kontrol, modelin o arka uçta bütün işlemleri desteklediğini veya yeterli belleğin bulunduğunu kanıtlamaz. Çıktıyı yalnızca seçilen cihaz etiketi olarak okuyun.

> Bu örnek resmî model kartındaki kullanıma göre yazıldı; bu sitede henüz çalıştırılarak doğrulanmadı.

```python
import torch

# Cihaz seçimi, henüz test edilmemiş ek bir yerel hazırlık adımıdır.
device = "mps" if torch.backends.mps.is_available() else "cpu"
print(device)
```

Model kartının resmî yükleme çağrısı [Python embedding rehberinde](/tr/learn/python-ile-bilge-embedding) gösterilir. Oradaki `model_kwargs={"dtype": torch.bfloat16}` seçimi karttaki biçimi korur; Apple Silicon uyumluluk iddiası değildir. Cihazı belirlemek, modelin otomatik olarak uygun dtype ile yerleştiği anlamına gelmez. Bu yazı doğrulanmamış bir cihaz aktarım tarifini kesin çözüm gibi sunmaz.

## Model seçimini ve erişimi ayrı kontrol edin

`Bilge-embedding-1B` metin üretmez; arama için temsil üretir. Araştırma kaydında resmî BF16 VRAM değerleri minimum 4 GB ve önerilen 8 GB olarak yer alır. Bu değerleri Apple Silicon için ölçülmüş birleşik bellek sonucu gibi okumayın. `Bilge-9B-base` için değerler 24 GB ve 48 GB, Gemma 3 27B tabanlı translate modeli için 80 GB ve 96 GB+ şeklindedir.

Translate modelinin M1 Max 64 GB üzerinde BF16 çalıştırılması araştırma kaydında beklenmez. Bu sınırı bir topluluk dönüşümünün çözdüğü de burada doğrulanmış değildir. `Bilge-1B-base` ve Instruct modeli `Bilge-gemma3-27B-it` yalnızca duyurulmuştur; yayımlanmamıştır. Deneme planını bu modeller zaten erişilebilir gibi kurmayın.

## Topluluk dönüşümlerini resmî sürüm saymayın

MLX ve GGUF topluluk dönüşümleri resmî değildir ve test edilmemiştir. Dosya biçiminden hareketle hız, doğruluk veya cihaz uyumluluğu garantisi çıkarmayın. Türevin sahibi, kaynak modeli, lisansı ve çalışma tarifi ayrıca değerlendirilmelidir. Dönüşümle elde edilen sonuçları resmî BF16 kart sonuçlarıyla eşdeğer saymayın.

Deneme yaptığınızda cihaz, işletim ortamı, model revision bilgisi, kütüphane sürümleri, dtype, prompt ve hata çıktısını kaydedin. Kişisel veriyi ve token'ı paylaşmayın. Lisansı kendi Hugging Face hesabınızla kabul edip `hf auth login` ile erişimi hazırlayın; `HF_TOKEN` ortam değişkeninde kalmalıdır. [İndirme rehberi](/tr/learn/bilge-nasil-indirilir) erişim ile çalıştırma arasındaki farkı anlatır.

Kamuya açık kullanımda “Built with Bilge — https://bilge.gov.tr/license” atfı zorunludur. “Bilge” ürün markası olamaz; nominatif kullanım serbesttir. Bu hukuki tavsiye değildir.

## Kaynaklar

- [https://huggingface.co/BILGEM-AI/Bilge-embedding-1B](https://huggingface.co/BILGEM-AI/Bilge-embedding-1B)
- [https://huggingface.co/BILGEM-AI/Bilge-gemma3-27b-translate](https://huggingface.co/BILGEM-AI/Bilge-gemma3-27b-translate)
- [https://bilge.gov.tr/faq/](https://bilge.gov.tr/faq/)
