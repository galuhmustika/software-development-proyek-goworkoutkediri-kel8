<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class DetailBiaya extends Model
{
    protected $table = 'detail_biaya';
    protected $primaryKey = 'id_biaya';
    public $timestamps = false;

    protected $fillable = [
        'id_booking',
        'biaya_latihan',
        'jarak_km',
        'biaya_transportasi',
        'total_biaya',
    ];

    public function booking(): BelongsTo
    {
        return $this->belongsTo(Booking::class, 'id_booking', 'id_booking');
    }
}