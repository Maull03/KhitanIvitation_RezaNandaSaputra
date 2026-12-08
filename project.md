# PROJECT: Undangan Digital Walimatul Khitan — Reza Nanda Saputra

Dokumen ini adalah **single source of truth** untuk membangun undangan khitan berbasis React yang **harus identik dengan desain Canva** (`1.png` = Halaman Cover, `2.png` = Halaman Detail). Kalau ada konflik antara dokumen ini dan PNG, **PNG yang menang**.

> Catatan untuk AI/dev yang membaca: semua angka ukuran di bawah adalah **estimasi hasil pengukuran dari PNG**. Jangan dianggap final. Gunakan fitur *Design Overlay* (bagian 9) untuk menyetel sampai pixel-match.

---

## 1. Ringkasan

| Item | Nilai |
|---|---|
| Jenis | Undangan digital (single page, 2 section: Cover → Detail) |
| Target utama | Mobile (dibuka dari WhatsApp), desktop hanya fallback |
| Framework | React (asumsi Vite; sesuaikan kalau beda) |
| Deploy | **Vercel** |
| Bahasa konten | Indonesia |
| Desain asli | 1080 × 1920 px (rasio 9:16), export PNG 2700 × 4800 |

Tidak ada backend. Semua data statis dari satu file config.

---

## 2. Data Undangan (`src/data/invitation.js`)

Semua teks/tanggal diambil dari sini. **Jangan hardcode di komponen.**

```js
export const invitation = {
  eventTitle: "Walimatul Khitan",
  childName: "Reza Nanda Saputra",
  parents: "Keluarga Bpk Dani / Ibu Liawati",

  // Cover
  coverIntro:
    "Dengan memohon rahmat dan ridho Allah SWT, kami bermaksud menyelenggarakan syukuran khitan putra kami:",
  defaultGuest: "Bapak/Ibu/Saudara/i",

  // Detail
  detailIntro:
    "Dengan penuh rasa syukur dan memohon rahmat dan ridho Allah SWT. Izinkan kami berbagi kebahagiaan dalam acara walimatul khitan putra kami yang Insya Allah akan dilaksanakan pada:",
  event: {
    dayName: "Minggu",
    day: "20",
    monthYear: "Desember 2026",
    timeText: "19.00 WIB s/d Selesai",
    // ISO dengan offset WIB, dipakai countdown
    startISO: "2026-12-20T19:00:00+07:00",
  },
  location: {
    address: "Blok Puhun RT 10 RW 03 Desa Cipinang, Beber, Cirebon",
    // TODO (menyusul): isi link Google Maps. Selama kosong, pin & alamat tidak bisa diklik
    mapsUrl: "",
  },

  // Musik latar. File menyusul → selama src kosong / file 404, tombol musik TIDAK ditampilkan
  music: {
    src: "/audio/music.mp3",
    volume: 0.6,
    loop: true,
  },
};
```

Teks tetap (boleh di komponen): "Assalamu’alaikum Wr. Wb.", "Kepada Yth. Bapak/Ibu/Saudara/i:", "Buka Undangan", "Khitanan", "Hormat Kami", label countdown (Hari / Jam / Menit / Detik).

> Perhatikan apostrof di "Assalamu’alaikum" memakai **’ (typographic)**, bukan `'`.

---

## 3. Design Tokens

### Warna
```css
:root {
  --gold-primary: #b0813e;   /* teks utama, tombol, border arch, kotak countdown */
  --gold-light:   #cdaf74;   /* bismillah, garis divider, outline badge */
  --gold-mandala: #dbb361;   /* mandala sudut (halaman 2) */
  --gold-bright:  #fcb31b;   /* glow/outline kuning di badge header */
  --gold-soft:    #f9c763;
  --white:        #ffffff;
  --pattern-line: #efe6d2;   /* garis pola geometris background (sangat tipis) */
}
```
(`#b0813e`, `#cdaf74`, `#dbb361`, `#fcb31b`, `#f9c763` diambil langsung dari file SVG; `--pattern-line` perkiraan, cek dengan eyedropper di PNG.)

### Font (self-host via `@fontsource`, jangan pakai `<link>` Google Fonts agar cepat di Vercel)
| Peran | Font | Weight |
|---|---|---|
| Judul header badge "WALIMATUL KHITAN" | **Tinos** (setara Times New Roman) | 700 |
| "Khitanan" | **Tinos** italic | 700 italic |
| Nama anak "Reza Nanda Saputra" | **DM Serif Display** | 400 |
| Semua teks lain (salam, paragraf, tanggal, alamat, tombol, countdown) | **Poppins** | 500 / 600 / 800 |

Kalau font hasil render terlihat beda dari PNG, cocokkan dulu di Canva (cek nama font di file desain) sebelum mengubah apa pun.

### Skala ukuran (WAJIB responsif)
Frame desain = 1080 px lebar. Semua ukuran font/spasi ditulis dalam **`cqw`** (container query width) supaya skala 1:1 dengan desain di layar apa pun:

```
cqw = (px di desain 1080) / 10.8
```

```css
.frame { container-type: inline-size; }
.title { font-size: 7.4cqw; }   /* contoh: 80px di desain */
```

Estimasi font-size (px pada kanvas 1080 → cqw):

| Elemen | px | cqw |
|---|---|---|
| Judul badge (WALIMATUL KHITAN) | 80 | 7.4 |
| Salam (Assalamu’alaikum Wr. Wb.) | 31 | 2.9 |
| Paragraf cover (line-height ≈ 1.4) | 34 | 3.1 |
| Nama anak, cover | 90 | 8.3 |
| "Kepada Yth. …" | 28 | 2.6 |
| Teks tombol "Buka Undangan" (600) | 45 | 4.2 |
| "Khitanan" | 60 | 5.6 |
| Nama anak, detail | 82 | 7.6 |
| Hari "Minggu" (600) | 46 | 4.3 |
| Tanggal "20" (800) | 190 | 17.6 |
| "Desember 2026" (600) | 48 | 4.4 |
| "19.00 WIB s/d Selesai" (600) | 45 | 4.2 |
| Alamat (600) | 27 | 2.5 |
| Angka countdown (800) | 52 | 4.8 |
| Label countdown (600) | 28 | 2.6 |
| "Hormat Kami" (400) | 32 | 3.0 |
| "Keluarga Bpk Dani / Ibu Liawati" (600) | 30 | 2.8 |

Semua teks **center-aligned**, warna `--gold-primary` kecuali judul badge (putih, dengan text-shadow halus).

---

## 4. Aset (folder `src/assets/` atau `public/assets/`)

Ada 7 SVG bernama angka. **Rename dulu** ke nama berperan agar kode terbaca. Pemetaan `61/62/63` sudah **dikonfirmasi owner**: `61` dan `62` adalah anak (kiri/kanan), `63` adalah pola background. Mana yang kiri dan mana yang kanan: cek visual saat Cover jadi, tukar nama file kalau terbalik.

| File asli | Isi | Dasar | Rename ke |
|---|---|---|---|
| `59.svg` | Badge header bergerigi + outline kuning (tanpa teks) | warna `#cdaf74/#fcb31b/#f9c763`, 22 KB, vektor | `header-badge.svg` |
| `60.svg` | Kaligrafi Bismillah | satu warna `#cdaf74`, bounding box lebar & pendek (y 396–616) | `bismillah.svg` |
| `61.svg` | Ilustrasi anak (✅ dikonfirmasi) | 2 `<image>` raster, ±1.3 MB | `kid-left.svg` |
| `62.svg` | Ilustrasi anak (✅ dikonfirmasi) | 2 `<image>` raster, ±1.5 MB | `kid-right.svg` |
| `63.svg` | Pola geometris background (✅ dikonfirmasi) | 2 `<image>` raster, ±0.9 MB | `pattern-bg.svg` |
| `64.svg` | Mandala emas (kemungkinan keempat posisi dalam 1 file) | 185 path `#dbb361`, banyak `clipPath` posisi berbeda | `mandala.svg` |
| `65.svg` | Bingkai arch (lengkung atas) | 1 path `#b0813e`, 1 KB | `arch.svg` |

Yang **tidak ada** di SVG dan harus dibuat di kode:
- **Teks** (semua teks adalah live text, bukan gambar).
- **Tombol musik** (lihat 6.4): ikon play/pause SVG inline.
- **Ikon pin lokasi** (SVG inline sederhana, warna `--gold-primary`).
- **Garis divider** dengan bintang 4 sudut di kedua ujung (CSS + 2 SVG kecil, warna `--gold-light`).
- **Kotak countdown** (CSS, `border-radius` ± 6cqw, bg `--gold-primary`).

### ⚠️ Gotcha penting: SVG = kanvas 4:5, desain = 9:16
Semua SVG di-export dengan `viewBox="0 0 810 1012.5"` (4:5) padahal desain 9:16. Artinya tiap SVG kemungkinan punya **margin kosong** dan posisi elemen di dalam SVG **bukan** posisi di desain. Jangan menaruh SVG sebagai full-frame background. Solusi:

1. Perlakukan tiap SVG sebagai **elemen terpisah** (`<img>`), posisikan dengan `position:absolute` + `width` dalam `%`.
2. **Trim margin kosong**: jalankan sekali
   `npx svgo --multipass <file>` lalu (opsional) Inkscape `--export-area-drawing`, atau hitung `getBBox()` lalu set ulang `viewBox`. Setelah trim, ukuran `<img>` jadi sama dengan ukuran objek visual dan penempatan jauh lebih mudah.
3. Posisi akhir dicocokkan lewat Design Overlay.

### Optimasi (penting, link ini dibuka dari WhatsApp lewat data seluler)
- Tiga SVG berisi raster base64 (1–1.5 MB) itu berat. `pattern-bg` dipakai di **kedua** halaman: jadikan satu `background-image` di `Frame` (jangan di-render dua kali) dan prioritaskan optimasinya. Ekstrak gambar rasternya → konversi ke **WebP** → rujuk dari `<img>`/`<picture>`; atau minimal jalankan SVGO.
- Target total aset halaman cover < **600 KB**. Aset halaman detail di-*lazy load* setelah cover tampil.
- Semua `<img>` diberi `width`/`height` atau `aspect-ratio` agar tidak layout shift, dan `decoding="async"`.

---

## 5. Struktur Folder (usulan)

```
src/
  assets/            # svg hasil rename
  components/
    Frame.jsx            # wrapper 9:16, container-type, pola background
    Cover.jsx            # halaman 1
    Detail.jsx           # halaman 2
    Countdown.jsx
    Divider.jsx
    MusicPlayer.jsx      # tombol musik melayang
    DesignOverlay.jsx    # dev only
  hooks/
    useCountdown.js
    useGuestName.js
    useMusic.js
  data/invitation.js
  styles/tokens.css
  App.jsx
public/
  og-image.jpg
  audio/music.mp3     # menyusul
```

---

## 6. Layout Halaman

Koordinat di bawah adalah **persentase dari lebar/tinggi frame pada rasio 9:16** (diukur dari PNG).

### 6.1 Cover (`1.png`)

Latar: putih + pola geometris tipis penuh.

| Elemen | Posisi / catatan |
|---|---|
| Badge header | menempel di **atas** (y 0 → ±22%), lebar ±65% (x 17%–83%), center. Dua baris teks putih "WALIMATUL" / "KHITAN" di tengah badge, text-shadow lembut |
| Bismillah | center, y ±31–40%, lebar ±55% |
| Salam | center, y ±48%, weight 600 |
| Paragraf intro | y ±51–58%, 3 baris, lebar teks ±72%, weight 500 |
| Nama anak | center, y ±64%, satu baris, lebar ±69%. **Jangan wrap**; kecilkan dengan `clamp` kalau nama lebih panjang |
| "Kepada Yth. Bapak/Ibu/Saudara/i:" | y ±78% |
| Nama tamu | di antara "Kepada Yth." dan divider (y ±80%); dari query string (6.3) |
| Divider | y ±82.7%, lebar ±38% (x 31%–69%), garis tipis + bintang 4 sudut di ujung |
| Tombol "Buka Undangan" | y 87–91.6%, lebar ±46% (x 27%–73%), pill penuh, bg `--gold-primary`, teks putih |
| Anak kiri | pojok kiri-bawah, y 83–100%, lebar ±21%, **tangan mengarah ke tengah, terlihat penuh** |
| Anak kanan | pojok kanan-bawah, bentuk mirror dari kiri |

### 6.2 Detail (`2.png`)

Latar: sama (putih + pola).

| Elemen | Posisi / catatan |
|---|---|
| Mandala atas-kiri | terpotong tepi kiri, x 0–13%, y 0.5–18%, warna `--gold-mandala` penuh |
| Mandala atas-kanan | terpotong tepi kanan, x 82–100%, y 0–13% |
| "Khitanan" | center, y ±9.3% |
| Nama anak | center, y ±15.7% |
| Salam | y ±24% |
| Paragraf | y ±27.5–34.5%, 4 baris, lebar ±76% |
| **Arch** | x 17%–83%, mulai y ±39.7% sampai **bawah frame** (bleed). Atas melengkung setengah lingkaran, border ±1.7cqw `--gold-primary`, isi **putih solid** (menutup pola dan mandala di belakangnya) |
| Mandala besar kiri & kanan (pucat) | y ±48–90%, di **belakang arch** (z di bawah arch), opacity ±40%, terpotong tepi frame dan tertutup arch |
| "Minggu" | di dalam arch, y ±47% |
| "20" | y ±53%, ukuran terbesar |
| "Desember 2026" | y ±60.3% |
| "19.00 WIB s/d Selesai" | y ±63.7% |
| Ikon pin | y ±68.7–74%, lebar ±7% |
| Alamat | y ±76–78%, 2 baris, center |
| Countdown | y 83–89%, 4 kotak sama besar (±10.4% lebar) gap ±2.9%, angka besar + label kecil di bawahnya |
| "Hormat Kami" | y ±94.5%, weight 400 |
| "Keluarga Bpk Dani / Ibu Liawati" | y ±97%, weight 600 |
| Anak kiri/kanan | posisi sama persis seperti cover, tapi **z-index di bawah arch**: tangan tertutup border arch (anak terlihat mengintip dari balik arch) |

Urutan layer halaman detail (bawah → atas):
`pola bg` → `mandala besar pucat` → `anak kiri/kanan` → `arch` → `konten teks` , dan `mandala atas` di atas pola bg.

### 6.3 Tombol musik (tidak ada di PNG, jadi spesifikasi ini yang berlaku)
- Tombol bulat ±12cqw, bg `--gold-primary`, ikon putih (speaker / speaker-mute), bayangan halus.
- Posisi `position: fixed`, kanan-bawah: `right: 4cqw`, `bottom: calc(4cqw + env(safe-area-inset-bottom))`, `z-index` di atas semua layer. Pastikan tidak menutupi countdown dan "Hormat Kami" (cek di 360×640; geser ke kanan-atas bila bentrok).
- **Tidak tampil di Cover**; muncul (fade-in) setelah "Buka Undangan" diklik.
- Saat musik main: ikon berdenyut/berputar pelan (matikan di `prefers-reduced-motion`).
- Kalau `music.src` kosong atau file gagal dimuat: tombol tidak dirender, tanpa error.

### 6.4 Nama tamu (personalisasi)
- (Bagian ini sebelumnya 6.3.) Dibaca dari URL: `?to=Budi%20Santoso` (juga terima `+` sebagai spasi).
- Fallback ke `defaultGuest` jika kosong.
- **Selalu render sebagai text node React** (jangan `dangerouslySetInnerHTML`) agar aman dari XSS.
- Batasi panjang tampilan (mis. 40 karakter) + `overflow-wrap:anywhere`.

---

## 7. Perilaku & Interaksi

1. **Awal**: hanya Cover terlihat. Scroll dikunci (`overflow:hidden` pada `body`).
2. **Klik "Buka Undangan"**:
   - Cover bergeser naik (`translateY(-100%)`, 700–900 ms, `ease-in-out`) atau fade-out, lalu Detail terlihat.
   - Setelah transisi selesai: scroll dibuka, Cover di-unmount atau `visibility:hidden`.
   - `window.scrollTo(0,0)`.
3. **Countdown** (`useCountdown`):
   - Target `event.startISO` (WIB, `+07:00`) → sama untuk semua zona waktu.
   - Update tiap 1 detik via `setInterval`, bersihkan di cleanup.
   - Format: Hari tidak di-pad, Jam/Menit/Detik pad 2 digit (`09`).
   - Setelah waktu lewat: tampilkan `0` semua (jangan negatif) — opsional ganti dengan teks "Acara sedang berlangsung".
   - Tab di background tidak boleh bikin drift: hitung dari `Date.now()` tiap tick, bukan decrement counter.
4. **Ikon pin / alamat**: bila `mapsUrl` terisi, bungkus dengan `<a target="_blank" rel="noopener noreferrer">`. Kalau kosong, tidak klikable.
5. **Animasi halus (opsional, jangan berlebihan)**: fade-up pada teks saat Detail muncul; anak sedikit "bobbing" pelan. **Wajib** hormati `prefers-reduced-motion: reduce` (matikan semua animasi).

6. **Musik latar** (`useMusic` + `MusicPlayer`):
   - Browser mobile melarang autoplay, jadi musik **dimulai dari klik "Buka Undangan"** (user gesture). Panggil `audio.play()` **langsung di dalam handler klik** (sinkron, sebelum `await` apa pun), terutama untuk iOS Safari.
   - Buat satu instance `Audio` (`preload="none"` sampai diklik), `loop` dan `volume` dari config.
   - `play()` mengembalikan Promise: tangkap penolakannya (`catch`) lalu tampilkan tombol dalam keadaan *paused*, jangan error.
   - Tombol toggle play/pause; status disimpan di state React (tanpa localStorage).
   - Saat tab/app di background (`visibilitychange` → hidden) → pause; saat kembali, lanjut **hanya jika sebelumnya sedang main**.
   - Pause otomatis saat ada interupsi (telepon, dsb.): dengarkan event `pause` dari elemen audio supaya state UI tetap sinkron.
   - Format utama `mp3` (kompatibel semua). Target ≤ 3 MB (±128 kbps, ≤ 3 menit). Pastikan **lisensi musik** boleh dipakai.

Di luar daftar di atas **jangan menambah fitur** (RSVP, galeri, ucapan, amplop digital) kecuali diminta.

---

## 8. Responsif & Layout Engine

- **Mobile (≤ 480px)**: frame = lebar penuh layar. Setiap section `min-height: 100svh` (pakai `svh/dvh`, bukan `vh`, supaya aman terhadap address bar mobile).
- **Layar lebih tinggi dari 9:16** (HP 19.5:9): jangan meregangkan desain. Susun vertikal dengan flex/`space-between`; kelompok atas (badge) menempel atas, kelompok bawah (tombol, anak) menempel bawah, ruang ekstra jatuh di antara konten. Pola background menutup seluruh section.
- **Desktop (> 480px)**: tampilkan frame di tengah dengan `max-width: 480px`, tinggi mengikuti, di luar frame warna netral lembut (mis. `#f4efe6`). Jangan men-scale desain jadi raksasa.
- Tidak ada horizontal scroll di lebar 320–1920 px.

### Spesifik mobile
- **Safe area**: `padding` bawah elemen yang menempel bawah (tombol, anak, tombol musik) memakai `env(safe-area-inset-bottom)`; atas memakai `env(safe-area-inset-top)`.
- **Kunci scroll di iOS**: `overflow:hidden` di `body` sering tidak cukup. Saat Cover aktif, kunci juga `html`, atau pakai `position: fixed` pada Cover + `touch-action: none`, lalu lepas semuanya saat undangan dibuka. Jangan sampai halaman loncat ke atas / bergeser setelah dibuka.
- **In-app browser WhatsApp**: tinggi viewport bisa berubah saat toolbar muncul/hilang. Gunakan `svh`/`dvh`, hindari `100vh` dan hindari hitungan tinggi lewat JS saat load.
- **Area sentuh**: semua elemen yang bisa diklik (tombol, pin lokasi, tombol musik) minimal 44×44 px. Tambah `-webkit-tap-highlight-color: transparent` dan `touch-action: manipulation` (hilangkan delay tap).
- **Landscape**: kunci tampilan tetap berbasis lebar frame (480px max di tengah) dan pastikan konten tetap bisa di-scroll; jangan buat layout terpisah.
- **HP low-end**: batasi animasi pada `transform`/`opacity`, tanpa `filter`/`box-shadow` beranimasi, tidak ada animasi pada elemen besar. Efek bobbing anak boleh dimatikan di perangkat dengan `prefers-reduced-motion` atau `navigator.deviceMemory <= 2`.
- **Tes di perangkat asli** (minimal 1 Android + 1 iPhone) dengan link yang dibuka dari WhatsApp, bukan hanya DevTools.
- Uji di: 360×640, 390×844, 412×915, 768×1024, 1440×900.

---

## 9. Design Overlay (alat dev wajib)

Komponen `DesignOverlay` aktif hanya bila `import.meta.env.DEV` **atau** URL berisi `?overlay=1`:
- Menaruh `1.png` / `2.png` (di `public/design/`) di atas halaman, `position:fixed`, lebar = lebar frame, `opacity` 0.5, `pointer-events:none`.
- Tombol/keyboard: `O` toggle, `[` `]` ubah opacity, `1`/`2` ganti PNG.
- **Jangan ikut ter-bundle di production** (kalau perlu, `lazy import` di balik flag dev, dan hapus `public/design/` dari build).

Cara kerja: overlay dinyalakan → geser/ubah nilai `%` dan `cqw` sampai elemen menimpa PNG sempurna.

---

## 10. Meta, SEO & Share (WhatsApp)

Di `index.html`:
```html
<title>Undangan Khitan Reza Nanda Saputra</title>
<meta name="description" content="Walimatul Khitan Reza Nanda Saputra — Minggu, 20 Desember 2026" />
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
<meta name="theme-color" content="#b0813e" />
<meta property="og:type" content="website" />
<meta property="og:title" content="Walimatul Khitan Reza Nanda Saputra" />
<meta property="og:description" content="Kami mengundang Anda pada Minggu, 20 Desember 2026, 19.00 WIB." />
<meta property="og:image" content="https://<domain-vercel>/og-image.jpg" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="robots" content="noindex" />  <!-- undangan privat -->
```
- `og-image.jpg`: 1200×630, **< 300 KB** (batas aman preview WhatsApp), dibuat dari cover desain.
- `og:image` **harus URL absolut** dan domain-nya diisi setelah domain Vercel final.
- `<html lang="id">`.
- Favicon: ikon sederhana berwarna `--gold-primary`.

---

## 11. Deploy ke Vercel

1. Push ke GitHub → **Import Project** di Vercel.
2. Preset framework otomatis (Vite: build `npm run build`, output `dist`). Jika bukan Vite, sesuaikan preset.
3. Tidak butuh environment variable (semua data statis).
4. Satu halaman tanpa router → **tidak perlu** `vercel.json`. Jika nanti memakai `react-router` dengan `BrowserRouter`, tambahkan:
   ```json
   { "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }
   ```
5. Query string `?to=Nama` aman di Vercel (SPA statis).
6. Cache aset (opsional) `vercel.json`:
   ```json
   { "headers": [{ "source": "/assets/(.*)", "headers": [{ "key": "Cache-Control", "value": "public, max-age=31536000, immutable" }] }] }
   ```
7. Setelah deploy: isi domain final ke `og:image`, redeploy, lalu tes preview link di WhatsApp. (WhatsApp meng-cache preview; pakai `?v=2` untuk memaksa refresh saat uji.)
8. Cek build tanpa warning dan Lighthouse mobile: Performance ≥ 85, Accessibility ≥ 90.

---

## 12. Aksesibilitas & Kualitas Kode

- Bismillah: `<img alt="Bismillahirrahmanirrahim">`; ornamen dekoratif (mandala, pola, anak, divider): `alt=""` + `aria-hidden="true"`.
- Tombol "Buka Undangan" adalah `<button>` sungguhan, fokus terlihat (`:focus-visible` ring `--gold-primary`), bisa dioperasikan keyboard.
- Countdown: container `role="timer"`; **jangan** `aria-live` per detik (terlalu cerewet). Sediakan teks `sr-only` statis "Menuju acara: X hari".
- Tombol musik: `<button aria-label="Putar musik"/"Jeda musik" aria-pressed>`; label berubah sesuai status.
- Kontras: teks `--gold-primary` di atas putih = rasio ±3.6:1, lolos untuk teks besar. Jangan perkecil font di bawah angka tabel agar tetap terbaca.
- Satu komponen = satu tanggung jawab; tidak ada nilai ajaib berserakan (pakai CSS variables / konstanta).
- Tidak ada `console.log`, tidak ada dependency yang tidak dipakai.

---

## 13. Urutan Pengerjaan (checklist)

- [x] **0. Verifikasi aset**: pemetaan sudah dikonfirmasi. Tinggal rename file dan cek mana anak kiri vs kanan.
- [ ] 1. Pasang font (`@fontsource/tinos`, `@fontsource/dm-serif-display`, `@fontsource/poppins`) + `tokens.css`.
- [ ] 2. `Frame` + pola background + `DesignOverlay`.
- [ ] 3. Optimasi SVG (SVGO, ekstrak raster → WebP, trim margin).
- [ ] 4. Cover statis, pixel-match dengan `1.png`.
- [ ] 5. Detail statis (arch, mandala, kids z-order), pixel-match dengan `2.png`.
- [ ] 6. `useGuestName`, `useCountdown`, interaksi "Buka Undangan".
- [ ] 6b. `useMusic` + `MusicPlayer` (dengan file dummy dulu; fallback aman bila file belum ada).
- [ ] 7. Responsif (bagian 8) di semua ukuran uji.
- [ ] 8. Meta/OG, favicon, aksesibilitas.
- [ ] 9. Deploy Vercel, isi domain OG, tes di WhatsApp (Android & iOS).

---

## 14. Definition of Done

- Cover dan Detail menimpa PNG dengan selisih ≤ 1% lebar frame untuk posisi dan ≤ 1 pt untuk ukuran font pada 390×844 dan 1080×1920.
- `?to=Nama Tamu` tampil benar; tanpa query tampil fallback.
- Musik mulai saat "Buka Undangan" diklik di Android Chrome dan iOS Safari, toggle berfungsi, pause saat app di background, dan tidak ada error bila file audio belum ada.
- Countdown benar terhadap 20 Des 2026 19.00 WIB dan tidak pernah negatif.
- Tidak ada layout shift, tidak ada horizontal scroll, tidak ada error console.
- Total transfer awal (cover) < 600 KB; waktu tampil < 2,5 detik di 4G.
- Live di Vercel dan preview WhatsApp menampilkan judul, deskripsi, dan gambar.

---

## 15. Status Keputusan

**Sudah final**
- Pemetaan `61/62` = anak, `63` = pola background.
- Jam selesai: tampilkan apa adanya ("19.00 WIB s/d Selesai").
- Fitur musik latar: **dibuat**.

**Menyusul (jangan diblokir, pakai placeholder)**
1. Link Google Maps → `invitation.location.mapsUrl` (kosong = pin tidak klikable).
2. File musik → `public/audio/music.mp3` (belum ada = tombol musik tersembunyi). Siapkan juga judul lagu/kredit bila lisensinya mewajibkan.
3. Domain Vercel final → untuk `og:image`.

**Tidak dibuat** (tidak ada di desain): RSVP, galeri, ucapan, amplop digital.
