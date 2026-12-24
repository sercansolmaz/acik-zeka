# Metin kümeleme

Metinleri `prompt_name="clustering"` ile vektörleştirir ve scikit-learn KMeans ile `k` kümeye ayırır.

## Gereksinimler

- Python 3.10+
- `requirements.txt` içindeki paketler (scikit-learn dahil)
- Gated model: lisansı Hugging Face'te kendiniz kabul edin ve `hf auth login` ile giriş yapın. Token koda yazılmaz.
- **Güvenlik:** model `trust_remote_code=True` ister; model deposundaki Python kodu çalışır. Çalıştırmadan önce `modeling_llama_bidirect.py` dosyasını, `main.py` içindeki sabit revision'da okuyun.

## Kurulum

```bash
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
```

## Çalıştırma

```bash
python main.py -k 3                          # yerleşik örnek metinler
python main.py --file metinler.txt -k 4      # satır başına bir metin
python main.py -k 3 --dtype float32          # varsayılan: bfloat16
```

`k`, 2 ile metin sayısı arasında olmalıdır.

## Örnek çıktı biçimi

```
Küme <no> (<n> metin)
  - <metin>
  - <metin>
Küme <no> (<n> metin)
  - ...
```

Küme numaraları KMeans'in iç etiketleridir; anlamı ya da sırası yoktur. Sonuç `k` seçimine bağlıdır.

## Test durumu

Birim testleri modelsiz çalışır (KMeans testi scikit-learn kurulu değilse atlanır). Model ile uçtan uca çalıştırma henüz doğrulanmadı.

```bash
pytest test_lib.py -q
```

## Lisans

Bu örnek kodu MIT lisanslıdır (depo kökündeki LICENSE). Model lisansı ayrıdır: bilge-community-1.0. Modeli kullanan bir ürün yayımlarken gereken atıf örneği: Built with Bilge — https://bilge.gov.tr/license

## Kaynak

Model kartı: https://huggingface.co/BILGEM-AI/Bilge-embedding-1B

---

## English summary

Embeds texts with `prompt_name="clustering"` and groups them with scikit-learn KMeans (`-k`, 2 ≤ k ≤ number of texts). Input: built-in samples or a file with one text per line (`--file`). The model needs `trust_remote_code=True`; review the remote code at the pinned revision first. Unit tests run without the model; end-to-end runs with the model are not yet verified. Code: MIT; model: bilge-community-1.0 (attribution for products using the model: Built with Bilge — https://bilge.gov.tr/license).
