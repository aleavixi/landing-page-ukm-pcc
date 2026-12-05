# UKM PCC Official Website

Website resmi **UKM PCC (Polytechnic Computer Club)** Politeknik Negeri Semarang. Proyek ini merupakan website multi-halaman statis yang responsif, cepat, dan interaktif, dibangun dengan Astro dan Tailwind CSS v4.

## Halaman

- `/` — Beranda: pengenalan singkat, statistik, pratinjau struktur, kegiatan, dan galeri.
- `/tentang` — Profil organisasi, visi, misi, dan 7-Layers PCC.
- `/struktur` — Struktur kepengurusan resmi periode 2026/2027.
- `/kegiatan` — Daftar program kerja dengan filter kategori.
- `/galeri` — Dokumentasi kegiatan dengan filter kategori dan lightbox.
- `/kontak` — Kanal komunikasi resmi, sekretariat, dan informasi keanggotaan.

## Teknologi

- **[Astro](https://astro.build/)** — Framework web untuk output statis berperforma tinggi.
- **[Tailwind CSS v4](https://tailwindcss.com/)** (`@tailwindcss/vite`) — Utility-first styling dengan token warna resmi PCC.
- **[Lucide Icons](https://lucide.dev/)** (`lucide-astro`) — Ikon vektor ringan dan konsisten.
- **Astro Client Router** — Transisi antar halaman tanpa memuat ulang penuh.
- **Intersection Observer API** — Scroll reveal dan animasi count-up yang menghormati `prefers-reduced-motion`.
- **Google Fonts** — Tipografi **Plus Jakarta Sans**.

## Fitur

- **Desain responsif** dari 320px hingga 1920px dengan layout fluida berbasis Grid/Flexbox dan `clamp()`.
- **Navbar adaptif** — Berubah saat halaman di-scroll, indikator halaman aktif, dan drawer mobile yang halus.
- **Loading screen awal** — Hanya tampil pada pemuatan pertama dalam satu sesi; tidak muncul saat navigasi antar halaman.
- **Animasi terarah** — Hero fade-up, image fade/scale, scroll reveal berjenjang, hover transition, dan count-up statistik.
- **Galeri** — Filter kategori, *load more*, hover zoom, dan lightbox dengan navigasi keyboard (`ArrowLeft`, `ArrowRight`, `Escape`).
- **Aksesibilitas** — Skip link, fokus yang terlihat, label ARIA, kontras warna, dan dukungan `prefers-reduced-motion`.
- **Data terpusat** — Seluruh data anggota, kegiatan, galeri, dan navigasi berada di `src/data/`.

## Struktur Proyek

```text
├── public/
│   └── assets/
│       ├── logo/                 # Logo resmi UKM PCC
│       ├── members/              # Foto resmi pengurus
│       ├── activities/           # Foto kegiatan
│       └── gallery/              # Foto dokumentasi galeri
├── src/
│   ├── components/
│   │   ├── Navbar.astro
│   │   ├── Footer.astro
│   │   ├── PageHeader.astro
│   │   ├── SectionHeading.astro
│   │   ├── Hero.astro
│   │   ├── About.astro
│   │   ├── Statistics.astro
│   │   ├── Organization.astro
│   │   ├── Activities.astro
│   │   ├── Gallery.astro
│   │   ├── GalleryGrid.astro
│   │   ├── GalleryCard.astro
│   │   ├── ActivityCard.astro
│   │   ├── MemberCard.astro
│   │   └── CTA.astro
│   ├── data/
│   │   ├── about.js              # Profil, visi, misi, 7-Layers
│   │   ├── members.js            # Data resmi pengurus
│   │   ├── organization.js       # Turunan struktur organisasi
│   │   ├── activities.js         # Data kegiatan
│   │   ├── gallery.js            # Data galeri
│   │   └── navigation.js         # Navigasi, kontak, media sosial
│   ├── layouts/
│   │   └── Layout.astro          # SEO, preloader, Client Router, reveal observer
│   ├── pages/
│   │   ├── index.astro
│   │   ├── tentang.astro
│   │   ├── struktur.astro
│   │   ├── kegiatan.astro
│   │   ├── galeri.astro
│   │   └── kontak.astro
│   └── styles/
│       └── global.css
├── astro.config.mjs
├── package.json
└── README.md
```

## Sumber Data

Data organisasi, kegiatan, dan dokumentasi diselaraskan dengan situs resmi **[ukmpcc.org](https://ukmpcc.org/)**. Nama, jabatan, dan foto pengurus mengikuti struktur resmi periode 2026/2027.

## Cara Menjalankan

Pastikan **Node.js** LTS dan **npm** telah terpasang.

```bash
npm install
npm run dev
```

Buka alamat yang ditampilkan di terminal, umumnya `http://localhost:4321`.

### Build produksi

```bash
npm run build
npm run preview
```

Hasil build statis berada di folder `dist/` dan siap di-deploy ke Vercel, Netlify, GitHub Pages, atau hosting statis lainnya.

## Memperbarui Konten

- **Pengurus & struktur**: edit `src/data/members.js`, lalu sesuaikan `src/data/organization.js` bila perlu.
- **Profil, visi, misi, 7-Layers**: edit `src/data/about.js`.
- **Kegiatan**: edit `src/data/activities.js` dan tambahkan foto ke `public/assets/activities/`.
- **Galeri**: edit `src/data/gallery.js` dan tambahkan foto ke `public/assets/gallery/`.
- **Kontak & media sosial**: edit `src/data/navigation.js`.
