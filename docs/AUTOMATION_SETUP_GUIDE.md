# Automation Setup & Operations Guide

Panduan praktis untuk mengaktifkan pipeline sinkronisasi otomatis antar repository produk `itsmecuya/*` ke Developer Hub (`itsmecuya/itsme-cuya-developer-hub`) hingga deployment Vercel.

---

## 1. Push Perubahan ke Repository Hub

Karena environment sandbox import tidak membawa direktori `.git`:

1. Clone repository resmi di mesin lokal Anda:
   ```bash
   git clone https://github.com/itsmecuya/itsme-cuya-developer-hub.git
   cd itsme-cuya-developer-hub
   git checkout main
   ```
2. Salin seluruh file hasil implementasi dari proyek ini ke folder clone lokal.
3. Verifikasi lokal sebelum push:
   ```bash
   npm ci
   npm run lint
   npm run validate:catalog
   npx tsx --test src/utils/*.test.ts src/sync/*.test.ts
   npm run build
   ```
4. Commit dan push ke `main`:
   ```bash
   git add .
   git commit -m "feat: upgrade Developer Hub automated multi-product sync engine"
   git push origin main
   ```

---

## 2. Konfigurasi Secrets di Developer Hub (`itsmecuya/itsme-cuya-developer-hub`)

Buka **GitHub Repo -> Settings -> Secrets and variables -> Actions -> New repository secret**:

| Secret | Wajib? | Sumber / Izin | Fungsi |
| --- | --- | --- | --- |
| `VERCEL_DEPLOY_HOOK_URL` | **Ya** (untuk redeploy hook dari workflow) | Vercel Dashboard -> Project -> **Settings -> Git -> Deploy Hooks** (branch `main`) | Dipanggil oleh `.github/workflows/release-sync-deploy.yml` setelah sinkronisasi & build berhasil. |
| `GH_SYNC_TOKEN` | Opsional | Fine-grained PAT dengan izin read pada repo `itsmecuya/*` | Digunakan jika suatu saat ada repo upstream private; untuk repo publik workflow fallback ke `${{ github.token }}`. |

Pastikan juga izin GitHub Actions pada **Settings -> Actions -> General -> Workflow permissions** disetel ke **Read and write permissions** agar step `git push origin HEAD:main` pada workflow sync dapat berjalan.

---

## 3. Buat Token Dispatch (`DEVELOPER_HUB_DISPATCH_TOKEN`)

1. Buka **GitHub Settings -> Developer settings -> Personal access tokens -> Fine-grained tokens -> Generate new token**.
2. **Resource owner**: `itsmecuya`.
3. **Repository access**: *Only select repositories* -> pilih **`itsmecuya/itsme-cuya-developer-hub`**.
4. **Permissions -> Repository permissions**:
   - **Contents**: `Read and write` *(diperlukan GitHub API `POST /repos/{owner}/{repo}/dispatches` untuk mengirim `repository_dispatch`)*.
   - **Metadata**: `Read-only` (otomatis).
5. Simpan token ini sebagai secret **`DEVELOPER_HUB_DISPATCH_TOKEN`** di masing-masing repo produk (`CUYAX`, `CUYARA-Core`, `CUYARA-Lite`, dll.).

---

## 4. Pasang Workflow Notifikasi di Repo Produk (`itsmecuya/CUYAX`, dll.)

1. Salin file `templates/github-workflows/notify-developer-hub.yml` dari repo hub ke repo produk di path:
   ```text
   .github/workflows/notify-developer-hub.yml
   ```
2. Ganti nilai placeholder:
   ```yaml
   env:
     PRODUCT_NAME: "CUYAX" # atau "CUYARA Core", "CUYARA Lite"
   ```
3. Pastikan secret `DEVELOPER_HUB_DISPATCH_TOKEN` sudah ditambahkan pada repo produk tersebut.
4. Uji coba manual:
   - Buka tab **Actions -> Notify Developer Hub -> Run workflow** pada repo produk.
   - Cek tab **Actions -> Release Sync & Vercel Deploy** pada `itsmecuya/itsme-cuya-developer-hub` dan pastikan status berjalan hingga selesai.

---

## 5. Menambah Produk Baru di Masa Depan

1. Tambahkan file `developer-hub/product.json` pada repo produk baru (lihat `docs/MANIFEST_AUTHORING_GUIDE.md` dan `examples/product.manifest.example.json`).
2. Daftarkan produk tersebut di `registry/products.json` pada Developer Hub:
   ```json
   {
     "productId": "new-app",
     "name": "New App",
     "slug": "new-app",
     "repository": "itsmecuya/New-App",
     "defaultBranch": "main",
     "manifestPath": "developer-hub/product.json",
     "visibility": "public",
     "syncEnabled": true,
     "featured": false,
     "sortOrder": 80,
     "expectedPackageName": "com.itsmecuya.newapp"
   }
   ```
3. Pasang `.github/workflows/notify-developer-hub.yml` dan secret `DEVELOPER_HUB_DISPATCH_TOKEN` di repo `itsmecuya/New-App`.
4. Jalankan **workflow_dispatch** (`Release Sync & Vercel Deploy`) atau push perubahan di repo baru — halaman produk, aset, dokumentasi, changelog, download, dan sitemap akan ter-generate otomatis tanpa mengedit halaman React secara manual.

---

## 6. Menjalankan Sync Engine Secara Lokal

```bash
# Sync penuh (disarankan pakai GITHUB_TOKEN agar tidak kena limit 60 req/jam GitHub API)
GITHUB_TOKEN=ghp_xxx npx tsx scripts/sync-hub.ts --mode=full

# Simulasi tanpa menulis file (dry run)
GITHUB_TOKEN=ghp_xxx npx tsx scripts/sync-hub.ts --mode=full --dry-run

# Sync satu repo spesifik
GITHUB_TOKEN=ghp_xxx npx tsx scripts/sync-hub.ts --mode=content --repo=itsmecuya/CUYAX

# Validasi offline tanpa memanggil GitHub API
npm run validate:catalog
```
