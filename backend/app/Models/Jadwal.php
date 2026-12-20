<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Jadwal extends Model
{
    protected $table = 'jadwal';
    protected $primaryKey = 'id_jadwal';
    public $timestamps = false;

    protected $fillable = [
        'tanggal',
        'jam_mulai',
        'jam_selesai',
        'status_ketersediaan',
        'kuota',
    ];

    public function bookings(): HasMany
    {
        return $this->hasMany(Booking::class, 'id_jadwal', 'id_jadwal');
    }
}