# DESIGN.md — Peluk Hujan, Peluk Mentari

Spesifikasi desain lengkap untuk website baca komik **Peluk Hujan, Peluk Mentari**. Dokumen ini jadi acuan tunggal saat implementasi: semua warna, ukuran, teks, layar, kondisi, dan perilaku suara ada di sini.

- Desain interaktif (canvas): https://claude.ai/artifact/HJPNm77CH5nw3SYwgvxBVQ
- Sumber file desain: folder `desain/` (format `.dc.html` + `canvas.json`)
- Konten asli: folder `konten/`
- Teknologi dan gaya kode: `TEKNOLOGI.md` dan `CODING-STYLE.md`

---

## 1. Tentang karya

| Hal             | Isi                                                                                                                                                        |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Judul           | Peluk Hujan, Peluk Mentari                                                                                                                                 |
| Kreator         | Salmalika Savita (nama pena: **Alika**)                                                                                                                    |
| Konteks         | Tugas akhir Pendidikan Multimedia, UPI Kampus Cibiru. Skripsi: _Eksplorasi Humor dalam Ilustrasi Digital Kampanye Anti-Depresi: Studi pada Audiens Remaja_ |
| Tokoh utama     | **Aruniya** (dipanggil "Naya"), 17 tahun, kelas XI IPS, dan **Mentari**                                                                                    |
| Tokoh pendukung | Bella, Lio, Alina (teman sekelas, "Klub Remedial")                                                                                                         |
| Format          | Webtoon vertikal, 5 chapter, tamat                                                                                                                         |
| Pesan           | Gagal itu wajar, setiap orang punya "badai" masing-masing, dan minta tolong bukan tanda lemah                                                              |

### Daftar chapter

| No  | Judul chapter                           | Status         | Jumlah panel | Gambar kecil                     |
| --- | --------------------------------------- | -------------- | ------------ | -------------------------------- |
| 1   | What a weird day!                       | Terbit         | 15           | `web/gambar/thumb-chapter-1.jpg` |
| 2   | Some realization                        | Terbit         | 10           | `web/gambar/thumb-chapter-2.jpg` |
| 3   | A mask called happiness                 | Terbit         | 10           | `web/gambar/thumb-chapter-3.jpg` |
| 4   | Embrace the cloud, embrace the darkness | Terbit         | 13           | `web/gambar/thumb-chapter-4.jpg` |
| 5   | Peluk hujan, peluk mentari              | Terbit (tamat) | 15           | `web/gambar/thumb-chapter-5.jpg` |

> **Penomoran Chapter 5:** file dari kreator bernomor PANEL 1–4 lalu 6–16 (tidak ada PANEL 5). Isinya tetap nyambung (panel 4 → 6), jadi nama file dibiarkan sesuai aslinya (`panel-01` … `panel-04`, `panel-06` … `panel-16`). Website menampilkannya berurutan, 15 panel. Di folder Drive revisi (Des 2026) kreator menomori ulang jadi PANEL 1–15, jadi PANEL 5–15 di Drive = `panel-06` … `panel-16` di repo (mis. PANEL 9 (REVISI) = `panel-10`).

> **Nama tokoh:** sinopsis resmi dari kreator memakai **Aruniya**. Beberapa panel menulis "ARINAYA" (Ch.1 panel 5, Ch.5 panel 3, 6, 9), sedangkan Ch.1 panel 3 menulis "ARUNIYA". Website mengikuti sinopsis: **Aruniya**. Teks di dalam gambar panel tidak diubah.

### Sinopsis (dari kreator, dipakai apa adanya di beranda)

> Di tengah riuhnya kehidupan sekolah, Aruniya menemukan pelarian kecil melalui doodle dan gambar-gambar sederhana yang sering ia buat. Hingga suatu hari, ia bertemu Mentari, gadis misterius yang hadir di tengah derasnya hujan dan perlahan membawa warna baru dalam hari-harinya. Bersama Mentari, akankah Aruniya menemukan cahaya di balik mendung yang selama ini menyelimuti hatinya?

---

## 2. Prinsip desain

1. **Komik adalah bintangnya.** UI tenang, panel tampil penuh lebar tanpa jarak, dan tidak ada dekorasi yang bersaing dengan gambar.
2. **Hujan & mentari.** Mode gelap = _hujan_ (abu kebiruan, aksen emas), mode terang = _mentari_ (krem hangat, aksen merah jaket Aruniya). Tema mengikuti HP secara bawaan.
3. **Satu kolom di tengah.** Mengikuti tampilan lama Loud Inside yang disukai: sampul besar di tengah, judul, sinopsis, satu tombol bulat besar, lalu daftar chapter.
4. **Suara nyala secara bawaan.** Tidak ada kartu pertanyaan; suara berbunyi begitu peramban mengizinkan (paling lambat setelah ketukan pertama), dan bisa dimatikan lewat tombol speaker di bar atas.
5. **Ramah semua pembaca.** Kontras AA, tombol ≥ 44 px, teks alt di setiap panel, teks suara untuk yang membaca tanpa audio, dan menghormati `prefers-reduced-motion`.
6. **Tanpa catatan desain di produk akhir.** Teks seperti "pratinjau 4 dari 15" hanya ada di canvas, tidak di website.

---

## 3. Design tokens

### 3.1 Warna

Semua warna dipasang sebagai CSS variable di `:root` (terang) dan `[data-theme="dark"]` (gelap).

| Token          | Fungsi                          | Gelap — _hujan_      | Terang — _mentari_      |
| -------------- | ------------------------------- | -------------------- | ----------------------- |
| `--bg`         | Latar halaman                   | `#121719`            | `#FAF6EF`               |
| `--surface`    | Kartu, lembar                   | `#1A2124`            | `#FFFFFF`               |
| `--sunken`     | Kontrol segmen, skeleton, track | `#222B2F`            | `#F1E9DC`               |
| `--line`       | Garis tipis, border             | `#2F3A3F`            | `#E6DCCB`               |
| `--fg`         | Teks utama                      | `#F2ECE2`            | `#2A1E17`               |
| `--fg-muted`   | Teks sekunder                   | `#C3C8C4`            | `#5B4A3E`               |
| `--accent`     | Teks/ikon aksen, progres        | `#F0C36A` (emas)     | `#9A2A26` (merah tua)   |
| `--btn`        | Latar tombol utama              | `#F0C36A`            | `#B3322D`               |
| `--btn-fg`     | Teks tombol utama               | `#2A1E17`            | `#FFFFFF`               |
| `--bar`        | Header/bar blur                 | `rgba(18,23,25,.88)` | `rgba(250,246,239,.90)` |
| `--switch-off` | Track switch mati               | `#3C484D`            | `#D9CDB9`               |
| `--caption-bg` | Label teks suara di panel       | `rgba(18,23,25,.82)` | sama                    |
| `--panel-bg`   | Latar di balik panel            | `#FFFFFF`            | `#FFFFFF`               |

**Kontras (WCAG):**

| Pasangan                          | Rasio    |
| --------------------------------- | -------- |
| `--fg` di `--bg` gelap            | 15.4 : 1 |
| `--fg-muted` di `--bg` gelap      | 10.7 : 1 |
| `--accent` emas di `--bg` gelap   | 10.9 : 1 |
| teks tombol di tombol emas        | 9.8 : 1  |
| `--fg` di `--bg` terang           | 15.0 : 1 |
| `--fg-muted` di `--bg` terang     | 7.8 : 1  |
| `--accent` merah di `--bg` terang | 7.1 : 1  |
| putih di tombol merah `#B3322D`   | 6.2 : 1  |

Semua lulus AA (≥ 4.5 : 1), sebagian besar AAA.

**Asal warna:** emas dari lettering judul, merah dari jaket Aruniya, abu kebiruan dari langit hujan dan rok seragam, krem dari kertas doodle.

### 3.2 Tipografi

| Peran                             | Font       | Ukuran / tinggi baris           | Tebal   | Tracking             |
| --------------------------------- | ---------- | ------------------------------- | ------- | -------------------- |
| Judul halaman (h1 beranda)        | Geist      | `clamp(30px, 6vw, 40px)` / 1.08 | 600     | −0.03em              |
| Judul seksi (h2)                  | Geist      | 20px / 1.2                      | 600     | −0.02em              |
| Judul layar khusus (gagal, tamat) | Geist      | 18–24px / 1.2                   | 600     | −0.02em              |
| Sinopsis                          | Geist      | 15.5px / 1.65                   | 400     | 0                    |
| Body                              | Geist      | 14px / 1.5                      | 400     | 0                    |
| Kecil / meta                      | Geist      | 12.5–13px / 1.5                 | 400–500 | 0                    |
| Overline (label kapital)          | Geist Mono | 10.5–11.5px                     | 500     | 0.10–0.24em, KAPITAL |
| Judul chapter di daftar           | Geist      | 15px / 1.3                      | 600     | 0                    |

- Font: **Geist** dan **Geist Mono** (self-host, `font-display: swap`).
- Hanya label overline yang ditulis kapital; judul dan tombol pakai huruf kalimat.

### 3.3 Spasi, radius, bayangan

- **Grid spasi 4 px:** 4, 6, 8, 10, 12, 14, 16, 20, 24, 32, 40, 48.
- **Lebar konten maksimal:** 680px, padding samping 20px (16px di header).
- **Radius:** 9–12px (kontrol & thumbnail), 16–20px (kartu), 18px (sampul), 999px (tombol pil, chip, segmen tema).
- **Bayangan:** hanya di sampul (`0 28px 60px -28px rgba(0,0,0,.6)`) dan item segmen terpilih (`0 1px 2px rgba(0,0,0,.12), 0 2px 8px rgba(0,0,0,.10)`). Kartu cukup border 1px `--line`.

### 3.4 Gerak

| Gerak                                         | Durasi                           | Easing                      |
| --------------------------------------------- | -------------------------------- | --------------------------- |
| Bar pembaca muncul/sembunyi                   | 300ms                            | `cubic-bezier(.22,1,.36,1)` |
| Konten layar pembuka masuk (fade + naik 10px) | 800ms                            | `cubic-bezier(.22,1,.36,1)` |
| Layar pembuka keluar (fade + blur 8px)        | 600ms                            | `ease`                      |
| Fade suara                                    | 50ms per langkah 0.05 (±1 detik) | linear                      |

Dengan `prefers-reduced-motion: reduce`, transisi dimatikan dan layar pembuka dipersingkat ke 1,6 detik.

### 3.5 Ikon

- Garis 1.8px, `stroke-linecap: round`, warna `currentColor`, ukuran 16–20px (26px di kartu Mentari).
- Ikon yang dipakai: kembali (chevron kiri/kanan), speaker on/off, slider (pengaturan), HP (tema sistem), matahari (terang), awan hujan (gelap), play (segitiga), wifi putus, awan (chapter belum terbit).
- Rekomendasi: **lucide** (`chevron-left`, `chevron-right`, `volume-2`, `volume-x`, `sliders-horizontal`, `smartphone`, `sun`, `cloud-rain`, `play`, `wifi-off`, `cloud`).
- **Tanpa emoji.**

---

## 4. Peta layar dan alur

```
Layar pembuka (sekali per sesi)
        │  2,4 dtk / ketuk / "Lewati"
        ▼
     Beranda ──────────► Pembaca Chapter N ──► Akhir chapter ──► Chapter N+1
        ▲                      │                                    │
        └──────── kembali ─────┘                     (setelah Ch.5) ▼
                                                    "Tamat" → beranda
```

Rute:

| Rute                       | Layar                             |
| -------------------------- | --------------------------------- |
| `/`                        | Layar pembuka → Beranda           |
| `/baca/1` … `/baca/5`      | Pembaca                           |
| rute lain (mis. `/baca/6`) | 404 "Chapter ini tidak ditemukan" |

---

## 5. Layar pembuka (intro kreator)

Mengikuti splash Loud Inside, dengan perbaikan.

- **Isi (di tengah, vertikal):**
  1. Logo UPI tinggi 44px (`upi-putih.png` di gelap, `upi-merah.png` di terang)
  2. `KARYA` — Geist Mono 11px, tracking 0.24em, `--fg-muted`
  3. `Salmalika Savita` — 24px / 600 / `--fg`
  4. `Pendidikan Multimedia · UPI Kampus Cibiru` — 13px, `--fg-muted`
- **Tombol "Lewati"** — pil outline, 44px, menempel 28px dari bawah.
- **Latar** — `--bg`, menutupi seluruh layar (`position: fixed; inset: 0; z-index: 50`).
- **Timeline:**
  - 0 → 60ms: konten opacity 0, `translateY(10px)`
  - 60ms: konten masuk (800ms)
  - 2400ms: keluar — seluruh layar fade ke 0 + `blur(8px)` (600ms)
  - 3050ms: dilepas dari DOM
- **Ketuk di mana saja** atau tekan "Lewati" langsung menjalankan fase keluar.
- **Sekali per sesi:** simpan `sessionStorage['phpm-pembuka']='1'` saat keluar; jika sudah ada, lewati tanpa animasi.
- **Aksesibilitas:** `role="dialog"`, `aria-label="Pembuka"`; fokus awal ke "Lewati".

---

## 6. Beranda

Satu kolom, maks 680px, rata tengah. Urutan dari atas:

### 6.1 Header (sticky)

- Tinggi min 56px, latar `--bar` + `backdrop-filter: blur(16px) saturate(1.3)`, border bawah `--line`.
- Kiri: wordmark `PELUK HUJAN, PELUK MENTARI` (Geist Mono 11.5px, tracking 0.14em, terpotong `…` jika sempit). Tautan ke atas halaman.
- Kanan: **kontrol tema** — grup 3 tombol ikon bulat 38px dalam wadah pil `--sunken`:
  - HP → "Ikuti tema HP"
  - Matahari → "Mode terang (mentari)"
  - Awan hujan → "Mode gelap (hujan)"
  - Tombol aktif: latar `--surface` + bayangan segmen; `aria-pressed="true"`.

### 6.2 Hero

- Latar: sampul yang sama, `object-fit: cover`, `blur(44px) saturate(1.1)`, `scale(1.3)`, opacity 0.5 (gelap) / 0.35 (terang), diberi `mask-image: linear-gradient(#000 35%, transparent)` supaya memudar ke `--bg`.
- Isi (rata tengah, gap 16px, padding 40px 20px 36px):
  1. **Sampul** 240 × 348px (rasio sampul resmi 2302 × 3333), radius 18px, border `--line`, bayangan sampul.
  2. **h1** "Peluk Hujan, Peluk Mentari".
  3. **Meta**: `Karya Alika · 5 chapter` (13px; "Alika" tebal `--fg`).
  4. **Sinopsis** (15.5px/1.65, maks 540px, `--fg-muted`).
  5. **Tombol utama** (pil, tinggi 54px, padding 30–34px, 16px/600, ikon play 16px):
     - Pembaca baru → **"Mulai Baca"** → `/baca/1`
     - Pembaca kembali → **"Lanjutkan Chapter N"** + tautan teks di bawahnya **"atau mulai dari Chapter 1"**

### 6.3 Semua Chapter

- Judul seksi: "Semua Chapter" dengan **garis kiri 3px `--accent`** (ciri khas tampilan lama), di kanan `5 dari 5 terbit` (13px, `--fg-muted`).
- Daftar `<ol>`, tiap baris dipisah garis atas `--line` (kecuali baris pertama), padding 12px 0, gap 14px:
  - **Gambar kecil**: lebar `min(120px, 27%)`, rasio 120:82, radius 10px. Chapter yang sudah dibaca: opacity 0.6.
  - **Teks**: `CHAPTER N` (Geist Mono 11px), judul chapter (15px/600), status (12.5px).
  - **Status**:
    - Belum dibaca → `10 panel` (`--fg-muted`)
    - Sedang dibaca → `Sedang dibaca · 10 panel` (`--accent`) + bar progres 3px, maks 160px
    - Sudah dibaca → `Sudah dibaca`
  - **Tombol kanan** (pil outline 36px): `Baca` / `Lanjut` (border `--accent`) / `Ulang`.
  - **Chapter belum terbit** (pola cadangan bila nanti ada chapter baru): kotak `--sunken` dengan ikon awan, judul berwarna `--fg-muted`, label kanan "Segera hadir", `aria-disabled="true"`, bukan tautan.

### 6.4 Tokoh

- Judul seksi "Tokoh" (gaya sama dengan 6.3). Dua kartu `--surface`, radius 20px, border `--line`:
  - **Aruniya**: gambar `tokoh/aruniya.jpg`, potongan Aruniya dari ilustrasi yang sama dengan Mentari (Ch.1 panel 15, Mentari menarik tangan Aruniya), 130 × 214px, radius 12px atas; teks: nama (17px/600), `17 tahun · Kelas XI IPS`, deskripsi.
  - **Mentari**: gambar `tokoh-mentari.jpg` 130 × 214px (radius 12px atas); teks: nama, `Jas hujan biru muda · selalu tertawa`, deskripsi diakhiri pertanyaan "Siapa dia sebenarnya?".

### 6.5 Footer

- Border atas `--line`, rata tengah, padding 24px 20px 28px.
- Logo UPI 28px (putih di gelap, merah di terang).
- `© 2026 Salmalika Savita (Alika) · Tugas akhir Pendidikan Multimedia, UPI Kampus Cibiru` (12.5px, `--fg-muted`).

### 6.6 Kondisi beranda

| Kondisi         | Tampilan                                                                                                                           |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| Pembaca baru    | Tombol "Mulai Baca", semua status "N panel"                                                                                        |
| Pembaca kembali | Tombol "Lanjutkan Chapter N", status sudah/sedang dibaca, progres                                                                  |
| Memuat          | Skeleton sampul 240×348 + 2 baris teks + tombol 200×52 (`--sunken`), teks `Menyiapkan sampul dan daftar chapter…`, `role="status"` |

---

## 7. Pembaca (`/baca/:n`)

Kolom tunggal, panel **selebar layar, maks 720px di desktop** (di tengah), latar panel putih.

### 7.1 Bar atas (sticky)

- Latar `--bar` + blur, border bawah `--line`. Tinggi 56px.
- Isi: tombol kembali (44px) · teks dua baris: `CHAPTER N / 5` (Geist Mono 10.5px) + judul chapter (14.5px/600, terpotong) · tombol suara (speaker on/off, `aria-pressed`) · tombol pengaturan (`aria-expanded`).
- **Garis progres** 2px di bawah bar, warna `--accent`, mengikuti posisi gulir (`role="progressbar"`).
- **Panel pengaturan** (muncul di bawah bar):
  - Tema: kontrol segmen 3 kolom `Ikuti HP` / `Mentari` / `Hujan`.
  - Switch **Teks suara** (`role="switch"`, track 40×24, knob 18px): "Keterangan suara di panel, untuk yang membaca tanpa audio".
- **Bar suara** (saat suara menyala, tinggi 42px): titik status 8px (`--accent` saat suara baru dimulai, `--line` saat diam) · teks suara yang sedang main (`aria-live="polite"`) · slider volume 96px.

### 7.2 Suara nyala bawaan (dulu: kartu "Dengar hujannya juga?")

- Tidak ada kartu pertanyaan lagi. Status suara bawaan = _nyala_; mesin suara langsung mencoba memutar, dan bila diblokir peramban, berbunyi setelah ketukan/tombol pertama.
- Pilihan nyala/mati dari tombol speaker disimpan (localStorage) dan berlaku di chapter berikutnya.

### 7.3 Panel

- Gambar menumpuk tanpa jarak (`display: block`, `line-height: 0`).
- 3 panel pertama `loading="eager"`, sisanya `loading="lazy"`. Selalu sertakan `width` dan `height` agar tata letak tidak loncat.
- **Ketuk panel** = sembunyikan/tampilkan bar atas dan bawah (`translateY(±100%)`, 300ms).
- **Teks suara** (jika switch aktif): label pil `--caption-bg`, putih 12px, di pojok kiri panel yang bersuara.

### 7.4 Akhir chapter

- Judul `Akhir Chapter N` (17px/600, rata tengah).
- **Chapter 1–4:** kartu chapter berikutnya (seluruh kartu adalah satu tombol): gambar kecil 100×69 · `Selanjutnya · Chapter N+1` · judul · label pil `Lanjut`.
- **Chapter 5:** teks `Tamat. Terima kasih sudah menemani Aruniya dan Mentari sampai akhir.` + tombol **Kembali ke beranda**.

### 7.5 Bar bawah (sticky)

- Tinggi 60px: tombol sebelumnya (nonaktif di Chapter 1, opacity 0.3, `disabled`) · tombol pil `CHAPTER N / 5` (Geist Mono 13px, membuka menu) · tombol berikutnya (nonaktif di Chapter 5).
- **Menu chapter**: baris gulir horizontal `scroll-snap`, 5 gambar kecil 116×80, chapter aktif diberi ring 2px `--accent` dan `aria-current="page"`.

### 7.6 Kondisi pembaca

| Kondisi                   | Tampilan                                                                                                                                                                                                                                                                                 |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Pertama dibuka            | Suara langsung nyala (tanpa kartu pertanyaan); tombol speaker di bar atas untuk mematikan                                                                                                                                                                                                |
| Suara menyala             | Bar suara + (opsional) teks suara di panel                                                                                                                                                                                                                                               |
| Memuat                    | `Menyiapkan N panel Chapter N…` + bar progres 2px + skeleton panel                                                                                                                                                                                                                       |
| Koneksi putus             | Kartu tengah: ikon wifi putus, **"Sinyalnya ikut kehujanan"**, "Panel belum bisa dimuat karena koneksi terputus. Panel yang sudah tampil tetap bisa dibaca.", tombol **Coba lagi**, tautan "Kembali ke daftar chapter", `role="alert"`                                                   |
| Chapter tidak ditemukan   | `404` (mono) · **"Chapter ini tidak ditemukan"** · "Mungkin tautannya salah ketik, atau chapter-nya belum terbit. Semua chapter ada di halaman depan." · tombol **Lihat semua chapter**                                                                                                  |
| Tamat (setelah Chapter 5) | Gambar kecil Ch.5 · `TAMAT · CHAPTER 5 · PELUK HUJAN, PELUK MENTARI` · **"Kamu sudah membaca seluruh cerita"** · "Terima kasih sudah menemani Aruniya dan Mentari, dari hujan pertama sampai matahari muncul lagi." · tombol **Kembali ke beranda** · tautan "Baca ulang dari Chapter 1" |

---

## 8. Suara & animasi

Sumber: catatan kreator (12 Des 2026). File asli ada di `konten/audio/`, versi web di `konten/web/audio/` dan `konten/web/video/`.

### 8.1 Aturan umum

- Suara **tidak pernah** diputar sebelum pembaca memilih "Nyalakan suara" (sekaligus membuka kunci audio browser).
- Setiap suara adalah **loop yang terikat rentang panel**:
  - mulai (dari awal, fade in ±1 detik) saat salah satu panel di rentangnya masuk layar;
  - **terus berulang selama pembaca diam** di panel itu;
  - fade out lalu berhenti saat semua panel di rentangnya keluar layar;
  - **diputar lagi dari awal** setiap kali pembaca kembali ke rentang itu.
- Saat tab disembunyikan → semua audio pause; saat kembali → lanjut.
- Volume global (slider) mengalikan gain tiap trek.
- Deteksi panel: IntersectionObserver, `rootMargin: '-8% 0px -8% 0px'`, threshold 0.

### 8.2 Peta suara

| Chapter | Trek          | File (asli → web)                      | Panel  | Gain | Teks bar suara            | Teks suara di panel                   | Teks kartu                                                       |
| ------- | ------------- | -------------------------------------- | ------ | ---- | ------------------------- | ------------------------------------- | ---------------------------------------------------------------- |
| 1       | Hujan         | `Rain sound` → `hujan`                 | 2–8    | 0.6  | Hujan                     | `[suara: hujan]` (panel 2)            | Suara hujan ikut terdengar saat kamu sampai di panel 2 sampai 8. |
| 2       | Kelas ramai   | `crowd` → `kelas-ramai`                | 1–4    | 0.5  | Kelas ramai               | `[suara: kelas ramai]` (panel 1)      | Riuh kelas ikut terdengar di panel 1 sampai 4.                   |
| 3       | Ketukan HP    | `tapping phone` → `ketuk-hp`           | 1–3    | 0.8  | Ketukan layar HP          | `[suara: ketukan layar HP]` (panel 1) | Ketukan layar HP ikut terdengar di panel 1 sampai 3.             |
| 4       | Tawa mengejek | `laughing mockingly` → `tawa-mengejek` | 8 saja | 0.7  | Tawa mengejek             | `[suara: tawa mengejek]` (panel 8)    | Satu panel punya suara tawa, dan hujan di panel 2 bergerak.      |
| 5       | —             | —                                      | —      | —    | "Chapter ini tanpa suara" | —                                     | (kartu tidak muncul)                                             |

Gain adalah titik awal; sesuaikan setelah didengar di HP sungguhan.

### 8.3 Animasi hujan (Chapter 4, panel 2)

- File: `rain.mp4` → `web/video/animasi-hujan.webm` (VP9) + `animasi-hujan.mp4` (H.264), 1280×720, tanpa audio, 15 detik, poster `animasi-hujan-poster.jpg`.
- Isinya garis hujan di atas latar hitam, jadi dipasang sebagai **lapisan di atas gambar panel** dengan `mix-blend-mode: screen` (hitam jadi transparan), `opacity: .85`.
- Posisi: menutupi bingkai gambar panel 2 saja (Aruniya di balkon). Pada lebar 390px: `top: 145px; height: 462px; width: 100%`, `object-fit: cover`. Dalam persen tinggi panel: mulai 19,1%, tinggi 60,6% — pakai persen agar ikut lebar layar.
- Atribut: `muted loop playsinline preload="metadata"`, `aria-hidden="true"`, `pointer-events: none`.
- **Berulang terus** selama panel terlihat; pause saat keluar layar (hemat baterai), lanjut saat kembali.
- Tidak bergantung pada tombol suara (ini visual).
- `prefers-reduced-motion: reduce` → tidak diputar; panel tampil statis.

### 8.4 Format

- Audio: `.webm` (Opus) + `.m4a` (AAC). Pilih dengan `audio.canPlayType('audio/webm; codecs="opus"')`.
- Video: `<source>` WebM dulu, lalu MP4.
- File lama yang tidak dipakai lagi (`berlari`, `tawa`, versi lama `hujan`/`kelas-ramai`) dipindah ke `konten/_lama/`.

---

## 9. Tema

- Tiga pilihan: `sistem` (bawaan), `terang`, `gelap`.
- `sistem` mengikuti `prefers-color-scheme` dan berubah langsung saat tema HP berubah.
- Pilihan disimpan di `localStorage['phpm-tema']` dan dipakai bersama di beranda dan pembaca.
- Set `color-scheme` sesuai tema agar scrollbar dan kontrol bawaan ikut.
- Cegah kedip putih: skrip kecil di `<head>` yang membaca localStorage dan memasang `data-theme` sebelum halaman digambar.
- **Panel komik selalu berlatar putih** (karya asli), di tema apa pun.

---

## 10. Aksesibilitas

- Setiap panel punya **teks alt** yang menceritakan adegan dan dialog (lihat lampiran A).
- Tombol ikon wajib `aria-label`; status toggle pakai `aria-pressed` / `aria-expanded` / `role="switch"` + `aria-checked`.
- Target sentuh minimal **44 × 44px**.
- Urutan fokus mengikuti urutan visual; fokus terlihat jelas (`outline: 2px solid var(--accent); outline-offset: 2px`).
- Teks suara tersedia untuk pembaca tuli atau yang membaca tanpa audio.
- `lang="id"` di `<html>`.

---

## 11. Inventaris aset

| Folder                                   | Isi                                                                                               | Dipakai untuk                               |
| ---------------------------------------- | ------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| `konten/komik/chapter-1..5/panel-XX.png` | Panel asli 2200 px dari kreator (63 file: 15/10/10/13/15)                                         | Sumber; dioptimasi saat build               |
| `konten/web/komik/chapter-1..5/*.webp`   | Panel siap web, lebar 1080, WebP q82                                                              | Bisa langsung dipakai                       |
| `konten/audio/`                          | `hujan`, `kelas-ramai`, `ketuk-hp`, `tawa-mengejek` (.mp3 asli), `animasi-hujan.mp4` (asli 1080p) | Sumber audio & video                        |
| `konten/web/audio/`                      | Keempat suara dalam `.webm` + `.m4a`                                                              | Siap pakai                                  |
| `konten/web/video/`                      | `animasi-hujan.webm`, `animasi-hujan.mp4`, poster                                                 | Siap pakai (Ch.4 panel 2)                   |
| `konten/web/gambar/`                     | Thumbnail chapter 1–5, tokoh, judul, logo UPI, sampul sementara                                   | Siap pakai                                  |
| `konten/karakter/`                       | Render, character sheet, base colour, sketsa Aruniya                                              | Kartu tokoh, materi promosi                 |
| `konten/judul-dan-sampul/`               | Lettering judul (2 pilihan), sketsa sampul, **sampul sementara**                                  | Hero, metadata OG                           |
| `konten/sketsa-konsep/`                  | 7 sketsa konsep dari folder SKETSA_CONCEPT ART                                                    | Arsip / halaman "di balik layar" (opsional) |
| `konten/logo/`                           | Logo UPI putih & merah                                                                            | Layar pembuka, footer                       |
| `konten/_lama/`                          | File lama yang sudah diganti                                                                      | Boleh dihapus                               |

> **Sampul resmi sudah terpasang.** File "RENDER, WITH TITLE" (2302 × 3333) diperkecil ke `src/assets/sampul.jpg` 960 × 1390; `sampul-sementara.jpg` tidak dipakai lagi.

---

## 12. Teks antarmuka (microcopy)

| Tempat         | Teks                                                                                                                                                                                                    |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Pembuka        | `KARYA` · `Salmalika Savita` · `Pendidikan Multimedia · UPI Kampus Cibiru` · `Lewati`                                                                                                                   |
| Tombol beranda | `Mulai Baca` · `Lanjutkan Chapter N` · `atau mulai dari Chapter 1`                                                                                                                                      |
| Daftar chapter | `Semua Chapter` · `5 dari 5 terbit` · `Baca` / `Lanjut` / `Ulang` · `Segera hadir` · `Sudah dibaca` · `Sedang dibaca · N panel`                                                                         |
| Tema           | `Ikuti tema HP` · `Mode terang (mentari)` · `Mode gelap (hujan)`; singkat: `Ikuti HP` · `Mentari` · `Hujan`                                                                                             |
| Suara          | `Matikan suara` · `Teks suara` · `Chapter ini tanpa suara`                                                                                                                                              |
| Memuat         | `Menyiapkan sampul dan daftar chapter…` · `Menyiapkan N panel Chapter N…`                                                                                                                               |
| Galat          | `Sinyalnya ikut kehujanan` · `Coba lagi` · `Kembali ke daftar chapter`                                                                                                                                  |
| 404            | `Chapter ini tidak ditemukan` · `Lihat semua chapter`                                                                                                                                                   |
| Akhir          | `Akhir Chapter N` · `Selanjutnya · Chapter N+1` · `Lanjut` · `Tamat. Terima kasih sudah menemani Aruniya dan Mentari sampai akhir.` · `Kamu sudah membaca seluruh cerita` · `Baca ulang dari Chapter 1` |

---

## Lampiran A — Teks alt Chapter 1

1. Peringatan: cerita ini fiksi; nama, tokoh, tempat, dan peristiwa tidak merujuk pada pihak mana pun. Lalu langit mendung dan hujan deras, tsss…
2. Hujan di atas gedung sekolah, shhh… Bel berbunyi kriiing. Teman sekelas berbisik-bisik. Aruniya menghela napas: huft.
3. Kelas XI IPS. Teman sekelas: Buset, hujan dong… males banget. Gak ada yang mau asin-in ikan teri, apa? Aruniya, 17 tahun, menggambar di mejanya.
4. Judul: Peluk Hujan, Peluk Mentari, by Alika. Doodle di buku Aruniya. Ya gak apa-apa sih, yang penting aku bawa payung!
5. Pulang sekolah, hujan sraaah. Aruniya membuka payung kuningnya sambil tersenyum. Dua teman memanggil: Aruniya!
6. Teman-teman: Eh, Naya! Kita pulang bareng yuk! Aruniya: Eh sorry ya, kayaknya kalian pulang duluan aja. Aku masih mau di sini aja, sambil nikmatin hujan.
7. Teman-teman: Dih, dasar aneh! Bye bye. Aruniya tersenyum lebar dan melambai.
8. Angin kencang, whoosh. Payung Aruniya terbalik: Kambing… perasaan gak apa-apa deh tadi. Tiba-tiba ngadi-ngadi nih payung. Byur! Aruniya basah kuyup.
9. Payungnya rusak. Huft… Srakk! Srakk! Suara dari atas: Excuse me gadis— huaaaa!
10. Seorang gadis berkacamata jatuh dari pohon sambil berteriak ahhhh! Aruniya terkejut.
11. Gadis berjas hujan biru muda berdiri di depan Aruniya. Di nametag-nya tertulis Mentari. Pft…
12. Mentari tertawa: Buahaha! Buset kocak! Itu payung kamu dapet dari mana? Kok kaya kusut gitu? Aruniya: Memangnya kenapa? Payungnya juga punyaku. Tak ada urusan, hmpph… Mentari: Tidak dipakai!
13. Mentari: Perkenalkan! Namaku Mentari. Aruniya: Udah tau, lagian namamu ada di nametag-mu tuh! Mentari: Dih! Santai aja kali. Oh iya, hehe~
14. Mentari: Kalau begitu! Karena sudah basah… Grab! Mentari menarik tangan Aruniya. Sekalian saja kita basah!
15. Yippieeee! Mentari dan Aruniya berlari menerobos hujan sambil bergandengan tangan. Payungnya udah encok, ih.

## Lampiran B — Ringkasan adegan Chapter 2–5 (teks alt)

**Chapter 2 — Some realization**

1. Peringatan fiksi; papan kelas XI IPS, bisik-bisik di depan mading; Aruniya: "Huh?!"
2. Mading nilai ulangan: Aruniya Senja 72. "Yang dibawah 75, remedial?!" — "Heh… ternyata aku gagal lagi. Hehehe…"
3. Judul + "by Alika". Aruniya merinding; Mentari mengagetkan: "Booo!!" — "Eh copot, jantung copot!" Mentari tertawa.
4. Mentari menunjukkan "mading buatan" berisi nama Alina, Aruniya, Bella, Heli: "Klub Remedial hari ini bosku!!!"
5. Aruniya kaget: "Buset?! Banyak juga?" — "Hmm…"
6. Klub Remedial: Bella, Lio, dan Alina berbagi keluh kesah soal pelajaran dan game.
7. Semua tertawa ("PFTT!", "HAHA"); Mentari menepuk Aruniya.
8. Mentari: "Nilai cuma nilai. Semua bisa lebih better dari pada ini~" Aruniya tersenyum.
9. Teman-teman kaget: "Dia tersenyum?!" — "Besok, kita belajar lagi, bersama-sama!"
10. Aruniya mengangguk; menulis di buku: "Hari esok akan jadi hari yang lebih cerah :P"

**Chapter 3 — A mask called happiness**

1. Peringatan fiksi; jam istirahat 12.00; Aruniya menggulir media sosial.
2. Media sosial teman-teman tampak bahagia; Aruniya termenung di bangku taman.
3. Judul + "by Alika". Mentari mengambil HP Aruniya: "Hei!!"
4. Mentari: "Kita ngapain sih— jealous dengan keadaan orang lain?~ Belum tentu juga loh mereka beneran bahagia…"
5. Mentari bercerita tentang si A yang menemukan "safe space"-nya di sekolah.
6. Si B punya masalah mental dan bangkit lagi; si C…
7. Si C baru saja "kehilangan", bangkit karena dukungan dan doa. Aruniya terpana.
8. Aruniya: "Begitu…?" Mentari tersenyum di bawah langit cerah.
9. "Setiap orang memiliki badai mereka masing-masing…" Aruniya menggenggam tangan Mentari.
10. "Akan ku coba, … mungkin…" Mereka berfoto bersama (tap, click!).

**Chapter 4 — Embrace the cloud, embrace the darkness**

1. Peringatan fiksi. Pulang sekolah, hujan deras: Srahhhh! Wajah Aruniya basah oleh hujan.
2. Aruniya berdiri sendirian di balkon sekolah, membelakangi pembaca, memandangi hujan. _(animasi hujan)_
3. Judul + "by Alika". Hmmm… Entah kenapa, aku merasa… Buku penuh coretan merah dan nilai jelek.
4. "Kayaknya, semua itu udah gak ada gunanya lagi deh…" "Pikiranku terus kacau…" Langkah kaki, tap tap.
5. Mentari: "Heya… lagi sendiri aja nih!" Mereka duduk di bangku taman di bawah hujan.
6. Sigh… "Aku tau setiap hari masalah sering timbul… Tapi aku merasa aku tidak berkembang."
7. "Suara ini… berisik sekali…" "Sejak kecil, aku selalu menyembunyikan emosiku…" "Dan sekarang, itu jadi sesak sekali…"
8. "Tekanan ini… perlahan menghancurkanku." Aruniya kecil dikelilingi bayangan hitam bermata. _(suara tawa mengejek)_
9. Aruniya bercerita, bla bla. Mentari mende-ngar sambil tersenyum.
10. "Dia tidak pergi…?" Mentari tetap duduk di bangku. "Dia mendengarkanku…"
11. Mentari: "Gimana kalau kamu coba membicarakannya pada guru BK?" Hm… Aruniya mengangguk.
12. Bimbingan Konseling: mereka bercerita ke guru BK, yang mengacungkan jempol lalu menepuk kepala Aruniya.
13. Mentari dan Aruniya saling berhadapan, tersenyum dalam cahaya keemasan.

**Chapter 5 — Peluk hujan, peluk mentari** (panel 5 tidak ada di file kreator)

1. Peringatan fiksi. Doodle di buku, sret… thuk! "Mulai hari itu…" Aruniya kembali menggambar.
2. Buku penuh doodle. "Aku mencoba untuk lebih terbuka." Aruniya tertawa bersama teman-temannya.
3. Judul. Aruniya: "Aku cari Mentari loh?" Teman-teman: "Kamu cari siapa?"
4. "Hah? Mentari? Matahari di langit kah?" "Bukan ih! Dia seorang perempuan… rambutnya cerah, panjang, pakai kacamata… kacamata nenek-nenek!"
5. "Dia kan yang buat klub perkumpulan nilai-nilai kita yang anjlok?" "Setahu kami, tidak ada murid yang namanya…"
6. "Mentari." Huh? "Setahu kami, tidak ada yang namanya Mentari… Perasaan itu kamu sendiri deh."
7. Sring— Drap drap! Aruniya berlari, woosh, lalu kembali ke kelas.
8. Flip flip: buku doodle Aruniya terbuka, ada gambar Mentari di samping namanya.
9. Tulisan di buku: "Kalau suatu hari aku lupa cara tersenyum, semoga ada seseorang yang mengajakku hujan-hujanan…" Aruniya tersenyum.
10. Jam pulang sekolah 15.30. Aruniya berlari riang. Cerah! Matahari bersinar.
11. Payung kuning dibuka: tara! Click! Huft!
12. Aruniya tersenyum, berlari keluar, splash!
13. Teman-teman menyapa di gerbang: Yo! Oh! Heya!
14. Bayangan Mentari tersenyum di samping Aruniya. "Hujan mungkin akan datang lagi, namun kini aku tau…"
15. "Aku tidak harus berhenti berjalan hanya karena langit sedang menangis." "Peluk hujan, peluk mentari…" Aruniya tersenyum.
