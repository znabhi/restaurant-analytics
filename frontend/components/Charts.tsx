import React from 'react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

export interface DailyAnalytics {
  date: string;
  orders_count: number;
  daily_revenue: number;
  avg_order_value: number;
}

interface ChartsProps {
  dailyAnalytics: DailyAnalytics[];
  peakHour?: {
    hour: number;
    order_count: number;
    formatted_hour: string;
  } | null; // Allow null here
}

export const Charts: React.FC<ChartsProps> = ({ dailyAnalytics, peakHour }) => {
  // Format data for charts
  const formattedData = dailyAnalytics.map((item) => ({
    date: new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    orders: item.orders_count,
    revenue: item.daily_revenue,
    avgOrder: item.avg_order_value,
  }));

  const peakHourData = peakHour
    ? [
        { name: 'Peak Hour', value: peakHour.order_count },
        { name: 'Other Hours', value: 100 - (peakHour.order_count / 24) * 100 },
      ]
    : [];

  const COLORS = ['#0088FE', '#00C49F'];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Daily Orders Chart */}
      <div className="bg-white p-4 rounded-lg shadow-md">
        <h3 className="text-lg font-semibold mb-4">Daily Orders</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={formattedData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip formatter={(value) => [value, 'Orders']} />
            <Legend />
            <Line
              type="monotone"
              dataKey="orders"
              stroke="#8884d8"
              strokeWidth={2}
              dot={{ r: 4 }}
              name="Orders"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Daily Revenue Chart */}
      <div className="bg-white p-4 rounded-lg shadow-md">
        <h3 className="text-lg font-semibold mb-4">Daily Revenue</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={formattedData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip formatter={(value) => [`₹${value}`, 'Revenue']} />
            <Legend />
            <Bar dataKey="revenue" fill="#82ca9d" name="Revenue (₹)" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Average Order Value Chart */}
      <div className="bg-white p-4 rounded-lg shadow-md">
        <h3 className="text-lg font-semibold mb-4">Average Order Value</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={formattedData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip formatter={(value) => [`₹${value}`, 'Avg Order Value']} />
            <Legend />
            <Line
              type="monotone"
              dataKey="avgOrder"
              stroke="#ff7300"
              strokeWidth={2}
              dot={{ r: 4 }}
              name="Avg Order (₹)"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Peak Hour Chart */}
      <div className="bg-white p-4 rounded-lg shadow-md">
        <h3 className="text-lg font-semibold mb-4">
          Peak Order Hour: {peakHour?.formatted_hour || 'N/A'}
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          {peakHourData.length > 0 ? (
            <PieChart>
              <Pie
                data={peakHourData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${((percent ?? 0) * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {peakHourData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => [`${value} orders`, 'Count']} />
            </PieChart>
          ) : (
            <div className="h-full flex items-center justify-center text-gray-500">
              No peak hour data available
            </div>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  );
};