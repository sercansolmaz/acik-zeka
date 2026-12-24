# RAG başlangıç şablonu (getirme katmanı)

RAG için yalnızca **getirme** kısmını içerir: belgeleri parçala → embed et → soruya en yakın k parçayı bul → bir LLM'e verilecek prompt'u oluştur ve **yazdır**.

> BİLGE'nin talimat (instruct) modeli henüz yayımlanmadı; üretim adımını kendi seçtiğiniz modelle bağlayın. Bu örnekte metin üretme ya da LLM çağrısı yoktur; çıktıdaki prompt'u istediğiniz modele kendiniz verirsiniz.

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
python main.py "Selimiye Camii nerede?"                 # yerleşik örnek belgeler
python main.py "..." --dir ./belgeler -k 4               # yerel .txt/.md klasörü
python main.py "..." --dtype float32                     # varsayılan: bfloat16
```

Belgeler yaklaşık 1500 karakterlik parçalara bölünür.

## Örnek çıktı biçimi

```
Aşağıdaki bağlamı kullanarak soruyu yanıtla. ...

Bağlam:
[1] (kaynak: <dosya>)
<parça metni>

[2] (kaynak: <dosya>)
<parça metni>

Soru: <soru>
Yanıt:
```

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

Retrieval layer template for RAG: chunk documents (~1500 characters), embed them, find the k nearest chunks to a question, then build and print a prompt for an LLM. There is no generation step: BİLGE's instruct model is not yet released, so connect the generation step to a model of your choice. The embedding model needs `trust_remote_code=True`; review the remote code at the pinned revision first. Unit tests run without the model; end-to-end runs with the model are not yet verified. Code: MIT; model: bilge-community-1.0 (attribution for products using the model: Built with Bilge — https://bilge.gov.tr/license).
