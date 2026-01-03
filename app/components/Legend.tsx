'use client';

import React, { useMemo } from 'react';
import { useYearData } from '../contexts/YearDataContext';
import { CATEGORIES } from '../lib/constants';
import { CategoryId } from '../types';

export default function Legend() {
  const { yearData, exportData, clearAll } = useYearData();

  // Calculate stats for each category
  const stats = useMemo(() => {
    const categoryCounts: Record<CategoryId, number> = {
      sleep: 0,
      work: 0,
      friends: 0,
      family: 0,
      partner: 0,
      productivity: 0,
      'creative-hobbies': 0,
      rest: 0,
    };

    let totalHours = 0;

    Object.values(yearData.days).forEach(day => {
      day.hours.forEach(hour => {
        if (hour.category) {
          categoryCounts[hour.category]++;
          totalHours++;
        }
      });
    });

    return { categoryCounts, totalHours };
  }, [yearData]);

  const handleExport = () => {
    const data = exportData();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `hourly-tracker-2026-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow">
      <h2 className="text-lg font-semibold mb-3">Statistics</h2>

      {/* Category breakdown */}
      <div className="space-y-2 mb-4">
        {CATEGORIES.map(category => {
          const count = stats.categoryCounts[category.id];
          const percentage = stats.totalHours > 0
            ? ((count / stats.totalHours) * 100).toFixed(1)
            : '0.0';

          return (
            <div key={category.id} className="flex items-center gap-2">
              <div className={`w-4 h-4 rounded ${category.bgColor}`} />
              <span className="text-sm flex-1">{category.name}</span>
              <span className="text-sm font-medium text-gray-700">
                {count}h ({percentage}%)
              </span>
            </div>
          );
        })}
      </div>

      <div className="border-t pt-3 mb-4">
        <div className="flex justify-between text-sm font-semibold">
          <span>Total Tracked</span>
          <span>{stats.totalHours} hours</span>
        </div>
        <div className="flex justify-between text-xs text-gray-600 mt-1">
          <span>Total Possible</span>
          <span>8,760 hours (365 days)</span>
        </div>
      </div>

      {/* Actions */}
      <div className="space-y-2">
        <button
          onClick={handleExport}
          className="w-full px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm"
        >
          Export Data
        </button>
        <button
          onClick={clearAll}
          className="w-full px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors text-sm"
        >
          Clear All Data
        </button>
      </div>
    </div>
  );
}
