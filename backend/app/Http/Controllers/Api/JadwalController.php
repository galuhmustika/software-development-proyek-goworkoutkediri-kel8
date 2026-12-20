<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Jadwal;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;

class JadwalController extends Controller
{
    public function index(Request $request)
    {
        $query = Jadwal::query()->orderBy('tanggal')->orderBy('jam_mulai');
        if ($request->filled('tanggal')) $query->whereDate('tanggal', $request->query('tanggal'));
        if ($request->boolean('tersedia')) $query->where('status_ketersediaan', '!=', 'Tidak Tersedia');
        $data = $query->get()->map(function ($jadwal) {
            $terpakai = $jadwal->bookings()->whereNotIn('status_booking', ['Dibatalkan'])->count();
            $jadwal->terpakai = $terpakai;
            $jadwal->sisa_kuota = max(0, (int) ($jadwal->kuota ?? 1) - $terpakai);
            $jadwal->tersedia = $jadwal->status_ketersediaan !== 'Tidak Tersedia' && $jadwal->sisa_kuota > 0;
            return $jadwal;
        });
        return response()->json(['success' => true, 'data' => $data]);
    }

    public function store(Request $request)
    {
        $data = $request->validate(['tanggal' => 'required|date|after_or_equal:today', 'jam_mulai' => 'required|date_format:H:i', 'jam_selesai' => 'required|date_format:H:i|after:jam_mulai', 'status_ketersediaan' => 'sometimes|in:Tersedia,Dipesan,Tidak Tersedia', 'kuota' => 'sometimes|integer|min:1|max:100']);
        if (!$this->jamOperasional($data['jam_mulai'], $data['jam_selesai'])) throw ValidationException::withMessages(['jam_mulai' => 'Jadwal harus berada pada jam operasional 07.00–11.00 atau 19.30–21.00.']);
        $data['status_ketersediaan'] = $data['status_ketersediaan'] ?? 'Tersedia';
        $data['kuota'] = $data['kuota'] ?? max(1, \App\Models\Pelatih::where('status_pelatih', 'Aktif')->count());
        $conflict = Jadwal::whereDate('tanggal', $data['tanggal'])->where('jam_mulai', '<', $data['jam_selesai'])->where('jam_selesai', '>', $data['jam_mulai'])->exists();
        if ($conflict) throw ValidationException::withMessages(['tanggal' => 'Rentang waktu jadwal bertabrakan dengan jadwal lain.']);
        return response()->json(['success' => true, 'data' => Jadwal::create($data)], 201);
    }

    public function update(Request $request, $id)
    {
        $jadwal = Jadwal::findOrFail($id);
        if ($jadwal->bookings()->exists()) return response()->json(['success' => false, 'message' => 'Jadwal yang sudah memiliki booking tidak dapat diubah.'], 422);
        $data = $request->validate(['tanggal' => 'sometimes|required|date|after_or_equal:today', 'jam_mulai' => 'sometimes|required|date_format:H:i', 'jam_selesai' => 'sometimes|required|date_format:H:i', 'status_ketersediaan' => 'sometimes|required|in:Tersedia,Dipesan,Tidak Tersedia', 'kuota' => 'sometimes|required|integer|min:1|max:100']);
        $merged = array_merge($jadwal->only(['tanggal', 'jam_mulai', 'jam_selesai']), $data);
        if (strtotime($merged['jam_selesai']) <= strtotime($merged['jam_mulai']) || !$this->jamOperasional($merged['jam_mulai'], $merged['jam_selesai'])) throw ValidationException::withMessages(['jam_mulai' => 'Rentang jam tidak valid atau di luar jam operasional.']);
        $conflict = Jadwal::where('id_jadwal', '<>', $id)->whereDate('tanggal', $merged['tanggal'])->where('jam_mulai', '<', $merged['jam_selesai'])->where('jam_selesai', '>', $merged['jam_mulai'])->exists();
        if ($conflict) throw ValidationException::withMessages(['tanggal' => 'Rentang waktu jadwal bertabrakan dengan jadwal lain.']);
        $jadwal->update($data);
        return response()->json(['success' => true, 'data' => $jadwal->fresh()]);
    }

    public function destroy($id)
    {
        $jadwal = Jadwal::findOrFail($id);
        if ($jadwal->bookings()->exists()) return response()->json(['success' => false, 'message' => 'Jadwal sudah digunakan pada booking.'], 422);
        $jadwal->delete();
        return response()->json(['success' => true, 'message' => 'Jadwal berhasil dihapus.']);
    }

    private function jamOperasional(string $mulai, string $selesai): bool
    {
        return ($mulai >= '07:00' && $selesai <= '11:00') || ($mulai >= '19:30' && $selesai <= '21:00');
    }
}
