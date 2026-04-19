<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('orders', function (Blueprint $table) {
            $table->enum('fulfillment_type', ['seller_delivery', 'hub_exchange', 'main_shop_exchange'])->default('seller_delivery')->after('payment_status');
            $table->foreignId('hub_id')->nullable()->constrained('exchange_hubs')->onDelete('set null')->after('fulfillment_type');
            $table->decimal('delivery_fee', 10, 2)->default(0)->after('hub_id');
        });
    }

    public function down(): void
    {
        Schema::table('orders', function (Blueprint $table) {
            $table->dropConstrainedForeignId('hub_id');
            $table->dropColumn(['fulfillment_type', 'delivery_fee']);
        });
    }
};
