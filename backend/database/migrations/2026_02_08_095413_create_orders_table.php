<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('tbl_orders', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('restaurant_id');
            $table->decimal('order_amount', 10, 2);
            $table->timestamp('order_time');
            $table->timestamps();

            // Indexes for performance
            $table->index('restaurant_id');
            $table->index('order_time');
            $table->index(['restaurant_id', 'order_time']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('tbl_orders');
    }
};