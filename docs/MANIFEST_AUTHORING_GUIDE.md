# Product Manifest Authoring Guide (`developer-hub/product.json`)

Panduan standar untuk membuat file manifest di repository upstream produk agar informasi, aset visual, dokumentasi, dan rilis disinkronkan otomatis ke Developer Hub.

- **JSON Schema**: `/schemas/product-manifest.schema.json`
- **Contoh Lengkap**: `/examples/product.manifest.example.json`

---

## 1. Lokasi File di Repository Produk

Letakkan file manifest di salah satu lokasi standar berikut pada branch default (`main`):

1. `developer-hub/product.json` *(rekomendasi standar untuk semua produk)*
2. Atau path khusus yang didaftarkan di `registry/products.json` pada hub (contoh: `developer-hub/cuyax.product.json` pada `itsmecuya/CUYAX`).

---

## 2. Field Wajib (`required`)

| Field | Tipe | Aturan & Contoh |
| --- | --- | --- |
| `schemaVersion` | `string` | Format `1.x.y`, misal `"1.0.0"` |
| `productId` | `string` | Kebab-case unik, misal `"cuyax"` |
| `name` | `string` | Nama tampilan produk, misal `"CUYAX"` |
| `slug` | `string` | URL slug kebab-case (`/products/<slug>`), misal `"cuyax"` |
| `tagline` | `string` | Ringkasan 1 kalimat (minimal 8 karakter) |
| `description` | `string` | Deskripsi lengkap arsitektur & kegunaan produk (minimal 20 karakter) |
| `category` | `string` | Kategori produk, misal `"Android Media Utility"` |
| `platform` | `string` | Platform target, misal `"Android"` |
| `lifecycleStage` | `enum` | `"development" \| "alpha" \| "beta" \| "stable" \| "deprecated" \| "discontinued"` |

---

## 3. Identitas Repository, Status & Pengurutan Katalog

- **`repository`**: Format wajib `itsmecuya/<RepoName>` (tanpa URL penuh). Owner wajib `itsmecuya`.
- **`status`**: `"released"` atau `"in_development"`.
  - Produk berstatus `"in_development"` **tidak boleh** menyertakan tautan download APK atau artifact aktif.
- **`featured`**: `boolean` — menandai produk pada showcase utama beranda.
- **`sortOrder`**: angka (`0`–`10000`) untuk urutan katalog deterministik.
- **`lastUpdated`**: format ISO `YYYY-MM-DD`.

---

## 4. Aset Visual & Dokumentasi Relatif

Semua path aset dan dokumentasi **harus path relatif dalam repository** (tidak boleh mengandung `..`, skema `http://`, `javascript:`, atau mengarah ke IP privat/lokal):

```json
"logo": {
  "path": "assets/logo.svg",
  "monogram": "CX",
  "variant": "square"
},
"banner": {
  "path": "assets/banner.png",
  "alt": "Feature banner"
},
"screenshots": [
  {
    "id": "home-screen",
    "path": "screenshots/01-home.png",
    "alt": "Home capture view",
    "caption": "Main screen",
    "aspectRatio": "9:16"
  }
],
"documentation": {
  "overview": "docs/PRODUCT_SUMMARY.md",
  "installation": "docs/INSTALLATION.md",
  "userGuide": "docs/USER_GUIDE.md",
  "features": "docs/FEATURES.md",
  "compatibility": "docs/COMPATIBILITY.md",
  "faq": "docs/FAQ.md",
  "troubleshooting": "docs/TROUBLESHOOTING.md"
}
```

- SVG (`logo.svg`, `banner.svg`) otomatis disanitasi oleh engine (menghapus `<script>`, event handler `on*`, `javascript:`).
- Gambar biner (`.png`, `.jpg`, `.webp`) divalidasi header magic bytes sebelum diimpor ke `public/assets/products/<productId>/`.

---

## 5. Spesifikasi Android, Keamanan & Integrasi

```json
"packageName": "com.cuyax.app",
"minAndroidVersion": "Android 8.0+ (API 26)",
"targetAndroidVersion": "Android 15 (API 35)",
"architectures": ["arm64-v8a", "armeabi-v7a"],
"supportedPlatforms": ["YouTube", "SoundCloud", "..."],
"signingCertificateFingerprint": "<64-char-hex-sha256>",
"integrations": [
  { "name": "YouTube", "status": "active", "notes": "Supported" }
]
```

- `signingCertificateFingerprint` harus berupa tepat 64 karakter heksadesimal SHA-256 (tanpa titik dua atau prefix `sha256:` setelah normalisasi).
- Rilis stabil terbaru, `versionCode`, ukuran file, dan `SHA256SUMS` diambil otomatis dari GitHub Releases + `latest.json` tanpa perlu mengubah manifest secara manual pada setiap rilis APK baru.
