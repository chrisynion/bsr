<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('orders', function (Blueprint $table) {
            $table->id();
            $table->string('order_number', 50)->unique();
            $table->foreignId('buyer_id')->constrained('users');
            $table->foreignId('seller_id')->constrained('users');
            $table->foreignId('product_id')->constrained();
            $table->enum('type', ['buy', 'rent']);
            $table->datetime('returned_at')->nullable();
            $table->integer('quantity')->default(1);
            $table->decimal('amount', 10, 2);
            $table->decimal('deposit', 10, 2)->default(0);
            $table->date('start_date')->nullable();
            $table->date('end_date')->nullable();
            $table->date('return_date')->nullable();
            $table->boolean('returned')->default(false);
            $table->enum('status', ['pending', 'confirmed', 'completed', 'cancelled'])->default('pending');
            $table->string('payment_method', 50)->nullable();
            $table->enum('payment_status', ['pending', 'paid', 'refunded'])->default('pending');
            $table->timestamps();

            $table->index('buyer_id');
            $table->index('seller_id');
            $table->index('product_id');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('orders');
    }
};

