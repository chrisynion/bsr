<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('reviews', function (Blueprint $table) {
            $table->id();
            $table->foreignId('reviewer_id')->constrained('users');
            $table->foreignId('seller_id')->constrained('users');
            $table->foreignId('product_id')->constrained();
            $table->foreignId('order_id')->nullable()->constrained();
            $table->integer('rating')->nullable();
            $table->text('review')->nullable();
            $table->text('reply')->nullable();
            $table->timestamps();

            $table->index('reviewer_id');
            $table->index('seller_id');
            $table->index('product_id');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('reviews');
    }
};

