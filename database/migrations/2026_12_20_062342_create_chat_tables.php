
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('percakapan_chat', function (Blueprint $table) {
            $table->id('id_chat');
            $table->string('kode_chat', 64)->unique();
            $table->string('nama_pelanggan', 100);
            $table->string('no_whatsapp', 20);
            $table->string('status')->default('aktif');
            $table->timestamp('waktu_pesan_terakhir')->nullable();
            $table->timestamps();
        });

        Schema::create('pesan_chat', function (Blueprint $table) {
            $table->id('id_pesan');
            $table->unsignedBigInteger('id_chat');
            $table->enum('pengirim', ['pelanggan', 'admin']);
            $table->text('pesan');
            $table->timestamp('dibaca_pada')->nullable();
            $table->timestamps();

            $table->foreign('id_chat')
                ->references('id_chat')
                ->on('percakapan_chat')
                ->onDelete('cascade');

            $table->index(['id_chat', 'created_at']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('pesan_chat');
        Schema::dropIfExists('percakapan_chat');
    }
};
