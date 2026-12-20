<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (!Schema::hasTable('admin')) {
            Schema::create('admin', function (Blueprint $table) {
                $table->bigIncrements('id_admin');
                $table->string('username', 100)->unique();
                $table->string('password');
            });
        }

        if (!Schema::hasTable('program')) {
            Schema::create('program', function (Blueprint $table) {
                $table->bigIncrements('id_program');
                $table->string('nama_program', 150);
                $table->text('deskripsi')->nullable();
                $table->string('durasi', 100)->nullable();
                $table->decimal('harga', 12, 2)->default(0);
            });
        }

        if (!Schema::hasTable('pelanggan')) {
            Schema::create('pelanggan', function (Blueprint $table) {
                $table->bigIncrements('id_pelanggan');
                $table->string('nama', 100);
                $table->string('no_whatsapp', 20);
                $table->string('email', 100)->nullable();
                $table->string('jenis_kelamin', 20)->nullable();
                $table->text('alamat');
                $table->text('link_maps')->nullable();
            });
        }

        if (!Schema::hasTable('jadwal')) {
            Schema::create('jadwal', function (Blueprint $table) {
                $table->bigIncrements('id_jadwal');
                $table->date('tanggal');
                $table->time('jam_mulai');
                $table->time('jam_selesai');
                $table->enum('status_ketersediaan', ['Tersedia', 'Dipesan', 'Tidak Tersedia'])->default('Tersedia');
                $table->index(['tanggal', 'status_ketersediaan']);
            });
        }

        if (!Schema::hasTable('booking')) {
            Schema::create('booking', function (Blueprint $table) {
                $table->bigIncrements('id_booking');
                $table->string('kode_booking', 30)->unique();
                $table->unsignedBigInteger('id_pelanggan');
                $table->unsignedBigInteger('id_program');
                $table->unsignedBigInteger('id_jadwal');
                $table->dateTime('tanggal_booking')->nullable();
                $table->unsignedInteger('jumlah_peserta')->default(1);
                $table->text('alamat');
                $table->text('link_maps')->nullable();
                $table->string('status_booking', 30)->default('Menunggu');
                $table->decimal('latitude', 10, 7)->nullable();
                $table->decimal('longitude', 10, 7)->nullable();
                $table->foreign('id_pelanggan')->references('id_pelanggan')->on('pelanggan');
                $table->foreign('id_program')->references('id_program')->on('program');
                $table->foreign('id_jadwal')->references('id_jadwal')->on('jadwal');
                $table->index('status_booking');
            });
        }

        if (!Schema::hasTable('detail_biaya')) {
            Schema::create('detail_biaya', function (Blueprint $table) {
                $table->bigIncrements('id_biaya');
                $table->unsignedBigInteger('id_booking')->unique();
                $table->decimal('biaya_latihan', 12, 2);
                $table->decimal('jarak_km', 8, 2)->nullable();
                $table->decimal('biaya_transportasi', 12, 2)->default(0);
                $table->decimal('total_biaya', 12, 2);
                $table->foreign('id_booking')->references('id_booking')->on('booking')->cascadeOnDelete();
            });
        }

        if (!Schema::hasTable('galeri')) {
            Schema::create('galeri', function (Blueprint $table) {
                $table->bigIncrements('id_galeri');
                $table->unsignedBigInteger('id_admin')->nullable();
                $table->string('judul', 150);
                $table->text('deskripsi')->nullable();
                $table->string('nama_file', 255);
                $table->dateTime('tanggal_upload')->nullable();
                $table->foreign('id_admin')->references('id_admin')->on('admin')->nullOnDelete();
            });
        }
    }

    public function down(): void
    {
        // Intentionally non-destructive: tables may have existed before this migration.
    }
};
