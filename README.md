# Ade Ridwanul Hamdi — Portofolio v2.6

Tema 39 Original menggunakan HTML, CSS, JavaScript, dan JSON. Tidak ada framework, instalasi dependensi, atau proses build.

## Meninjau di laptop

Ekstrak ZIP, lalu buka folder porto-v2 di editor. Jalankan server statis dari folder yang memuat index.html. Di Windows dengan Python terpasang, jalankan `py -m http.server 8080 --bind 127.0.0.1`. Di macOS atau Linux gunakan `python3 -m http.server 8080 --bind 127.0.0.1`. Buka [beranda](http://127.0.0.1:8080/) atau [perbandingan layar](http://127.0.0.1:8080/preview.html). Tekan Ctrl+C di terminal untuk menghentikan server.

Untuk mencoba tanpa server, buka berkas terpisah Tema39_Preview_v2_6.html di Chrome. Salinan ini menyematkan seluruh konten saat dibuat. Pembaruan JSON pada proyek tidak otomatis masuk ke salinan tersebut. Tombol Salin jalur menyalin jalur relatif. Tautan luar memerlukan koneksi internet.

## Membandingkan tipografi

Gunakan menu Bandingkan font di pratinjau mandiri atau preview.html. Pilihan bertahan selama berpindah halaman dalam bingkai pratinjau. Buka penuh dari preview.html membuka situs langsung dengan pilihan A.

- A memadukan Cormorant Garamond untuk nama dan judul bagian dengan DM Sans untuk teks, kartu dan tombol. Ini pilihan bawaan situs.
- B memadukan Bodoni Moda dan Manrope.
- C memadukan Playfair Display dan DM Sans.

B dan C hanya untuk perbandingan dalam pratinjau. Font bawaan disimpan lokal dalam assets/fonts bersama lisensi, sedangkan lisensi font tambahan ada dalam berkas pratinjau. Mengubah pilihan dalam pratinjau tidak mengubah berkas situs. Seluruh foto, data proyek, catatan, CV dan tautan mengikuti V2.5.

## Mengelola isi tanpa mengubah CSS dan JavaScript

- Ubah profil dan kontak di index.html. Ganti assets/cv.pdf untuk memperbarui CV publik.
- Di data/projects.json, salin satu objek lengkap, gunakan id unik tanpa spasi, lalu edit isinya. Urutan menentukan susunan kartu. Filter berasal dari category. Gunakan badge jika ingin menampilkan jenis proyek pada kartu. type muncul pada halaman detail.
- Simpan gambar di assets. Gunakan nama relatif terhadap folder itu untuk cover, hero, image, dan isi gallery. Lengkapi heroAlt dengan penjelasan visual, dan gunakan gambar yang tidak memuat data pribadi.
- Gallery bersifat opsional. Urutan setiap baris adalah berkas gambar, judul, deskripsi, dan label sumber. Secara bawaan tiga gambar pertama tampil di halaman. Untuk memilih gambar lain isi preview dengan tiga indeks galeri, dihitung mulai dari 0. Semua gambar tersedia dalam galeri. Gunakan galleryFormat bernilai landscape jika tiga gambar pertama berupa tangkapan layar horizontal. Kosongkan atau hilangkan gallery jika belum punya gambar.
- Gunakan galleryNote untuk keterangan ilustrasi. jump adalah teks tautan pintas, jumpTarget dapat diisi galeri, keputusan, hasil, atau lingkup. Tautan disembunyikan bila bagian tujuan tidak tersedia.
- decisions berupa daftar keputusan desain. limitations berupa teks batas pekerjaan. Keduanya opsional. Hapus demo jika tidak ada interaksi contoh. Isi url dan links dengan tautan HTTPS. Jika url tidak ada, action akan membuka galeri lokal.
- Tambah catatan di data/updates.json. Gunakan id unik, project sesuai id proyek, dan month berbentuk YYYY-MM atau YYYY. Jika satu entri hanya menyebut tahun, susun semua entri tahun tersebut dari yang paling baru di JSON. Semua catatan terkait otomatis tampil pada halaman proyek. Tiga catatan terkini muncul di beranda. Untuk bulan sama, susun entri terbaru lebih dahulu. Gunakan tag sebagai label di arsip, accent untuk frasa terakhir yang ditampilkan miring, serta metrics atau steps bila diperlukan. Untuk panel perbandingan, tambahkan views seperti pada alur-absensi. Setiap pilihan berisi label tombol, lokasi gambar dan teks deskriptif.
- Pastikan JSON valid dan pertahankan id lama agar tautan tetap bekerja. Uji halaman detail dan arsip setelah mengubah data.
- Gunakan year untuk tahun proyek dan highlight untuk bukti ringkas di bawah kartu. Jika url dan quickLink tersedia, gambar menampilkan tautan langsung. Tautan utama tetap menuju studi kasus.
- comparison.items berisi baris dengan indeks galeri, judul dan keterangan. Gunakan dua atau tiga gambar. Indeks galeri dimulai dari 0. Periksa kembali preview, comparison dan demo bila urutan gambar berubah.
- insights.rows berisi pasangan label dan uraian. insights.table berisi judul kolom pada baris pertama, diikuti baris tugas, waktu dan proporsi salah klik. Gunakan source di dalam insights untuk asal data.
- Setiap langkah demo berisi nama, indeks galeri, deskripsi dan teks tombol. Tombol terakhir mengembalikan simulasi ke awal. Bila mengganti alurnya, periksa juga potongan gambar pada tiap tahap di style.css.

## V2.6 · Uji tablet dan HP

Gunakan Tema39_Preview_v2_6.html untuk membuka salinan mandiri tanpa server. Lebar 1280, 1440, 1920, Tablet 820 dan HP 390 adalah lebar area situs dalam piksel CSS. Pratinjau mengecilkan tampilan apabila ruang layar lebih sempit. Pilih **Lebar penuh** saat menguji ukuran sentuhan langsung di HP. Pada layar di bawah 960 piksel, salinan mandiri mulai dengan lebar penuh.

Tab gambar catatan menyesuaikan jumlah pilihan. Pada HP, lima tombol simulasi menampilkan nomor. Nama langkah aktif ada di bawah gambar serta pada label aksesibilitas setiap tombol. Kartu SiapASN dan tombol Coba aplikasi memiliki dua tautan terpisah. Catatan skor memakai Desember 2026. Skor SUS awal tetap 47,44 mengikuti naskah skripsi dan perlu dicocokkan pemilik sebelum rilis.

## Pemeriksaan lokal

Sebanyak 3.201 pemeriksaan otomatis di Chrome lulus. Pengujian sembilan halaman mencakup lebar 320, 360, 390, 412, 540, 768, 820, 960, 1280 dan 1440 piksel CSS. Pemeriksaan mencakup lebar halaman, target sentuh, filter, pemisahan tautan, tab gambar, galeri, simulasi dan salinan mandiri. Pengujian seluruh halaman memakai opsi A. Pergantian A, B dan C di beranda juga diuji di delapan lebar pratinjau. Uji otomatis tidak mencakup perangkat fisik. Uji rute aplikasi SiapASN memeriksa tujuan tautan dan pemisahan klik secara lokal tanpa membuka layanan eksternal.

## Daftar uji perangkat fisik

1. Buka berkas mandiri di browser dan pilih **Lebar penuh**. Uji dalam posisi tegak dan mendatar. Di Samsung Galaxy A55 coba Chrome dan Samsung Internet. Uji juga tablet bila tersedia.
2. Untuk menguji sumber persis seperti versi web, sambungkan kedua perangkat ke Wi-Fi pribadi yang sama. Dari folder porto-v2 jalankan `py -m http.server 8080 --bind IP_LAN_LAPTOP` di Windows atau `python3 -m http.server 8080 --bind IP_LAN_LAPTOP` pada macOS/Linux. Ganti IP_LAN_LAPTOP dengan alamat IPv4 Wi-Fi laptop. Di HP buka `http://IP_LAN_LAPTOP:8080/` dengan alamat yang sama. Jangan gunakan jaringan publik. Hentikan server dengan Ctrl+C setelah selesai. Beberapa browser membatasi akses ke papan klip melalui HTTP.
3. Coba menu, Lihat proyek, filter dan tombol Coba aplikasi. Pastikan mengetuk sampul membuka studi kasus, sementara Coba aplikasi membuka alamat SiapASN. Uji kembali dengan tombol kembali browser.
4. Cek lima baris Maze, tiga keputusan desain, uraian penyimpanan progres dan semua tahap simulasi termasuk tombol mundur serta ulangi. Simulasi memakai gambar rancangan tanpa kamera.
5. Ganti setiap tab catatan, perbesar gambar, geser galeri, tutup lalu cek posisi baca. Periksa ukuran teks besar, rotasi dan zoom. Uji unduh CV, salin email dan pembukaan aplikasi email tanpa mengirim pesan.

## Persiapan rilis setelah domain final ditentukan

1. Sumber menggunakan alamat relatif. Buka terminal di folder ini dan jalankan `node siapkan-rilis.mjs https://domain-anda.example` dengan mengganti alamat contoh ke domain HTTPS yang sudah dipilih. Gunakan Node.js 18 atau lebih baru. Langkah ini opsional dan hanya membuat folder lokal rilis- dengan akhiran unik. Tidak ada permintaan jaringan.
2. Folder tersebut berisi situs statis, URL canonical dan Open Graph absolut, robots.txt, dan sitemap.xml yang dibuat dari JSON. README, preview dan skrip lokal tidak disertakan. Hanya gunakan isi folder rilis untuk publikasi. Jika konten berubah, siapkan ulang dari sumber. Tidak diperlukan framework atau layanan Node saat situs berjalan.
3. Judul, deskripsi, dan canonical halaman detail diperbarui oleh JavaScript. Perayap tanpa JavaScript hanya mendapatkan metadata umum template. Uji kartu berbagi setelah URL publik tersedia.
4. Periksa kembali seluruh tautan eksternal, hak penggunaan gambar, status ketersediaan kerja, CV, tanggal footer, tablet, dan HP sebelum publikasi. Periksa data contoh pada dokumen Figma asli sebelum membagikan tautan desain eksternal.
5. Pertahankan situs lama sampai versi baru disetujui dan berhasil diuji. Setelah itu perbarui tautan lama pada footer SiapASN, CV dan profil publik sesuai rencana migrasi.

### Isi direktori publik Vercel

Jalankan perintah persiapan dari folder porto-v2. Contoh ini memakai domain contoh yang harus diganti sebelum rilis.

```sh
node siapkan-rilis.mjs https://domain-anda.example
```

Skrip bekerja secara lokal, tidak melakukan deploy dan mencetak lokasi folder rilis yang baru. Pilih hanya isi folder rilis terbaru sebagai keluaran publik.

- Sertakan index.html, case-study.html, catatan.html, 404.html, style.css, app.js, robots.txt, sitemap.xml serta seluruh folder assets/ dan data/.
- Simpan preview.html, siapkan-rilis.mjs, README.md, salinan HTML mandiri, gambar perbandingan dan ZIP di luar direktori publik. Berkas pengembangan boleh tetap berada di repositori sumber.
- Nama folder rilis berubah setiap kali perintah dijalankan. Bila nanti memakai integrasi Git otomatis, salin hasil ke direktori keluaran tetap saat build atau gunakan direktori publik terpisah. Hindari menerbitkan seluruh folder sumber.
