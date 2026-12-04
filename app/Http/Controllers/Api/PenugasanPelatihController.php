<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Admin;
use App\Models\Booking;
use App\Models\Pelatih;
use App\Models\PenugasanPelatih;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class PenugasanPelatihController extends Controller
{
    private function cekAdmin(Request $request)
    {
        if (!($request->user() instanceof Admin)) {
            return response()->json([
                'message' => 'Akses hanya untuk admin.'
            ], 403);
        }

        return null;
    }

    private function validasiJam($jadwal)
    {
        $mulai = $jadwal->jam_mulai;
        $selesai = $jadwal->jam_selesai;

        $pagi = $mulai >= '07:00:00'
            && $selesai <= '11:00:00';

        $malam = $mulai >= '19:30:00'
            && $selesai <= '21:00:00';

        return $selesai > $mulai && ($pagi || $malam);
    }

    private function normalisasiAlamat(string $alamat): string
    {
        $alamat = mb_strtolower(trim($alamat));
        $alamat = preg_replace('/[^\pL\pN]+/u', ' ', $alamat);
        return trim(preg_replace('/\s+/', ' ', $alamat));
    }

    private function cariPelatih($booking, ?int $idPelatih = null)
    {
        $jadwal = $booking->jadwal;
        $tanggal = $jadwal->tanggal;
        $alamat = $this->normalisasiAlamat($booking->alamat);

        $pelatihAktif = Pelatih::where(
            'status_pelatih',
            'Aktif'
        )->orderBy('id_pelatih')->lockForUpdate()->get();

        $pilihan = [];

        foreach ($pelatihAktif as $pelatih) {

            $penugasanHariIni = PenugasanPelatih::with(
                'booking.jadwal'
            )->where('id_pelatih', $pelatih->id_pelatih)
                ->whereHas('booking.jadwal', function ($query) use ($tanggal) {
                    $query->where('tanggal', $tanggal);
                })->get();

            $lokasi = $penugasanHariIni
                ->map(function ($item) {
                    return $this->normalisasiAlamat($item->booking->alamat ?? '');
                })
                ->unique()
                ->filter()
                ->values();

            $jumlahLokasi = $lokasi->count();

            // Maksimal tiga sesi per pelatih dalam satu hari.
            if ($penugasanHariIni->count() >= 3) {
                continue;
            }

            $lokasiSudahAda = $lokasi->contains($alamat);

            if (!$lokasiSudahAda && $jumlahLokasi >= 3) {
                continue;
            }

            $bentrok = $penugasanHariIni->contains(function ($item) use ($jadwal) {
                $jadwalLama = $item->booking->jadwal;

                return $jadwalLama
                    && $jadwalLama->jam_mulai < $jadwal->jam_selesai
                    && $jadwalLama->jam_selesai > $jadwal->jam_mulai;
            });

            if ($bentrok) {
                continue;
            }

            $pilihan[] = [
                'pelatih' => $pelatih,
                'jumlah_lokasi' => $jumlahLokasi,
                'sudah_menangani_lokasi' => $lokasiSudahAda,
            ];
        }

        usort($pilihan, function ($a, $b) {
            if ($a['sudah_menangani_lokasi'] !==
                $b['sudah_menangani_lokasi']) {
                return $a['sudah_menangani_lokasi'] ? -1 : 1;
            }

            return $a['jumlah_lokasi'] <=> $b['jumlah_lokasi'];
        });

        if ($idPelatih !== null) {
            foreach ($pilihan as $kandidat) {
                if ((int) $kandidat['pelatih']->id_pelatih === $idPelatih) {
                    return $kandidat['pelatih'];
                }
            }
            return null;
        }

        return $pilihan[0]['pelatih'] ?? null;
    }

    public function otomatis(Request $request)
    {
        if ($response = $this->cekAdmin($request)) {
            return $response;
        }

        $validated = $request->validate([
            'id_booking' => 'required|integer|exists:booking,id_booking',
        ]);

        return DB::transaction(function () use ($validated) {

            $booking = Booking::with('jadwal')
                ->where('id_booking', $validated['id_booking'])
                ->lockForUpdate()
                ->firstOrFail();

            if ($booking->status_booking === 'Dibatalkan') {
                throw ValidationException::withMessages(['id_booking' => 'Booking yang dibatalkan tidak dapat ditugaskan.']);
            }

            if (!$booking->jadwal) {
                throw ValidationException::withMessages([
                    'id_booking' => 'Jadwal booking tidak ditemukan.'
                ]);
            }

            if (!$this->validasiJam($booking->jadwal)) {
                throw ValidationException::withMessages([
                    'id_booking' => 'Jadwal di luar jam operasional.'
                ]);
            }

            if (PenugasanPelatih::where(
                'id_booking',
                $booking->id_booking
            )->exists()) {
                throw ValidationException::withMessages([
                    'id_booking' => 'Booking sudah memiliki penugasan.'
                ]);
            }

            $pelatih = $this->cariPelatih($booking);

            if (!$pelatih) {
                throw ValidationException::withMessages([
                    'id_booking' => 'Tidak ada pelatih yang tersedia untuk booking ini.'
                ]);
            }

            $penugasan = PenugasanPelatih::create([
                'id_booking' => $booking->id_booking,
                'id_pelatih' => $pelatih->id_pelatih,
                'status_penugasan' => 'Menunggu',
                'waktu_penugasan' => now(),
            ]);

            return response()->json([
                'message' => 'Pelatih berhasil ditugaskan secara otomatis.',
                'data' => $penugasan->load('pelatih', 'booking'),
            ], 201);
        });
    }


    public function otomatisSemua(Request $request)
    {
        if ($response = $this->cekAdmin($request)) {
            return $response;
        }

        $validated = $request->validate([
            'tanggal' => 'nullable|date',
        ]);

        $query = Booking::with('jadwal')
            ->whereDoesntHave('penugasanPelatih')
            ->whereHas('jadwal', function ($q) use ($validated) {
                if (!empty($validated['tanggal'])) {
                    $q->whereDate('tanggal', $validated['tanggal']);
                }
            })
            ->whereNotIn('status_booking', ['Dibatalkan'])
            ->join('jadwal', 'booking.id_jadwal', '=', 'jadwal.id_jadwal')
            ->orderBy('jadwal.tanggal')->orderBy('jadwal.jam_mulai')
            ->select('booking.*');

        $berhasil = [];
        $gagal = [];

        foreach ($query->get() as $item) {
            try {
                $hasil = DB::transaction(function () use ($item) {
                    $booking = Booking::with('jadwal')->lockForUpdate()->findOrFail($item->id_booking);
                    if (!$booking->jadwal || !$this->validasiJam($booking->jadwal)) {
                        throw ValidationException::withMessages(['id_booking' => 'Jadwal tidak ditemukan atau di luar jam operasional.']);
                    }
                    if (PenugasanPelatih::where('id_booking', $booking->id_booking)->exists()) {
                        throw ValidationException::withMessages(['id_booking' => 'Booking sudah memiliki penugasan.']);
                    }
                    $pelatih = $this->cariPelatih($booking);
                    if (!$pelatih) {
                        throw ValidationException::withMessages(['id_booking' => 'Tidak ada pelatih yang memenuhi aturan ketersediaan dan pembagian lokasi.']);
                    }
                    return PenugasanPelatih::create([
                        'id_booking' => $booking->id_booking,
                        'id_pelatih' => $pelatih->id_pelatih,
                        'status_penugasan' => 'Menunggu',
                        'waktu_penugasan' => now(),
                    ])->load('pelatih', 'booking');
                });
                $berhasil[] = $hasil;
            } catch (\Throwable $e) {
                $gagal[] = ['id_booking' => $item->id_booking, 'alasan' => $e->getMessage()];
            }
        }

        return response()->json([
            'success' => true,
            'message' => 'Proses pembagian pelatih otomatis selesai.',
            'jumlah_berhasil' => count($berhasil),
            'jumlah_gagal' => count($gagal),
            'berhasil' => $berhasil,
            'gagal' => $gagal,
        ]);
    }

    public function store(Request $request)
    {
        if ($response = $this->cekAdmin($request)) {
            return $response;
        }

        $validated = $request->validate([
            'id_booking' => 'required|integer|exists:booking,id_booking',
            'id_pelatih' => 'required|integer|exists:pelatih,id_pelatih',
        ]);

        return DB::transaction(function () use ($validated) {

            $booking = Booking::with('jadwal')
                ->where('id_booking', $validated['id_booking'])
                ->lockForUpdate()
                ->firstOrFail();

            if ($booking->status_booking === 'Dibatalkan' || !$booking->jadwal ||
                !$this->validasiJam($booking->jadwal)) {
                throw ValidationException::withMessages([
                    'id_booking' => 'Jadwal tidak tersedia atau di luar jam operasional.'
                ]);
            }

            if (PenugasanPelatih::where(
                'id_booking',
                $booking->id_booking
            )->exists()) {
                throw ValidationException::withMessages([
                    'id_booking' => 'Booking sudah memiliki penugasan.'
                ]);
            }

            $pelatih = Pelatih::where(
                'id_pelatih',
                $validated['id_pelatih']
            )->where('status_pelatih', 'Aktif')
                ->lockForUpdate()
                ->first();

            if (!$pelatih) {
                throw ValidationException::withMessages([
                    'id_pelatih' => 'Pelatih tidak aktif atau tidak ditemukan.'
                ]);
            }

            $pilihan = $this->cariPelatih($booking, (int) $pelatih->id_pelatih);

            if (!$pilihan) {
                throw ValidationException::withMessages([
                    'id_pelatih' => 'Pelatih tidak memenuhi aturan ketersediaan dan pembagian lokasi.'
                ]);
            }

            $penugasan = PenugasanPelatih::create([
                'id_booking' => $booking->id_booking,
                'id_pelatih' => $pelatih->id_pelatih,
                'status_penugasan' => 'Menunggu',
                'waktu_penugasan' => now(),
            ]);

            return response()->json([
                'message' => 'Pelatih berhasil ditugaskan.',
                'data' => $penugasan->load('pelatih', 'booking'),
            ], 201);
        });
    }
}
