
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('informasi_layanan', function (Blueprint $table) {
            $table->text('alamat_kantor')->nullable();
            $table->text('link_lokasi')->nullable();
        });
    }

    public function down(): void
    {
        Schema::table('informasi_layanan', function (Blueprint $table) {
            $table->dropColumn(['alamat_kantor', 'link_lokasi']);
        });
    }
};
