<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('products', function (Blueprint $table) {
            $table->id();
            $table->foreignId('seller_id')->constrained('users')->onDelete('cascade');
            $table->string('title', 255);
            $table->text('description')->nullable();
            $table->boolean('available')->default(true);
            $table->string('category', 50)->nullable();
            $table->enum('type', ['buy', 'rent', 'both'])->default('buy');
            $table->decimal('buy_price', 10, 2)->nullable();
            $table->decimal('rent_price', 10, 2)->nullable();
            $table->string('rent_unit', 20)->default('/day');
            $table->decimal('deposit', 10, 2)->default(0);
            $table->string('location', 255)->nullable();
            $table->integer('stock')->default(1);
            $table->integer('low_stock_threshold')->default(3);
            $table->json('images')->nullable();
            $table->enum('status', ['active', 'inactive', 'sold'])->default('active');
            $table->integer('views')->default(0);
            $table->integer('inquiries')->default(0);
            $table->decimal('rating', 3, 2)->default(0);
            $table->date('last_restock_date')->nullable();
            $table->timestamps();

            $table->index('seller_id');
        });

        Schema::create('product_images', function (Blueprint $table) {
            $table->id();
            $table->foreignId('product_id')->constrained()->onDelete('cascade');
            $table->string('image_url', 255);
            $table->boolean('is_primary')->default(false);
        });

        Schema::create('product_availability', function (Blueprint $table) {
            $table->id();
            $table->foreignId('product_id')->constrained()->onDelete('cascade');
            $table->date('date');
            $table->boolean('available')->default(true);

            $table->unique(['product_id', 'date']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('product_availability');
        Schema::dropIfExists('product_images');
        Schema::dropIfExists('products');
    }
};

