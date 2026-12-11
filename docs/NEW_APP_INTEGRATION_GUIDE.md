# New App Integration Guide — ITSME CUYA Developer Hub

Panduan praktis dan terstandar untuk mengintegrasikan aplikasi baru milik **ITSME CUYA** ke **`itsmecuya/itsme-cuya-developer-hub`** tanpa mengganggu integrasi **CUYARA Core** dan **CUYARA Lite** yang sudah berjalan.

---

## Ringkasan Alur Kerja

1. Repository aplikasi baru menerbitkan GitHub Release stabil (`published`, bukan `draft`/`prerelease`) beserta aset `.apk` (dan `.apk.sha256` bila tersedia).
2. Workflow `.github/workflows/notify-developer-hub.yml` di repository aplikasi mengirim `repository_dispatch` (`product-release-published`) ke `itsmecuya/itsme-cuya-developer-hub` menggunakan secret `DEVELOPER_HUB_DISPATCH_TOKEN`.
3. Workflow `.github/workflows/release-sync-deploy.yml` di Developer Hub memvalidasi build/test lalu memicu deploy ulang Vercel melalui `VERCEL_DEPLOY_HOOK_URL`.
4. Halaman web Developer Hub menyinkronkan metadata release terbaru secara otomatis melalui `src/utils/githubReleases.ts`.

---

## Prosedur Langkah Demi Langkah

### 1. Membuat Repository Aplikasi Baru
- Buat repository GitHub publik di bawah akun **`itsmecuya`** (contoh: `itsmecuya/CUYAX`).
- Pastikan aset resmi (logo, banner, screenshot) tersimpan rapi di branch `main` bila ingin ditampilkan di Developer Hub.

### 2. Membuat GitHub Release
- Terbitkan release stabil (centang **Set as a release**; **jangan** centang *draft* atau *pre-release* untuk distribusi publik).
- Unggah file APK resmi berakhiran `.apk` (contoh: `CUYAX.v1.0.0.1.apk`) dan file checksum opsional berakhiran `.apk.sha256`.
- Tulis release notes dengan Markdown atau teks bersih agar ringkasan dan changelog otomatis terurai di Developer Hub.

### 3. Menyalin Template Workflow
- Salin template universal dari repository Developer Hub:
  - Sumber template: `templates/github-workflows/notify-developer-hub.yml`
  - Lokasi tujuan di **repository aplikasi baru**: `.github/workflows/notify-developer-hub.yml`

### 4. Mengganti Placeholder Identitas Aplikasi
- Buka `.github/workflows/notify-developer-hub.yml` di repository aplikasi baru.
- Ubah nilai `PRODUCT_NAME`:
  ```yaml
  env:
    PRODUCT_NAME: "CUYAX"
  ```
- Jangan mengganti `TARGET_HUB_REPOSITORY` (`itsmecuya/itsme-cuya-developer-hub`) maupun `DISPATCH_EVENT_TYPE` (`product-release-published`).

### 5. Mengatur Secret `DEVELOPER_HUB_DISPATCH_TOKEN`
- Buat GitHub Fine-Grained Personal Access Token (PAT) yang hanya diberi akses ke repository **`itsmecuya/itsme-cuya-developer-hub`** dengan permission **Contents: Read and write** (atau scope untuk `repository_dispatch`).
- Di repository **aplikasi baru**: buka **Settings → Secrets and variables → Actions → New repository secret**.
- Isi nama secret **`DEVELOPER_HUB_DISPATCH_TOKEN`** dan tempelkan token tersebut. Jangan pernah menuliskan token di file workflow, kode aplikasi, atau log.

### 6. Mendaftarkan Metadata Produk di Developer Hub
- Buka `src/data/products.ts` di repository **`itsmecuya/itsme-cuya-developer-hub`**.
- Gunakan helper standar `createProductRegistration` (dari `src/utils/catalog.ts`) atau struktur objek `Product` yang sama:
  - `id` dan `slug` unik (huruf kecil + tanda hubung, contoh: `cuyax`).
  - `name`, `tagline`, `description`, `category`, `platform`.
  - `status`: `'released'` (hanya bila APK stabil sudah tersedia; biarkan `'in_development'` jika masih internal).
  - `githubRepo`: slug `'itsmecuya/<NamaRepo>'` (wajib format `owner/repo` tanpa `https://`).
  - `repositoryUrl`: `'https://github.com/itsmecuya/<NamaRepo>'`.
  - `githubReleaseUrl` & `downloadUrl`: URL `https://` menuju release & file `.apk` awal (atau `null` selama `in_development`).
  - `logo`: `{ assetUrl, monogram, recommendedPath, variant }`.
- Tambahkan dokumentasi produk di `src/data/documentation.ts`, entri awal di `src/data/changelog.ts`, dan rute produk di `public/sitemap.xml`.
- Jalankan validasi katalog lokal:
  ```bash
  npm run lint
  npx --yes tsx --test src/utils/catalog.test.ts src/utils/routes.test.ts src/utils/githubReleases.test.ts
  npm run build
  ```

### 7. Memverifikasi Workflow
- Di repository aplikasi baru, pastikan file `.github/workflows/notify-developer-hub.yml` ter-commit ke branch default (`main`).
- Saat release stabil dipublikasikan, buka tab **Actions → Notify Developer Hub on Release** dan pastikan langkah dispatch selesai dengan status `HTTP 204`.
- Buka tab **Actions → Release Sync & Vercel Deploy** di `itsmecuya/itsme-cuya-developer-hub` dan pastikan workflow otomatis berjalan karena `repository_dispatch`.

### 8. Memverifikasi Sinkronisasi Release
- Buka Developer Hub (`https://itsme-cuya-hub.vercel.app/` atau preview lokal), lalu periksa halaman:
  - `/products/<slug>` (logo, banner, screenshot, versi, ukuran APK, SHA-256).
  - `/downloads` (kartu unduhan, tombol **Download APK**, tautan `.sha256`, dan modal konfirmasi).
  - `/changelog` (entri versi terbaru otomatis muncul dari GitHub Releases).
- Jika data sebelumnya ter-cache, klik tombol **Refresh** di `/downloads` atau **Sync Releases** di `/changelog` (cache TTL otomatis adalah 15 menit).

### 9. Memverifikasi Deployment Vercel
- Pastikan secret **`VERCEL_DEPLOY_HOOK_URL`** telah dipasang di `itsmecuya/itsme-cuya-developer-hub` (**Settings → Secrets and variables → Actions**).
- Setelah workflow `Release Sync & Vercel Deploy` selesai, buka **Vercel Dashboard → Deployments** dan pastikan deployment terbaru dari branch `main` berstatus **Ready**.

### 10. Troubleshooting Dispatch & Deployment

| Gejala | Kemungkinan Penyebab | Tindakan Perbaikan |
| :--- | :--- | :--- |
| Workflow gagal dengan error `PRODUCT_NAME placeholder has not been replaced` | `PRODUCT_NAME` masih `"REPLACE_WITH_PRODUCT_NAME"` | Ganti `PRODUCT_NAME` di `.github/workflows/notify-developer-hub.yml` dengan nama resmi aplikasi. |
| Dispatch gagal dengan `HTTP 401` atau `HTTP 403` | `DEVELOPER_HUB_DISPATCH_TOKEN` expired atau tidak memiliki izin ke repo hub | Perbarui PAT dengan izin **Contents: Read and write** pada `itsmecuya/itsme-cuya-developer-hub`. |
| Dispatch gagal dengan `HTTP 404` | Token tidak memiliki akses ke repo tujuan atau nama repo tujuan salah | Pastikan `TARGET_HUB_REPOSITORY` adalah `itsmecuya/itsme-cuya-developer-hub` dan PAT mencakup repo tersebut. |
| Workflow tidak jalan saat membuat release | Release berstatus **Draft** atau **Pre-release** | Publikasikan release penuh (*published*, `draft: false`, `prerelease: false`). |
| Workflow hub jalan, tetapi Vercel tidak deploy ulang | Secret `VERCEL_DEPLOY_HOOK_URL` belum dikonfigurasi di repo hub | Buat Deploy Hook branch `main` di Vercel dan simpan sebagai secret `VERCEL_DEPLOY_HOOK_URL`. |
| Produk tidak muncul di Download Center atau tombol unduhan terkunci | `status` masih `'in_development'` atau `downloadUrl` bukan `https://` | Pastikan produk berstatus `'released'` dan memiliki aset `.apk` HTTPS yang valid pada GitHub Release terbaru. |
| `catalog.test.ts` gagal setelah mendaftarkan produk baru | `id`/`slug`/`githubRepo` duplikat, field wajib kosong, atau format `githubRepo` salah | Periksa pesan error `validateProductCatalog` dan perbaiki field terkait di `src/data/products.ts`. |

---

## Checklist Cepat Integrasi Aplikasi Baru

- [ ] Repository aplikasi baru dibuat di bawah `itsmecuya/<RepoName>`
- [ ] `.github/workflows/notify-developer-hub.yml` disalin dari `templates/github-workflows/notify-developer-hub.yml`
- [ ] Placeholder `PRODUCT_NAME` diganti dengan nama resmi produk
- [ ] Secret `DEVELOPER_HUB_DISPATCH_TOKEN` dipasang di repository aplikasi
- [ ] Metadata produk didaftarkan di `src/data/products.ts` (menggunakan skema `Product` / `createProductRegistration`)
- [ ] Dokumentasi (`src/data/documentation.ts`), changelog baseline (`src/data/changelog.ts`), dan `public/sitemap.xml` diperbarui
- [ ] `npm run lint`, unit test (`tsx --test`), dan `npm run build` lulus tanpa error
- [ ] Secret `VERCEL_DEPLOY_HOOK_URL` aktif di `itsmecuya/itsme-cuya-developer-hub`
- [ ] Release stabil pertama terbit (bukan draft/prerelease) dan terverifikasi di `/downloads` & `/changelog`
