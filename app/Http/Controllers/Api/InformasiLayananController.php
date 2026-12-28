<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\InformasiLayanan;
use Illuminate\Http\Request;

class InformasiLayananController extends Controller
{
    public function show()
    {
        $data = InformasiLayanan::query()->first();

        return response()->json([
            'success' => true,
            'data' => $data ?? [
                'jam_operasional' => [
                    [
                        'hari' => 'Setiap hari',
                        'jam' => '07.00-11.00 dan 19.30-21.00',
                    ],
                ],
                'metode_pembayaran' => [],
                'wilayah_jangkauan' => 'Kediri dan sekitarnya',
                'kontak_admin' => null,
                'alamat_kantor' => null,
                'link_lokasi' => null,
            ],
        ]);
    }

    public function update(Request $request)
    {
        $data = $request->validate([
            'jam_operasional' => 'sometimes|array',
            'jam_operasional.*.hari' => 'required_with:jam_operasional|string|max:30',
            'jam_operasional.*.jam' => 'required_with:jam_operasional|string|max:100',
            'metode_pembayaran' => 'sometimes|array',
            'metode_pembayaran.*.nama' => 'required_with:metode_pembayaran|string|max:100',
            'metode_pembayaran.*.detail' => 'nullable|string|max:255',
            'wilayah_jangkauan' => 'sometimes|nullable|string|max:2000',
            'kontak_admin' => 'sometimes|nullable|string|max:30',
            'alamat_kantor' => 'sometimes|nullable|string|max:2000',
            'link_lokasi' => 'sometimes|nullable|url|max:2000',
        ]);

        $record = InformasiLayanan::query()->first();

        if ($record) {
            $record->update($data);
        } else {
            $record = InformasiLayanan::create($data);
        }

        return response()->json([
            'success' => true,
            'message' => 'Informasi layanan berhasil diperbarui.',
            'data' => $record->fresh(),
        ]);
    }
}