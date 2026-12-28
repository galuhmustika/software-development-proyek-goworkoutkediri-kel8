<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Galeri;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class GaleriController extends Controller
{
    public function index() { return response()->json(['success' => true, 'data' => Galeri::orderByDesc('tanggal_upload')->get()->map(fn ($g) => $this->format($g))]); }

    public function store(Request $request)
    {
        $data = $request->validate(['judul' => 'required|string|max:150', 'deskripsi' => 'nullable|string', 'foto' => 'required|image|mimes:jpg,jpeg,png,webp|max:5120']);
        $path = $request->file('foto')->store('galeri', 'public');
        $galeri = Galeri::create(['id_admin' => $request->user()->id_admin, 'judul' => $data['judul'], 'deskripsi' => $data['deskripsi'] ?? null, 'nama_file' => $path, 'tanggal_upload' => now()]);
        return response()->json(['success' => true, 'data' => $this->format($galeri)], 201);
    }

    public function update(Request $request, $id)
    {
        $data = $request->validate([
            'judul' => 'sometimes|required|string|max:150',
            'deskripsi' => 'nullable|string',
            'foto' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:5120',
        ]);
        $galeri = Galeri::findOrFail($id);
        if ($request->hasFile('foto')) {
            if ($galeri->nama_file) Storage::disk('public')->delete($galeri->nama_file);
            $data['nama_file'] = $request->file('foto')->store('galeri', 'public');
        }
        $galeri->update(array_intersect_key($data, array_flip(['judul', 'deskripsi', 'nama_file'])));
        return response()->json(['success' => true, 'message' => 'Foto galeri berhasil diperbarui.', 'data' => $this->format($galeri->fresh())]);
    }

    public function destroy(Request $request, $id)
    {
        $galeri = Galeri::findOrFail($id);
        if ($galeri->nama_file) Storage::disk('public')->delete($galeri->nama_file);
        $galeri->delete();
        return response()->json(['success' => true, 'message' => 'Foto galeri berhasil dihapus.']);
    }

    private function format(Galeri $g): array
    {
        return ['id_galeri' => $g->id_galeri, 'judul' => $g->judul, 'deskripsi' => $g->deskripsi, 'nama_file' => $g->nama_file, 'url' => $g->nama_file ? Storage::disk('public')->url($g->nama_file) : null, 'tanggal_upload' => $g->tanggal_upload];
    }
}
