# CHANGELOG

## [4.1.0] - 2026-12-27
### Added & Performance (Mobile-First Progressive Enhancement)
- **`src/features/hero3dLoader.js` & `index.html`:** Menggunakan `data-src` pada `.hero-3d-iframe` sehingga di mobile (`<= 768px`) file WebGL `pabrik-3d-v6.html` (3,38 MB) **sama sekali tidak diunduh atau dijalankan** saat halaman dibuka. Desktop tetap memuat 3D inline otomatis seperti biasa.
- **Mobile Hero Poster & On-Demand 3D Modal:** Menampilkan `.hero-mobile-poster` ringan berbasis `solar pv.jpeg` dengan metrik utama (`0 tCO₂e` Scope 2 & `6.2 MWp` Solar PV) serta tombol **`Launch 3D Factory`** yang membuka scene 3D fullscreen di `#hero3dModal` dan membebaskan WebGL (`about:blank`) saat ditutup.
- **`src/animations/parallax.js`:** Mode *Lite Scroll* di mobile (`<= 768px`) tanpa loop `ScrollTrigger` `scrub`, menggunakan `IntersectionObserver` ringan sekali jalan.
- **`src/animations/closingLogo.js`:** Melewatkan animasi kanvas partikel `#swarm` di mobile dan langsung menampilkan SVG logo bersih.
- **`styles/themes/responsive.css`:** Meringankan `box-shadow` kartu di layar mobile.
- Cache-busting versi aset diperbarui ke `?v=4.1.0`.

## [4.0.5] - 2026-12-27
### Performance (Mobile iOS & Android Optimization)
- **`pabrik-3d-v6.html`:** Mengubah `WebGLRenderer` ke `alpha: false` (dengan `scene.background` solid `#6da8c4`), mengaktifkan *backface culling* (`T.FrontSide`) untuk seluruh objek `InstancedMesh` (`many()`), memangkas jumlah awan (`3`), burung (`5`), dan partikel (`160`) di perangkat mobile/low-end, serta membatasi frame rate render loop ke ~30fps yang stabil di `isLowEnd`.
- **`src/animations/parallax.js`:** Melewatkan animasi `scrub` parallax berat di layar mobile (`<= 768px`) sehingga *touch scrolling* berjalan pada native FPS penuh.
- **`assets/`:** Kompresi dan *resize* otomatis gambar berukuran besar (maks. `1280px`) tanpa mengubah nama file atau path.
- Cache-busting versi aset diperbarui ke `?v=4.0.5`.

## [4.0.3] - 2026-12-27
### Fixed & Performance
- **`styles/sections/gallery.css`:** Menghapus baris sisa CSS (`content`, `position: absolute`, `width: 6px`, `height: 6px`) di dalam `.gcard-snippet` yang membuat teks deskripsi kartu galeri menumpuk vertikal di kiri atas.
- **`src/animations/parallax.js`:** Menghapus efek `scale: 0.92` pada `.hero-3d-iframe` dan menambahkan `immediateRender: false` + reset transform di `scrollY < 5` agar tampilan awal/atas tidak mengecil saat halaman di-refresh di localhost.
- **`src/core/scrollEngine.js`:** Menonaktifkan Lenis pada perangkat sentuh/mobile (`pointer: coarse` / `isMobile()`) sehingga iOS Safari & Android memakai *native hardware-accelerated scrolling*.
- **`styles/themes/responsive.css`:** Menonaktifkan seluruh `backdrop-filter: blur` pada layar `<= 768px` untuk menghilangkan *offscreen blur pass* berat di iOS & Android.
- **`src/animations/solarisGrid.js`:** Menggambar grid statis sekali pada layar mobile (`< 768px`) tanpa loop `requestAnimationFrame` terus-menerus.
- **`pabrik-3d-v6.html`:** Mengatur `dpr = 1`, mematikan *shadow map* real-time di perangkat mobile/low-end (`autoUpdate = false` di desktop), serta memangkas jumlah *instance* pohon/rumah jauh di mobile (`180` pohon & `45` rumah).
- Cache-busting versi aset diperbarui ke `?v=4.0.3`.

## [4.0.2] - 2026-12-27
### Performance (No visual or animation changes)
- **`pabrik-3d-v6.html`:** Menambahkan pause offscreen/hidden pada `loop()`, menghapus penulisan `document.body.style.filter`/`background`/DOM text tiap frame dengan *dirty-check*, menggunakan DPR & shadow map adaptif (`1.25` / `1024px` + `PCFShadowMap` pada mobile/CPU rendah), mematikan `castShadow` pada mesh jauh `InstancedMesh` (`many()`), dan melewatkan upload buffer partikel saat PV nonaktif/reduced motion.
- **`styles/sections/timeline.css` & `src/animations/parallax.js`:** Mengganti animasi scrub `height` pada `#timelineProgress` menjadi `transform: scaleY(...)` (GPU-composited, bebas reflow).
- **`src/core/scrollEngine.js`:** Menghapus `gsap.ticker.lagSmoothing(0)` agar pacing frame lebih mulus saat terjadi frame drop.
- **`styles/themes/solaris.css`:** Menghapus `backdrop-filter: blur(10px)` pada kartu `.scope-acc` dan `.tl-card` yang hampir buram penuh (`0.94`–`0.95`) untuk menghilangkan *offscreen blur pass* berat di iOS Safari & Android.
- **`src/animations/solarisGrid.js`:** Menghentikan redraw canvas saat sepenuhnya tertutup oleh `#ch-numbers`.
- Cache-busting versi aset diperbarui ke `?v=4.0.2`.

## [4.0.1] - 2026-12-25
### Fixed
- Memperbaiki error sintaks CSS (kurung kurawal `{`/`}` dan komentar `/* */` yang terpotong) pada `styles/sections/hero-3d.css`, `styles/base/reset.css`, `styles/base/animations.css`, `styles/components/navigation.css`, `styles/components/lightbox.css`, `styles/sections/scope.css`, dan `styles/sections/numbers-closing.css` yang menyebabkan container Hero 3D dan komponen tidak ter-render dengan benar.
- Mengubah `html { scroll-behavior: smooth; }` menjadi `scroll-behavior: auto;` pada `styles/base/reset.css` agar tidak bentrok dengan Lenis smooth scroll.
- Memperbarui versi cache-busting di `index.html` menjadi `?v=4.0.1`.

## [4.0.0] - 2026-12-25
### Refactored (Modular Architecture)
- Memecah `script.js` monolitik menjadi JavaScript ES Modules di dalam `src/`:
  - `src/main.js` sebagai entry point tunggal.
  - `src/config/` (`chapters.js`, `carbonData.js`, `scopeData.js`, `galleryData.js`).
  - `src/utils/` (`dom.js`, `formatters.js`).
  - `src/core/` (`scrollEngine.js`, `navigation.js`).
  - `src/animations/` (`parallax.js`, `solarisGrid.js`, `closingLogo.js`).
  - `src/features/` (`carbonChart.js`, `scopeAccordion.js`, `galleryFilter.js`, `lightbox.js`, `counters.js`).
- Memecah `style.css` menjadi modul terstruktur di dalam `styles/`:
  - `styles/main.css` sebagai entry point `@import`.
  - `styles/base/`, `styles/components/`, `styles/sections/`, dan `styles/themes/`.
- Menghapus kode *legacy* yang tidak lagi digunakan (`buildMasterTimeline`, `initHeroBgParallax`, `updateTimelineProgress`) serta file uji coba `__probe.html` dan `__probe2.html`.
- Menghilangkan ketergantungan global `window.openCustomFullscreenPhoto` dengan menghubungkan `scopeAccordion.js` dan `lightbox.js` via ES Module `import/export`.
- Menambahkan dokumentasi lengkap: `README.md`, `ARCHITECTURE.md`, `PROJECT_CONTEXT.md`, dan `CHANGELOG.md`.

## [3.5.0] - 2026-12-25
### Added & Improved
- Mengintegrasikan `pabrik-3d-v6.html` sebagai Hero 3D interaktif di bagian paling atas halaman (`#ch-hero`) dengan data emisi Scope 2 Baseline 2019 (`73,149 tCO₂e`).
- Menerapkan tema **Solaris Energy Grid** lengkap dengan kanvas latar belakang `#solarisBgCanvas`, *deep multi-layer parallax*, dan optimasi pause 3D offscreen untuk mobile/desktop.
- Meningkatkan tampilan grafik Carbon dengan kurva trajektori SVG dan *semantic color coding*.
- Memperbaiki bug tombol `#lbJumpToDesc` di Lightbox, posisi HUD 3D di mobile, serta memperkuat bingkai seluruh kartu.
