<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;

class JarakController extends Controller
{
    public function hitung(Request $request)
    {
        $request->validate([
            'latitude_asal' => 'required|numeric|between:-90,90',
            'longitude_asal' => 'required|numeric|between:-180,180',
            'latitude_tujuan' => 'required|numeric|between:-90,90',
            'longitude_tujuan' => 'required|numeric|between:-180,180',
        ]);

        $asal = $request->longitude_asal . ',' . $request->latitude_asal;
        $tujuan = $request->longitude_tujuan . ',' . $request->latitude_tujuan;

        $response = Http::timeout(15)->get(
            "https://router.project-osrm.org/route/v1/driving/{$asal};{$tujuan}",
            [
                'overview' => 'false',
            ]
        );

        if (!$response->successful() || $response->json('code') !== 'Ok') {
            return response()->json([
                'success' => false,
                'message' => 'Gagal menghitung jarak perjalanan.',
            ], 502);
        }

        $jarakMeter = $response->json('routes.0.distance');

        return response()->json([
            'success' => true,
            'jarak_km' => round($jarakMeter / 1000, 2),
        ]);
    }
}