<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Program;
use Illuminate\Http\Request;

class ProgramController extends Controller
{
    public function index() { return response()->json(['success' => true, 'data' => Program::orderBy('nama_program')->get()]); }
    public function show($id) { return response()->json(['success' => true, 'data' => Program::findOrFail($id)]); }

    public function store(Request $request)
    {
        $data = $request->validate(['nama_program' => 'required|string|max:150', 'deskripsi' => 'nullable|string', 'durasi' => 'nullable|string|max:100', 'harga' => 'required|numeric|min:0']);
        return response()->json(['success' => true, 'message' => 'Program berhasil ditambahkan.', 'data' => Program::create($data)], 201);
    }

    public function update(Request $request, $id)
    {
        $program = Program::findOrFail($id);
        $program->update($request->validate(['nama_program' => 'sometimes|required|string|max:150', 'deskripsi' => 'nullable|string', 'durasi' => 'nullable|string|max:100', 'harga' => 'sometimes|required|numeric|min:0']));
        return response()->json(['success' => true, 'message' => 'Program berhasil diperbarui.', 'data' => $program->fresh()]);
    }

    public function destroy($id)
    {
        $program = Program::findOrFail($id);
        if ($program->bookings()->exists()) return response()->json(['success' => false, 'message' => 'Program sudah digunakan pada booking dan tidak dapat dihapus.'], 422);
        $program->delete();
        return response()->json(['success' => true, 'message' => 'Program berhasil dihapus.']);
    }
}
