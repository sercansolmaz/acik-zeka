# Yerel kontroller / Local checks

GitHub’a gönderim ve çekme istekleri otomatik CI çalıştırmaz. Yerel denetim, seçilen commit’i geçici bir klasöre çıkarır. Kaydedilmemiş değişiklikleri veya model ağırlıklarını kullanmaz.

Use Bash, Git, Node.js 24+, Python 3.12, uv, Gitleaks 8.30+ and Lychee 0.24+. Install the two command-line tools on your PATH. On macOS you can use `brew install gitleaks lychee`. Run the following from the repository root.

```sh
(cd web && npm ci --no-audit --no-fund)
uv venv --python 3.12 .venv
uv pip install --python .venv/bin/python -r services/inference/requirements.txt scikit-learn
bash scripts/check-local.sh
```

- `bash scripts/check-local.sh` checks HEAD offline. It scans Git history and files for secrets, validates local Markdown links and data, runs Python and web tests, compares schemas and builds the web application. Refresh dependencies when their manifests change.
- `bash scripts/check-local.sh --online` also checks public links and runs npm audit for production dependencies. The link checker resolves BİLGE documentation on the official www host. It skips example.org, localhost and this repository’s GitHub URLs.
- `bash scripts/check-local.sh COMMIT` checks a specific trusted commit with the installed dependencies. Only run code from revisions you trust.

## Gönderim öncesi denetim

Standart Git kancalarını kullanan yeni bir klonda, mevcut bir kancanın üzerine yazmadan yerel denetimi etkinleştirmek için aşağıdaki komutları kullanın.

```sh
hook=$(git rev-parse --git-path hooks/pre-push)
test ! -e "$hook" && install -m 755 scripts/pre-push "$hook"
```

Kanca, gönderilecek her sürümü çevrimdışı denetler. Hata varsa gönderim durur. Bu ayar yalnızca kurulduğu klonda geçerlidir. GitHub arayüzünde yapılan değişiklikler ve diğer kişilerin gönderimleri bu bilgisayarda otomatik çalışmaz. Mevcut bir kanca veya özel hooksPath kullanıyorsanız denetimi kendi kancanıza ekleyin. GitHub Actions üzerinden model çalıştırmak gerekmez.
