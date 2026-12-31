# Belajar Elektro Indonesia

**[Buka website live](https://yanbaghilaha.github.io/belajar-elektro/)** · [Kalender](https://yanbaghilaha.github.io/belajar-elektro/#/kalender) · [Daftar training](https://yanbaghilaha.github.io/belajar-elektro/#/kalender?tampilan=daftar) · [Prompt vibe coding](#prompt-vibe-coding)

Beranda, kalender dan katalog pelatihan teknik elektro dengan detail per batch, profil trainer, testimoni, dan tautan pendaftaran GoAkal.

Website live bisa dibuka langsung tanpa akun. Versi [GitHub Pages](https://github.com/Yanbaghilaha/belajar-elektro) dan HTML offline menampilkan halaman publik. Untuk mencoba registrasi dan login, ikuti [panduan instalasi lokal](#b-instal-aplikasi-lengkap-dengan-login).

## A. Lihat tanpa instalasi atau server

1. [Unduh Belajar-Elektro.html](https://github.com/Yanbaghilaha/belajarelektro-dashboard/releases/latest/download/Belajar-Elektro.html) atau buka **Releases → Assets** dan pilih file HTML.
2. Klik dua kali file hasil unduhan. Jika terbuka di editor, gunakan **Open With → Chrome, Edge, Firefox, atau Safari**.
3. Pilih **Lihat Kalender** atau **Jelajahi Training**, lalu klik salah satu jadwal untuk membaca detailnya.

File HTML berisi data, gambar, font, dan aplikasi publik. File dapat disalin ke komputer lain dan dibuka tanpa internet. WhatsApp dan formulir GoAkal tetap membutuhkan internet. Login dan pembuatan akun hanya tersedia di versi lengkap. Untuk mendapat jadwal yang diperbarui, unduh rilis terbaru.

## B. Instal aplikasi lengkap dengan login

Pasang [Node.js 24](https://nodejs.org/en/download) beserta npm dan [Git](https://git-scm.com/downloads). Di Windows gunakan PowerShell, di macOS atau Linux gunakan Terminal.

### 1. Ambil kode sumber

```sh
git clone https://github.com/Yanbaghilaha/belajarelektro-dashboard.git
cd belajarelektro-dashboard
```

Jika tidak memakai Git, pilih **Code → Download ZIP** di GitHub, ekstrak ZIP, lalu buka terminal di folder yang berisi `package.json`. File HTML dari opsi A diunduh terpisah.

### 2. Pasang dependensi dan jalankan

```sh
node -v
npm ci
npm run dev -- --port 5173 --strictPort
```

Pastikan `node -v` menampilkan `v24.x.x`. Biarkan terminal terbuka dan kunjungi [http://localhost:5173](http://localhost:5173). Gunakan alamat ini agar sesuai dengan konfigurasi login. Jika port 5173 sudah digunakan, hentikan proses lama terlebih dahulu.

### 3. Coba akun peserta

Pilih **Masuk → Daftar**, isi nama, email, dan kata sandi minimal 8 karakter. Setelah masuk, kamu akan diarahkan ke kalender. Gunakan **Keluar** untuk menutup sesi. Setiap komputer memiliki database akun sendiri.

Tekan `Ctrl+C` untuk menghentikan aplikasi. Untuk menjalankannya lagi, buka folder proyek dan ulangi perintah `npm run dev -- --port 5173 --strictPort`.

## C. Buat ulang versi HTML setelah data atau tampilan berubah

Setelah `npm ci`, jalankan:

```sh
npm run build
npm run check
npm run offline
```

Hasilnya adalah `Belajar-Elektro.html` di folder utama proyek. File hasil build diabaikan oleh Git dan dibagikan melalui GitHub Releases.

## Beranda dan akun

Beranda `/` mengenalkan Belajar Elektro dan menampilkan training terdekat. `/kalender` dan `/training/$slug` tetap publik. Di `/login`, pilih Daftar untuk membuat akun peserta. Setelah masuk, nama peserta dan tombol Keluar muncul di header.

Better Auth menggunakan origin `http://localhost:5173`. Database SQLite dan kunci sesi dibuat otomatis di `~/.belajarelektro-dashboard/` di luar direktori web. Akun lokal tidak terhubung dengan transaksi atau akun GoAkal.

Foto beranda: [panel surya](https://images.unsplash.com/photo-1509391366360-2e959784a276) dari Unsplash.

## Data kalender

`src/training.json` adalah salinan publik GoAkal per 31 Desember 2026, bukan koneksi langsung. Untuk pembaruan, gunakan MCP GoAkal `list_services` (public), `get_landing_data` dan `list_price_schemes` per batch. Cocokkan berdasarkan `url_id` (kolom `id` lokal), bukan urutan katalog. Gunakan hanya data publik dan tinjau konflik jadwal sebelum mengganti salinan.

- `month` memakai format YYYY-MM. `sessions` berisi tanggal terurut dan jam WIB. Entri SLD Juli 2026 tanpa tanggal pasti hanya tampil di daftar. Entri PLC bertanda tidak dipakai dan duplikat MEP April tidak ditampilkan.
- `field` mengikuti urutan bidang di `src/routes/kalender.tsx` mulai dari nol; `topic` menghubungkan batch sejenis untuk rekomendasi berikutnya.
- Lengkapi `src/landing.json` untuk setiap `id` dengan profil trainer, testimoni, fitur, dan jumlah peserta agregat. Foto disimpan di `public/trainers`. Jangan masukkan data transaksi mentah ke repo.
- `link` adalah URL formulir tunggal atau halaman batch jika formulir tidak tersedia atau opsi harga lebih dari satu.
- Lihat `docs/keputusan.md` untuk koreksi PLC yang perlu dipertahankan.

Komponen Button berasal dari affectUI (classic). Font Inter dilayani secara lokal.

## Prompt vibe coding

Berikut kutipan prompt yang saya gunakan saat membangun Belajar Elektro di OpenCode, sesuai urutan pengerjaan. Referensi visual pada prompt awal berupa contoh tombol bergradasi, dashboard peserta dengan sidebar, dan kalender bulanan.

### 1. Memahami bisnis dan merancang dashboard

> coba analisa background dari belajar elektro

```text
@grill-with-docs saya ingin membuat halaman dashboard belajar elektro dengan referensi diatas untuk peserta dengan fitur:
1. kalender (isi list list training kami, ambil dari mcp goakal)
2. jika user klik salah satu training di calendar maka akan diarahkan ke landing page per training (data diambil dari goakal),

- pakai design system affect ui /
- buatkan dalam bentuk lokal dulu
- gunakan tan stack
- gunakan font inter
- gunakan style diatas, button diatas, dengan warna ##3177b5, dan #fe7f03
```

> buatkan dalam question tools

Dari sesi tanya jawab, saya memilih kalender bulanan di desktop, agenda di ponsel, dan satu entri untuk setiap sesi yang terkonfirmasi. Semua sesi dalam satu batch mengarah ke halaman detail yang sama. Pendaftaran diteruskan ke GoAkal. Lihat [catatan keputusan](docs/keputusan.md) dan [glosarium](GLOSSARY.md).

### 2. Memperbaiki detail training dengan data GoAkal

```text
ganti logo dengan logo diatas,
perbaiki:
1. jika salah satu training diklik maka akan akan keluar landing training tersendiri
2. tambahkan section goakal lain, testminoni
3. untuk logo trainer tambahkan dari goakal
4. tambahkan total peserta yang sudah bergabung
```

Hasilnya bisa dilihat di [halaman training PLTS](https://yanbaghilaha.github.io/belajar-elektro/#/training/plts-januari-2027). Jumlah peserta dihitung berdasarkan email pembayar unik dengan transaksi `PAID` atau `SETTLED`. Hanya angka agregat yang disimpan di proyek.

### 3. Menambahkan beranda dan akun

```text
tambahkan:
1. buatkan juga landing page untuk mengenalkan belajar elektro,
2. user bisa login
```

> buatkan section testimoni, footer

Saya juga menandai foto teknisi di bagian atas beranda dan meminta foto itu dihapus. Judul, deskripsi, dan tombol kemudian dipusatkan.

### 4. Membagikan hasil

> coba buatkan githubnya dan buatkan tutorial untuk mengintsall, atau bisa juga melihat versi web base tanpa server

> buatkan versi online menggunakan github pages

Hasil akhirnya tersedia dalam tiga bentuk: [website publik](https://yanbaghilaha.github.io/belajar-elektro/), [satu file HTML](https://github.com/Yanbaghilaha/belajarelektro-dashboard/releases/latest/download/Belajar-Elektro.html), dan aplikasi lengkap di repo ini.
