<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Order;
use Illuminate\Support\Facades\DB;

class OrderSeeder extends Seeder
{
    public function run(): void
    {
        // Clear existing data
        DB::table('tbl_orders')->truncate();

        // Load data from JSON
        $json = file_get_contents(database_path('seeders/data/orders.json'));
        $orders = json_decode($json, true);

        foreach ($orders as $order) {
            Order::create([
                'id' => $order['id'],
                'restaurant_id' => $order['restaurant_id'],
                'order_amount' => $order['order_amount'],
                'order_time' => $order['order_time']
            ]);
        }
    }
}