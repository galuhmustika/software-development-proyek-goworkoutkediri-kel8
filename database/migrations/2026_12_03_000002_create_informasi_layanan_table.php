<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void {
        if (!Schema::hasTable('informasi_layanan')) Schema::create('informasi_layanan', function (Blueprint $table) {
            $table->id('id_informasi');
            $table->json('jam_operasional')->nullable();
            $table->json('metode_pembayaran')->nullable();
            $table->text('wilayah_jangkauan')->nullable();
            $table->string('kontak_admin', 30)->nullable();
            $table->timestamps();
        });
    }
    public function down(): void { Schema::dropIfExists('informasi_layanan'); }
};
