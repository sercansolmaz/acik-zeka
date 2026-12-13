# Açık Zekâ · Taşınabilir Türkçe sürüm


## Kullanım

Paket içindeki index.html dosyasını güncel bir tarayıcıda aç. Rehberler ve deneyler çevrimdışı çalışır. Harici kaynakları açmak için bağlantı gerekir. Burada kullanıcı hesabı, izleme kodu veya API çağrısı yoktur. Harici bağlantılar kendi sitelerini açar.

## Yeniden üretme

Node.js 24 veya üzeriyle proje kökünden çalıştır.

```sh
cd web
npm ci --no-audit --no-fund
npm run portable
```

web/out/index.html tek başına yeterlidir. Bu dosya statik bir sitenin kökünde sunulabilir. GitHub Pages alt dizinleriyle uyumlu olması için sayfa içi bağlantılar # kullanır. Mevcut çift dilli Next.js sitesi ayrı bir derlemedir. Docker ve Node sunucusu tek dosya için gerekmez.

## Kapsam

- 10 kategoride 100 taslak soru. Her turdan sonra yeni tur seçilebilir. PNG kartındaki sayı, ziyaretçinin yanıtlarının taslak anahtarla eşleşme sayısıdır.
- Kelime ağı, 40 belge, 100 soru grubu ve Türkçe rehber paragraflarından sözcükleri çıkarır. Birlikte geçme sayısını gösterir. Çizim konumları anlam mesafesi ölçmez.
- Arama, 40 belgedeki benzersiz ortak sözcükleri sayar. 20 hazır sorgunun insan incelemesi bekleyen referansları ayrıca gösterilir. Son sekiz sorgu bu sürümde eklendi.
- 50 örnek ve serbest metinle sözcük, noktalama ve karakter ayırma yapılabilir.
- Altı alanda 30 proje fikri, 13 rehber, dört kod tarifi ve BF16 bellek karşılaştırması bulunur.
- Taşınabilir sürüm model dosyalarını veya değerlendirme sonuçlarını okumaz. BİLGE karşılaştırması, vektör haritası ve gerçek tokenizer çıktıları ileride ayrıca entegre edilmelidir. Lisans kabulü ve özel Python kodunun insan incelemesi hesap sahibindedir.

Bu sürümdeki hazır deneyler ve içerik Açık Zekâ projesine aittir. Yazılım MIT, projeye ait veri ve rehberler CC BY 4.0. Modeller kendi lisanslarına tabidir. Bkz. docs/licensing.md.

## Topluluk ve hareket

Topluluk ekranı (#topluluk) doğrudan bu sürümün veri setini kullanır. Kareler yerel soru kayıtlarıdır. GitHub etkinliği veya katkıcı sayısı gösterilmez. Her soru numarası için düzeltme bağlantısı GitHub'da bir taslak açar. Başlık ve metin yalnızca herkese açık veri setinden gelir. Kullanıcının test cevabı paylaşılmaz. Öneriyi yayımlamak için ziyaretçinin GitHub'da ayrıca göndermesi gerekir. Kabul edilen değişiklikleri siteye taşımak için veriler güncellendikten sonra yeniden derleyin.

“Kim kimi kovaladı?” deneyinde “Kovalayanı değiştir” düğmesi belirtme hâli ekini diğer sözcüğe aktarır. “Sırayı değiştir” düğmesi özne ile nesnenin yerlerini değiştirir ve kovalayan aynı kalır. Bu iki kontrol dört cümle üretir. Üstteki ay ve güneş simgeleri sayfanın temasını değiştirir. Tema bu sekmede gezinirken korunur. Cümle ve açıklama önceden yazılmıştır. Bu deney model çalıştırmaz. İşletim sisteminde azaltılmış hareket seçildiğinde hayvanların konumları animasyonsuz değişir.

## Kaynaklar ve kapsam

Katalog ve açıklamalar 12 Aralık tarihli araştırma kaydına dayanır. Ana sayfa ve #modeller bölümünde örnek kullanımlar ayrı ayrı açılır. #hakkinda sayfası proje sorumluluğunu, veri hazırlama yöntemini, test durumunu ve dış kaynakları açıklar. Bu derleme yeni model sonucu içermez.



## Türkçe Anlam Laboratuvarı

Laboratuvardaki #yuz bağlantısında yer alan “yüz” örneği önceden yazılmış üç kullanımı gösterir. Çizimler, klavyeyle seçilebilen anlam düğmeleri ve sonraki anlam oku aynı örnekleri açar. İkinci deney #kovala bağlantısından veya Deneyler menüsünden açılır. Hiçbir örnek model çıktısı değildir.


## Ana sayfa

13 Aralık 2026 düzenlemesinde giriş bölümü BİLGE’nin tanımını ve üç kullanım alanını gösterir. Uygulama örnekleri açıklama amaçlıdır ve model çıkarımı içermez. Her satır ilgili rehbere ve resmî model kartına bağlanır. Boğaz çizimi dekoratiftir. Girişin altındaki bağımsızlık açıklaması #hakkinda sayfasına yönlendirir.

## Ana sayfadaki örnekler

`#examples` bağlantısı üç etkileşimli örneğe gider. Kaynakları web/portable/examples.js ve examples.css dosyalarındadır. Derleme bunları tek HTML dosyasına ekler.

- Arşiv aramasında sorgunun birebir eşleşen her farklı kelimesine iki, küçük sözlükten gelen her farklı kelimeye bir ağırlık verilir. Birkaç yaygın sözcük dışarıda tutulur. Eşitlikte belge sırası korunur. Sözlüğün kapatılması birebir kelime aramasına döner.
- Çeviri bölümündeki dört kelimenin her biri için iki Türkçe cümle ve önceden yazılmış İngilizce karşılıkları vardır.
- Alana uyarlama örneği, bir sözcüğün ardından gelenleri aynı cümle içinde sayar. Kullanıcının düzenlediği metin yalnızca açık sayfada tutulur. Eşit sıklıkta tek bir yanıt seçilmez.

Bu örnekler BİLGE modelini çalıştırmaz. Gerçek model ölçümü olarak kullanılmamalıdır.

### Hareketli cümleler

Ana sayfadaki “1.000 hareketli cümle” bağlantısı galeriyi açar. `data/lab/scenes.json` dosyasında 25 konuda 999 örnek bulunur. Açılıştaki kedi ve köpek sahnesiyle toplam 1.000 örnek vardır. Yeni 899 örnek, 15 konuda farklı kişi çiftleriyle oluşturulmuştur. Bazı eylemler ve çizimler tekrar kullanılır. Her satırda konu, iki adın yalın biçimi, ekten önceki gövdesi ve eki, yüklem grubu ve hâl kodu yer alır. Kodlar belirtme (a), yönelme (d) ve ayrılma (u) hâllerini gösterir. Dizi sırası sahne bağlantılarını ve çizim seçimini belirler. Örneğin `#kovala/41` Ece ile Arda’nın top sahnesidir.

Sözcük araması ve konu seçimi okların ve Rastgele düğmesinin kapsamını belirler. Bağlantı seçilen örneği açar. Rol ve sıra değişiklikleri kaydedilmez. Bu 1.000 örnek insan incelemesi bekleyen öğretici taslaklardır ve puanlanan soru havuzuna dahil değildir.

### Topluluktan hareketli cümle önerileri

Laboratuvardaki “Cümle önerin” bağlantısı ve Topluluk sayfası, `#oner` formunu açar. İki cümle ve varsa açıklama tarayıcıda düzenlenir. GitHub bağlantısına tıklandığında taslak URL üzerinden GitHub’a aktarılır. Adres tarayıcı geçmişinde kalabilir. Gönderim GitHub hesabıyla yapılır ve kayıt herkese açıktır. Kullanıcı metni yerel olarak da kopyalayabilir.

Depodaki Issues bölümünde `is:issue in:title "Hareketli cümle"` aramasıyla önerilere ulaşılır. Her iki yönde anlamı, ekleri, özgünlüğü ve kişisel bilgi içermediğini kontrol edin. Kabul edilen örneği `data/lab/scenes.json` dizisinin sonuna ekleyin. Mevcut sıra bağlantıları ve çizim seçimini belirlediğinden korunmalıdır. Yeni konular için çizimi kontrol edin. `web` dizininde `npm test`, `npm run lint` ve `npm run portable` çalıştırın. Rol ve sıra değişimlerini kontrol edip yayımlanan değişikliği ilgili GitHub kaydına bağlayın. Gönderimler otomatik yayımlanmaz ve model değerlendirmesine dahil edilmez.

### Cümle galerisi

`#galeri` farklı konulardan örnekleri sırayla gösterir. Her sayfada en fazla 24 çizim oluşturulur. Sayfa seçicisi doğrudan geçiş sağlar. Arama, konu ve hâl eki filtreleri birlikte çalışır. “Galeriye dön” aynı sekmede filtreleri, seçilen sahneyi ve kaydırma konumunu geri getirir. Arama metni bağlantıya eklenmez. Eski `#kovala/42` gibi sahne bağlantıları çalışmaya devam eder.

Kartın üzerine gelindiğinde veya Tab tuşuyla odaklanıldığında kısa bir önizleme oynar. Aynı anda yalnız bir kart canlanır. Dokunmatik ekranda tek dokunuş sahneyi açar. Sistemde hareket azaltma tercihi etkinse kartlar sabit kalır.

Dokunmatik ekranlarda galeri, görünür alanın ortasına en yakın satırı izler. Aynı satır 140 ms merkezde kaldığında ilk kart oynar. Satır merkezde kalmaya devam ederse diğer kartlar soldan sağa, 2,45 saniye arayla birer kez oynar. Satır değiştiğinde bekleyen oynatmalar iptal edilir. Hareket azaltma açıkken otomatik önizleme devre dışıdır.

Ana sayfada BİLGE tanımının yanında Türkçe Anlam Laboratuvarı'nın etkileşimli bir seçkisi bulunur. Açılıştaki kedi ve köpek örneğiyle birlikte 10 sahne, galeri ile aynı çizim ve dil bilgisi denetimlerini kullanır. “Başka örnek” bağlantısı sayfa adresini değiştirmeden sıradaki örneği yükler. Model çalıştırılmaz.
