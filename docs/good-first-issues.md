# Good first issues (taslaklar / drafts)

Bakımcılar için hazır issue taslakları: her biri GitHub'a olduğu gibi yapıştırılıp açılabilir. Etiketler `.github/labels.yml` ile uyumludur. Taslaklar repo içeriğine dayanır; sayılar (ör. 100 taslak kayıt) yazıldığı tarihte (2026-12-12) geçerlidir, açmadan önce kontrol edin.

Maintainer-ready issue drafts, written to be pasted into GitHub as they are. Labels match `.github/labels.yml`. Counts (e.g. 100 draft records) were true on 2026-12-12; re-check before opening.

Genel kurallar / Ground rules for every issue:

- Katkılar CC BY 4.0 (metin/veri) veya MIT (kod) ile yayımlanır. / Contributions are published under CC BY 4.0 (text/data) or MIT (code).
- Model skoru uydurulmaz; yalnızca gerçek çalıştırma çıktısı yazılır. / Never invent model scores.
- Bir LLM ile yazılan kayıt “insan onaylı” sayılmaz. / LLM-written records do not count as human-reviewed.

---

## 1. Anlam veri setinde 20 taslak kaydı insan olarak gözden geçir

**Etiketler:** `good-first-issue`, `dataset-contribution`, `help-wanted`

**Bağlam:** `data/meaning/meaning.jsonl` içindeki 100 kaydın tamamı `status: "draft"`; bir dil modeliyle taslaklanmış, hiçbiri insan onaylı değil. Anadili Türkçe olan biri her kaydı okuyup onaylayabilir veya itiraz edebilir.

**Yapılacaklar:**
- [ ] `python scripts/review_meaning.py --reviewer "Ad Soyad" --category idiom --limit 20` komutunu çalıştır (çakışmayı önlemek için başlamadan önce issue'ya hangi kategoriyi aldığını yaz).
- [ ] Her kayıt için anchor, seçenekler, doğru cevap ve açıklamayı oku; `a` (onayla), `d` (itiraz) veya `s` (atla) seç.
- [ ] İtiraz ettiğin kayıtlar için gerekçeyi issue yorumuna yaz.
- [ ] `python scripts/validate_data.py` çalıştır, değişikliği PR olarak gönder.

**Kabul ölçütü:**
- En az 20 kayıt işlenmiş; onaylananlar adınla `reviewers` alanında.
- `validate_data.py` ve `pytest` geçiyor.
- Emin olmadığın kayıt onaylanmamış, atlanmış.

**İlgili dosyalar:** `scripts/review_meaning.py`, `data/meaning/meaning.jsonl`, `data/meaning/DATASET_CARD.md`, `data/schemas/meaning-record.schema.json`

---

## 2. Yeni deyim kayıtları ekle (10 kayıt)

**Etiketler:** `good-first-issue`, `dataset-contribution`

**Bağlam:** `idiom` kategorisinde şu an yalnızca 10 kayıt var. Deyimler, modellerin gerçek ve mecaz anlamı ayırt etme becerisini ölçmek için en değerli kategorilerden biri.

**Yapılacaklar:**
- [ ] “Deyim veya kültürel ifade” formuyla veya doğrudan PR ile 10 yeni deyim öner (kendi cümlelerinle anlam ve örnek).
- [ ] Mevcut kayıtlarla çakışmadığını `meaning.jsonl` içinde ara.
- [ ] PR ile eklerken `meaning-record.schema.json` biçimine uy; `status` `draft` kalsın, kaydı kendin onaylama.

**Kabul ölçütü:**
- 10 yeni kayıt; her birinde 4 seçenek, tek doğru cevap, TR (mümkünse EN) açıklama.
- Sözlüklerden kopyalama yok; kaynak “özgün” veya “kamu malı”.
- `python scripts/validate_data.py` geçiyor.

**İlgili dosyalar:** `data/meaning/meaning.jsonl`, `data/schemas/meaning-record.schema.json`, `.github/ISSUE_TEMPLATE/idiom.yml`

---

## 3. Bir eğitimi kodunu çalıştırarak doğrula (`tested: true`)

**Etiketler:** `good-first-issue`, `documentation`, `model-integration`

**Bağlam:** `content/tr/learn/` altındaki 13 sayfanın tamamı `tested: false`. Kodlu bir eğitimi gerçekten çalıştırıp doğrulayan kişi bunu `true` yapabilir. Model dosyaları gated olduğu için Hugging Face lisansını kabul etmiş olmak gerekir.

**Yapılacaklar:**
- [ ] Bir sayfa seç, yorumda belirt (ör. `python-ile-bilge-embedding.md`).
- [ ] Koddaki komutları temiz bir ortamda sırayla çalıştır; sürümleri not al.
- [ ] Hata veya eskimiş adım varsa metni düzelt.
- [ ] Hepsi çalıştıysa TR ve EN sayfada `tested: true` ve `updated` tarihini güncelle; PR açıklamasına ortam bilgisini yaz.

**Kabul ölçütü:**
- Çalıştırdığın ortam (cihaz, OS, Python, kütüphane sürümleri) PR'da var.
- Çalıştıramadığın bir şey için `tested: true` yazılmamış.
- TR ve EN sayfa tutarlı; `npm run test` geçiyor.

**İlgili dosyalar:** `content/tr/learn/python-ile-bilge-embedding.md`, `content/en/learn/python-ile-bilge-embedding.md`, `content/tr/learn/bilge-nasil-indirilir.md`

---

## 4. Donanım sonucu ekle: Apple Silicon, CPU veya CUDA

**Etiketler:** `help-wanted`, `model-integration`, `research`

**Bağlam:** `docs/hardware-results.md` tablosunda ölçülmüş tek satır yok; M1 Max satırı “not run”, CUDA ve CPU satırları boş. Yalnızca gerçekten ölçülmüş sonuçlar kabul edilir.

**Yapılacaklar:**
- [ ] Hugging Face'te model lisansını kabul et, `hf auth login` ile giriş yap (token koda yazılmaz).
- [ ] `python scripts/generate_embeddings.py all --device <cihaz> --dtype <dtype>` çalıştır.
- [ ] Süreyi `/usr/bin/time -l` (macOS) veya `/usr/bin/time -v` (Linux) ile ölç.
- [ ] Çıktıdaki `run` bloğundan tarih, cihaz, sürümler, yükleme süresi ve bellek bilgisini tabloya yeni satır olarak ekle.

**Kabul ölçütü:**
- Satırda tarih, cihaz, OS, Python, torch/transformers/sentence-transformers sürümleri, model revision, dtype ve süre var.
- Rakamlar gerçek çalıştırma çıktısından; elle uydurulmamış.
- Çalıştıramadıysan “not run” ve nedeni yazılı.

**İlgili dosyalar:** `docs/hardware-results.md`, `scripts/generate_embeddings.py`, `examples/similarity/README.md`

---

## 5. Tokenizer Lab'e yeni örnek cümleler ekle

**Etiketler:** `good-first-issue`, `dataset-contribution`

**Bağlam:** `data/lab/tokenizer-inputs.json` şu an 8 cümle içeriyor (uzun sondan eklemeli kelime, günlük konuşma, deyim vb.). Yeni cümleler Türkçenin farklı yönlerini gösterir.

**Yapılacaklar:**
- [ ] 6–10 yeni cümle öner: ör. ünlü uyumu, ek zinciri, yabancı kökenli sözcük, kısaltma, emoji/rakam karışımı, hatalı yazım.
- [ ] Her cümleyi kendin yaz (lisanslı kaynaktan kopyalama yok); kişisel veri içermesin.
- [ ] `data/lab/tokenizer-inputs.json` dosyasına ekle, JSON'un geçerli olduğunu doğrula.
- [ ] Gerekirse Lab sayfasının hâlâ düzgün göründüğünü yerelde kontrol et.

**Kabul ölçütü:**
- En az 6 yeni cümle, tekrar yok, her biri en çok ~200 karakter.
- `npm run test` ve `python scripts/validate_data.py` geçiyor.
- Hiçbir cümle gerçek kişi veya özel yazışma içermiyor.

**İlgili dosyalar:** `data/lab/tokenizer-inputs.json`, `web/src/app/[lang]/lab/tokenizer/page.tsx`, `web/tests/data.test.ts`

---

## 6. Klavye navigasyonu denetimi

**Etiketler:** `good-first-issue`, `accessibility`

**Bağlam:** Sitede “içeriğe atla” bağlantısı ve `:focus-visible` çerçevesi var (`web/src/app/globals.css`). Tüm sayfaların yalnızca klavyeyle kullanılabildiği sistemli olarak denetlenmedi.

**Yapılacaklar:**
- [ ] Fare kullanmadan (Tab, Shift+Tab, Enter, Space, Esc) şu sayfaları gez: ana sayfa, Öğren, Laboratuvar (4 alt sayfa), Veri setleri, Vitrin, Katkı, Hakkında.
- [ ] Her sayfa için: odak sırası mantıklı mı, odak her zaman görünüyor mu, klavye tuzağı var mı, TR/EN geçişi ve menü çalışıyor mu — not et.
- [ ] Bulguları (sayfa, adım, beklenen/gözlenen) issue yorumuna tablo olarak yaz.
- [ ] İstersen küçük düzeltmeleri ayrı PR'larla gönder.

**Kabul ölçütü:**
- Tüm sayfalar için sonuç tablosu yazıldı.
- Her sorun için ayrı, tekrarlanabilir adımlı issue açıldı (`accessibility` etiketi).
- Düzeltme PR'ı varsa klavye ve mobil kontrol edildiği PR'da belirtilmiş.

**İlgili dosyalar:** `web/src/components/chrome.tsx`, `web/src/components/ui.tsx`, `web/src/app/globals.css`, `web/src/app/[lang]/layout.tsx`

---

## 7. Renk kontrastı denetimi (açık ve koyu tema)

**Etiketler:** `good-first-issue`, `accessibility`

**Bağlam:** `globals.css` hem açık hem koyu tema renk değişkenleri tanımlıyor. WCAG 2.2 AA metin kontrastı (normal metin 4.5:1, büyük metin ve arayüz bileşenleri 3:1) ölçülmedi.

**Yapılacaklar:**
- [ ] `globals.css` içindeki renk değişkenlerinin (metin, ikincil metin, bağlantı, odak, kenarlık, vurgu) arka plan üzerindeki oranlarını bir kontrast aracıyla ölç.
- [ ] Her iki temada sonuçları tablo yap.
- [ ] AA'yı geçmeyen çiftleri listele ve önerilen yeni değerleri yaz.

**Kabul ölçütü:**
- Her renk çifti için ölçülen oran ve geçti/kaldı bilgisi var; kullanılan araç belirtilmiş.
- Kalan çiftler için ayrı issue veya PR var.
- Tasarım kimliği bozulmadan düzeltmeler önerilmiş.

**İlgili dosyalar:** `web/src/app/globals.css`, `web/src/components/ui.tsx`, `web/src/components/cards.tsx`

---

## 8. İngilizce çeviriyi iyileştir

**Etiketler:** `good-first-issue`, `translation`

**Bağlam:** Site metinleri `web/src/i18n/dictionaries.ts` içinde, eğitimler `content/en/` altında. Çevirinin bir kısmı Türkçeden makine yardımıyla hazırlandı; doğal İngilizce için insan gözü gerekiyor.

**Yapılacaklar:**
- [ ] Bir sayfa seç (ör. `content/en/pages/about.md` veya bir `content/en/learn/` sayfası), yorumda belirt.
- [ ] TR metinle karşılaştırıp anlam kaymaları, kulağa yabancı gelen ifadeler ve terim tutarsızlıklarını düzelt (ör. embedding, tokenizer terimleri aynı yazılsın).
- [ ] TR metni anlam değişecekse de güncelle veya bunu PR'da belirt.

**Kabul ölçütü:**
- Seçilen sayfa baştan sona okunmuş, değişiklikler PR'da gerekçeli.
- TR ve EN sayfaların anlamı eşleşiyor; “bağımsız proje, resmî TÜBİTAK ürünü değil” bildirimi korunmuş.
- `npm run lint`, `typecheck`, `test`, `build` geçiyor.

**İlgili dosyalar:** `web/src/i18n/dictionaries.ts`, `content/en/`, `content/tr/`

---

## 9. Datasets kataloğuna doğrulanmış Türkçe veri seti ekle

**Etiketler:** `dataset-contribution`, `help-wanted`

**Bağlam:** `data/datasets/datasets.json` şu an 12 veri seti listeliyor. Katalog yalnızca lisansı ve sahibi doğrulanmış kayıtları içerir.

**Yapılacaklar:**
- [ ] Hugging Face veya GitHub'da açık lisanslı bir Türkçe veri seti bul.
- [ ] Lisansı veri seti kartından/deposundan doğrula (belirsizse ekleme).
- [ ] `dataset-catalog.schema.json` biçimine uyan bir kayıt (TR ve EN açıklama dahil) ekle.
- [ ] Açıklamaya yalnızca doğrulayabildiğin bilgiyi yaz (boyut, dil, kategori).

**Kabul ölçütü:**
- Kayıtta `source` bağlantısı çalışıyor, lisans ve sahip doğru.
- `python scripts/validate_data.py` ve `npm run test` geçiyor.
- PR'da lisansı nereden doğruladığın bağlantı olarak yazılı.

**İlgili dosyalar:** `data/datasets/datasets.json`, `data/schemas/dataset-catalog.schema.json`, `web/src/app/[lang]/datasets/page.tsx`

---

## 10. Link denetimi hatalarını düzelt

**Etiketler:** `good-first-issue`, `documentation`, `bug`

**Bağlam:** Yerel bağlantı denetimi (Lychee) `content/`, `docs/`, kök ve `examples/` altındaki Markdown dosyalarını tarar ve hata durumunda başarısız olur. Kırık, taşınmış veya yönlendirmeli bağlantılar düzeltilmeli.

**Yapılacaklar:**
- [ ] `bash scripts/check-local.sh --online` çıktısındaki hatalı bağlantıları listele.
- [ ] Her biri için güncel adresi bul; yoksa bağlantıyı kaldır veya arşiv bağlantısı kullan.
- [ ] TR ve EN sayfalardaki aynı bağlantıları birlikte düzelt.
- [ ] Gerçekten erişilemeyen ama doğru olan adresler için `--exclude` kuralı gerekip gerekmediğini yorumda tartış.

**Kabul ölçütü:**
- Yerel bağlantı denetimi başarılı.
- Düzeltilen her bağlantı PR'da eski → yeni olarak listelenmiş.
- Hiçbir bağlantı doğrulanmadan uydurulmamış.

**İlgili dosyalar:** `scripts/check-local.sh`, `content/`, `docs/`, `README.md`, `examples/*/README.md`

---

## 11. Arama korpusunda olgusal doğruluk kontrolü

**Etiketler:** `good-first-issue`, `dataset-contribution`, `research`

**Bağlam:** `data/search/corpus.jsonl` 40 kısa Türkçe belge içerir (uyku, tarih, hukuk vb.); özgün metin olarak yazıldı ve LLM yardımı olabilir. Arama değerlendirmesi bu metinlere dayandığı için yanlış bir olgu hem kullanıcıyı yanıltır hem ölçümü bozar.

**Yapılacaklar:**
- [ ] 10 belge seç (yorumda hangilerini aldığını yaz), her olguyu güvenilir bir kaynakla (ansiklopedi, kurum sitesi) doğrula.
- [ ] Yanlış veya eskimiş bilgi varsa düzeltme öner; kaynağı yaz.
- [ ] Sağlık ve hukuk belgelerinde tıbbi/hukuki tavsiye gibi okunan ifadeleri işaretle.

**Kabul ölçütü:**
- Her kontrol edilen belge için “doğru / düzeltildi / emin değilim” sonucu ve kaynak bağlantısı var.
- Düzeltme yapılan belgenin anlamı, `queries.json` içindeki `relevant` eşleşmelerini bozmuyor.
- `python scripts/validate_data.py` geçiyor.

**İlgili dosyalar:** `data/search/corpus.jsonl`, `data/search/queries.json`, `data/schemas/corpus-document.schema.json`

---

## 12. Arama sorgularının relevans etiketlerini insanla doğrula

**Etiketler:** `good-first-issue`, `research`, `dataset-contribution`

**Bağlam:** `data/search/queries.json` içinde 12 sorgu ve her birinin `relevant` belge kimliği var. `scripts/run_evaluations.py` recall@1, recall@3 ve MRR değerlerini bu etiketlere göre hesaplar; etiket yanlışsa skorlar anlamsızlaşır.

**Yapılacaklar:**
- [ ] Her sorgu için `relevant` belgeyi `corpus.jsonl` içinde oku; sorunun cevabını gerçekten içeriyor mu?
- [ ] Başka bir belge de cevap veriyorsa (birden fazla ilgili belge), bunu not et.
- [ ] Sorgunun tek anlamlı olup olmadığını, belge metnindeki sözcüklerle birebir örtüşüp örtüşmediğini (fazla kolay mı?) değerlendir.
- [ ] Sonuçları tablo olarak yorumla; değişiklik önerilerini PR'a dök.

**Kabul ölçütü:**
- 12 sorgunun tamamı için “etiket doğru / eksik / yanlış” kararı var.
- Önerilen değişiklikler gerekçeli; hiçbir skor elle yazılmamış veya tahmin edilmemiş.
- `python scripts/validate_data.py` ve `pytest` geçiyor.

**İlgili dosyalar:** `data/search/queries.json`, `data/search/corpus.jsonl`, `scripts/run_evaluations.py`, `docs/evaluation-methodology.md`

---

## 13. Örnek tariflerin birini kendi makinende çalıştır

**Etiketler:** `help-wanted`, `model-integration`, `documentation`

**Bağlam:** `examples/` altındaki dört örnek (similarity, semantic-search, clustering, rag-starter) `recipe.json` içinde `tested: false`. Her birinin birim testi (`test_lib.py`) var ama gerçek modelle çalıştırılmadı.

**Yapılacaklar:**
- [ ] Bir örnek seç, yorumda belirt.
- [ ] Örnek README'deki kurulum ve çalıştırma adımlarını izle; çalıştırmadan önce `trust_remote_code` uyarısındaki model kodunu oku.
- [ ] Çıktıyı ve ortamı (cihaz, dtype, sürümler) kaydet.
- [ ] Çalıştıysa `recipe.json` içinde `tested: true` yap; çalışmadıysa hatayı issue olarak aç.

**Kabul ölçütü:**
- Gerçek model çalıştırmasının çıktısı PR/issue'da var.
- Çalışmayan bir örnek `tested: true` yapılmamış.
- `pytest` (examples içinde) geçiyor.

**İlgili dosyalar:** `examples/similarity/`, `examples/semantic-search/`, `examples/clustering/`, `examples/rag-starter/`, `examples/pytest.ini`
