# Digital Scrapbook & Polaroid — Untuk Dinda Ratri Purwanti 💖

Web interaktif bertema **"Reason Why Do You Love Me?"** dengan konsep **Digital Scrapbook & Polaroid 3D Flip**, terintegrasi dengan **Firebase Firestore** (database gratis anti-pause) dan **Cloudinary** (hosting foto gratis & otomatis terkompresi).

## Fitur Utama
- **Cover Pembuka Interaktif**: Tombol "Nggak mau" kabur-kaburan + ledakan confetti hati.
- **Counter Waktu Bersama**: Hitung mundur/maju realtime sejak tanggal jadian.
- **Reason Why I Love You**: Filter kategori, tombol *Love*, dan tombol **Acak 1 Alasan**.
- **Galeri Polaroid 3D Flip**: Kartu foto miring dengan *washi tape* yang berputar 180° saat diklik untuk menampilkan cerita & alasan di balik momennya.
- **Amplop Rahasia & Voucher Kencan**: Surat interaktif + kupon kencan yang bisa diklaim Dinda dan langsung tersimpan.
- **Papan Sticky Notes**: Dinda bisa menulis pesan balasan atau request kencan.
- **Halaman Admin Rahasia (`/admin`)**: Dilindungi PIN (default `2707`), dilengkapi **Upload Foto ke Cloudinary** dan **Konverter Link Google Drive**.

---

## Cara Membuka & Menjalankan di Google Antigravity

1. Ekstrak arsip ini, lalu buka folder `scrapbook-dinda` di **Google Antigravity**.
2. Buka terminal di Antigravity dan jalankan:
   ```bash
   npm install
   npm run dev
   ```
3. Web langsung bisa dicoba di `http://localhost:5173` (otomatis jalan dalam Mode Demo jika `.env` belum diisi).

---

## Cara Menghubungkan ke Firebase & Cloudinary (Gratis)

1. Salin file `.env.example` menjadi `.env`.
2. **Firebase Firestore**:
   - Buat project di [Firebase Console](https://console.firebase.google.com/) (paket Spark/Gratis).
   - Aktifkan **Firestore Database** (lokasi `asia-southeast2` Jakarta).
   - Salin konfigurasi Web App ke `.env`.
3. **Cloudinary**:
   - Daftar gratis di [Cloudinary](https://cloudinary.com/).
   - Buat **Upload Preset** bertipe **Unsigned** (misal nama: `scrapbook_dinda`).
   - Masukkan `Cloud Name` dan nama preset ke `.env`.
4. Restart `npm run dev`, buka `http://localhost:5173/admin` (PIN default `2707`), lalu klik **"Isi Data Awal ke Firestore"**.

## Cara Memasukkan Foto dari Google Drive
- **Cara Terbaik (Rekomendasi)**: Unduh foto pilihan dari folder kenangan di Google Drive ke HP/laptop, lalu unggah lewat menu **Admin (`/admin`) → Upload Foto Langsung ke Cloudinary**. Foto otomatis dioptimalkan dan tidak akan pecah.
- **Cara Cepat (Alternatif)**: Klik kanan foto di Google Drive → *Bagikan* → ubah ke *"Siapa saja yang memiliki link"* → salin link → tempel di kolom URL Foto di `/admin` lalu klik tombol **Drive**.

## Tambah Musik Favorit Kalian (Opsional)
Taruh file lagu MP3 favorit kalian di `public/music/our-song.mp3`. Jika belum ada, pemutar musik di pojok kanan bawah otomatis memainkan melodi *music-box* lembut.
