# ARCHITECTURE

Dokumen ini menjelaskan arsitektur modular **Energy Conservation Department Web Profile**, hubungan antar-modul JavaScript (ES Modules), serta urutan *cascade* CSS.

---

## 1. JavaScript ES Modules (`src/`)

Entry point tunggal adalah [`src/main.js`](src/main.js), yang dipanggil oleh `index.html` melalui `<script type="module" src="src/main.js?v=4.0.0"></script>`.

### Peta Folder & Tanggung Jawab
| Folder / File | Tanggung Jawab (Single Responsibility) |
| :--- | :--- |
| `src/main.js` | Bootstrapper utama saat `DOMContentLoaded`; mengorkestrasi inisialisasi modul. |
| `src/config/chapters.js` | Daftar ID chapter (`CHAPTER_IDS`) untuk sinkronisasi navigasi. |
| `src/config/carbonData.js` | Data emisi `CARBON_DATA` (Scope 1, Scope 2, Total 2019–2025). |
| `src/config/scopeData.js` | Data foto multi-site `SCOPE_DATA` untuk 3 pilar Implementation Scope. |
| `src/config/galleryData.js` | Array `GALLERY_ITEMS_DATA` berisi 12 topik galeri multi-site, narasi, dan poin sorotan. |
| `src/utils/dom.js` | Deteksi `prefersReduced`, `isMobile()`, `initScrollReveal()` (`.jo-item`), dan `initSpotlight()` (`.spotlight-card`). |
| `src/utils/formatters.js` | `animateKpiCounter()` untuk animasi angka KPI pada Carbon Dashboard. |
| `src/core/scrollEngine.js` | Inisialisasi Lenis + registrasi GSAP `ScrollTrigger` + `ticker` sync & refresh resize/font. |
| `src/core/navigation.js` | Scroll progress bar, counter `%`, floating chapter nav, `backToTop`, dan `heroScrollHint`. |
| `src/animations/parallax.js` | Timeline progress/card entrance, gallery reveal (`once: true`), numbers entrance, *offscreen pause* Hero 3D (`postMessage`), dan *deep multi-layer parallax*. |
| `src/animations/solarisGrid.js` | Render kanvas latar `#solarisBgCanvas` (grid 2-layer + paket energi mengalir). |
| `src/animations/closingLogo.js` | Animasi SVG logo (`#logo`) dan partikel `#swarm`. |
| `src/features/carbonChart.js` | Scope switcher, KPI update, render batang grafik & kurva SVG trajektori, *popover*, dan sinkronisasi highlight tabel. |
| `src/features/scopeAccordion.js` | Akordeon scroll-driven `#scopeAccordion` + klik *thumbnail* menuju `openCustomFullscreenPhoto()`. |
| `src/features/galleryFilter.js` | Filter kategori galeri (*All/Plaques/Certificates/Activities*) berbasis GSAP FLIP. |
| `src/features/lightbox.js` | Lightbox modal multi-site (`#lightboxModal`) dan fullscreen zoom viewer (`#lbFullscreenOverlay`). |
| `src/features/counters.js` | Animated counters & progress bar pada `#ch-numbers`. |

### Dependency Graph
```text
src/main.js
 ├── src/utils/dom.js
 ├── src/core/scrollEngine.js ─────────> src/utils/dom.js
 ├── src/core/navigation.js ───────────> src/config/chapters.js, src/core/scrollEngine.js
 ├── src/features/carbonChart.js ──────> src/config/carbonData.js, src/utils/dom.js, src/utils/formatters.js
 ├── src/features/scopeAccordion.js ───> src/config/scopeData.js, src/utils/dom.js, src/core/scrollEngine.js, src/features/lightbox.js
 ├── src/features/galleryFilter.js ────> src/utils/dom.js, src/animations/parallax.js
 ├── src/features/lightbox.js ─────────> src/config/galleryData.js, src/core/scrollEngine.js
 ├── src/features/counters.js
 ├── src/animations/parallax.js ───────> src/utils/dom.js
 ├── src/animations/closingLogo.js ────> src/utils/dom.js
 └── src/animations/solarisGrid.js ────> src/utils/dom.js
```

---

## 2. Modular CSS (`styles/`)

Entry point CSS adalah [`styles/main.css`](styles/main.css), yang mengimpor stylesheet secara berurutan agar *cascade* tetap terjaga:

1. **Base (`styles/base/`):** `variables.css` → `reset.css` → `animations.css`
2. **Components (`styles/components/`):** `navigation.css` → `lightbox.css`
3. **Sections (`styles/sections/`):** `hero-3d.css` → `carbon.css` → `scope.css` → `timeline.css` → `gallery.css` → `numbers-closing.css`
4. **Themes & Overrides (`styles/themes/` & `components/cards.css`):** `solaris.css` → `cards.css` → `responsive.css`

---

## 3. Standalone 3D Module (`pabrik-3d-v6.html`)
`pabrik-3d-v6.html` sengaja dipertahankan sebagai file mandiri untuk `<iframe>` pada `#ch-hero` agar bundle Three.js r128 dan loop WebGL terisolasi. Komunikasi dengan halaman utama menggunakan `window.postMessage({ heroVisible: boolean })` dari `src/animations/parallax.js` untuk menghentikan render WebGL ketika Hero 3D berada di luar layar.
