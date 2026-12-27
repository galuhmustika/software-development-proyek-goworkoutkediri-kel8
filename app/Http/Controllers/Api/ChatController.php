<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\PercakapanChat;
use App\Models\PesanChat;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class ChatController extends Controller
{
    // Pelanggan memulai percakapan.
    public function mulai(Request $request)
    {
        $data = $request->validate([
            'nama_pelanggan' => 'required|string|max:100',
            'no_whatsapp' => 'required|string|max:20',
            'pesan' => 'required|string|max:5000',
        ]);

        $chat = PercakapanChat::create([
            'kode_chat' => Str::uuid()->toString(),
            'nama_pelanggan' => $data['nama_pelanggan'],
            'no_whatsapp' => $data['no_whatsapp'],
            'status' => 'aktif',
            'waktu_pesan_terakhir' => now(),
        ]);

        $chat->pesan()->create([
            'pengirim' => 'pelanggan',
            'pesan' => $data['pesan'],
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Percakapan berhasil dibuat.',
            'data' => [
                'kode_chat' => $chat->kode_chat,
                'nama_pelanggan' => $chat->nama_pelanggan,
                'status' => $chat->status,
            ],
        ], 201);
    }

    // Pelanggan melihat percakapan.
    public function percakapanPelanggan(string $kode)
    {
        $chat = PercakapanChat::where('kode_chat', $kode)
            ->with('pesan')
            ->first();

        if (!$chat) {
            return response()->json([
                'success' => false,
                'message' => 'Percakapan tidak ditemukan.',
            ], 404);
        }

        $chat->pesan()
            ->where('pengirim', 'admin')
            ->whereNull('dibaca_pada')
            ->update(['dibaca_pada' => now()]);

        return response()->json([
            'success' => true,
            'data' => $chat,
        ]);
    }

    // Pelanggan mengirim pesan.
    public function kirimPesanPelanggan(Request $request, string $kode)
    {
        $data = $request->validate([
            'pesan' => 'required|string|max:5000',
        ]);

        $chat = PercakapanChat::where('kode_chat', $kode)->first();

        if (!$chat) {
            return response()->json([
                'success' => false,
                'message' => 'Percakapan tidak ditemukan.',
            ], 404);
        }

        if ($chat->status !== 'aktif') {
            return response()->json([
                'success' => false,
                'message' => 'Percakapan sudah ditutup.',
            ], 403);
        }

        $pesan = $chat->pesan()->create([
            'pengirim' => 'pelanggan',
            'pesan' => $data['pesan'],
        ]);

        $chat->update([
            'waktu_pesan_terakhir' => now(),
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Pesan berhasil dikirim.',
            'data' => $pesan,
        ], 201);
    }

    // Admin melihat daftar percakapan.
    public function daftarChat()
    {
        $chat = PercakapanChat::with('pesan')
            ->orderByDesc('waktu_pesan_terakhir')
            ->get();

        return response()->json([
            'success' => true,
            'data' => $chat,
        ]);
    }

    // Admin melihat detail percakapan.
    public function detailChat($id)
    {
        $chat = PercakapanChat::with('pesan')
            ->find($id);

        if (!$chat) {
            return response()->json([
                'success' => false,
                'message' => 'Percakapan tidak ditemukan.',
            ], 404);
        }

        $chat->pesan()
            ->where('pengirim', 'pelanggan')
            ->whereNull('dibaca_pada')
            ->update(['dibaca_pada' => now()]);

        return response()->json([
            'success' => true,
            'data' => $chat->fresh()->load('pesan'),
        ]);
    }

    // Admin membalas pesan pelanggan.
    public function balasChat(Request $request, $id)
    {
        $data = $request->validate([
            'pesan' => 'required|string|max:5000',
        ]);

        $chat = PercakapanChat::find($id);

        if (!$chat) {
            return response()->json([
                'success' => false,
                'message' => 'Percakapan tidak ditemukan.',
            ], 404);
        }

        if ($chat->status !== 'aktif') {
            return response()->json([
                'success' => false,
                'message' => 'Percakapan sudah ditutup.',
            ], 403);
        }

        $pesan = $chat->pesan()->create([
            'pengirim' => 'admin',
            'pesan' => $data['pesan'],
        ]);

        $chat->update([
            'waktu_pesan_terakhir' => now(),
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Balasan admin berhasil dikirim.',
            'data' => $pesan,
        ], 201);
    }

    // Admin mengubah status percakapan.
    public function ubahStatus(Request $request, $id)
    {
        $data = $request->validate([
            'status' => 'required|in:aktif,ditutup',
        ]);

        $chat = PercakapanChat::find($id);

        if (!$chat) {
            return response()->json([
                'success' => false,
                'message' => 'Percakapan tidak ditemukan.',
            ], 404);
        }

        $chat->update([
            'status' => $data['status'],
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Status percakapan berhasil diperbarui.',
            'data' => $chat,
        ]);
    }
}
