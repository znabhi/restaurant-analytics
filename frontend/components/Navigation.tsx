import React from 'react';
import Link from 'next/link';
import { Home, BarChart3, Trophy } from 'lucide-react';

export const Navigation = () => {
  const navItems = [
    { href: '/', label: 'Dashboard', icon: Home },
    { href: '/top-restaurants', label: 'Top Restaurants', icon: Trophy },
  ];

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <BarChart3 className="h-8 w-8 text-blue-600 mr-3" />
            <span className="text-xl font-bold text-gray-900">
              Restaurant Analytics
            </span>
          </div>
          
          <div className="flex space-x-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center px-4 py-2 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors duration-200"
              >
                <item.icon className="h-5 w-5 mr-2" />
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};