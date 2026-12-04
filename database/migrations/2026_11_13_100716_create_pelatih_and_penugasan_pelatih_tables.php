<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('pelatih', function (Blueprint $table) {
            $table->id('id_pelatih');
            $table->string('nama_pelatih', 100);
            $table->text('lokasi_keberangkatan')->nullable();
            $table->string('no_whatsapp', 20);
            $table->string('status_pelatih', 30)->default('Aktif');
            $table->timestamps();
        });

        Schema::create('penugasan_pelatih', function (Blueprint $table) {
            $table->id('id_penugasan');

            // Tipe integer disesuaikan dengan booking.id_booking
            $table->integer('id_booking')->unique();

            $table->foreign('id_booking')
                ->references('id_booking')
                ->on('booking')
                ->cascadeOnDelete();

            $table->foreignId('id_pelatih')
                ->constrained('pelatih', 'id_pelatih')
                ->cascadeOnDelete();

            $table->string('status_penugasan', 30)->default('Menunggu');
            $table->dateTime('waktu_penugasan')->nullable();
            $table->dateTime('waktu_respons')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('penugasan_pelatih');
        Schema::dropIfExists('pelatih');
    }
};
