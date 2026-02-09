<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Services\AnalyticsService;

class RestaurantController extends Controller
{
    protected $analyticsService;

    public function __construct(AnalyticsService $analyticsService)
    {
        $this->analyticsService = $analyticsService;
    }

    /**
     * Get all restaurants with filters
     */
    public function index(Request $request)
    {
        try {
            $filters = $request->only(['search', 'cuisine', 'location', 'sort', 'per_page', 'page']);
            
            $restaurants = $this->analyticsService->getRestaurants($filters);
            
            return response()->json([
                'success' => true,
                'data' => $restaurants
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error fetching restaurants: ' . $e->getMessage()
            ], 500);
        }
    }

    /**
     * Get filter options
     */
    public function getFilters()
    {
        try {
            $options = $this->analyticsService->getFilterOptions();
            
            return response()->json([
                'success' => true,
                'data' => $options
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error fetching filter options: ' . $e->getMessage()
            ], 500);
        }
    }
}