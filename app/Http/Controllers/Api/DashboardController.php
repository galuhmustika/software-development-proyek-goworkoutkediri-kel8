<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Booking;
use App\Models\DetailBiaya;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Symfony\Component\HttpFoundation\StreamedResponse;

class DashboardController extends Controller
{
    public function index()
    {
        $bulanIni = now()->startOfMonth();
        $jumlah = Booking::count();
        $menunggu = Booking::where('status_booking', 'Menunggu')->count();
        $selesai = Booking::where('status_booking', 'Selesai')->count();
        $pendapatan = DetailBiaya::whereHas('booking', fn ($q) => $q->where('status_booking', 'Selesai'))->sum('total_biaya');
        $pendapatanBulanIni = DetailBiaya::whereHas('booking', fn ($q) => $q->where('status_booking', 'Selesai')->whereHas('jadwal', fn ($j) => $j->whereBetween('tanggal', [$bulanIni->toDateString(), now()->endOfMonth()->toDateString()])))->sum('total_biaya');
        $terbaru = Booking::with(['pelanggan', 'program', 'jadwal'])->orderByDesc('id_booking')->limit(8)->get();
        $tren = Booking::join('jadwal', 'booking.id_jadwal', '=', 'jadwal.id_jadwal')->select('jadwal.tanggal', DB::raw('COUNT(*) as jumlah_booking'))->whereDate('jadwal.tanggal', '>=', now()->subDays(29)->toDateString())->groupBy('jadwal.tanggal')->orderBy('jadwal.tanggal')->get();
        $area = Booking::select('alamat', DB::raw('COUNT(*) as jumlah_booking'))->groupBy('alamat')->orderByDesc('jumlah_booking')->limit(10)->get();
        return response()->json(['success' => true, 'data' => ['total_booking' => $jumlah, 'booking_menunggu' => $menunggu, 'booking_selesai' => $selesai, 'total_pendapatan' => (float) $pendapatan, 'pendapatan_bulan_ini' => (float) $pendapatanBulanIni, 'booking_terbaru' => $terbaru, 'tren_booking' => $tren, 'distribusi_area' => $area]]);
    }

    public function laporan(Request $request)
    {
        $request->validate(['tanggal_mulai' => 'nullable|date', 'tanggal_selesai' => 'nullable|date|after_or_equal:tanggal_mulai', 'status_booking' => 'nullable|string']);
        $query = Booking::with(['pelanggan', 'program', 'jadwal', 'detailBiaya', 'penugasanPelatih.pelatih'])->join('jadwal', 'booking.id_jadwal', '=', 'jadwal.id_jadwal')->select('booking.*');
        if ($request->filled('tanggal_mulai')) $query->whereDate('jadwal.tanggal', '>=', $request->tanggal_mulai);
        if ($request->filled('tanggal_selesai')) $query->whereDate('jadwal.tanggal', '<=', $request->tanggal_selesai);
        if ($request->filled('status_booking')) $query->where('booking.status_booking', $request->status_booking);
        return response()->json(['success' => true, 'data' => $query->orderByDesc('jadwal.tanggal')->paginate(100)]);
    }

    public function exportCsv(Request $request): StreamedResponse
    {
        $request->validate(['tanggal_mulai' => 'nullable|date', 'tanggal_selesai' => 'nullable|date|after_or_equal:tanggal_mulai', 'status_booking' => 'nullable|string']);
        $query = Booking::with(['pelanggan', 'program', 'jadwal', 'detailBiaya', 'penugasanPelatih.pelatih'])->join('jadwal', 'booking.id_jadwal', '=', 'jadwal.id_jadwal')->select('booking.*');
        if ($request->filled('tanggal_mulai')) $query->whereDate('jadwal.tanggal', '>=', $request->tanggal_mulai);
        if ($request->filled('tanggal_selesai')) $query->whereDate('jadwal.tanggal', '<=', $request->tanggal_selesai);
        if ($request->filled('status_booking')) $query->where('booking.status_booking', $request->status_booking);
        return response()->streamDownload(function () use ($query) {
            $out = fopen('php://output', 'w');
            fprintf($out, chr(0xEF).chr(0xBB).chr(0xBF));
            fputcsv($out, ['Kode Booking', 'Nama Pelanggan', 'WhatsApp', 'Program', 'Tanggal', 'Jam', 'Jumlah Peserta', 'Alamat', 'Status', 'Metode Pembayaran', 'Biaya Latihan', 'Jarak (km)', 'Biaya Transportasi', 'Total Biaya', 'Pelatih']);
            $query->orderBy('jadwal.tanggal')->chunk(200, function ($bookings) use ($out) {
                foreach ($bookings as $b) fputcsv($out, [$b->kode_booking, $b->pelanggan->nama ?? '', $b->pelanggan->no_whatsapp ?? '', $b->program->nama_program ?? '', $b->jadwal->tanggal ?? '', ($b->jadwal->jam_mulai ?? '').' - '.($b->jadwal->jam_selesai ?? ''), $b->jumlah_peserta, $b->alamat, $b->status_booking, $b->metode_pembayaran ?? '', $b->detailBiaya->biaya_latihan ?? 0, $b->detailBiaya->jarak_km ?? 0, $b->detailBiaya->biaya_transportasi ?? 0, $b->detailBiaya->total_biaya ?? 0, $b->penugasanPelatih->pelatih->nama_pelatih ?? '']);
            });
            fclose($out);
        }, 'laporan-booking-'.now()->format('Ymd-His').'.csv', ['Content-Type' => 'text/csv; charset=UTF-8']);
    }
}
