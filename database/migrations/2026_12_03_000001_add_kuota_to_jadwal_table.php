<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void {
        if (!Schema::hasColumn('jadwal', 'kuota')) {
            Schema::table('jadwal', function (Blueprint $table) { $table->unsignedInteger('kuota')->default(1)->after('status_ketersediaan'); });
        }
    }
    public function down(): void {
        if (Schema::hasColumn('jadwal', 'kuota')) Schema::table('jadwal', fn (Blueprint $table) => $table->dropColumn('kuota'));
    }
};
