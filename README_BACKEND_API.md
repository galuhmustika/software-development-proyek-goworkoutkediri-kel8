# Go Work Out Kediri — Backend API

Backend Laravel 12 dengan autentikasi admin menggunakan Laravel Sanctum.
Frontend dapat memakai endpoint publik tanpa token; semua endpoint `/api/admin/*`, logout, dan penugasan pelatih membutuhkan token admin.

## Menjalankan proyek

1. Pertahankan file `.env` milik proyek lokal (jangan menggantinya dengan file contoh). Pastikan koneksi `DB_*` mengarah ke database `goworkout_kediri`.
2. Jalankan `composer install` jika folder `vendor` belum ada.
3. Jalankan `php artisan migrate` untuk migration yang belum dijalankan. Migration dasar Go Work Out Kediri yang ditambahkan akan melewati tabel yang sudah ada, jadi tidak membuat ulang tabel lama.
4. Jalankan `php artisan storage:link` agar foto galeri dapat diakses melalui URL publik.
5. Jalankan `php artisan serve`.

Jangan menjalankan `migrate:fresh` pada database proyek yang berisi data karena perintah tersebut menghapus tabel.

## Format respons

Sebagian besar endpoint mengembalikan JSON dengan `success`, `message` (jika ada), dan `data`. Validasi Laravel mengembalikan HTTP 422. Token tidak valid/tidak ada mengembalikan HTTP 401; token non-admin mengembalikan HTTP 403.

## Endpoint publik

| Method | Endpoint | Kegunaan |
|---|---|---|
| POST | `/api/login` | Login admin; mengembalikan token Sanctum |
| GET | `/api/program` | Daftar program |
| GET | `/api/program/{id}` | Detail program |
| GET | `/api/pelatih` | Daftar nama pelatih aktif untuk pelanggan |
| GET | `/api/jadwal?tanggal=YYYY-MM-DD&tersedia=1` | Daftar jadwal, dapat difilter tanggal dan ketersediaan |
| GET | `/api/galeri` | Daftar foto galeri |
| GET | `/api/informasi-layanan` | Jam operasional, metode pembayaran, wilayah jangkauan, dan kontak admin |
| POST | `/api/booking` | Membuat booking dan menghitung biaya |
| GET | `/api/booking/status/{kode}` | Melihat status booking berdasarkan kode |
| POST | `/api/hitung-jarak` | Menghitung jarak rute OSRM |

### Payload booking

```json
{
  "nama": "Nama Pelanggan",
  "no_whatsapp": "081234567890",
  "email": "pelanggan@example.com",
  "jenis_kelamin": "Laki-laki",
  "alamat": "Kota Kediri, Jawa Timur",
  "link_maps": "https://maps.google.com/...",
  "metode_pembayaran": "Transfer Bank",
  "id_program": 1,
  "id_jadwal": 1,
  "jumlah_peserta": 2,
  "latitude_asal": -7.8166,
  "longitude_asal": 112.0115,
  "latitude_tujuan": -7.8200,
  "longitude_tujuan": 112.0200
}
```

Koordinat asal dan tujuan wajib dikirim untuk perhitungan jarak. Koordinat tujuan disimpan pada kolom `booking.latitude` dan `booking.longitude`. Tarif yang dipakai saat ini mengikuti controller proyek: Rp25.000 per peserta dan Rp5.000 per kilometer.

## Endpoint admin

Kirim header `Authorization: Bearer {token}` dan `Accept: application/json`.

| Method | Endpoint | Kegunaan |
|---|---|---|
| POST | `/api/logout` | Logout token aktif |
| GET | `/api/admin/dashboard` | Ringkasan booking, pendapatan, tren, dan area |
| GET | `/api/admin/booking` | Daftar booking; filter `status_booking`, `tanggal_mulai`, `tanggal_selesai`, `q`, `per_page` |
| GET | `/api/admin/booking/{id}` | Detail booking |
| PUT | `/api/admin/booking/{id}` | Edit data pelanggan dan alamat booking |
| PATCH | `/api/admin/booking/{id}/status` | Ubah status: `Menunggu`, `Dikonfirmasi`, `Selesai`, `Dibatalkan` |
| GET | `/api/admin/laporan` | Laporan dengan filter tanggal/status |
| GET | `/api/admin/laporan/export` | Unduh laporan CSV dengan filter yang sama |
| POST/PUT/PATCH/DELETE | `/api/admin/program[/{id}]` | CRUD program |
| POST/PUT/PATCH/DELETE | `/api/admin/jadwal[/{id}]` | CRUD jadwal |
| GET/POST/PUT/PATCH/DELETE | `/api/admin/pelatih[/{id}]` | CRUD pelatih |
| PUT | `/api/admin/informasi-layanan` | Ubah informasi layanan yang tampil di sisi pelanggan |
| POST/PUT/DELETE | `/api/admin/galeri[/{id}]` | Tambah, edit, dan hapus foto galeri |
| POST | `/api/penugasan-pelatih` | Penugasan manual, tetap memeriksa ketersediaan |
| POST | `/api/penugasan-pelatih/otomatis` | Menugaskan satu booking secara otomatis; body `id_booking` |
| POST | `/api/penugasan-pelatih/otomatis-semua` | Menugaskan seluruh booking belum tertugaskan; body opsional `tanggal` |

### Contoh payload admin

Tambah program:

```json
{
  "nama_program": "Personal Training",
  "deskripsi": "Latihan privat di rumah",
  "durasi": "60 menit",
  "harga": 25000
}
```

Tambah jadwal:

```json
{
  "tanggal": "2026-12-10",
  "jam_mulai": "07:00",
  "jam_selesai": "08:00",
  "status_ketersediaan": "Tersedia",
  "kuota": 3
}
```

Tambah pelatih:

```json
{
  "nama_pelatih": "Pelatih A",
  "lokasi_keberangkatan": "Kediri",
  "no_whatsapp": "081234567890",
  "status_pelatih": "Aktif",
  "latitude": -7.8166,
  "longitude": 112.0115
}
```

Unggah galeri menggunakan `multipart/form-data` dengan field `judul`, opsional `deskripsi`, dan file gambar `foto` (jpg/jpeg/png/webp, maksimal 5 MB).

## Aturan penugasan otomatis

- Hanya pelatih berstatus `Aktif` yang dipertimbangkan.
- Penugasan tidak boleh bentrok dengan sesi lain pada tanggal yang sama.
- Sistem memprioritaskan pelatih yang sudah menangani alamat booking yang sama pada hari itu.
- Maksimal tiga sesi per pelatih per hari. Sistem mengutamakan pelatih yang telah menangani alamat yang sama pada tanggal tersebut, sehingga rute/lokasi harian terkonsolidasi.
- Kuota slot jadwal disimpan pada kolom `jadwal.kuota`; default jadwal baru mengikuti jumlah pelatih aktif saat jadwal dibuat. Endpoint jadwal mengembalikan `terpakai`, `sisa_kuota`, dan `tersedia`.
- Jam layanan yang diterima: 07.00–11.00 atau 19.30–21.00.
- Endpoint `otomatis-semua` memproses booking berdasarkan urutan tanggal dan jam mulai; booking yang tidak bisa ditugaskan dikembalikan pada daftar `gagal`.

## Catatan keamanan dan integrasi

- Jangan membagikan `.env`, kredensial database, atau token admin.
- Untuk foto galeri, pastikan disk `public` aktif dan `storage:link` sudah dibuat.
- Perhitungan jarak memakai layanan OSRM publik; kegagalan layanan akan menghasilkan HTTP 502.
- Endpoint booking saat ini menggunakan biaya latihan tetap Rp25.000 per peserta sesuai implementasi backend sebelumnya; kolom harga program tetap tersedia untuk ditampilkan di frontend.


### Kuota jadwal dan informasi layanan

Migration baru menambahkan kolom opsional `booking.metode_pembayaran` (jika belum ada) dan `jadwal.kuota` tanpa menghapus data lama (nilai default 1 untuk jadwal lama). Saat membuat jadwal admin dapat mengirim `kuota`; jika tidak dikirim, sistem memakai jumlah pelatih aktif. Booking ditolak ketika kuota habis dan slot baru berstatus `Dipesan` ketika kapasitas penuh. Jika booking dibatalkan, kapasitas dilepas kembali.

Contoh memperbarui informasi layanan (Bearer token admin):

```json
{
  "jam_operasional": [{"hari": "Setiap hari", "jam": "07.00–11.00 dan 19.30–21.00"}],
  "metode_pembayaran": [{"nama": "Transfer Bank", "detail": "Isi nomor rekening resmi"}, {"nama": "E-Wallet", "detail": "Isi nomor akun resmi"}],
  "wilayah_jangkauan": "Kota Kediri dan wilayah sekitar",
  "kontak_admin": "08xxxxxxxxxx"
}
```

Gunakan `GET /api/informasi-layanan` pada frontend agar informasi yang diperbarui admin langsung tampil.

## Checklist implementasi backend (versi 3 Desember 2026)

- [x] Autentikasi admin berbasis Sanctum dan middleware khusus admin.
- [x] API publik program, jadwal, galeri, booking, status booking, jarak, dan informasi layanan.
- [x] CRUD admin program, jadwal, pelatih, galeri, booking, dashboard, laporan, dan ekspor CSV.
- [x] Validasi jam layanan 07.00–11.00 dan 19.30–21.00.
- [x] Estimasi biaya sesuai proposal: Rp25.000 per peserta + Rp5.000 per kilometer.
- [x] Kuota jadwal, pemeriksaan kapasitas saat booking, dan pengembalian kapasitas saat booking dibatalkan.
- [x] Penugasan pelatih otomatis satu booking atau massal, berdasarkan konsolidasi alamat pada tanggal yang sama, dengan pemeriksaan jadwal bentrok dan batas tiga sesi per pelatih per hari.
- [x] Pengaturan jam layanan, metode pembayaran, wilayah jangkauan, dan kontak admin melalui API informasi layanan.

Catatan verifikasi: seluruh file PHP lolos `php -l`. Pengujian integrasi Laravel belum dapat dijalankan di lingkungan penyusunan ZIP ini karena folder `vendor` tidak disertakan dalam arsip sumber. Jalankan `composer install`, lalu `php artisan test` di komputer proyek untuk menjalankan test suite menggunakan konfigurasi database lokal.

## Endpoint tambahan untuk integrasi Frontend

- `GET /api/pelatih` — daftar nama pelatih aktif untuk halaman publik; hanya mengembalikan ID, nama, dan status.
- `PUT /api/admin/booking/{id}` — memperbarui data pelanggan dan alamat booking (nama, no_whatsapp, email, jenis_kelamin, alamat, link_maps).
- Menu Kelola Booking pada frontend menyediakan tombol penugasan otomatis massal melalui `POST /api/penugasan-pelatih/otomatis-semua`.
- `POST` atau `PUT /api/admin/galeri/{id}` — memperbarui judul/deskripsi dan opsional foto galeri. POST multipart/form-data digunakan agar upload file kompatibel dengan PHP.

CORS dikonfigurasi untuk Vite pada port 5174. Jika port frontend berubah, sesuaikan `config/cors.php`.
