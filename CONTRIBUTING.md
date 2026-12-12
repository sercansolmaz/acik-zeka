# Katkı rehberi · Contributing

Teşekkürler! / Thank you!

## En kolay yol: formlar (GitHub hesabı yeterli)

Sitedeki **Katkıda bulun** sayfası veya GitHub'da *New issue* üzerinden:

| Ne | Form |
|---|---|
| Yeni uygulama (Vitrin) | `new-project.yml` |
| Türkçe test sorusu | `meaning-question.yml` |
| Deyim / kültürel ifade | `idiom.yml` |
| Model hatası | `model-error.yml` |
| Eğitim önerisi | `tutorial.yml` |
| Kod örneği | `code-example.yml` |
| Veri seti önerisi | `dataset.yml` |
| Doküman düzeltme | `docs-fix.yml` |
| Çeviri | `translation.yml` |

Katkılar yayımlanmadan önce gözden geçirilir. Gönderdiğin metin/veri **CC BY 4.0**, kod **MIT** ile yayımlanır. Kişisel bilgi, özel yazışma, başkasına ait lisanssız içerik gönderme. Yapay zekâ ile ürettiğin içeriği belirt: bu tür kayıtlar bir insan incelemeden "insan onaylı" sayılmaz.

## Pull request

1. Fork → dal aç → değişiklik.
2. Kontroller:
   ```bash
   cd web && npm run lint && npm run typecheck && npm test && npm run build
   cd .. && .venv/bin/python scripts/validate_data.py && .venv/bin/python -m pytest
   ```
3. UI değiştiyse: klavye ile gezin, mobil genişlikte bak, TR ve EN metinleri birlikte güncelle (`web/src/i18n/dictionaries.ts`).
4. Şemayı değiştirdiysen `cd web && npm run schemas` ve oluşan `data/schemas` dosyalarını da commit et.

## Kurallar

- **Skor uydurma yok.** `data/evaluations/` altına yalnızca `scripts/generate_embeddings.py` çıktısı girer.
- **Kaynaksız bilgi yok.** Model/veri seti bilgisi için kaynak URL ve `lastVerified` tarihi ekle.
- **İnsan onayı:** bir kaydı `human-reviewed` yapmak için kendi adınla `scripts/review_meaning.py` kullan.
- Eğitim yazıları gerçek bir soruya yanıt vermeli (`question` alanı), kaynak listelemeli ve kod çalıştırılmadıysa `tested: false` kalmalı.
- "Bilge" adını proje/ürün adı olarak kullanma; TÜBİTAK adına konuşuyormuş gibi yazma.

## Veri seti kaydı ekleme (elle)

`data/meaning/meaning.jsonl` dosyasına bir satır ekle; alanlar `data/schemas/meaning-record.schema.json`'da. Yeni kayıtlar `status: "draft"` veya `"pending-review"` ile başlar.

## Davranış

[CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) geçerlidir. Güvenlik sorunları: [SECURITY.md](SECURITY.md).
