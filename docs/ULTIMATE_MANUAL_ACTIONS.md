# ITSME CUYA OFFICIAL DEVELOPER HUB — MANUAL ACTIONS LEDGER

Dokumen ini mencatat seluruh tindakan eksternal di luar AI Studio workspace bagi pemilik repository (**SURYA ALFARIZKY / `@itsme.cuya`**). **Tidak ada environment variable baru yang wajib** untuk build atau menjalankan web app ini secara lokal maupun di Vercel.

---

## 1. Wajib Dilakukan Setelah Perubahan Selesai (Sinkronisasi GitHub & Vercel)
> **Keterbatasan Workspace:** AI Studio tidak memiliki akses `git push` langsung ke `itsmecuya/itsme-cuya-developer-hub`.

1. **Pull / Sync ke GitHub (`itsmecuya/itsme-cuya-developer-hub`, branch `main`)**
   - **Lokasi:** Panel Integrasi GitHub di UI AI Studio (*Sync to GitHub*).
   - **Dampak jika belum dilakukan:** Perubahan Roadmap Phases 3–16 hanya berada di workspace AI Studio dan belum live di `https://itsme-cuya-hub.vercel.app/`.
   - **Verifikasi:** Pastikan commit terbaru muncul di `https://github.com/itsmecuya/itsme-cuya-developer-hub/commits/main` dan build Vercel berstatus **Ready**.
2. **Verifikasi Workflow `Release Sync & Vercel Deploy`**
   - **Lokasi:** GitHub Repository → *Actions* → *Release Sync & Vercel Deploy* (`VERCEL_DEPLOY_HOOK_URL` sudah dikonfigurasi sebelumnya — tidak perlu konfigurasi ulang selama masih aktif di Secrets).
   - **Verifikasi:** Jalankan *Run workflow* (`workflow_dispatch`) atau periksa run otomatis setelah commit masuk, pastikan build + test + release check hijau.

---

## 2. Opsional (Hanya Jika Fitur Eksternal Tambahan Diaktifkan)

| Item | Lokasi Konfigurasi | Kapan Dibutuhkan | Dampak Jika Belum | Cara Verifikasi (Tanpa Membocorkan Secret) |
| :--- | :--- | :--- | :--- | :--- |
| `DEVELOPER_HUB_DISPATCH_TOKEN` | GitHub Secrets pada repo sumber (`CUYARA-Core`, `CUYARA-Lite`, repo baru) | Jika ingin rilis GitHub di repo Android memicu deploy Hub secara instan via `templates/github-workflows/notify-developer-hub.yml` | Hub tetap sinkron via GitHub API client + jadwal cron harian `02:00 UTC` | Terbitkan rilis stabil dan pastikan workflow *Notify Developer Hub* selesai dengan `HTTP 204` |
| `ANALYTICS_PROVIDER`, `ANALYTICS_API_TOKEN`, `ANALYTICS_ENDPOINT_URL` | Vercel Environment Variables (server-side only, **bukan** `VITE_*`) | Jika membangun endpoint proxy `/api/analytics` untuk statistik kunjungan website | `/analytics` tetap berjalan normal & jujur menampilkan status `Not Configured` | Endpoint `/api/analytics` merespons `HTTP 200` tanpa token di payload; halaman `/analytics` menampilkan data kunjungan |
| `VERCEL_API_TOKEN`, `VERCEL_PROJECT_ID` | Vercel Environment Variables (server-side only, **bukan** `VITE_*`) | Jika membangun proxy `/api/deployment-status` untuk status deployment real-time di `/command-center` | `/command-center` tetap berjalan normal & menampilkan status Vercel `Not Connected` | Endpoint `/api/deployment-status` merespons `HTTP 200` tanpa kredensial |
| Logo Studio & Tautan Sosial | `src/data/developer.ts` & `public/assets/branding/itsme-cuya-logo.svg` | Saat pemilik siap mempublikasikan logo SVG studio & profil publik | Hub tetap tampil bersih menggunakan monogram `IC` dan status `Unpublished` | Periksa header/About di browser menampilkan aset SVG dan tautan aktif |
