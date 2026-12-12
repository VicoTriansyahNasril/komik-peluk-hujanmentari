# CODING-STYLE.md — Peluk Hujan, Peluk Mentari

Aturan gaya kode supaya proyek rapi, konsisten, dan mudah dirawat. Berlaku untuk semua kontributor (termasuk asisten AI). Kalau ragu, ikuti aturan di sini; kalau aturan ini tidak mencakup, ikuti default Biome.

---

## 1. Prinsip

1. **Sederhana dulu.** Tulis kode paling jelas yang menyelesaikan masalah. Abstraksi hanya setelah pola muncul tiga kali.
2. **Statis dulu.** Kalau sesuatu bisa dibuat saat build, jangan lakukan di browser.
3. **Data, bukan kode.** Isi komik (panel, alt, suara) ada di `src/content/`, bukan di komponen.
4. **Aksesibel sejak awal.** Bukan tambahan di akhir.
5. **Tanpa dependency yang tidak perlu.** Setiap paket baru harus punya alasan tertulis di PR.

---

## 2. Bahasa dan penamaan

| Hal               | Aturan                                                                       | Contoh                                                       |
| ----------------- | ---------------------------------------------------------------------------- | ------------------------------------------------------------ |
| Bahasa identifier | **Bahasa Indonesia** untuk istilah domain; istilah teknis umum tetap Inggris | `chapter`, `panel`, `teksSuara`, `buatMesinSuara`, `onClick` |
| Teks UI           | Bahasa Indonesia, huruf kalimat (bukan Title Case)                           | `Mulai Baca`, `Semua Chapter`                                |
| Komponen          | `PascalCase`, satu komponen per file                                         | `DaftarChapter.astro`, `TemaToggle.tsx`                      |
| Fungsi, variabel  | `camelCase`, fungsi diawali kata kerja                                       | `sinkronSuara()`, `panelTerlihat`                            |
| Konstanta modul   | `SCREAMING_SNAKE_CASE`                                                       | `FADE_LANGKAH = 0.05`                                        |
| Tipe / interface  | `PascalCase`, tanpa prefiks `I`                                              | `Chapter`, `PetaSuara`                                       |
| File non-komponen | `kebab-case.ts`                                                              | `panel-observer.ts`                                          |
| Boolean           | awali `is`/`sudah`/`bisa`/`ada`                                              | `sudahDibuka`, `adaSuara`                                    |
| Kunci storage     | prefiks `phpm-`                                                              | `phpm-tema`, `phpm-suara`, `phpm-progres`                    |
| CSS variable      | `kebab-case`                                                                 | `--fg-muted`                                                 |

---

## 3. TypeScript

- `tsconfig` turunan `astro/tsconfigs/strictest`.
- **Dilarang** `any`. Pakai `unknown` lalu persempit.
- Hindari `as` kecuali di batas sistem (DOM, JSON); beri komentar alasannya.
- `type` untuk union/alias, `interface` untuk bentuk objek publik.
- Ekspor **bernama** (named export). Default export hanya jika diwajibkan framework.
- Fungsi publik punya tipe kembalian eksplisit.
- Tidak ada `enum` TypeScript; pakai union string atau `as const`.
- Nilai yang bisa kosong: `undefined`, bukan `null` (kecuali API DOM).
- Penanganan galat: `try/catch` hanya di batas I/O (storage, audio `play()`); jangan telan galat diam-diam tanpa komentar.

```ts
// ✅
export type Tema = 'sistem' | 'terang' | 'gelap';
export function temaEfektif(pilihan: Tema, sistemGelap: boolean): 'terang' | 'gelap' {
  if (pilihan === 'sistem') return sistemGelap ? 'gelap' : 'terang';
  return pilihan;
}

// ❌
export default function (t: any) {
  return t == 'gelap' ? 1 : 0;
}
```

---

## 4. Komponen

### 4.1 Astro (`.astro`) untuk yang statis

- Props diketik dengan `interface Props`.
- Tidak ada state, tidak ada event handler.
- Markup semantik: `header`, `main`, `nav`, `section` + `aria-labelledby`, `ol` untuk daftar chapter, `figure` untuk tokoh.

```astro
---
interface Props { judul: string; terbit: number; total: number }
const { judul, terbit, total } = Astro.props;
---
<div class="mb-2 flex items-center gap-3">
  <h2 id="ch-h" class="grow border-l-3 border-accent pl-3 text-xl font-semibold tracking-tight">{judul}</h2>
  <span class="text-[13px] text-fg-muted">{terbit} dari {total} terbit</span>
</div>
```

### 4.2 Preact (`.tsx`) hanya untuk yang interaktif

- Komponen fungsi + hooks. Tidak ada class component.
- Logika non-UI (audio, observer, tema) di `src/lib/`, bukan di komponen.
- Efek samping selalu dibersihkan di `return` dari `useEffect`.
- State bersama lewat `nanostores`; state lokal lewat `useState`.
- Hindari `useEffect` untuk data turunan; hitung langsung saat render.
- Direktif hydration: `client:load` hanya untuk Pembaca dan Pembuka; selainnya `client:idle` atau `client:visible`.

### 4.3 Ukuran

- File komponen ≤ 200 baris. Lebih dari itu, pecah.
- Fungsi ≤ 40 baris, maksimal 3 tingkat indentasi.

---

## 5. Styling (Tailwind v4)

- **Warna hanya dari token** (`bg-bg`, `text-fg`, `text-fg-muted`, `border-line`, `bg-btn`, `text-accent`). Dilarang hex langsung di markup.
- Nilai di luar skala Tailwind hanya jika ada di `DESIGN.md` (mis. `text-[15.5px]`, `w-[240px]`).
- Urutan kelas mengikuti urutan otomatis (sort classes Biome/Prettier plugin): layout → box → tipografi → warna → efek → state.
- Gaya yang berulang ≥ 3 kali dijadikan komponen, **bukan** `@apply`.
- `@apply` hanya di `global.css` untuk elemen dasar (`body`, `:focus-visible`).
- Responsif mobile-first: kelas dasar untuk HP, `sm:`/`md:` untuk layar lebih besar.
- Gerak: selalu sediakan `motion-reduce:` (mis. `transition-transform motion-reduce:transition-none`).
- Tidak ada `!important`.

---

## 6. Aksesibilitas (wajib)

- Tombol = `<button type="button">`, tautan = `<a href>`. Jangan `div` dengan `onClick`.
- Tombol ikon wajib `aria-label`.
- Toggle: `aria-pressed`; menu/panel: `aria-expanded` + `aria-controls`; switch: `role="switch"` + `aria-checked`.
- Status dinamis (memuat, cue suara): `role="status"` / `aria-live="polite"`. Galat: `role="alert"`.
- Fokus terlihat: `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent`.
- Target sentuh ≥ 44 × 44 px.
- Setiap panel wajib `alt` deskriptif (minimal 10 karakter, divalidasi skema).
- Gambar dekoratif: `alt=""` + `aria-hidden="true"`.

---

## 7. Audio, storage, dan browser API

- Semua akses `localStorage`, `sessionStorage`, `matchMedia`, dan `Audio` dibungkus `try/catch` (mode privat/peramban lama bisa melempar galat).
- Jangan memutar audio tanpa gesture pengguna.
- `play()` selalu ditangani `.catch()`.
- Listener global (`scroll`, `visibilitychange`, `matchMedia`) wajib dilepas saat unmount.
- Gunakan `{ passive: true }` untuk listener scroll.

---

## 8. Format dan lint (Biome)

`biome.json` minimal:

```json
{
  "$schema": "https://biomejs.dev/schemas/latest/schema.json",
  "formatter": { "indentStyle": "space", "indentWidth": 2, "lineWidth": 100 },
  "javascript": {
    "formatter": { "quoteStyle": "single", "semicolons": "always", "trailingCommas": "all" }
  },
  "linter": {
    "rules": {
      "recommended": true,
      "suspicious": { "noExplicitAny": "error" },
      "style": { "noDefaultExport": "warn", "useConst": "error" },
      "a11y": { "recommended": true }
    }
  }
}
```

- Indentasi 2 spasi, tanda kutip tunggal di TS, tanda kutip ganda di HTML/Astro, titik koma, trailing comma.
- Impor diurutkan otomatis: paket luar → alias `@/` → relatif.
- Alias path: `@/` → `src/`.

---

## 9. Komentar dan dokumentasi

- Komentar menjelaskan **kenapa**, bukan **apa**.
- JSDoc singkat untuk fungsi publik di `src/lib/`.
- `TODO` wajib ada nama/isu: `// TODO(#12): ganti sampul sementara`.
- Perubahan desain → perbarui `DESIGN.md` di PR yang sama.

---

## 10. Git

- Branch: `fitur/…`, `perbaikan/…`, `konten/…`, `chore/…`.
- Commit mengikuti **Conventional Commits** (pesan boleh bahasa Indonesia):
  - `feat(pembaca): tambah teks suara di panel`
  - `fix(audio): hentikan suara saat tab disembunyikan`
  - `content(ch2): tambah teks alt panel 1–10`
  - `style: rapikan urutan kelas`
  - `chore(deps): update astro`
- Satu PR = satu topik, dengan tangkapan layar (gelap & terang, HP & desktop) untuk perubahan UI.
- Main dilindungi: wajib CI hijau dan 1 review.

---

## 11. Aset

- Nama file: `kebab-case`, tanpa spasi (`panel-01.png`, `ketuk-hp.webm`).
- Panel asli disimpan di `src/assets/` (biarkan Astro mengoptimasi). Jangan commit versi hasil optimasi.
- Audio di `public/audio/`, selalu berpasangan `.webm` + `.m4a`, nama sama.
- Ukuran maksimum per file di repo: 5 MB. Lebih besar → kompres dulu.

---

## 12. Checklist PR

- [ ] `pnpm lint`, `pnpm test`, `pnpm build` lulus
- [ ] Dicek di mode terang **dan** gelap
- [ ] Dicek di lebar 360px dan ≥ 1280px
- [ ] Navigasi keyboard berfungsi, fokus terlihat
- [ ] Tidak ada warna hex langsung di markup
- [ ] Tidak ada `any`, `console.log`, atau kode mati
- [ ] `DESIGN.md` diperbarui jika ada perubahan visual/perilaku
