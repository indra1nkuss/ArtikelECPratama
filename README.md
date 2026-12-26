# Energy Conservation Department — Web Profile Experience

Halaman profil interaktif **Departemen Energy Conservation** berbasis Vanilla HTML, CSS, dan JavaScript (ES Modules) dengan desain modular (*Separation of Concerns* & *Feature-Based Organization*).

---

## Ringkasan Fitur
- **Interactive 3D Factory Hero (`pabrik-3d-v6.html`):** Visualisasi 3D Three.js untuk membandingkan emisi Scope 2 Baseline 2019 (73,149 tCO₂e) vs 2025 (0 tCO₂e via PLN REC & Solar PV 6.2 MWp), lengkap dengan tur interaktif dan kontrol kamera.
- **Carbon Performance Dashboard (`#ch-carbon`):** Tab Scope 1, Scope 2, dan Total Scope 1+2, KPI *animated counter*, grafik batang Target vs Actual (2019–2025) dengan kurva trajektori SVG, dan sinkronisasi tabel matriks.
- **Implementation Scope (`#ch-pillars`):** Akordeon scroll-driven 3 pilar (100% REC PLN, Solar PV Rooftop 6.2 MWp, Hydraulic Press Conversion) + galeri *thumbnail* ke *fullscreen viewer*.
- **Journey Timeline (`#ch-journey`):** Rekam jejak 6 *milestone* (ISO 50001, FEM, MCAP, POME, REC PLN, Solar PV) dengan garis progres GSAP `ScrollTrigger`.
- **Official Gallery & Multi-Site Lightbox (`#ch-gallery`):** 12 kartu dokumentasi dengan filter FLIP (*All / Plaques / Certificates / Activities*), modal multi-site, dan *fullscreen zoom viewer*.
- **Numbers & Closing Logo (`#ch-numbers`):** 4 metrik dampak utama + animasi SVG logo & partikel `#swarm`.
- **Solaris Energy Grid & Deep Parallax:** Latar grid energi beranimasi (`#solarisBgCanvas`) dan *multi-layer parallax* yang otomatis berhenti di latar belakang saat Hero 3D aktif/offscreen.

---

## Cara Menjalankan (Local Server)
Karena project menggunakan **JavaScript ES Modules (`<script type="module">`)**, buka project melalui web server lokal (bukan langsung `file://` agar tidak terblokir CORS browser):

```bash
# Menggunakan Node.js
npx serve .

# Atau menggunakan Python
python -m http.server 8080
```
Atau gunakan ekstensi **Live Server** di VS Code, lalu buka `http://localhost:8080`.

---

## Struktur Utama
```text
├── index.html              # Halaman utama (memuat styles/main.css & src/main.js)
├── pabrik-3d-v6.html       # Scene 3D standalone untuk iframe Hero
├── src/                    # JavaScript ES Modules (config, utils, core, animations, features)
├── styles/                 # Modular CSS (base, components, sections, themes)
├── assets/                 # Gambar kegiatan, plakat, sertifikat, scope
├── ARCHITECTURE.md         # Peta modul, dependency graph, dan struktur CSS
├── PROJECT_CONTEXT.md      # Konteks bisnis, lokasi fitur, dan aturan update
└── CHANGELOG.md            # Riwayat perubahan arsitektur & fitur
```

---

## Dependensi Eksternal (CDN)
- **GSAP 3.12.5** & **ScrollTrigger 3.12.5** (cdnjs)
- **Lenis 1.1.18** (jsDelivr)
- **Google Fonts:** Plus Jakarta Sans
- **Three.js r128** (tertanam di `pabrik-3d-v6.html`)
