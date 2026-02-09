import React from 'react';
import { FilterOptions } from '@/lib/api';

interface FiltersProps {
  filterOptions?: FilterOptions;
  onFilterChange: (filters: any) => void;
  filters: any;
}

export const Filters: React.FC<FiltersProps> = ({
  filterOptions,
  onFilterChange,
  filters,
}) => {
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    onFilterChange({ ...filters, [name]: value });
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow-md mb-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Search */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Search Restaurant
          </label>
          <input
            type="text"
            name="search"
            value={filters.search || ''}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Search by name..."
          />
        </div>

        {/* Cuisine Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Cuisine
          </label>
          <select
            name="cuisine"
            value={filters.cuisine || ''}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Cuisines</option>
            {filterOptions?.cuisines?.map((cuisine) => (
              <option key={cuisine} value={cuisine}>
                {cuisine}
              </option>
            ))}
          </select>
        </div>

        {/* Location Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Location
          </label>
          <select
            name="location"
            value={filters.location || ''}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Locations</option>
            {filterOptions?.locations?.map((location) => (
              <option key={location} value={location}>
                {location}
              </option>
            ))}
          </select>
        </div>

        {/* Sort Options */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Sort By
          </label>
          <select
            name="sort"
            value={filters.sort || 'name'}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="name">Name (A-Z)</option>
            <option value="-name">Name (Z-A)</option>
            <option value="total_orders">Total Orders (Low to High)</option>
            <option value="-total_orders">Total Orders (High to Low)</option>
            <option value="total_revenue">Revenue (Low to High)</option>
            <option value="-total_revenue">Revenue (High to Low)</option>
          </select>
        </div>

        {/* Date Range */}
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Date Range
          </label>
          <div className="flex gap-2">
            <input
              type="date"
              name="from"
              value={filters.from || ''}
              onChange={handleInputChange}
              className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <span className="self-center">to</span>
            <input
              type="date"
              name="to"
              value={filters.to || ''}
              onChange={handleInputChange}
              className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Amount Range */}
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Order Amount: ₹{filters.min_amount || 0} - ₹{filters.max_amount || 1000}
          </label>
          <div className="flex gap-2">
            <input
              type="range"
              name="min_amount"
              min="0"
              max="1000"
              value={filters.min_amount || 0}
              onChange={handleInputChange}
              className="flex-1"
            />
            <input
              type="range"
              name="max_amount"
              min="0"
              max="1000"
              value={filters.max_amount || 1000}
              onChange={handleInputChange}
              className="flex-1"
            />
          </div>
        </div>
      </div>
    </div>
  );
};