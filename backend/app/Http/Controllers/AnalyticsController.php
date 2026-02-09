<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Services\AnalyticsService;

class AnalyticsController extends Controller
{
    protected $analyticsService;

    public function __construct(AnalyticsService $analyticsService)
    {
        $this->analyticsService = $analyticsService;
    }

    /**
     * Get restaurant analytics
     */
    public function restaurantAnalytics($id, Request $request)
    {
        try {
            $filters = $request->only(['from', 'to', 'min_amount', 'max_amount', 'start_hour', 'end_hour']);
            
            $analytics = $this->analyticsService->getRestaurantAnalytics($id, $filters);
            
            if (!$analytics['restaurant']) {
                return response()->json([
                    'success' => false,
                    'message' => 'Restaurant not found'
                ], 404);
            }
            
            return response()->json([
                'success' => true,
                'data' => $analytics
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error fetching analytics: ' . $e->getMessage()
            ], 500);
        }
    }

    /**
     * Get top 3 restaurants
     */
    public function topRestaurants(Request $request)
    {
        try {
            $filters = $request->only(['from', 'to', 'min_amount', 'max_amount', 'start_hour', 'end_hour']);
            
            $topRestaurants = $this->analyticsService->getTopRestaurants($filters);
            
            return response()->json([
                'success' => true,
                'data' => $topRestaurants
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error fetching top restaurants: ' . $e->getMessage()
            ], 500);
        }
    }
}