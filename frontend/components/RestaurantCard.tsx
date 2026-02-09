import React from 'react';
import { Restaurant } from '@/lib/api';
import Link from 'next/link';

interface RestaurantCardProps {
  restaurant: Restaurant;
}

export const RestaurantCard: React.FC<RestaurantCardProps> = ({ restaurant }) => {
  return (
    <Link href={`/analytics/${restaurant.id}`}>
      <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 p-6 cursor-pointer">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-xl font-semibold text-gray-800">{restaurant.name}</h3>
            <div className="flex items-center gap-2 mt-2">
              <span className="px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full">
                {restaurant.cuisine}
              </span>
              <span className="px-3 py-1 bg-green-100 text-green-800 text-sm font-medium rounded-full">
                {restaurant.location}
              </span>
            </div>
          </div>
          <div className="text-right">
            <span className="text-2xl font-bold text-gray-900">
              ₹{restaurant.total_revenue?.toLocaleString() || '0'}
            </span>
            <p className="text-sm text-gray-500">Total Revenue</p>
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4 mt-6">
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900">{restaurant.total_orders || 0}</div>
            <div className="text-sm text-gray-500">Total Orders</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900">
              ₹{Math.round((restaurant.total_revenue || 0) / (restaurant.total_orders || 1))}
            </div>
            <div className="text-sm text-gray-500">Avg Order Value</div>
          </div>
        </div>
        
        <div className="mt-6">
          <button className="w-full py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors duration-300">
            View Analytics →
          </button>
        </div>
      </div>
    </Link>
  );
};