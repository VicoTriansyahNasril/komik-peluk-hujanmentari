# Peluk Hujan, Peluk Mentari — website baca komik

Website baca webtoon **Peluk Hujan, Peluk Mentari** karya Salmalika Savita (Alika). Lima chapter, tamat, dengan suara.

Website ini dikembangkan oleh [Vico Triansyah Nasril](https://github.com/VicoTriansyahNasril) untuk mendukung publikasi webtoon Salmalika, supaya ceritanya bisa dibaca dengan nyaman di ponsel maupun desktop.

Alamat produksi: https://peluk-hujanmentari.vercel.app (nama proyek Vercel: `peluk-hujanmentari`).

## Kredit

| Bagian                                   | Oleh                                                              |
| ---------------------------------------- | ----------------------------------------------------------------- |
| Webtoon: cerita, tokoh, ilustrasi, suara | Salmalika Savita (Alika), Pendidikan Multimedia UPI Kampus Cibiru |
| Website: pengembangan dan deployment     | Vico Triansyah Nasril                                             |

## Stack

Astro 7 (output statis) · Preact island · Tailwind CSS v4 · TypeScript strict · nanostores · Biome · Vitest · Playwright. Detailnya ada di [docs/TEKNOLOGI.md](docs/TEKNOLOGI.md).

## Menjalankan

Butuh Node 22.23.4+ dan pnpm (`corepack enable pnpm`).

```sh
pnpm install
pnpm dev          # http://localhost:4321
pnpm build        # astro check + build ke dist/
pnpm preview
pnpm lint         # Biome
pnpm test         # unit (Vitest)
pnpm test:e2e     # alur + aksesibilitas (Playwright + axe), butuh `pnpm build` dulu
```

## Struktur

| Path                           | Isi                                                                                               |
| ------------------------------ | ------------------------------------------------------------------------------------------------- |
| `src/content/chapters/*.json`  | Data chapter: panel, teks alt, teks suara, peta suara (divalidasi Zod di `src/content.config.ts`) |
| `src/assets/`                  | Panel komik (WebP 1080 px), thumbnail, sampul, tokoh, logo — dioptimasi ke AVIF/WebP saat build   |
| `public/audio`, `public/video` | Suara `.webm` + `.m4a`, animasi hujan Ch.4                                                        |
| `src/pages/`                   | `/`, `/baca/1`…`/baca/5`, `404`                                                                   |
| `src/components/astro/`        | Komponen statis                                                                                   |
| `src/components/islands/`      | Komponen interaktif (pembuka, tema, daftar chapter, pembaca)                                      |
| `src/lib/`                     | Mesin suara, tema, observer panel                                                                 |
| `src/stores/pengaturan.ts`     | Tema, suara, volume, teks suara, progres baca (localStorage, kunci `phpm-*`)                      |
| `docs/`                        | `DESIGN.md`, `TEKNOLOGI.md`, `CODING-STYLE.md`, sumber canvas desain                              |

## Catatan

- Sumber panel memakai versi WebP 1080 px dari paket konten, karena beberapa PNG asli (hingga 12,8 MB) melebihi batas 5 MB per file di repo.
- **Astro 7, bukan Astro 6** seperti di `docs/TEKNOLOGI.md`: Astro < 7.2.8 punya celah critical (GHSA-26w7-cxv4-gfx2, RCE lewat optimasi gambar AVIF) dan sharp < 0.35.4 punya celah high. Sisa dokumen tetap berlaku.
- Daftar periksa rilis ada di `docs/TEKNOLOGI.md` §12.

## Deploy

Impor repo di Vercel (preset Astro terdeteksi otomatis), Project Name `peluk-hujanmentari`, Node.js 22.x. Header keamanan ada di `vercel.json`; CSP dibuat Astro per halaman.

---

Konten webtoon (cerita, tokoh, ilustrasi, dan suara) © Salmalika Savita. Kode website © Vico Triansyah Nasril. Logo milik Universitas Pendidikan Indonesia. Tidak untuk digunakan ulang tanpa izin.
