# TEKNOLOGI.md — Peluk Hujan, Peluk Mentari

Panduan teknologi untuk membangun website baca komik ini: stack, alasan pemilihannya, arsitektur, struktur folder, data, mesin suara, tema, keamanan, performa, pengujian, dan deploy ke Vercel.

Pendamping: `DESIGN.md` (spesifikasi desain) dan `CODING-STYLE.md` (gaya kode).

---

## 1. Ringkasan keputusan

| Lapisan         | Pilihan                                                          | Catatan                                                   |
| --------------- | ---------------------------------------------------------------- | --------------------------------------------------------- |
| Framework       | **Astro 6** (output **statis**)                                  | Wajib **Node 22+**                                        |
| Interaktif      | **Preact** lewat `@astrojs/preact` (island)                      | Hanya untuk pembaca, kontrol tema, layar pembuka          |
| Bahasa          | **TypeScript** mode `strict`                                     |                                                           |
| Styling         | **Tailwind CSS v4** (`@tailwindcss/vite`) + CSS variables        | Konfigurasi di CSS (`@theme`), tanpa `tailwind.config.js` |
| State           | **nanostores** + `@nanostores/persistent` + `@nanostores/preact` | Tema, suara, volume, teks suara, progres                  |
| Data konten     | **Astro Content Collections** + skema Zod                        | Satu file JSON per chapter                                |
| Gambar          | `astro:assets` → `<Picture>` (AVIF + WebP)                       | Dioptimasi saat build                                     |
| Audio & video   | `HTMLAudioElement` + `<video>` bawaan, modul `audio.ts`          | Tanpa dependency                                          |
| Font            | Geist + Geist Mono, self-host (Fonts API Astro 6)                |                                                           |
| Ikon            | `lucide` (SVG, di-inline saat build)                             |                                                           |
| Lint & format   | **Biome**                                                        | Satu alat untuk lint + format                             |
| Uji             | **Vitest** (unit), **Playwright** (alur), **Lighthouse CI**      |                                                           |
| Hosting         | **Vercel**, static output                                        | Header keamanan di `vercel.json`                          |
| Package manager | **pnpm**                                                         | Lockfile wajib di-commit                                  |

### Kenapa statis dan Astro

- **Isi tidak berubah per pembaca.** Gambar, suara, dan teks sama untuk semua orang, jadi semuanya bisa dibuat saat build. Tanpa server = tanpa permukaan serangan di server, tanpa cold start, dan biaya hosting nol.
- **JavaScript minimal.** Astro mengirim HTML biasa; JavaScript hanya dimuat untuk bagian yang interaktif (island). Beranda hampir tanpa JS.
- **Keamanan.** Sepanjang 2026, framework yang menjalankan React Server Components di server berulang kali butuh tambalan keamanan (DoS, cache poisoning, bahkan eksekusi kode jarak jauh). Situs statis tidak menjalankan kode di server, jadi tidak terdampak kelas celah tersebut.
- **CSP bawaan.** Astro 6 punya API Content Security Policy yang stabil untuk halaman statis.

### Alternatif: Next.js (kalau ingin tetap di ekosistem lama)

Boleh, dengan syarat:

- Next.js 16 versi patch terbaru, dan **update rutin** mengikuti jadwal rilis keamanan Next.js.
- `output: 'export'` di `next.config` (tanpa server saat runtime).
- Jangan pakai Server Actions, Cache Components, atau optimasi gambar runtime; gambar dioptimasi saat build dengan `sharp`.
- Sisa dokumen ini tetap berlaku (struktur data, audio, tema, header keamanan), hanya lapisan framework yang berbeda.

---

## 2. Arsitektur

```
Build (pnpm build)
  ├─ Content Collections membaca src/content/chapters/*.json (divalidasi Zod)
  ├─ astro:assets mengubah panel PNG → AVIF/WebP beberapa lebar
  ├─ Halaman statis: /, /baca/1 … /baca/5, /404
  └─ Island Preact dibundel terpisah dan hanya dimuat di halaman yang butuh

Runtime (browser)
  ├─ Skrip tema inline di <head> (mencegah kedip)
  ├─ Island <Pembuka/> (beranda)
  ├─ Island <TemaToggle/> (header)
  └─ Island <Pembaca/> (halaman baca): observer panel, mesin suara, bar, menu
```

Tidak ada API, database, atau cookie. Data per pembaca (tema, suara, progres) hanya di `localStorage` / `sessionStorage` perangkatnya.

---

## 3. Struktur folder

```
peluk-hujan-peluk-mentari/
├─ astro.config.ts
├─ biome.json
├─ package.json
├─ pnpm-lock.yaml
├─ tsconfig.json
├─ vercel.json
├─ playwright.config.ts
├─ lighthouserc.json
├─ public/
│  ├─ audio/                 hujan.webm/.m4a, kelas-ramai, ketuk-hp, tawa-mengejek
│  ├─ video/                 animasi-hujan.webm/.mp4, poster
│  ├─ favicon.svg
│  └─ og.jpg                 1200×630 untuk pratinjau tautan
├─ src/
│  ├─ assets/
│  │  ├─ komik/chapter-1/panel-01.png …   (PNG asli dari konten/komik)
│  │  ├─ sampul.jpg
│  │  ├─ tokoh/aruniya.jpg, mentari.jpg (potongan Ch.1 panel 15)
│  │  └─ logo/upi-putih.png, upi-merah.png
│  ├─ content/
│  │  └─ chapters/1.json … 5.json
│  ├─ content.config.ts       skema Zod
│  ├─ components/
│  │  ├─ astro/               komponen statis (.astro): Header, Hero, DaftarChapter, KartuTokoh, Footer
│  │  └─ islands/             komponen interaktif (.tsx): Pembuka, TemaToggle, Pembaca/…
│  ├─ layouts/Base.astro
│  ├─ lib/
│  │  ├─ audio.ts             mesin suara
│  │  ├─ tema.ts              logika tema
│  │  └─ panel-observer.ts    IntersectionObserver
│  ├─ stores/pengaturan.ts    nanostores
│  ├─ styles/global.css       Tailwind + token
│  └─ pages/
│     ├─ index.astro
│     ├─ baca/[chapter].astro
│     └─ 404.astro
└─ tests/
   ├─ unit/audio.test.ts
   └─ e2e/alur-baca.spec.ts
```

---

## 4. Data konten

### 4.1 Skema (`src/content.config.ts`)

```ts
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const trek = z.enum(['hujan', 'kelas-ramai', 'ketuk-hp', 'tawa-mengejek']);

const chapters = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/chapters' }),
  schema: ({ image }) =>
    z.object({
      nomor: z.number().int().min(1).max(5),
      judul: z.string().min(1),
      status: z.enum(['terbit', 'segera']),
      thumbnail: image(),
      panel: z.array(
        z.object({
          nomor: z.number().int().min(1), // nomor asli dari kreator (Ch.5 melompati 5)
          gambar: image(),
          alt: z.string().min(10),
          teksSuara: z.string().optional(),
          animasi: z.enum(['hujan']).optional(), // Ch.4 panel 2
        }),
      ),
      // Semua suara: loop selama rentang panel terlihat, diputar ulang dari awal saat kembali
      suara: z
        .array(
          z.object({
            trek,
            dari: z.number().int(),
            sampai: z.number().int(),
            gain: z.number().min(0).max(1),
            cue: z.string(),
          }),
        )
        .default([]),
    }),
});

export const collections = { chapters };
```

### 4.2 Contoh `src/content/chapters/4.json` (dipotong)

```json
{
  "nomor": 4,
  "judul": "Embrace the cloud, embrace the darkness",
  "status": "terbit",
  "thumbnail": "../../assets/thumb/chapter-4.jpg",
  "panel": [
    {
      "nomor": 1,
      "gambar": "../../assets/komik/chapter-4/panel-01.png",
      "alt": "Peringatan fiksi. Pulang sekolah, hujan deras…"
    },
    {
      "nomor": 2,
      "gambar": "../../assets/komik/chapter-4/panel-02.png",
      "alt": "Aruniya berdiri sendirian di balkon sekolah…",
      "animasi": "hujan"
    },
    {
      "nomor": 8,
      "gambar": "../../assets/komik/chapter-4/panel-08.png",
      "alt": "Tekanan ini… perlahan menghancurkanku…",
      "teksSuara": "[suara: tawa mengejek]"
    }
  ],
  "suara": [
    { "trek": "tawa-mengejek", "dari": 8, "sampai": 8, "gain": 0.7, "cue": "Tawa mengejek" }
  ]
}
```

Peta suara lengkap Chapter 1–5 dan teks alt semua panel ada di `DESIGN.md` §8 dan Lampiran A–B.

### 4.3 Halaman per chapter

```ts
// src/pages/baca/[chapter].astro (frontmatter)
export async function getStaticPaths() {
  const semua = await getCollection('chapters', (c) => c.data.status === 'terbit');
  return semua.map((c) => ({ params: { chapter: String(c.data.nomor) }, props: { chapter: c } }));
}
```

Kelima chapter berstatus `terbit`. Chapter berstatus `segera` (jika nanti ada) tidak dibuatkan halaman, sehingga rutenya jatuh ke `404.astro`.

---

## 5. Mesin suara (`src/lib/audio.ts`) dan animasi

Tanggung jawab:

1. **Buka kunci** trek chapter aktif saat pembaca menekan "Nyalakan suara" (gesture pengguna): `play()` dalam keadaan `muted`, lalu pause.
2. **Pilih format**: `.webm` jika `canPlayType('audio/webm; codecs="opus"')`, selain itu `.m4a`.
3. **Sinkron dengan panel**: menerima set nomor panel yang terlihat, lalu untuk tiap trek (semuanya `loop = true`):
   - rentang mulai terlihat → `currentTime = 0`, `play()`, fade ke `gain × volume`;
   - rentang tetap terlihat → biarkan berulang (pembaca diam di panel);
   - rentang tidak terlihat lagi → fade ke 0 lalu `pause()`;
   - pembaca kembali → diputar lagi dari awal.
4. **Fade** dengan `requestAnimationFrame` (atau interval 50ms, langkah 0.05).
5. **Visibility**: `visibilitychange` → pause semua / lanjutkan.
6. **Ganti chapter**: hentikan semua trek, buat ulang dari peta chapter baru.
7. **Bersih**: `dispose()` menghentikan semua trek dan melepas listener.

```ts
export interface MesinSuara {
  buka(): Promise<void>;
  sinkron(terlihat: ReadonlySet<number>): void;
  setVolume(v: number): void;
  matikan(): void;
  dispose(): void;
  onCue(cb: (teks: string) => void): () => void;
}
export function buatMesinSuara(peta: readonly Suara[], sumber: SumberTrek): MesinSuara;
```

**Animasi hujan (Ch.4 panel 2)** — komponen kecil `<AnimasiHujan />`:

```html
<video aria-hidden="true" muted loop playsinline preload="metadata"
       poster="/video/animasi-hujan-poster.jpg"
       class="pointer-events-none absolute inset-x-0 top-[19.1%] h-[60.6%] w-full object-cover mix-blend-screen opacity-85">
  <source src="/video/animasi-hujan.webm" type="video/webm" />
  <source src="/video/animasi-hujan.mp4" type="video/mp4" />
</video>
```

Diputar/di-pause oleh observer panel yang sama; tidak diputar bila `prefers-reduced-motion: reduce`. Taruh file video di `public/video/`.

Deteksi panel: `IntersectionObserver` dengan `rootMargin: '-8% 0px -8% 0px'` dan `threshold: 0`, setiap elemen panel diberi `data-panel="N"`.

---

## 6. Tema

- Store `tema` (`'sistem' | 'terang' | 'gelap'`) dengan `@nanostores/persistent` (kunci `phpm-tema`).
- Atribut `data-theme="light|dark"` di `<html>`; token warna di `global.css` (lihat `DESIGN.md` §3.1).
- **Skrip anti-kedip** inline di `<head>` (sebelum CSS), sebagai satu-satunya inline script dan diberi hash di CSP:

```html
<script is:inline>
  (() => {
    try {
      const p = localStorage.getItem('phpm-tema') ?? 'sistem';
      const gelap = p === 'gelap' || (p === 'sistem' && matchMedia('(prefers-color-scheme: dark)').matches);
      document.documentElement.dataset.theme = gelap ? 'dark' : 'light';
    } catch {}
  })();
</script>
```

- Saat `sistem`, dengarkan `matchMedia(...).addEventListener('change', …)` agar tema berubah langsung mengikuti HP.

### Tailwind v4 + token

```css
/* src/styles/global.css */
@import "tailwindcss";

@custom-variant dark (&:where([data-theme="dark"], [data-theme="dark"] *));

@theme {
  --font-sans: "Geist", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "Geist Mono", ui-monospace, monospace;
  --color-bg: var(--bg);
  --color-surface: var(--surface);
  --color-sunken: var(--sunken);
  --color-line: var(--line);
  --color-fg: var(--fg);
  --color-fg-muted: var(--fg-muted);
  --color-accent: var(--accent);
  --color-btn: var(--btn);
  --color-btn-fg: var(--btn-fg);
}

:root {
  --bg: #faf6ef;
  --surface: #ffffff;
  --sunken: #f1e9dc;
  --line: #e6dccb;
  --fg: #2a1e17;
  --fg-muted: #5b4a3e;
  --accent: #9a2a26;
  --btn: #b3322d;
  --btn-fg: #ffffff;
  --bar: rgb(250 246 239 / 0.9);
  color-scheme: light;
}
[data-theme="dark"] {
  --bg: #121719;
  --surface: #1a2124;
  --sunken: #222b2f;
  --line: #2f3a3f;
  --fg: #f2ece2;
  --fg-muted: #c3c8c4;
  --accent: #f0c36a;
  --btn: #f0c36a;
  --btn-fg: #2a1e17;
  --bar: rgb(18 23 25 / 0.88);
  color-scheme: dark;
}
```

Pemakaian: `bg-bg text-fg border-line`, `bg-btn text-btn-fg`, dan seterusnya.

---

## 7. Gambar

- Simpan PNG asli di `src/assets/komik/...`; tampilkan dengan:

```astro
<Picture
  src={panel.gambar}
  alt={panel.alt}
  formats={['avif', 'webp']}
  widths={[480, 720, 1080]}
  sizes="(max-width: 720px) 100vw, 720px"
  loading={i < 3 ? 'eager' : 'lazy'}
  decoding="async"
/>
```

- `fetchpriority="high"` hanya untuk sampul di beranda dan panel 1 di pembaca.
- Folder `konten/web/` berisi versi WebP siap pakai, berguna untuk pratinjau atau jika tidak memakai `astro:assets`.

---

## 8. Keamanan

### 8.1 `vercel.json`

```json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "cleanUrls": true,
  "trailingSlash": false,
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "Strict-Transport-Security",
          "value": "max-age=63072000; includeSubDomains; preload"
        },
        { "key": "X-Content-Type-Options", "value": "nosniff" },
        { "key": "X-Frame-Options", "value": "DENY" },
        { "key": "Referrer-Policy", "value": "strict-origin-when-cross-origin" },
        {
          "key": "Permissions-Policy",
          "value": "camera=(), microphone=(), geolocation=(), payment=(), usb=()"
        },
        { "key": "Cross-Origin-Opener-Policy", "value": "same-origin" }
      ]
    },
    {
      "source": "/(_astro|audio|video)/(.*)",
      "headers": [{ "key": "Cache-Control", "value": "public, max-age=31536000, immutable" }]
    }
  ]
}
```

### 8.2 Content Security Policy

Aktifkan CSP bawaan Astro 6 (hash otomatis untuk skrip & style). Kebijakan target:

```
default-src 'self';
img-src 'self' data:;
media-src 'self';
font-src 'self';
style-src 'self';
script-src 'self' (+ hash skrip tema);
connect-src 'self';
frame-ancestors 'none';
base-uri 'self';
form-action 'none';
object-src 'none';
upgrade-insecure-requests
```

Jika memakai Vercel Analytics, tambahkan domainnya secara eksplisit ke `script-src` / `connect-src`.

### 8.3 Lainnya

- Tidak ada rahasia/API key di repo. Tidak ada variabel `PUBLIC_*` berisi data sensitif.
- Dependabot (atau Renovate) aktif; `pnpm audit --prod` di CI, build gagal jika ada temuan _high/critical_.
- Kunci versi dengan lockfile; upgrade lewat PR.
- Aktifkan **Deployment Protection** untuk preview jika belum ingin publik.

---

## 9. Performa

Target (diukur Lighthouse mode mobile dan data lapangan):

| Metrik                                                        | Target                    |
| ------------------------------------------------------------- | ------------------------- |
| LCP                                                           | < 2,5 s (beranda: sampul) |
| INP                                                           | < 200 ms                  |
| CLS                                                           | < 0,1                     |
| JS beranda                                                    | < 30 KB gzip              |
| JS pembaca                                                    | < 60 KB gzip              |
| Lighthouse Performance / Accessibility / Best Practices / SEO | ≥ 95                      |

Cara mencapainya:

- Island dengan `client:idle` (TemaToggle), `client:load` (Pembaca, Pembuka).
- Semua `<img>` punya `width` dan `height`.
- Audio `preload="none"` sampai pembaca menekan "Nyalakan suara".
- Video hujan `preload="metadata"` (±2,6 MB WebM), hanya di halaman Chapter 4.
- Font self-host + `preload` untuk Geist Regular, `font-display: swap`.
- Hindari library animasi; pakai CSS transition.

---

## 10. Pengujian dan CI

### Skrip `package.json`

```json
{
  "scripts": {
    "dev": "astro dev",
    "build": "astro check && astro build",
    "preview": "astro preview",
    "lint": "biome check .",
    "format": "biome format --write .",
    "test": "vitest run",
    "test:e2e": "playwright test",
    "lhci": "lhci autorun"
  },
  "engines": { "node": ">=22" }
}
```

### GitHub Actions (ringkas)

1. `pnpm install --frozen-lockfile`
2. `pnpm lint` → `pnpm test` → `pnpm build`
3. `pnpm test:e2e` di atas `astro preview`
4. `pnpm lhci` (gagal jika skor turun di bawah ambang)

### Skenario Playwright wajib

- Layar pembuka muncul sekali, bisa dilewati, lalu beranda tampil.
- Tombol tema mengubah `data-theme` dan tersimpan setelah reload.
- `/baca/1`: tidak ada kartu suara, `data-suara="nyala"` bawaan; tombol sebelumnya nonaktif; menu chapter terbuka; navigasi ke Chapter 2.
- `/baca/6` → halaman 404.
- `/baca/4`: animasi hujan di panel 2 diputar saat terlihat dan berhenti saat digulir lewat; dengan reduced motion tidak diputar.
- Pemeriksaan aksesibilitas otomatis dengan `@axe-core/playwright` di semua halaman.

---

## 11. Deploy ke Vercel

1. Buat repo GitHub, push.
2. Vercel → **Add New → Project** → impor repo. Preset **Astro** terdeteksi otomatis. Output: static (`dist/`).
   - **Project Name: `peluk-hujanmentari`** → alamat: **https://peluk-hujanmentari.vercel.app**
3. **Settings → General → Node.js Version: 22.x.**
4. Domain: tambahkan domain sendiri (opsional) di **Settings → Domains**.
5. Setiap push ke `main` = produksi; branch lain = preview URL untuk direview Alika.

---

## 12. Daftar periksa sebelum rilis

- [ ] Sampul resmi menggantikan `sampul-sementara.jpg`
- [ ] Teks alt Chapter 2–5 dirapikan kreator (draf ada di `DESIGN.md` Lampiran B)
- [ ] Nama tokoh dikonfirmasi: Aruniya (sinopsis) vs Arinaya (beberapa panel)
- [ ] Panel 5 Chapter 5 dikonfirmasi memang tidak ada
- [ ] Gain suara dicek di HP sungguhan
- [ ] Gambar OG 1200×630 dan favicon dibuat
- [ ] Lighthouse ≥ 95 di empat kategori
- [ ] Uji di Safari iOS (unlock audio, `playsinline`), Chrome Android, dan desktop
- [ ] Header keamanan terpasang (cek di securityheaders.com)
- [ ] Izin pemakaian karya dan logo UPI sudah dikonfirmasi
