<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            // Add new role fields
            $table->boolean('can_buy')->default(false)->after('role');
            $table->boolean('can_sell')->default(false)->after('can_buy');
            $table->enum('current_mode', ['buyer', 'seller'])->default('buyer')->after('can_sell');
        });

        // Update existing users to have their current role enabled
        DB::statement("UPDATE users SET can_buy = CASE WHEN role = 'buyer' THEN 1 ELSE 0 END");
        DB::statement("UPDATE users SET can_sell = CASE WHEN role = 'seller' THEN 1 ELSE 0 END");
        DB::statement("UPDATE users SET current_mode = role");
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn(['can_buy', 'can_sell', 'current_mode']);
        });
    }
};
