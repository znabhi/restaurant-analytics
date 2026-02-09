import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export interface Restaurant {
  id: number;
  name: string;
  location: string;
  cuisine: string;
  total_orders?: number;
  total_revenue?: number;
}

export interface DailyAnalytics {
  date: string;
  orders_count: number;
  daily_revenue: number;
  avg_order_value: number;
}

export interface AnalyticsResponse {
  success: boolean;
  data: {
    restaurant: Restaurant;
    date_range: {
      from: string;
      to: string;
    };
    daily_analytics: DailyAnalytics[];
    peak_hour: {
      hour: number;
      order_count: number;
      formatted_hour: string;
    } | null; // Allow null
    overall_metrics: {
      total_orders: number;
      total_revenue: number;
      overall_avg_order_value: number;
    };
  };
}

export interface TopRestaurant {
  id: number;
  name: string;
  cuisine: string;
  location: string;
  total_orders: number;
  total_revenue: number;
  avg_order_value: number;
}

export interface FilterOptions {
  cuisines: string[];
  locations: string[];
  restaurants: { id: number; name: string }[];
}

export const restaurantAPI = {
  // Get restaurants with filters
  getRestaurants: async (params?: {
    search?: string;
    cuisine?: string;
    location?: string;
    sort?: string;
    page?: number;
    per_page?: number;
  }) => {
    const response = await api.get('/restaurants', { params });
    return response.data;
  },

  // Get filter options
  getFilterOptions: async () => {
    const response = await api.get('/restaurants/filters');
    return response.data;
  },

  // Get restaurant analytics
  getRestaurantAnalytics: async (
    id: number,
    params?: {
      from?: string;
      to?: string;
      min_amount?: number;
      max_amount?: number;
      start_hour?: number;
      end_hour?: number;
    }
  ): Promise<AnalyticsResponse> => {
    const response = await api.get(`/restaurants/${id}/analytics`, { params });
    return response.data;
  },

  // Get top 3 restaurants
  getTopRestaurants: async (params?: {
    from?: string;
    to?: string;
    min_amount?: number;
    max_amount?: number;
    start_hour?: number;
    end_hour?: number;
  }) => {
    const response = await api.get('/analytics/top-restaurants', { params });
    return response.data;
  },
};