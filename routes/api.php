
<?php

use Illuminate\Support\Facades\Route;
use App\Http\Middleware\EnsureAdmin;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\JarakController;
use App\Http\Controllers\Api\BookingController;
use App\Http\Controllers\Api\PenugasanPelatihController;
use App\Http\Controllers\Api\ProgramController;
use App\Http\Controllers\Api\JadwalController;
use App\Http\Controllers\Api\PelatihController;
use App\Http\Controllers\Api\GaleriController;
use App\Http\Controllers\Api\AdminBookingController;
use App\Http\Controllers\Api\DashboardController;
use App\Http\Controllers\Api\InformasiLayananController;
use App\Http\Controllers\Api\ChatController;

// =====================================================
// ENDPOINT PUBLIK
// =====================================================

Route::post('/login', [AuthController::class, 'login']);

Route::get('/program', [ProgramController::class, 'index']);
Route::get('/program/{id}', [ProgramController::class, 'show']);

Route::get('/pelatih', [PelatihController::class, 'publicIndex']);
Route::get('/jadwal', [JadwalController::class, 'index']);
Route::get('/galeri', [GaleriController::class, 'index']);
Route::get('/informasi-layanan', [InformasiLayananController::class, 'show']);

Route::post('/booking', [BookingController::class, 'store']);
Route::get('/booking/status/{kode}', [BookingController::class, 'cekStatus']);

Route::post('/hitung-jarak', [JarakController::class, 'hitung']);

// =====================================================
// CHAT PELANGGAN DENGAN ADMIN (PUBLIK)
// =====================================================

Route::post('/chat', [ChatController::class, 'mulai']);
Route::get('/chat/{kode}', [ChatController::class, 'percakapanPelanggan']);
Route::post('/chat/{kode}/pesan', [ChatController::class, 'kirimPesanPelanggan']);

// =====================================================
// ENDPOINT KHUSUS ADMIN
// Wajib menggunakan token Sanctum dan middleware EnsureAdmin.
// =====================================================

Route::middleware(['auth:sanctum', EnsureAdmin::class])->group(function () {

    Route::post('/logout', [AuthController::class, 'logout']);

    // DASHBOARD, BOOKING, DAN LAPORAN
    Route::get('/admin/dashboard', [DashboardController::class, 'index']);
    Route::get('/admin/laporan', [DashboardController::class, 'laporan']);
    Route::get('/admin/laporan/export', [DashboardController::class, 'exportCsv']);

    Route::get('/admin/booking', [AdminBookingController::class, 'index']);
    Route::get('/admin/booking/{id}', [AdminBookingController::class, 'show']);
    Route::put('/admin/booking/{id}', [AdminBookingController::class, 'update']);
    Route::patch('/admin/booking/{id}/status', [AdminBookingController::class, 'updateStatus']);

    // CRUD PROGRAM
    Route::post('/admin/program', [ProgramController::class, 'store']);
    Route::put('/admin/program/{id}', [ProgramController::class, 'update']);
    Route::patch('/admin/program/{id}', [ProgramController::class, 'update']);
    Route::delete('/admin/program/{id}', [ProgramController::class, 'destroy']);

    // CRUD JADWAL
    Route::post('/admin/jadwal', [JadwalController::class, 'store']);
    Route::put('/admin/jadwal/{id}', [JadwalController::class, 'update']);
    Route::patch('/admin/jadwal/{id}', [JadwalController::class, 'update']);
    Route::delete('/admin/jadwal/{id}', [JadwalController::class, 'destroy']);

    // CRUD PELATIH
    Route::get('/admin/pelatih', [PelatihController::class, 'index']);
    Route::post('/admin/pelatih', [PelatihController::class, 'store']);
    Route::put('/admin/pelatih/{id}', [PelatihController::class, 'update']);
    Route::patch('/admin/pelatih/{id}', [PelatihController::class, 'update']);
    Route::delete('/admin/pelatih/{id}', [PelatihController::class, 'destroy']);

    // INFORMASI LAYANAN
    Route::put('/admin/informasi-layanan', [InformasiLayananController::class, 'update']);

    // CRUD GALERI
    Route::post('/admin/galeri', [GaleriController::class, 'store']);
    Route::post('/admin/galeri/{id}', [GaleriController::class, 'update']);
    Route::put('/admin/galeri/{id}', [GaleriController::class, 'update']);
    Route::delete('/admin/galeri/{id}', [GaleriController::class, 'destroy']);

    // PENUGASAN PELATIH
    Route::post('/penugasan-pelatih', [PenugasanPelatihController::class, 'store']);
    Route::post('/penugasan-pelatih/otomatis', [PenugasanPelatihController::class, 'otomatis']);
    Route::post('/penugasan-pelatih/otomatis-semua', [PenugasanPelatihController::class, 'otomatisSemua']);

    // =================================================
    // CHAT ADMIN
    // =================================================

    Route::get('/admin/chat', [ChatController::class, 'daftarChat']);
    Route::get('/admin/chat/{id}', [ChatController::class, 'detailChat']);
    Route::post('/admin/chat/{id}/pesan', [ChatController::class, 'balasChat']);
    Route::patch('/admin/chat/{id}/status', [ChatController::class, 'ubahStatus']);

});
