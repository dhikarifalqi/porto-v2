# DESIGN.md: Tema 39 Original (Portofolio V2)

Dokumen ini adalah acuan permanen identitas visual, tipografi, interaksi, dan pengelolaan konten untuk Portofolio V2 Ade Ridwanul Hamdi di `porto-v2/`.

## 1. Identitas Visual (Tema 39 Original)

- **Karakter:** Dark Editorial monokromatik-hangat dengan kontras bersih, ritme ruang lega, dan penekanan pada keterbacaan studi kasus.
- **Mode warna tunggal:** Dark Editorial only (`color-scheme: dark`). Tidak menyediakan light mode atau tombol pengalih tema.
- **Aset ciri khas yang wajib dipertahankan:**
  - Potret hitam putih hero (`assets/potret-39.webp`) dengan mask gradasi menyatu ke latar `#070d17`.
  - Foto polaroid mobil klasik (`assets/americana.webp`) pada bagian Tentang Saya.
- **Arsitektur teknis:** Statis murni (HTML + CSS + Vanilla JS + JSON lokal) tanpa framework, tanpa bundler, dan tanpa dependensi runtime eksternal.
- **Larangan tegas:**
  - Dilarang menggunakan bento grid, skill bar / progress bar, atau kartu fitur seragam bergaya template SaaS.
  - Dilarang menambahkan gradien warna-warni, efek neon, glow dekoratif, glassmorphism berlapis, atau bayangan mengambang yang tidak perlu.
  - Dilarang menumpuk badge/pill dekoratif. Penanda status hanya dipakai untuk informasi nyata (`Open to work` dan tombol hidup `Coba aplikasi` dengan titik hijau).

## 2. Token Warna (`:root` di `style.css`)

Seluruh warna permukaan dan teks mengacu pada token di `style.css` (nilai aktif V2.6 menimpa nilai awal `:root` secara terkontrol):

| Token / Peran | Nilai CSS | Penggunaan |
| :--- | :--- | :--- |
| `--bg` | `#070d17` | Latar utama dark editorial navy di seluruh halaman |
| `--ink` (aktif V2.6) | `#f8f5ed` *(basis awal: `#f8f6f0`)* | Teks utama, judul, label aktif, dan isi tombol primer |
| `--sub` (aktif V2.6) | `#bfcbdb` *(basis awal: `#c3cbd6`)* | Ringkasan, paragraf sekunder, tautan sosial, dan label redup |
| `--rule` (aktif V2.6) | `1px solid #b2c5dd38` *(basis awal: `rgba(195,203,214,.34)`)* | Garis pemisah hairline antarbagian, tabel, dan kolom |
| Teks uraian & daftar | `#d3dbe6` | Isi `dd` (Toolkit/Bio), daftar keputusan, dan isi catatan |
| Metadata & tanggal | `#acbfd3` | Tahun proyek, tanggal catatan, eyebrow, dan label fakta |
| Indikator status aktif | `#b3d99b` / `#b4e582` (`#41741c` saat hover terbalik) | Titik status `Open to work` dan tautan `Coba aplikasi` |
| Fokus keyboard | `#cddfff` (`2px solid`, `outline-offset: 5px`) | Indikator `:focus-visible` di seluruh tautan dan tombol |
| Permukaan bingkai media | `#101928`, `#111c2a`, `#121c2a`, `#131e2e` | Latar placeholder gambar, lembar perbandingan, dan simulasi |
| Hover baris editorial | `rgba(248, 246, 240, 0.03)` | Sorotan latar sangat halus pada baris `Catatan kerja` |
| Hover judul & tombol | `#d8e3f2` (judul), `#d4deea` (tombol primer) | Perubahan kontras halus saat pointer berada di atas elemen |

Standar kontras wajib memenuhi WCAG AA (minimal 4.5:1 untuk teks normal dan 3:1 untuk teks besar).

## 3. Sistem Tipografi Aktual (`assets/fonts/`)

Seluruh font dimuat secara lokal dari `assets/fonts/` dengan `font-display: swap` (lisensi OFL tersedia di `cormorant-garamond-OFL.txt` dan `dm-sans-OFL.txt`):

- **Display / Editorial (`--serif`):** `'Cormorant Garamond', Georgia, serif`
  - `assets/fonts/CormorantGaramond_700Bold.woff2` (`700`, normal)
  - `assets/fonts/CormorantGaramond_400Regular_Italic.woff2` (`400`, italic)
  - Dipakai untuk `h1`, `h2`, `.brand`, angka metrik (`.metrics dd`), dan kata aksen miring (`em`).
- **Body / UI (`--sans`):** `'DM Sans', Arial, sans-serif`
  - `assets/fonts/DMSans_400Regular.woff2` (`400`, normal)
  - `assets/fonts/DMSans_700Bold.woff2` (`700`, normal)
  - Dipakai untuk body copy, navigasi, tombol, filter, kartu proyek (`h3`), judul catatan, tabel, label `<dt>`, dan metadata.

### Skala Ukuran & Jarak Baca

| Elemen | Desktop (`>=960px`) | Tablet (`768px–959px`) | HP (`<=767px`) | HP Kecil (`<=365px`) |
| :--- | :--- | :--- | :--- | :--- |
| Body (`--text`) | `clamp(16px, 1.3vw, 18px)`, LH `1.61` | `16px–18px` | `16px`, LH `1.54–1.61` | `15px–16px` |
| Navigasi (`--nav`) | `clamp(15px, 1.16vw, 17px)` | `15px–16px` | `15px` | `14px` |
| Hero `h1` | `min(8.1vw, 114px)` (layar pendek `<=815px`: `min(8.1vw, 13.75vh, 106px)`), LH `0.96` | `8vw`, LH `0.96` | `min(15.25vw, 84px)`, LH `0.98` | `min(15.25vw, 84px)` |
| Judul bagian `h2` | `clamp(48px, 5.05vw, 74px)` (`#content h2`: `40px–60px`), LH `1.06` | `48px–52px` | `clamp(36px, 10.6vw, 54px)`, LH `1.06` | `36px–40px` |
| Judul kartu / entri `h3` | `clamp(22px, 1.91vw, 28px)` (entri: `21px–26px`), LH `1.18` | `22px` | `clamp(21px, 5.55vw, 25px)` | `21px` |
| Toolkit & Bio | `clamp(15px, 1.15vw, 17px)`, LH `1.55` | `15px` | `15px` (`35% 1fr`) | `15px` (`1fr`, bertumpuk) |
| Margin tepi (`--margin`) | `clamp(22px, 3.8vw, 56px)` | `clamp(22px, 3.8vw, 56px)` | `6vw` | `6vw` |
| Jarak antarbagian (`--space`) | `clamp(34px, 4vw, 60px)` | `34px–38px` | `clamp(30px, 8vw, 42px)` | `30px` |

Angka metrik, tanggal, tahun proyek, dan tabel menggunakan `font-variant-numeric: lining-nums tabular-nums` agar kolom angka sejajar rapi.

### Aturan Anti-Terpotong Huruf Italic

Huruf italic `Cormorant Garamond` memiliki kemiringan overhang kanan yang lebar. Untuk mencegah huruf terakhir terpotong:
- Pertahankan `:is(h1 em, h2, .process h3) { padding-right: .06em; }`.
- Jangan memasang `overflow: hidden` secara ketat pada pembungkus teks heading atau kata miring (`em`).
- Beri `line-height` minimal `0.96` untuk `h1 em` dan `1.04–1.06` untuk `h2 em` agar ascender/descender tidak bersinggungan.

## 4. Sistem Interaksi & Ikonografi Bersih (Zero Arrow Clutter)

Prinsip utama: **dilarang menempelkan panah dekoratif (`→`, `↗`, `↓`, `↑`, `↘`) sebagai hiasan tautan atau tombol.** Hirarki dan keterklikan ditunjukkan lewat tipografi, garis hairline, animasi garis bawah tipis, dan pergeseran mikro yang halus.

### Elemen Tanpa Panah (Wajib Bersih)
- Tombol CTA utama: `Lihat proyek`, `Buka aplikasi`, `Lihat desain`, `Baca studi kasus`, dan tombol lanjut simulasi.
- Tautan navbar, hero sosial, dan footer: `Unduh CV`, `Email`, `LinkedIn`, `GitHub`, `Kembali ke atas`.
- Tautan kartu langsung SiapASN: `Coba aplikasi` (cukup titik hijau `#b4e582` + teks bersih, dipasang sebagai elemen saudara di luar `<a class="project-link">`, bukan nested `<a>`).
- Judul kartu `Proyek pilihan`, kartu `Proyek berikutnya`, kartu `Proyek terkait`, dan heading `Hubungi saya`.
- Baris `Catatan kerja` (beranda dan arsip) serta tautan `Lihat semua catatan`.
- Tautan lompat dan tautan eksternal/terkait di halaman detail (`Fitur`, `Hasil uji`, `Proses`, `Coba alur`, `Lihat galeri`, `Baca catatan kerja`, `Latihan CAT`, `Kebijakan privasi`).
- Bagian `Cara kerja` memakai penomoran editorial: `01 Riset / 02 Desain / 03 Pengujian / 04 Pengembangan & Dokumentasi`.

### Ikon Fungsional yang Diperbolehkan
1. Navigasi kembali: `← Semua proyek`, `← Beranda`, `← Catatan kerja`, `← Kembali ke beranda`, dan tombol langkah sebelumnya pada simulasi.
2. Navigasi berurutan antarcatatan: `← Catatan sebelumnya` dan `Catatan berikutnya →`.
3. Kontrol Lightbox galeri: panah geser `←` `→`, tombol tutup `×`, dan tombol/indikator perbesar/perkecil.
4. Utilitas kecil: ikon pada `Salin email`, `Salin tautan`, dan 4 ikon kategori `Toolkit` (`Riset`, `Desain`, `Web`, `Operasional`).

### Bahasa Gerak & Pengganti Panah
- **Animated hairline underline (`220ms ease`):** tautan teks (`#menu`, `.social`, `.links`, `.all`, `.end`, `.mail`, `.bar`, `.actions`, `#galeri .row button`, `#kontak h2 a`) menampilkan garis bawah hairline `1px` yang menyapu halus dari kiri ke kanan (`scaleX(0)` ke `scaleX(1)`).
- **Kartu proyek (`.project`, `.next`, `.related`):** hover memicu zoom gambar halus `scale(1.035)`, peningkatan kontras lembut pada judul, serta garis bawah tipis `1px` tepat selebar teks judul.
- **Baris `Catatan kerja` (`.entry`):** pada desktop (`>=960px`), hover mengubah latar sangat halus ke `rgba(248, 246, 240, 0.03)`, menggeser blok teks `4px` ke kanan, dan memunculkan indikator teks halus `Baca` di sisi kanan tanpa panah.
- **Aksesibilitas & target sentuh:** semua tautan dan tombol di layar sentuh minimal `44px × 44px`, seluruh interaksi mendukung keyboard (`:focus-visible`), dan seluruh animasi/transisi dinonaktifkan saat `@media (prefers-reduced-motion: reduce)`.

## 5. Pemisahan Data & Aturan Kunci `style.css`

### Pemisahan Data Konten
- **`data/projects.json`:** menyimpan seluruh data studi kasus (`id`, `title`, `category`, `type`, `cover`, `hero`, `summary`, `intro`, `facts`, `challenge`, `approach`, `gallery`, `decisions`, `insights`, `result`, `metrics`, `demo`, `limitations`, `links`). Urutan objek menentukan urutan kartu.
- **`data/updates.json`:** menyimpan catatan kerja (`id`, `project`, `month` berformat `YYYY-MM`, `tag`, `title`, `accent`, `summary`, `intro`, `image`, `caption`, `section`, `metrics`/`steps`, `detail`, `reflection`, `views`). Tiga catatan terbaru tampil otomatis di beranda.
- **Integritas bukti:** jangan mencantumkan klaim atau angka tanpa sumber nyata. Catatan SUS Pariwisata Ciamis selalu memuat keterangan bahwa skor awal (`47,44`, 40 responden) dan prototipe (`73,42`, 30 responden) berasal dari kelompok responden berbeda. Studi kasus Absensi Guru dibatasi tegas pada riset dan desain Figma tanpa klaim coding/deployment.

### Aturan Kunci `style.css`
- Penambahan proyek, catatan, atau pembaruan teks dilakukan melalui `data/projects.json`, `data/updates.json`, atau konten HTML, **bukan** dengan merombak grid, palet, atau tipografi di `style.css`.
- Simpan seluruh gambar di `assets/` dalam format `.webp` terkompresi dengan dimensi yang jelas agar tidak memicu layout shift.
- Pertahankan struktur grid 2×2 desktop pada `<dl class="tools">`, grid 3 kolom desktop pada `.tiles`, serta aturan breakpoint `960px`, `768px`, dan `365px`.
- Setelah menambah atau mengubah konten, uji kembali pada lebar `1440px`, `820px`, `390px`, dan `360px` untuk memastikan nol horizontal overflow dan target sentuh minimal `44px × 44px`.

## 6. Motion System (Editorial Cinematic Motion V2)

Seluruh animasi dibangun murni dengan CSS3 modern + Vanilla JS tanpa library eksternal (tanpa GSAP, AOS, Framer, dll.), diaktifkan secara progresif lewat class `js-motion` pada `<html>` agar konten tetap tampil 100% jika JavaScript gagal atau `prefers-reduced-motion: reduce` aktif.

### Token Motion (`:root` di `style.css`)

| Token | Nilai | Peran |
| :--- | :--- | :--- |
| `--ease-editorial` | `cubic-bezier(0.16, 1, 0.3, 1)` | Kurva utama reveal, hover, count-up settle, dan return spring (start tegas, glide panjang) |
| `--ease-in-out` | `cubic-bezier(0.65, 0, 0.35, 1)` | Editorial Curtain Wipe (`scaleY`/`clip-path`) dan fade transisi filter/halaman |
| `--dur-fast` | `240ms` | Mikro-interaksi, navbar frosted scroll, toast |
| `--dur-med` | `560ms` | Scroll reveal daftar, teks kartu, langkah `Cara kerja`, dan blok studi kasus |
| `--dur-slow` | `950ms` | Editorial Curtain Wipe (`1.08 → 1.0`), masked heading reveal, polaroid settle, hairline divider |

### Fitur & Aturan Performa V2
- **GPU-only (60fps) + Pembersihan `will-change`:** hanya menganimasikan `transform`, `opacity`, dan `clip-path`. Kelas `.is-settled` otomatis mengembalikan `will-change: auto` dan melepas `clip-path` setelah transisi selesai agar memori GPU tetap ringan di HP.
- **Trigger Scroll Terkalibrasi:** `IntersectionObserver` memakai `threshold: 0.12` dan `rootMargin: '0px 0px -8% 0px'`, dipasangkan dengan viewport scan & failsafe akhir halaman (0 elemen tersangkut di `opacity: 0` termasuk konten dinamis JSON dan scroll cepat ke footer).
- **Editorial Curtain Wipe:** potret hero dan thumbnail kartu proyek tersingkap melalui tirai `#070d17` (`clip-path`/`scaleY`) sambil gambar zoom-out lembut `1.08 → 1.0` dalam `950ms`.
- **Directional Editorial Underline & Card Polish:** garis bawah `1px` tautan navigasi, hero, baris `Catatan kerja`, dan footer masuk dari kiri (`transform-origin: left`) dan menyapu habis ke kanan (`transform-origin: right`). Hover kartu proyek desktop menaikkan teks `-2px`, mencerahkan hairline border, dan zoom gambar halus `1.04` (`700ms`).
- **Micro-Parallax, 3D Polaroid Tilt, & Magnetic CTA (Desktop `min-width: 960px` & `pointer: fine`):** micro-parallax rAF maksimal `±14px`, Polaroid Americana 3D micro-tilt maksimal `±3deg` (`perspective(900px)`), dan magnetic CTA maksimal `±5px`.
- **Metric Count-Up & Scroll-Spy:** angka metrik utama studi kasus & catatan beranimasi naik `850ms` (expo-out) dengan `font-variant-numeric: lining-nums tabular-nums` dan mempertahankan pemisah koma/titik Bahasa Indonesia secara presisi. Navbar beranda menggunakan indikator scroll-spy geser halus mengikuti seksi aktif.
- **Anti-terpotong huruf italic:** masked heading reveal (`translateY(26px) → 0`) memakai `clip-path` inset negatif lega lalu dilepas ke `clip-path: none` saat selesai.
- **Karakter tenang & Reduced Motion:** dilarang memakai bounce berlebihan, spin, shake, glow/neon, atau partikel. Pada `@media (prefers-reduced-motion: reduce)`, seluruh animasi, transisi, count-up, tilt, parallax, dan progress bar dinonaktifkan serta seluruh elemen langsung tampil pada `opacity: 1; transform: none; clip-path: none`.

