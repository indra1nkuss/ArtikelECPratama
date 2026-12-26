# PROJECT CONTEXT

Dokumen konteks proyek dan panduan pemeliharaan untuk pembaruan fitur di masa mendatang.

---

## 1. Tujuan & Konteks Bisnis
Website ini adalah profil resmi **Energy Conservation Department** (Pratama Group: Pratama Serpong `IR`, Pratama Sukabumi `JX`, Pratama Garut `JX2`, dan Sumber Masanda Jaya `PM`).
Fokus utama yang ditonjolkan:
- **100% PLN REC** (eliminasi emisi listrik Scope 2 Market-Based: `73,149 tCO₂e` di 2019 → `0 tCO₂e` di 2024–2025).
- **Solar PV Rooftop** total **6.2 MWp** (`1.6 MWp` di IR + `4.6 MWp` di JX).
- **Efisiensi Peralatan** (konversi Hydraulic Press TDL Gas → Electric).
- **Sertifikasi & Audit:** ISO 50001:2018, FEM, MCAP, POME, UK-PACT, dan SETI.

---

## 2. Lokasi Setiap Fitur (Quick Lookup)
| Fitur | HTML Section / ID | CSS File | JS Module |
| :--- | :--- | :--- | :--- |
| Hero 3D Factory | `#ch-hero` (`pabrik-3d-v6.html`) | `styles/sections/hero-3d.css` | `src/animations/parallax.js` (offscreen pause) |
| Floating Nav & Scroll % | `#floatingNav`, `#sxScrollCounter`, `#scrollProgress` | `styles/components/navigation.css` | `src/core/navigation.js` |
| Carbon Dashboard & Chart | `#ch-carbon` | `styles/sections/carbon.css` | `src/features/carbonChart.js` + `src/config/carbonData.js` |
| Implementation Scope | `#ch-pillars`, `#scopeAccordion` | `styles/sections/scope.css` | `src/features/scopeAccordion.js` + `src/config/scopeData.js` |
| Journey Timeline | `#ch-journey`, `#timelineContainer` | `styles/sections/timeline.css` | `src/animations/parallax.js` |
| Official Gallery & Filter | `#ch-gallery`, `#galleryGrid` | `styles/sections/gallery.css` | `src/features/galleryFilter.js` |
| Lightbox & Fullscreen Zoom | `#lightboxModal`, `#lbFullscreenOverlay` | `styles/components/lightbox.css` | `src/features/lightbox.js` + `src/config/galleryData.js` |
| Numbers & Closing Logo | `#ch-numbers`, `#slide6-closing`, `#logo`, `#swarm` | `styles/sections/numbers-closing.css` | `src/features/counters.js` + `src/animations/closingLogo.js` |
| Solaris Energy Grid Bg | `#solarisBgCanvas` | `styles/themes/solaris.css` | `src/animations/solarisGrid.js` |
| Bold Card Frames | Semua kartu utama | `styles/components/cards.css` | — |

---

## 3. Aturan Update di Masa Depan
1. **Menambah / Mengubah Data Emisi:** Edit hanya `src/config/carbonData.js` dan tabel HTML di `#ch-carbon` pada `index.html`.
2. **Menambah / Mengubah Kartu Galeri:**
   - Tambahkan/edit `.gallery-card` di `#galleryGrid` pada `index.html`.
   - Tambahkan/edit entri yang sesuai urutan indeksnya pada `GALLERY_ITEMS_DATA` di `src/config/galleryData.js`.
3. **Menambah Foto di Implementation Scope:** Edit `SCOPE_DATA` di `src/config/scopeData.js` dan thumbnail di `#scopeAccordion` pada `index.html`.
4. **Mengubah Warna / Tema:** Edit `styles/base/variables.css` dan `styles/themes/solaris.css` tanpa menyentuh logika JS.
5. **Selalu pertahankan:**
   - ES Modules (`import`/`export`) tanpa variabel global baru.
   - Uji sintaks JS dan verifikasi path aset/import setelah setiap perubahan.
   - Perbarui `CHANGELOG.md` dan dokumen terkait bila ada penambahan modul atau fitur baru.
