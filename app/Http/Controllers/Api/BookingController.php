<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Booking;
use App\Models\Pelanggan;
use App\Models\Jadwal;
use App\Models\DetailBiaya;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

class BookingController extends Controller
{
    public function store(Request $request)
    {
        // Validasi data yang dikirim dari pengguna
        $data = $request->validate([
            'nama' => 'required|string|max:100',
            'no_whatsapp' => 'required|string|max:20',
            'email' => 'nullable|email|max:100',
            'jenis_kelamin' => 'nullable|in:Laki-laki,Perempuan',
            'alamat' => 'required|string',
            'link_maps' => 'nullable|url',

            'id_program' => 'required|integer|exists:program,id_program',
            'id_jadwal' => 'required|integer|exists:jadwal,id_jadwal',
            'jumlah_peserta' => 'required|integer|min:1',

            'latitude_asal' => 'required|numeric|between:-90,90',
            'longitude_asal' => 'required|numeric|between:-180,180',
            'latitude_tujuan' => 'required|numeric|between:-90,90',
            'longitude_tujuan' => 'required|numeric|between:-180,180',
        ]);

        // Periksa jadwal yang dipilih
        $jadwal = Jadwal::findOrFail($data['id_jadwal']);
        if ($jadwal->tanggal < now()->toDateString()) {
            throw ValidationException::withMessages(['id_jadwal' => 'Tanggal jadwal sudah lewat.']);
        }
        $pagi = $jadwal->jam_mulai >= '07:00:00' && $jadwal->jam_selesai <= '11:00:00';
        $malam = $jadwal->jam_mulai >= '19:30:00' && $jadwal->jam_selesai <= '21:00:00';
        if (!$pagi && !$malam) throw ValidationException::withMessages(['id_jadwal' => 'Jadwal di luar jam operasional.']);

        if ($jadwal->status_ketersediaan === 'Tidak Tersedia' || $jadwal->bookings()->whereNotIn('status_booking', ['Dibatalkan'])->count() >= (int) ($jadwal->kuota ?? 1)) {
            return response()->json([
                'success' => false,
                'message' => 'Jadwal tidak tersedia.',
            ], 422);
        }

        // Koordinat lokasi asal dan tujuan
        $asal = $data['longitude_asal'] . ',' . $data['latitude_asal'];
        $tujuan = $data['longitude_tujuan'] . ',' . $data['latitude_tujuan'];

        // Menghitung jarak menggunakan OSRM
        try {
            $response = Http::connectTimeout(5)->timeout(15)->retry(1, 300)->get(
                "https://router.project-osrm.org/route/v1/driving/{$asal};{$tujuan}",
                ['overview' => 'false']
            );
        } catch (\Throwable $e) {
            report($e);
            return response()->json(['success' => false, 'message' => 'Layanan perhitungan jarak sedang tidak dapat dihubungi. Silakan coba kembali.'], 502);
        }

        if (!$response->successful() || $response->json('code') !== 'Ok' || !is_numeric($response->json('routes.0.distance'))) {
            return response()->json([
                'success' => false,
                'message' => 'Gagal menghitung jarak perjalanan.',
            ], 502);
        }

        // Mengubah jarak meter menjadi kilometer
        $jarakKm = round(
            $response->json('routes.0.distance') / 1000,
            2
        );

        // Menghitung biaya sesuai tarif proyek
        // Biaya latihan: Rp25.000 per peserta
        // Biaya transportasi: Rp5.000 per kilometer
        $biayaLatihan = 25000 * $data['jumlah_peserta'];
        $biayaTransportasi = $jarakKm * 5000;
        $totalBiaya = $biayaLatihan + $biayaTransportasi;

        // Simpan data booking menggunakan database transaction
        $booking = DB::transaction(function () use (
            $data,
            $jarakKm,
            $biayaLatihan,
            $biayaTransportasi,
            $totalBiaya
        ) {
            // Kunci jadwal agar tidak dipesan bersamaan
            $jadwal = Jadwal::where(
                'id_jadwal',
                $data['id_jadwal']
            )->lockForUpdate()->firstOrFail();

            if ($jadwal->status_ketersediaan === 'Tidak Tersedia' || $jadwal->bookings()->whereNotIn('status_booking', ['Dibatalkan'])->count() >= (int) ($jadwal->kuota ?? 1)) {
                throw ValidationException::withMessages([
                    'id_jadwal' => 'Jadwal sudah tidak tersedia.',
                ]);
            }

            // Simpan data pelanggan
            $pelanggan = Pelanggan::create([
                'nama' => $data['nama'],
                'no_whatsapp' => $data['no_whatsapp'],
                'email' => $data['email'] ?? null,
                'jenis_kelamin' => $data['jenis_kelamin'] ?? null,
                'alamat' => $data['alamat'],
                'link_maps' => $data['link_maps'] ?? null,
            ]);

            // Simpan data booking
            $booking = Booking::create([
                'kode_booking' => 'GWO-' . Str::upper(Str::random(10)),
                'id_pelanggan' => $pelanggan->id_pelanggan,
                'id_program' => $data['id_program'],
                'id_jadwal' => $data['id_jadwal'],
                'jumlah_peserta' => $data['jumlah_peserta'],
                'alamat' => $data['alamat'],
                'link_maps' => $data['link_maps'] ?? null,
                'latitude' => $data['latitude_tujuan'],
                'longitude' => $data['longitude_tujuan'],
                'status_booking' => 'Menunggu',
            ]);

            // Simpan rincian biaya
            DetailBiaya::create([
                'id_booking' => $booking->id_booking,
                'biaya_latihan' => $biayaLatihan,
                'jarak_km' => $jarakKm,
                'biaya_transportasi' => $biayaTransportasi,
                'total_biaya' => $totalBiaya,
            ]);

            // Status slot menjadi Dipesan hanya ketika kuota benar-benar penuh.
            $terpakai = $jadwal->bookings()->whereNotIn('status_booking', ['Dibatalkan'])->count();
            $jadwal->update(['status_ketersediaan' => $terpakai >= (int) ($jadwal->kuota ?? 1) ? 'Dipesan' : 'Tersedia']);

            return $booking;
        });

        // Kirim respons jika booking berhasil
        return response()->json([
            'success' => true,
            'message' => 'Booking berhasil dibuat.',
            'data' => [
                'kode_booking' => $booking->kode_booking,
                'status_booking' => $booking->status_booking,
                'jumlah_peserta' => $data['jumlah_peserta'],
                'jarak_km' => $jarakKm,
                'biaya_latihan' => $biayaLatihan,
                'biaya_transportasi' => $biayaTransportasi,
                'total_biaya' => $totalBiaya,
            ],
        ], 201);
    }

    public function cekStatus(string $kode)
    {
        $booking = Booking::with(['program', 'jadwal', 'detailBiaya', 'penugasanPelatih.pelatih'])
            ->where('kode_booking', $kode)->firstOrFail();

        return response()->json([
            'success' => true,
            'data' => [
                'kode_booking' => $booking->kode_booking,
                'status_booking' => $booking->status_booking,
                'program' => $booking->program,
                'jadwal' => $booking->jadwal,
                'jumlah_peserta' => $booking->jumlah_peserta,
                'detail_biaya' => $booking->detailBiaya,
                'penugasan_pelatih' => $booking->penugasanPelatih,
            ],
        ]);
    }
}
