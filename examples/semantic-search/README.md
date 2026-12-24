# Anlamsal arama

Küçük bir Türkçe belge listesinde (ya da yerel bir klasördeki `.txt`/`.md` dosyalarında) sorguya en yakın k parçayı bulur. Sorgu `encode_query`, belgeler `encode_document` ile vektörleştirilir. Belgeler yaklaşık 1500 karakterlik parçalara bölünür.

## Gereksinimler

- Python 3.10+
- `requirements.txt` içindeki paketler
- Gated model: lisansı Hugging Face'te kendiniz kabul edin ve `hf auth login` ile giriş yapın. Token koda yazılmaz.
- **Güvenlik:** model `trust_remote_code=True` ister; model deposundaki Python kodu çalışır. Çalıştırmadan önce `modeling_llama_bidirect.py` dosyasını, `main.py` içindeki sabit revision'da okuyun.

## Kurulum

```bash
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
```

## Çalıştırma

```bash
python main.py "Selimiye Camii'ni kim tasarladı?"          # yerleşik örnek belgeler
python main.py "uyku düzeni" --dir ./notlarim -k 5          # yerel .txt/.md klasörü
python main.py "..." --dtype float32                        # varsayılan: bfloat16
```

## Örnek çıktı biçimi

```
1. [<kaynak>] kosinüs: <skor>
   <parçanın ilk ~160 karakteri>
2. [<kaynak>] kosinüs: <skor>
   ...
```

`<skor>` kosinüs benzerliğidir (−1 ile 1); yüzde ya da doğruluk değildir.

## Test durumu

Birim testleri modelsiz çalışır. Model ile uçtan uca çalıştırma henüz doğrulanmadı.

```bash
pytest test_lib.py -q
```

## Lisans

Bu örnek kodu MIT lisanslıdır (depo kökündeki LICENSE). Model lisansı ayrıdır: bilge-community-1.0. Modeli kullanan bir ürün yayımlarken gereken atıf örneği: Built with Bilge — https://bilge.gov.tr/license

## Kaynak

Model kartı: https://huggingface.co/BILGEM-AI/Bilge-embedding-1B

---

## English summary

Semantic search over a small Turkish document list or a local folder of `.txt`/`.md` files (`--dir`, split into ~1500-character chunks). Queries use `encode_query`, documents use `encode_document`; the top-k results are printed with their cosine scores. The model needs `trust_remote_code=True`; review the remote code at the pinned revision first. Unit tests run without the model; end-to-end runs with the model are not yet verified. Code: MIT; model: bilge-community-1.0 (attribution for products using the model: Built with Bilge — https://bilge.gov.tr/license).
