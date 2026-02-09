'use client';

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { Filters } from '@/components/Filters';
import { Charts } from '@/components/Charts';
import { restaurantAPI } from '@/lib/api';
import Link from 'next/link';

// Define a more flexible interface for the analytics response
interface AnalyticsData {
  restaurant: {
    id: number;
    name: string;
    location: string;
    cuisine: string;
  };
  date_range?: {
    from: string;
    to: string;
  };
  daily_analytics: Array<{
    date: string;
    orders_count: number;
    daily_revenue: number;
    avg_order_value: number;
  }>;
  peak_hour?: {
    hour: number;
    order_count: number;
    formatted_hour: string;
  } | null;
  overall_metrics: {
    total_orders: number;
    total_revenue: number;
    overall_avg_order_value: number | null;
  };
}

export default function AnalyticsPage() {
  const params = useParams();
  const restaurantId = parseInt(params.id as string);
  
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);
  // Set default dates to match your order data (June 2025)
  const [filters, setFilters] = useState({
    from: '2025-06-22', // Start date from your order data
    to: '2025-06-28',   // End date from your order data
    min_amount: 0,
    max_amount: 1000,
    start_hour: 0,
    end_hour: 23,
  });

  useEffect(() => {
    if (restaurantId) {
      loadAnalytics();
    }
  }, [restaurantId, filters]);

  const loadAnalytics = async () => {
    try {
      setLoading(true);
      const response = await restaurantAPI.getRestaurantAnalytics(restaurantId, filters);
      
      if (response.success && response.data) {
        setAnalytics(response.data);
      } else {
        console.error('Invalid response structure:', response);
        setAnalytics(null);
      }
    } catch (error) {
      console.error('Error loading analytics:', error);
      setAnalytics(null);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (newFilters: any) => {
    setFilters({ ...filters, ...newFilters });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!analytics) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900">No analytics data found</h2>
          <Link href="/" className="text-blue-600 hover:underline mt-4 inline-block">
            ← Back to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  // Use safe access with default values
  const restaurant = analytics.restaurant;
  const dateRange = analytics.date_range || { from: filters.from, to: filters.to };
  const dailyAnalytics = analytics.daily_analytics || [];
  const peakHour = analytics.peak_hour || null;
  const overallMetrics = analytics.overall_metrics || {
    total_orders: 0,
    total_revenue: 0,
    overall_avg_order_value: 0
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <Link href="/" className="text-blue-600 hover:underline mb-2 inline-block">
                ← Back to Dashboard
              </Link>
              <h1 className="text-3xl font-bold text-gray-900">{restaurant.name}</h1>
              <div className="flex items-center gap-4 mt-2">
                <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full">
                  {restaurant.cuisine}
                </span>
                <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full">
                  {restaurant.location}
                </span>
                <span className="text-gray-600">
                  {dateRange.from} to {dateRange.to}
                </span>
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-gray-900">
                ₹{overallMetrics.total_revenue?.toLocaleString() || '0'}
              </div>
              <p className="text-sm text-gray-500">Total Revenue</p>
            </div>
          </div>
        </div>

        {/* Overall Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-4xl font-bold text-gray-900 mb-2">
              {overallMetrics.total_orders || 0}
            </div>
            <div className="text-gray-500">Total Orders</div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-4xl font-bold text-gray-900 mb-2">
              ₹{Math.round(overallMetrics.overall_avg_order_value || 0)}
            </div>
            <div className="text-gray-500">Average Order Value</div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-4xl font-bold text-gray-900 mb-2">
              {peakHour?.formatted_hour || 'N/A'}
            </div>
            <div className="text-gray-500">Peak Order Hour</div>
          </div>
        </div>

        {/* Filters */}
        <div className="mb-8">
          <Filters filters={filters} onFilterChange={handleFilterChange} />
        </div>

        {/* Charts */}
        {dailyAnalytics.length > 0 ? (
          <Charts
            dailyAnalytics={dailyAnalytics}
            peakHour={peakHour}
          />
        ) : (
          <div className="bg-white p-8 rounded-lg shadow-md text-center mb-8">
            <p className="text-gray-500 mb-2">No chart data available for the selected date range.</p>
            <p className="text-gray-500 text-sm">Try using dates between June 22-28, 2025</p>
          </div>
        )}

        {/* Daily Analytics Table */}
        {dailyAnalytics.length > 0 && (
          <div className="mt-8 bg-white rounded-lg shadow-md overflow-hidden">
            <div className="px-6 py-4 border-b">
              <h3 className="text-lg font-semibold">Daily Analytics</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Date
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Orders
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Revenue
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Avg Order Value
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {dailyAnalytics.map((item) => (
                    <tr key={item.date} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {new Date(item.date).toLocaleDateString('en-US', {
                          weekday: 'short',
                          month: 'short',
                          day: 'numeric',
                        })}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {item.orders_count}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        ₹{item.daily_revenue.toLocaleString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        ₹{Math.round(item.avg_order_value)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}