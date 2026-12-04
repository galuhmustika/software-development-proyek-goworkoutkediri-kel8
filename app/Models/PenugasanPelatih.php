<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class PenugasanPelatih extends Model
{
    protected $table = 'penugasan_pelatih';

    protected $primaryKey = 'id_penugasan';

    protected $fillable = [
        'id_booking',
        'id_pelatih',
        'status_penugasan',
        'waktu_penugasan',
        'waktu_respons',
    ];

    public function pelatih(): BelongsTo
    {
        return $this->belongsTo(
            Pelatih::class,
            'id_pelatih',
            'id_pelatih'
        );
    }

    public function booking(): BelongsTo
    {
        return $this->belongsTo(
            Booking::class,
            'id_booking',
            'id_booking'
        );
    }
}
