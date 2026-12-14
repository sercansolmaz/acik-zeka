# Metin benzerliği

İki metni Bilge-embedding-1B ile vektörleştirir ve kosinüs benzerliğini yazdırır. İki tarafta da `prompt_name="sts"` kullanılır (simetrik görev).

## Gereksinimler

- Python 3.10+
- `requirements.txt` içindeki paketler
- Gated model: lisansı Hugging Face'te kendiniz kabul edin ve `hf auth login` ile giriş yapın. Token koda yazılmaz.
- **Güvenlik:** model `trust_remote_code=True` ister; yani model deposundaki Python kodu çalışır. Çalıştırmadan önce `modeling_llama_bidirect.py` dosyasını, `main.py` içindeki sabit revision'da okuyun.

## Kurulum

```bash
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
```

## Çalıştırma

```bash
python main.py "Kedi koltukta uyuyor." "Bir kedi kanepede uyuyakaldı."
python main.py "metin A" "metin B" --dtype float32   # varsayılan: bfloat16
```

Cihaz otomatik seçilir (cuda > mps > cpu).

## Örnek çıktı biçimi

```
A: <metin A>
B: <metin B>
kosinüs benzerliği: <skor>
```

`<skor>` −1 ile 1 arasında bir kosinüs değeridir; yüzde ya da doğruluk değildir. Değerler yalnızca aynı model ve görev içinde karşılaştırılır.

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

Computes the cosine similarity of two texts with Bilge-embedding-1B, using `prompt_name="sts"` on both sides. Install `requirements.txt`, accept the model license on Hugging Face, run `python main.py "text A" "text B"`. The model needs `trust_remote_code=True`; review the remote code at the pinned revision first. Unit tests run without the model; end-to-end runs with the model are not yet verified. Code: MIT; model: bilge-community-1.0 (attribution for products using the model: Built with Bilge — https://bilge.gov.tr/license).
