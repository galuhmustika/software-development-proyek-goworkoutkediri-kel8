<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Booking;
use App\Models\Pelanggan;
use App\Models\DetailBiaya;
use App\Models\Program;
use App\Models\Pelatih;
use App\Models\PenugasanPelatih;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;

class BookingController extends Controller
{
    public function store(Request $request)
    {
        $data = $request->validate([
            'program' => ['required', Rule::in(['personal', 'group'])],
            'pelatih' => 'required|integer|exists:pelatih,id_pelatih',
            'tanggal' => 'required|date|after_or_equal:today',
            'jam' => [
                'required',
                Rule::in(['07:00', '08:00', '09:00', '10:00', '11:00', '19:30']),
            ],

            'nama' => 'required|string|max:100',
            'whatsapp' => 'required|string|max:20',
            'jenisKelamin' => 'nullable|in:Laki-laki,Perempuan',
            'jumlahPeserta' => 'required|integer|min:1',
            'kondisi' => 'nullable|string',
            'tujuan' => 'nullable|string',
            'alamat' => 'required|string',
            'maps' => 'nullable|string|max:2048',
            'latitude' => 'nullable|numeric|between:-90,90',
            'longitude' => 'nullable|numeric|between:-180,180',
            'metodePembayaran' => [
                'required',
                Rule::in(['cash', 'qris', 'transfer_bri']),
            ],
        ]);

        // Personal Home hanya untuk satu peserta.
        $jumlahPeserta = $data['program'] === 'personal'
            ? 1
            : (int) $data['jumlahPeserta'];

        if ($data['program'] === 'group' && $jumlahPeserta < 2) {
            throw ValidationException::withMessages([
                'jumlahPeserta' => 'Program Group Home minimal terdiri dari 2 peserta.',
            ]);
        }

        // Koordinat pelanggan harus dikirim berpasangan.
        $adaLatitude = isset($data['latitude']);
        $adaLongitude = isset($data['longitude']);

        if ($adaLatitude !== $adaLongitude) {
            throw ValidationException::withMessages([
                'latitude' => 'Koordinat latitude dan longitude harus diisi bersamaan.',
            ]);
        }

        // Pastikan pelatih masih aktif.
        $pelatih = Pelatih::where('id_pelatih', $data['pelatih'])
            ->where('status_pelatih', 'Aktif')
            ->first();

        if (!$pelatih) {
            throw ValidationException::withMessages([
                'pelatih' => 'Pelatih tidak tersedia atau sudah tidak aktif.',
            ]);
        }

        // Cocokkan slug frontend dengan program di database.
        $namaProgram = $data['program'] === 'personal'
            ? 'Personal Home'
            : 'Group Home';

        $program = Program::where('nama_program', $namaProgram)->first();

        if (!$program) {
            throw ValidationException::withMessages([
                'program' => 'Program latihan tidak ditemukan di database.',
            ]);
        }

        // Tarif mengikuti frontend Naswa.
        $biayaLatihan = $data['program'] === 'personal'
            ? 25000
            : 25000 * $jumlahPeserta;

        // Hitung jarak jalan dari kantor ke lokasi pelanggan.
        $jarakKm = null;
        $biayaTransportasi = 0;

        if (isset($data['latitude'], $data['longitude'])) {
            $asal = '112.0257500,-7.7810556';
            $tujuan = $data['longitude'] . ',' . $data['latitude'];

            try {
                $response = Http::timeout(15)->get(
                    "https://router.project-osrm.org/route/v1/driving/{$asal};{$tujuan}",
                    ['overview' => 'false']
                );

                $jarakMeter = $response->json('routes.0.distance');

                if (
                    !$response->successful() ||
                    $response->json('code') !== 'Ok' ||
                    !is_numeric($jarakMeter)
                ) {
                    return response()->json([
                        'success' => false,
                        'message' => 'Gagal menghitung jarak lokasi pelanggan. Silakan coba kembali.',
                    ], 502);
                }

                $jarakKm = round($jarakMeter / 1000, 2);
                $biayaTransportasi = (int) round($jarakKm * 5000);
            } catch (\Throwable $e) {
                return response()->json([
                    'success' => false,
                    'message' => 'Layanan perhitungan jarak sedang tidak tersedia. Silakan coba kembali.',
                ], 502);
            }
        }

        $totalBiaya = $biayaLatihan + $biayaTransportasi;

        // Simpan pelanggan, booking, biaya, dan penugasan sekaligus.
        $booking = DB::transaction(function () use (
            $data,
            $program,
            $pelatih,
            $jumlahPeserta,
            $biayaLatihan,
            $jarakKm,
            $biayaTransportasi,
            $totalBiaya
        ) {
            $pelanggan = Pelanggan::create([
                'nama' => $data['nama'],
                'no_whatsapp' => $data['whatsapp'],
                'email' => null,
                'jenis_kelamin' => $data['jenisKelamin'] ?? null,
                'alamat' => $data['alamat'],
                'link_maps' => $data['maps'] ?? null,
            ]);

            $booking = Booking::create([
                'kode_booking' => 'GWO-' . Str::upper(Str::random(10)),
                'id_pelanggan' => $pelanggan->id_pelanggan,
                'id_program' => $program->id_program,
                'id_jadwal' => null,
                'tanggal_pilihan' => $data['tanggal'],
                'jam_pilihan' => $data['jam'],
                'jumlah_peserta' => $jumlahPeserta,
                'alamat' => $data['alamat'],
                'link_maps' => $data['maps'] ?? null,
                'latitude' => $data['latitude'] ?? null,
                'longitude' => $data['longitude'] ?? null,
                'metode_pembayaran' => $data['metodePembayaran'],
                'kondisi' => $data['kondisi'] ?? null,
                'tujuan' => $data['tujuan'] ?? null,
                'status_booking' => 'Menunggu Konfirmasi',
            ]);

            DetailBiaya::create([
                'id_booking' => $booking->id_booking,
                'biaya_latihan' => $biayaLatihan,
                'jarak_km' => $jarakKm,
                'biaya_transportasi' => $biayaTransportasi,
                'total_biaya' => $totalBiaya,
            ]);

            PenugasanPelatih::create([
                'id_booking' => $booking->id_booking,
                'id_pelatih' => $pelatih->id_pelatih,
                'status_penugasan' => 'Menunggu',
                'waktu_penugasan' => now(),
            ]);

            return $booking;
        });

        return response()->json([
            'success' => true,
            'message' => 'Booking berhasil dikirim. Silakan menunggu konfirmasi admin.',
            'data' => [
                'id_booking' => $booking->id_booking,
                'kode_booking' => $booking->kode_booking,
                'status_booking' => $booking->status_booking,
                'program' => $namaProgram,
                'jumlah_peserta' => $jumlahPeserta,
                'tanggal_pilihan' => $booking->tanggal_pilihan,
                'jam_pilihan' => $booking->jam_pilihan,
                'pelatih' => $pelatih->nama_pelatih,
                'jarak_km' => $jarakKm,
                'biaya_latihan' => $biayaLatihan,
                'biaya_transportasi' => $biayaTransportasi,
                'total_biaya' => $totalBiaya,
            ],
        ], 201);
    }

    public function cekStatus(string $kode)
    {
        $booking = Booking::with([
            'pelanggan',
            'program',
            'jadwal',
            'detailBiaya',
            'penugasanPelatih.pelatih',
        ])->where('kode_booking', $kode)->firstOrFail();

        return response()->json([
            'success' => true,
            'data' => [
                'kode_booking' => $booking->kode_booking,
                'status_booking' => $booking->status_booking,
                'pelanggan' => $booking->pelanggan,
                'program' => $booking->program,
                'jadwal' => $booking->jadwal,
                'tanggal_pilihan' => $booking->tanggal_pilihan,
                'jam_pilihan' => $booking->jam_pilihan,
                'jumlah_peserta' => $booking->jumlah_peserta,
                'kondisi' => $booking->kondisi,
                'tujuan' => $booking->tujuan,
                'detail_biaya' => $booking->detailBiaya,
                'penugasan_pelatih' => $booking->penugasanPelatih,
            ],
        ]);
    }
}
