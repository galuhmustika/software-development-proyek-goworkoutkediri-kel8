<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Pelanggan extends Model
{
    protected $table = 'pelanggan';
    protected $primaryKey = 'id_pelanggan';
    public $timestamps = false;

    protected $fillable = [
        'nama',
        'no_whatsapp',
        'email',
        'jenis_kelamin',
        'alamat',
        'link_maps',
    ];

    public function booking(): HasMany
    {
        return $this->hasMany(Booking::class, 'id_pelanggan', 'id_pelanggan');
    }
}