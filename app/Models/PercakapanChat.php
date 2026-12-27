<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class PercakapanChat extends Model
{
    protected $table = 'percakapan_chat';

    protected $primaryKey = 'id_chat';

    protected $fillable = [
        'kode_chat',
        'nama_pelanggan',
        'no_whatsapp',
        'status',
        'waktu_pesan_terakhir',
    ];

    protected $casts = [
        'waktu_pesan_terakhir' => 'datetime',
    ];

    public function pesan(): HasMany
    {
        return $this->hasMany(
            PesanChat::class,
            'id_chat',
            'id_chat'
        )->orderBy('created_at');
    }
}
