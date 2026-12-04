<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Booking;
use App\Models\Jadwal;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;

class AdminBookingController extends Controller
{
    public function index(Request $request)
    {
        $query = Booking::with(['pelanggan', 'program', 'jadwal', 'detailBiaya', 'penugasanPelatih.pelatih'])->orderByDesc('id_booking');
        if ($request->filled('status_booking')) $query->where('status_booking', $request->query('status_booking'));
        if ($request->filled('tanggal_mulai')) $query->whereHas('jadwal', fn ($q) => $q->whereDate('tanggal', '>=', $request->query('tanggal_mulai')));
        if ($request->filled('tanggal_selesai')) $query->whereHas('jadwal', fn ($q) => $q->whereDate('tanggal', '<=', $request->query('tanggal_selesai')));
        if ($request->filled('q')) $query->where(fn ($q) => $q->where('kode_booking', 'like', '%'.$request->query('q').'%')->orWhere('alamat', 'like', '%'.$request->query('q').'%')->orWhereHas('pelanggan', fn ($p) => $p->where('nama', 'like', '%'.$request->query('q').'%')->orWhere('no_whatsapp', 'like', '%'.$request->query('q').'%')));
        return response()->json(['success' => true, 'data' => $query->paginate(min((int) $request->query('per_page', 15), 100))]);
    }

    public function show($id) { return response()->json(['success' => true, 'data' => Booking::with(['pelanggan', 'program', 'jadwal', 'detailBiaya', 'penugasanPelatih.pelatih'])->findOrFail($id)]); }

    public function updateStatus(Request $request, $id)
    {
        $data = $request->validate(['status_booking' => ['required', Rule::in(['Menunggu', 'Dikonfirmasi', 'Selesai', 'Dibatalkan'])]]);
        return DB::transaction(function () use ($id, $data) {
            $booking = Booking::with('jadwal')->lockForUpdate()->findOrFail($id);
            $booking->status_booking = $data['status_booking'];
            $booking->save();
            if ($booking->jadwal) {
                $aktif = $booking->jadwal->bookings()->whereNotIn('status_booking', ['Dibatalkan'])->count();
                $statusSlot = $booking->jadwal->status_ketersediaan === 'Tidak Tersedia'
                    ? 'Tidak Tersedia'
                    : ($aktif >= (int) ($booking->jadwal->kuota ?? 1) ? 'Dipesan' : 'Tersedia');
                $booking->jadwal->update(['status_ketersediaan' => $statusSlot]);
            }
            return response()->json(['success' => true, 'message' => 'Status booking berhasil diperbarui.', 'data' => $booking->fresh(['pelanggan', 'jadwal'])]);
        });
    }
}
