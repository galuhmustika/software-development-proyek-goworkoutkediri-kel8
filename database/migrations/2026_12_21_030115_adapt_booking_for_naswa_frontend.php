
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('booking', function (Blueprint $table) {
            $table->integer('id_jadwal')->nullable()->change();

            $table->date('tanggal_pilihan')->nullable();
            $table->time('jam_pilihan')->nullable();
            $table->text('kondisi')->nullable();
            $table->text('tujuan')->nullable();
        });
    }

    public function down(): void
    {
        if (DB::table('booking')->whereNull('id_jadwal')->exists()) {
            throw new RuntimeException(
                'Rollback dibatalkan karena terdapat booking baru tanpa id_jadwal.'
            );
        }

        Schema::table('booking', function (Blueprint $table) {
            $table->dropColumn([
                'tanggal_pilihan',
                'jam_pilihan',
                'kondisi',
                'tujuan',
            ]);

            $table->integer('id_jadwal')->nullable(false)->change();
        });
    }
};
