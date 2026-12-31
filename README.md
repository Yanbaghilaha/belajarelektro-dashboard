# Belajar Elektro Indonesia

Beranda, kalender dan katalog pelatihan teknik elektro dengan detail per batch, profil trainer, testimoni, dan tautan pendaftaran GoAkal.

## A. Lihat tanpa instalasi atau server

1. Masuk ke GitHub dengan akun yang memiliki akses ke repo privat ini.
2. [Unduh Belajar-Elektro.html](https://github.com/Yanbaghilaha/belajarelektro-dashboard/releases/latest/download/Belajar-Elektro.html) atau buka **Releases → Assets** dan pilih file HTML.
3. Klik dua kali file hasil unduhan. Jika terbuka di editor, gunakan **Open With → Chrome, Edge, Firefox, atau Safari**.
4. Pilih **Lihat Kalender** atau **Jelajahi Training**, lalu klik salah satu jadwal untuk membaca detailnya.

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
