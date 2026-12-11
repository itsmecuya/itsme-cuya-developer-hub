# PHASE 2: MANUAL ACTIONS & EXTERNAL INTEGRATION INVENTORY

Dokumen ini menginventarisasi seluruh tindakan manual pemilik repository (**SURYA ALFARIZKY / `@itsme.cuya`**) sejak awal fase audit. Jangan pernah membagikan nilai secret, token, atau kredensial ke dalam chat, kode frontend, maupun commit publik.

---

## 1. Tindakan yang Wajib Dilakukan Sebelum Implementasi / Sinkronisasi Kode

> **Status di AI Studio**: Pengembangan aplikasi berjalan lokal di workspace AI Studio tanpa akses tulis langsung ke GitHub.

1. **Verifikasi Status Repository Lokal vs GitHub**
   - **Lokasi**: Panel Integrasi GitHub di AI Studio (`GitHub Sync`).
   - **Repository**: `itsmecuya/itsme-cuya-developer-hub` (branch `main`).
   - **Tindakan**: Setelah pekerjaan selesai, gunakan **Pull Changes / Sync to GitHub** dari AI Studio untuk mendorong commit ke branch `main`.
   - **Verifikasi**: Buka `https://github.com/itsmecuya/itsme-cuya-developer-hub/commits/main` dan pastikan commit terbaru masuk.

---

## 2. Tindakan yang Diperlukan Saat Integrasi Eksternal (GitHub Actions & Vercel)

### A. Status Auto-Redeploy Vercel dari Developer Hub (`VERCEL_DEPLOY_HOOK_URL`)
- **Status**: **Sudah dikonfigurasi sebelumnya** pada GitHub repository `itsmecuya/itsme-cuya-developer-hub` — **tidak perlu konfigurasi ulang** jika secret masih tersedia di **Settings → Secrets and variables → Actions**.
- **Dipakai oleh**: `.github/workflows/release-sync-deploy.yml` (`secrets.VERCEL_DEPLOY_HOOK_URL`).
- **Cara Verifikasi Tanpa Membocorkan Secret**:
  1. Buka tab **Actions** → **Release Sync & Vercel Deploy** → **Run workflow** (`workflow_dispatch`).
  2. Pastikan langkah `Trigger Vercel Deploy Hook` berjalan bersih tanpa notice `"VERCEL_DEPLOY_HOOK_URL secret is not configured"` dan deployment baru muncul di **Vercel Dashboard → Deployments**.
- *(Hanya jika di kemudian hari hook diputar ulang: buat hook baru di Vercel Dashboard → Settings → Git → Deploy Hooks dan perbarui nilai `VERCEL_DEPLOY_HOOK_URL` di GitHub Secrets.)*

### B. Mengaktifkan Cross-Repo Repository Dispatch dari Repo Aplikasi (`CUYARA-Core`, `CUYARA-Lite`, atau Aplikasi Baru)
- **Layanan**: GitHub Settings (Developer Settings + Repo Aplikasi).
- **Repository Sumber**: `itsmecuya/CUYARA-Core`, `itsmecuya/CUYARA-Lite`, dan repository aplikasi baru.
- **Repository Tujuan**: `itsmecuya/itsme-cuya-developer-hub`
- **Secret Name**: `DEVELOPER_HUB_DISPATCH_TOKEN`
- **Status**: **Opsional** (jika belum dipasang, hub tetap sinkron via GitHub Releases API client + jadwal cron harian `02:00 UTC`).
- **Format Nilai**: GitHub Fine-Grained Personal Access Token (`github_pat_...`) dengan akses **Only select repositories** → `itsmecuya/itsme-cuya-developer-hub` dan permission **Contents: Read and write** (untuk `repository_dispatch`).
- **Urutan Tindakan (jika ingin mengaktifkan trigger instan lintas repo)**:
  1. Buka **GitHub → Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**.
  2. Batasi Repository access hanya ke `itsmecuya/itsme-cuya-developer-hub` dengan permission **Contents: Read and write**.
  3. Buka masing-masing repository aplikasi (misal `itsmecuya/CUYARA-Core`) → **Settings → Secrets and variables → Actions → New repository secret**.
  4. Buat secret bernama `DEVELOPER_HUB_DISPATCH_TOKEN` dengan nilai PAT tersebut.
  5. Salin template `templates/github-workflows/notify-developer-hub.yml` ke `.github/workflows/notify-developer-hub.yml` di repository aplikasi dan ganti `PRODUCT_NAME`.
- **Cara Verifikasi Tanpa Membocorkan Secret**:
  1. Terbitkan release stabil baru (`draft: false`, `prerelease: false`) di repo aplikasi.
  2. Pastikan workflow `Notify Developer Hub on Release` selesai dengan `HTTP 204` tanpa mencetak nilai token ke log, dan memicu workflow `Release Sync & Vercel Deploy` di `itsmecuya/itsme-cuya-developer-hub`.

---

## 3. Tindakan yang Diperlukan untuk Verifikasi Produksi

1. **Verifikasi Deployment Produksi di Vercel**
   - **Lokasi**: `https://vercel.com` → Project `itsme-cuya-developer-hub` → **Deployments** & `https://itsme-cuya-hub.vercel.app/`
   - **Urutan Tindakan**:
     1. Pastikan build produksi Vercel (`npm run build`, output `dist`) berstatus **Ready**.
     2. Uji seluruh rute utama langsung di browser (refresh langsung pada `/command-center`, `/analytics`, `/security`, `/products/cuyara-core`, `/downloads`, `/docs`, `/changelog`) untuk memastikan SPA rewrite `vercel.json` berfungsi tanpa HTTP 404.
     3. Buka `/command-center` dan `/security` di produksi untuk memverifikasi sinkronisasi live GitHub API berjalan bersih tanpa console error.

---

## 4. Variabel Opsional (Hanya Jika Fitur Server-Side Diaktifkan di Masa Depan)

> **Tidak ada environment variable baru yang wajib** untuk build maupun runtime frontend Phase 2. Seluruh fitur web SPA berjalan tanpa env var tambahan.

### A. Mengaktifkan Statistik Kunjungan Website (Product Analytics Provider — Opsional)
- **Status Saat Ini**: Belum dikonfigurasi (tampilan analitik kunjungan menampilkan status jujur bahwa data belum tersedia).
- **Variabel Server-Side (bila membangun proxy `/api/analytics` di Vercel/Serverless — JANGAN gunakan prefix `VITE_`)**:
  - `ANALYTICS_PROVIDER` (`vercel` | `plausible` | `umami` | `custom`) — kontrak didokumentasikan pada `src/utils/analyticsAdapter.ts`, `src/pages/AnalyticsPage.tsx`, `src/data/documentation.ts`, dan `.env.example`.
  - `ANALYTICS_API_TOKEN` (Token read-only dari penyedia analitik yang dipilih).
  - `ANALYTICS_ENDPOINT_URL` (URL endpoint analitik server-side).
- **Verifikasi**: Periksa respons `HTTP 200` dari endpoint proxy server-side tanpa token di payload, dan pastikan halaman `/analytics` menampilkan data tanpa error.

### B. Mengaktifkan Status Deployment Vercel Live di Command Center (Opsional)
- **Status Saat Ini**: Command Center memisahkan status Release GitHub dari status Deployment Vercel (berstatus *Not Connected* hingga endpoint proxy server-side dikonfigurasi).
- **Variabel Server-Side (bila membangun proxy `/api/deployment-status` di Vercel/Serverless — JANGAN gunakan prefix `VITE_`)**:
  - `VERCEL_API_TOKEN` (Token read-only dari **Vercel → Account Settings → Tokens**; kontrak didokumentasikan pada `src/utils/commandCenter.ts`, `src/data/documentation.ts`, `.env.example`).
  - `VERCEL_PROJECT_ID` (ID project dari **Vercel → Project Settings → General**).
- **Verifikasi**: Periksa respons `HTTP 200` dari endpoint proxy tanpa membocorkan header autentikasi dan konfirmasi panel deployment di `/command-center`.

### C. Melengkapi Identitas Studio & Profil Sosial (Opsional)
- **Lokasi**: `src/data/developer.ts` dan `public/assets/branding/itsme-cuya-logo.svg`.
- **Tindakan**: Tambahkan file SVG logo studio resmi dan isi `contactEmail` serta `url` pada `socialLinks` saat siap dipublikasikan.
