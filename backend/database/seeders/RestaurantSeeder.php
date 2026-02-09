<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Restaurant;
use Illuminate\Support\Facades\DB;

class RestaurantSeeder extends Seeder
{
    public function run(): void
    {
        // Clear existing data
        DB::table('tbl_restaurants')->truncate();

        // Load data from JSON
        $json = file_get_contents(database_path('seeders/data/restaurants.json'));
        $restaurants = json_decode($json, true);

        foreach ($restaurants as $restaurant) {
            Restaurant::create([
                'id' => $restaurant['id'],
                'name' => $restaurant['name'],
                'location' => $restaurant['location'],
                'cuisine' => $restaurant['cuisine']
            ]);
        }
    }
}