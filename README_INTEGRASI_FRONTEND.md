# Catatan perubahan API untuk integrasi Frontend

Perubahan tambahan dalam paket integrasi:

- CORS mengizinkan origin Vite `http://localhost:5174` dan `http://127.0.0.1:5174` untuk path API.
- `GET /api/pelatih` publik mengembalikan hanya `id_pelatih`, `nama_pelatih`, dan `status_pelatih` untuk pelatih aktif.
- `PUT /api/admin/booking/{id}` memperbarui nama, WhatsApp, email, jenis kelamin pelanggan serta alamat/link Maps booking.
- CRUD program sudah dihubungkan ke menu admin Frontend melalui endpoint `/api/admin/program`.
- `POST /api/admin/galeri/{id}` dan `PUT /api/admin/galeri/{id}` memperbarui judul, deskripsi, dan opsional file foto galeri.

Semua endpoint admin tetap dilindungi `auth:sanctum` dan middleware `EnsureAdmin`.
