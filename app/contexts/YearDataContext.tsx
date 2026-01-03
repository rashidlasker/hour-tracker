'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { YearData, DayData, HourData, CategoryId } from '../types';
import { loadYearData, saveYearData, exportYearData as exportData, importYearData as importData, clearAllData } from '../lib/storageUtils';

interface YearDataContextType {
  yearData: YearData;
  updateHour: (date: string, hour: number, category: CategoryId | null) => void;
  updateNote: (date: string, hour: number, note: string) => void;
  clearHour: (date: string, hour: number) => void;
  clearDay: (date: string) => void;
  clearAll: () => void;
  exportData: () => string;
  importData: (jsonString: string) => void;
  getHourData: (date: string, hour: number) => HourData;
}

const YearDataContext = createContext<YearDataContextType | null>(null);

export function YearDataProvider({ children }: { children: React.ReactNode }) {
  const [yearData, setYearData] = useState<YearData>(() => loadYearData());

  // Save to localStorage whenever data changes
  useEffect(() => {
    saveYearData(yearData);
  }, [yearData]);

  /**
   * Get or create day data for a specific date
   */
  const getOrCreateDay = useCallback((date: string): DayData => {
    if (yearData.days[date]) {
      return yearData.days[date];
    }

    // Create new day with 24 empty hours
    return {
      date,
      hours: Array(24).fill(null).map(() => ({ category: null })),
    };
  }, [yearData.days]);

  /**
   * Get hour data for a specific date and hour
   */
  const getHourData = useCallback((date: string, hour: number): HourData => {
    const day = yearData.days[date];
    if (!day || !day.hours[hour]) {
      return { category: null };
    }
    return day.hours[hour];
  }, [yearData.days]);

  /**
   * Update category for a specific hour
   */
  const updateHour = useCallback((date: string, hour: number, category: CategoryId | null) => {
    setYearData(prev => {
      // Get or create day using current state, not stale closure
      const existingDay = prev.days[date];
      const day = existingDay || {
        date,
        hours: Array(24).fill(null).map(() => ({ category: null })),
      };

      const newHours = [...day.hours];

      // Update the hour
      newHours[hour] = {
        ...newHours[hour],
        category,
      };

      return {
        ...prev,
        days: {
          ...prev.days,
          [date]: {
            ...day,
            hours: newHours,
          },
        },
      };
    });
  }, []);

  /**
   * Update note for a specific hour
   */
  const updateNote = useCallback((date: string, hour: number, note: string) => {
    setYearData(prev => {
      // Get or create day using current state, not stale closure
      const existingDay = prev.days[date];
      const day = existingDay || {
        date,
        hours: Array(24).fill(null).map(() => ({ category: null })),
      };

      const newHours = [...day.hours];

      // Update the note
      newHours[hour] = {
        ...newHours[hour],
        note: note.trim() || undefined,
      };

      return {
        ...prev,
        days: {
          ...prev.days,
          [date]: {
            ...day,
            hours: newHours,
          },
        },
      };
    });
  }, []);

  /**
   * Clear a specific hour (remove category and note)
   */
  const clearHour = useCallback((date: string, hour: number) => {
    setYearData(prev => {
      const day = prev.days[date];
      if (!day) return prev;

      const newHours = [...day.hours];
      newHours[hour] = { category: null };

      return {
        ...prev,
        days: {
          ...prev.days,
          [date]: {
            ...day,
            hours: newHours,
          },
        },
      };
    });
  }, []);

  /**
   * Clear all hours in a day
   */
  const clearDay = useCallback((date: string) => {
    setYearData(prev => {
      const newDays = { ...prev.days };
      delete newDays[date];

      return {
        ...prev,
        days: newDays,
      };
    });
  }, []);

  /**
   * Clear all data
   */
  const clearAll = useCallback(() => {
    if (confirm('Are you sure you want to clear all data? This cannot be undone.')) {
      setYearData({
        year: 2026,
        days: {},
      });
      clearAllData();
    }
  }, []);

  /**
   * Export data as JSON string
   */
  const handleExportData = useCallback(() => {
    return exportData(yearData);
  }, [yearData]);

  /**
   * Import data from JSON string
   */
  const handleImportData = useCallback((jsonString: string) => {
    try {
      const data = importData(jsonString);
      setYearData(data);
    } catch (error) {
      alert('Failed to import data. Please check the file format.');
      console.error(error);
    }
  }, []);

  const value: YearDataContextType = {
    yearData,
    updateHour,
    updateNote,
    clearHour,
    clearDay,
    clearAll,
    exportData: handleExportData,
    importData: handleImportData,
    getHourData,
  };

  return (
    <YearDataContext.Provider value={value}>
      {children}
    </YearDataContext.Provider>
  );
}

/**
 * Hook to access year data context
 */
export function useYearData() {
  const context = useContext(YearDataContext);
  if (!context) {
    throw new Error('useYearData must be used within YearDataProvider');
  }
  return context;
}
