<?php

use Illuminate\Support\Facades\Route;
use Illuminate\Http\Request;
use App\Models\Restaurant;
use App\Models\Order;
use Illuminate\Support\Facades\DB;

// Test route
Route::get('/test', function () {
    return response()->json([
        'status' => 'success',
        'message' => 'API is working',
        'restaurants' => Restaurant::count(),
        'orders' => Order::count(),
    ]);
});

// Get all restaurants
Route::get('/restaurants', function (Request $request) {
    $query = Restaurant::query();
    
    // Search
    if ($request->has('search')) {
        $query->where('name', 'like', '%' . $request->search . '%');
    }
    
    // Filter by cuisine
    if ($request->has('cuisine')) {
        $query->where('cuisine', $request->cuisine);
    }
    
    // Filter by location
    if ($request->has('location')) {
        $query->where('location', $request->location);
    }
    
    // Get restaurants with order counts
    $restaurants = $query->get()->map(function ($restaurant) {
        $orderCount = Order::where('restaurant_id', $restaurant->id)->count();
        $totalRevenue = Order::where('restaurant_id', $restaurant->id)->sum('order_amount');
        
        return [
            'id' => $restaurant->id,
            'name' => $restaurant->name,
            'location' => $restaurant->location,
            'cuisine' => $restaurant->cuisine,
            'total_orders' => $orderCount,
            'total_revenue' => $totalRevenue,
        ];
    });
    
    return response()->json([
        'success' => true,
        'data' => $restaurants
    ]);
});

// Get filter options
Route::get('/restaurants/filters', function () {
    return response()->json([
        'success' => true,
        'data' => [
            'cuisines' => Restaurant::distinct()->pluck('cuisine'),
            'locations' => Restaurant::distinct()->pluck('location'),
            'restaurants' => Restaurant::select('id', 'name')->get(),
        ]
    ]);
});

// Get restaurant analytics
Route::get('/restaurants/{id}/analytics', function ($id, Request $request) {
    $restaurant = Restaurant::find($id);
    
    if (!$restaurant) {
        return response()->json([
            'success' => false,
            'message' => 'Restaurant not found'
        ], 404);
    }
    
    // Get date range from request or use default based on your data
    $from = $request->get('from', '2025-06-22'); // Default start date from your data
    $to = $request->get('to', '2025-06-28');     // Default end date from your data
    
    // Get orders for this restaurant with date filter
    $ordersQuery = Order::where('restaurant_id', $id);
    
    // Apply date filters
    $ordersQuery->whereBetween('order_time', [
        $from . ' 00:00:00',
        $to . ' 23:59:59'
    ]);
    
    $orders = $ordersQuery->get();
    
    // Daily analytics
    $dailyAnalytics = $orders->groupBy(function ($order) {
        return $order->order_time->format('Y-m-d');
    })->map(function ($dayOrders, $date) {
        return [
            'date' => $date,
            'orders_count' => $dayOrders->count(),
            'daily_revenue' => $dayOrders->sum('order_amount'),
            'avg_order_value' => $dayOrders->avg('order_amount'),
        ];
    })->values()->sortBy('date')->values(); // Sort by date
    
    // Calculate peak hour
    $hourlyOrders = $orders->groupBy(function ($order) {
        return $order->order_time->format('H');
    });
    
    $peakHourData = null;
    if ($hourlyOrders->isNotEmpty()) {
        $peakHourGroup = $hourlyOrders->sortByDesc(function ($hourOrders) {
            return $hourOrders->count();
        })->first();
        
        $peakHour = $hourlyOrders->sortByDesc(function ($hourOrders) {
            return $hourOrders->count();
        })->keys()->first();
        
        if ($peakHour !== null) {
            $peakHourData = [
                'hour' => (int)$peakHour,
                'order_count' => $peakHourGroup->count(),
                'formatted_hour' => sprintf('%02d:00', $peakHour)
            ];
        }
    }
    
    return response()->json([
        'success' => true,
        'data' => [
            'restaurant' => $restaurant,
            'date_range' => [
                'from' => $from,
                'to' => $to
            ],
            'daily_analytics' => $dailyAnalytics,
            'peak_hour' => $peakHourData,
            'overall_metrics' => [
                'total_orders' => $orders->count(),
                'total_revenue' => $orders->sum('order_amount'),
                'overall_avg_order_value' => $orders->avg('order_amount'),
            ]
        ]
    ]);
});

// Get top 3 restaurants
Route::get('/analytics/top-restaurants', function (Request $request) {
    $restaurants = Restaurant::all()->map(function ($restaurant) {
        $orders = Order::where('restaurant_id', $restaurant->id)->get();
        
        return [
            'id' => $restaurant->id,
            'name' => $restaurant->name,
            'cuisine' => $restaurant->cuisine,
            'location' => $restaurant->location,
            'total_orders' => $orders->count(),
            'total_revenue' => $orders->sum('order_amount'),
            'avg_order_value' => $orders->avg('order_amount'),
        ];
    })->sortByDesc('total_revenue')->take(3)->values();
    
    return response()->json([
        'success' => true,
        'data' => $restaurants
    ]);
});