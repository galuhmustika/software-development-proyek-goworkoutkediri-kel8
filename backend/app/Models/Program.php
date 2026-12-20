<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Program extends Model
{
    protected $table = 'program';
    protected $primaryKey = 'id_program';
    public $timestamps = false;

    protected $fillable = [
        'nama_program',
        'deskripsi',
        'durasi',
        'harga',
    ];

    public function bookings(): HasMany
    {
        return $this->hasMany(Booking::class, 'id_program', 'id_program');
    }
}