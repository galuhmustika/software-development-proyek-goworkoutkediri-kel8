<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class PesanChat extends Model
{
    protected $table = 'pesan_chat';

    protected $primaryKey = 'id_pesan';

    protected $fillable = [
        'id_chat',
        'pengirim',
        'pesan',
        'dibaca_pada',
    ];

    protected $casts = [
        'dibaca_pada' => 'datetime',
    ];

    public function percakapan(): BelongsTo
    {
        return $this->belongsTo(
            PercakapanChat::class,
            'id_chat',
            'id_chat'
        );
    }
}
