<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Pelatih;
use Illuminate\Http\Request;

class PelatihController extends Controller
{
    public function index(Request $request)
    {
        $query = Pelatih::query()->orderBy('nama_pelatih');
        if ($request->filled('status_pelatih')) $query->where('status_pelatih', $request->query('status_pelatih'));
        return response()->json(['success' => true, 'data' => $query->get()]);
    }

    public function store(Request $request)
    {
        $data = $request->validate(['nama_pelatih' => 'required|string|max:100', 'lokasi_keberangkatan' => 'nullable|string|max:255', 'no_whatsapp' => 'required|string|max:20', 'status_pelatih' => 'sometimes|in:Aktif,Tidak Aktif', 'latitude' => 'nullable|numeric|between:-90,90', 'longitude' => 'nullable|numeric|between:-180,180']);
        return response()->json(['success' => true, 'data' => Pelatih::create($data)], 201);
    }

    public function update(Request $request, $id)
    {
        $pelatih = Pelatih::findOrFail($id);
        $pelatih->update($request->validate(['nama_pelatih' => 'sometimes|required|string|max:100', 'lokasi_keberangkatan' => 'nullable|string|max:255', 'no_whatsapp' => 'sometimes|required|string|max:20', 'status_pelatih' => 'sometimes|required|in:Aktif,Tidak Aktif', 'latitude' => 'nullable|numeric|between:-90,90', 'longitude' => 'nullable|numeric|between:-180,180']));
        return response()->json(['success' => true, 'data' => $pelatih->fresh()]);
    }

    public function destroy($id)
    {
        $pelatih = Pelatih::findOrFail($id);
        if ($pelatih->penugasan()->exists()) return response()->json(['success' => false, 'message' => 'Pelatih memiliki riwayat penugasan. Ubah status menjadi Tidak Aktif, bukan menghapusnya.'], 422);
        $pelatih->delete();
        return response()->json(['success' => true, 'message' => 'Pelatih berhasil dihapus.']);
    }
}
