<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasOne;

class Booking extends Model
{
    protected $table = 'booking';

    protected $primaryKey = 'id_booking';

    public $timestamps = false;

    protected $fillable = [
        'kode_booking',
        'id_pelanggan',
        'id_program',
        'id_jadwal',
        'tanggal_booking',
        'tanggal_pilihan',
        'jam_pilihan',
        'jumlah_peserta',
        'alamat',
        'link_maps',
        'status_booking',
        'metode_pembayaran',
        'latitude',
        'longitude',
        'kondisi',
        'tujuan',
    ];

    public function pelanggan(): BelongsTo
    {
        return $this->belongsTo(
            Pelanggan::class,
            'id_pelanggan',
            'id_pelanggan'
        );
    }

    public function program(): BelongsTo
    {
        return $this->belongsTo(
            Program::class,
            'id_program',
            'id_program'
        );
    }

    public function jadwal(): BelongsTo
    {
        return $this->belongsTo(
            Jadwal::class,
            'id_jadwal',
            'id_jadwal'
        );
    }

    public function detailBiaya(): HasOne
    {
        return $this->hasOne(
            DetailBiaya::class,
            'id_booking',
            'id_booking'
        );
    }

    public function penugasanPelatih(): HasOne
    {
        return $this->hasOne(
            PenugasanPelatih::class,
            'id_booking',
            'id_booking'
        );
    }
}
