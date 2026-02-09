<?php

namespace App\Services;

use App\Models\Restaurant;
use App\Models\Order;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;

class AnalyticsService
{
    /**
     * Get restaurants with filters and sorting
     */
    public function getRestaurants($filters)
    {
        $query = Restaurant::query()
            ->select('tbl_restaurants.*')
            ->selectRaw('COUNT(tbl_orders.id) as total_orders')
            ->selectRaw('COALESCE(SUM(tbl_orders.order_amount), 0) as total_revenue')
            ->leftJoin('tbl_orders', 'tbl_restaurants.id', '=', 'tbl_orders.restaurant_id')
            ->groupBy('tbl_restaurants.id', 'tbl_restaurants.name', 'tbl_restaurants.location', 'tbl_restaurants.cuisine');

        // Search by name
        if (!empty($filters['search'])) {
            $query->where('tbl_restaurants.name', 'like', '%' . $filters['search'] . '%');
        }

        // Filter by cuisine
        if (!empty($filters['cuisine'])) {
            $query->where('tbl_restaurants.cuisine', $filters['cuisine']);
        }

        // Filter by location
        if (!empty($filters['location'])) {
            $query->where('tbl_restaurants.location', $filters['location']);
        }

        // Apply sorting
        $sortField = $filters['sort'] ?? 'name';
        $sortDirection = 'asc';
        
        if (str_contains($sortField, '-')) {
            $sortDirection = 'desc';
            $sortField = str_replace('-', '', $sortField);
        }

        // Handle sorting logic
        switch ($sortField) {
            case 'name':
                $query->orderBy('tbl_restaurants.name', $sortDirection);
                break;
            case 'total_orders':
                $query->orderBy('total_orders', $sortDirection);
                break;
            case 'total_revenue':
                $query->orderBy('total_revenue', $sortDirection);
                break;
            default:
                $query->orderBy('tbl_restaurants.name', 'asc');
        }

        // Pagination
        $perPage = $filters['per_page'] ?? 10;
        return $query->paginate($perPage);
    }

    /**
     * Get available filter options
     */
    public function getFilterOptions()
    {
        return [
            'cuisines' => Restaurant::distinct()->pluck('cuisine')->toArray(),
            'locations' => Restaurant::distinct()->pluck('location')->toArray(),
            'restaurants' => Restaurant::select('id', 'name')->get()->toArray()
        ];
    }

    /**
     * Get restaurant analytics with date range
     */
    public function getRestaurantAnalytics($restaurantId, $filters)
    {
        $from = $filters['from'] ?? Carbon::now()->subDays(7)->format('Y-m-d');
        $to = $filters['to'] ?? Carbon::now()->format('Y-m-d');
        $minAmount = $filters['min_amount'] ?? 0;
        $maxAmount = $filters['max_amount'] ?? 10000;
        $startHour = $filters['start_hour'] ?? 0;
        $endHour = $filters['end_hour'] ?? 23;

        // Convert dates to proper format
        $fromDate = Carbon::parse($from)->startOfDay();
        $toDate = Carbon::parse($to)->endOfDay();

        // Get daily analytics using optimized SQL
        $dailyAnalytics = Order::selectRaw('
                DATE(order_time) as date,
                COUNT(*) as orders_count,
                SUM(order_amount) as daily_revenue,
                AVG(order_amount) as avg_order_value
            ')
            ->where('restaurant_id', $restaurantId)
            ->whereBetween('order_time', [$fromDate, $toDate])
            ->whereBetween('order_amount', [$minAmount, $maxAmount])
            ->whereRaw('HOUR(order_time) BETWEEN ? AND ?', [$startHour, $endHour])
            ->groupBy(DB::raw('DATE(order_time)'))
            ->orderBy('date')
            ->get();

        // Get peak hour using SQL
        $peakHour = Order::selectRaw('
                HOUR(order_time) as hour,
                COUNT(*) as order_count
            ')
            ->where('restaurant_id', $restaurantId)
            ->whereBetween('order_time', [$fromDate, $toDate])
            ->whereBetween('order_amount', [$minAmount, $maxAmount])
            ->whereRaw('HOUR(order_time) BETWEEN ? AND ?', [$startHour, $endHour])
            ->groupBy(DB::raw('HOUR(order_time)'))
            ->orderByDesc('order_count')
            ->first();

        // Get overall metrics
        $overall = Order::selectRaw('
                COUNT(*) as total_orders,
                SUM(order_amount) as total_revenue,
                AVG(order_amount) as overall_avg_order_value
            ')
            ->where('restaurant_id', $restaurantId)
            ->whereBetween('order_time', [$fromDate, $toDate])
            ->whereBetween('order_amount', [$minAmount, $maxAmount])
            ->whereRaw('HOUR(order_time) BETWEEN ? AND ?', [$startHour, $endHour])
            ->first();

        return [
            'restaurant' => Restaurant::find($restaurantId),
            'date_range' => [
                'from' => $from,
                'to' => $to
            ],
            'daily_analytics' => $dailyAnalytics,
            'peak_hour' => $peakHour ? [
                'hour' => $peakHour->hour,
                'order_count' => $peakHour->order_count,
                'formatted_hour' => sprintf('%02d:00', $peakHour->hour)
            ] : null,
            'overall_metrics' => $overall ? [
                'total_orders' => $overall->total_orders,
                'total_revenue' => $overall->total_revenue,
                'overall_avg_order_value' => $overall->overall_avg_order_value
            ] : null
        ];
    }

    /**
     * Get top 3 restaurants by revenue
     */
    public function getTopRestaurants($filters)
    {
        $from = $filters['from'] ?? Carbon::now()->subDays(7)->format('Y-m-d');
        $to = $filters['to'] ?? Carbon::now()->format('Y-m-d');
        $minAmount = $filters['min_amount'] ?? 0;
        $maxAmount = $filters['max_amount'] ?? 10000;
        $startHour = $filters['start_hour'] ?? 0;
        $endHour = $filters['end_hour'] ?? 23;

        $fromDate = Carbon::parse($from)->startOfDay();
        $toDate = Carbon::parse($to)->endOfDay();

        return Order::join('tbl_restaurants', 'tbl_orders.restaurant_id', '=', 'tbl_restaurants.id')
            ->selectRaw('
                tbl_restaurants.id,
                tbl_restaurants.name,
                tbl_restaurants.cuisine,
                tbl_restaurants.location,
                COUNT(tbl_orders.id) as total_orders,
                COALESCE(SUM(tbl_orders.order_amount), 0) as total_revenue,
                COALESCE(AVG(tbl_orders.order_amount), 0) as avg_order_value
            ')
            ->whereBetween('tbl_orders.order_time', [$fromDate, $toDate])
            ->whereBetween('tbl_orders.order_amount', [$minAmount, $maxAmount])
            ->whereRaw('HOUR(tbl_orders.order_time) BETWEEN ? AND ?', [$startHour, $endHour])
            ->groupBy('tbl_restaurants.id', 'tbl_restaurants.name', 'tbl_restaurants.cuisine', 'tbl_restaurants.location')
            ->orderByDesc('total_revenue')
            ->limit(3)
            ->get();
    }
}