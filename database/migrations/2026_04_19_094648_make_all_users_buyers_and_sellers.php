<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->boolean('can_buy')->default(true)->change();
            $table->boolean('can_sell')->default(true)->change();
        });

        // Set all existing users to be both
        DB::table('users')->update([
            'can_buy' => true,
            'can_sell' => true,
        ]);
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->boolean('can_buy')->default(false)->change();
            $table->boolean('can_sell')->default(false)->change();
        });
    }
};
