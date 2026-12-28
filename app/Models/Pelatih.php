<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Pelatih extends Model
{
    protected $table = 'pelatih';

    protected $primaryKey = 'id_pelatih';

    protected $fillable = [
        'nama_pelatih',
        'deskripsi',
        'lokasi_keberangkatan',
        'no_whatsapp',
        'status_pelatih',
        'latitude',
        'longitude',
    ];

    public function penugasan(): HasMany
    {
        return $this->hasMany(
            PenugasanPelatih::class,
            'id_pelatih',
            'id_pelatih'
        );
    }
}
