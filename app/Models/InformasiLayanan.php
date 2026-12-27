<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class InformasiLayanan extends Model
{
    protected $table = 'informasi_layanan';

    protected $primaryKey = 'id_informasi';

    protected $fillable = [
        'jam_operasional',
        'metode_pembayaran',
        'wilayah_jangkauan',
        'kontak_admin',
        'alamat_kantor',
        'link_lokasi',
    ];

    protected function casts(): array
    {
        return [
            'jam_operasional' => 'array',
            'metode_pembayaran' => 'array',
        ];
    }
}