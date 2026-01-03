import { YearData } from '../types';
import { STORAGE_KEY, OLD_STORAGE_KEY, ARCHIVE_STORAGE_KEY } from './constants';

/**
 * Load year data from localStorage
 */
export function loadYearData(): YearData {
  if (typeof window === 'undefined') {
    return createEmptyYearData();
  }

  try {
    // Archive old data if it exists
    archiveOldData();

    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      return createEmptyYearData();
    }

    const data = JSON.parse(stored) as YearData;

    // Validate structure
    if (!data.year || !data.days || typeof data.days !== 'object') {
      console.warn('Invalid data structure in localStorage, creating fresh data');
      return createEmptyYearData();
    }

    return data;
  } catch (error) {
    console.error('Error loading data from localStorage:', error);
    return createEmptyYearData();
  }
}

/**
 * Save year data to localStorage
 */
export function saveYearData(data: YearData): void {
  if (typeof window === 'undefined') {
    return;
  }

  try {
    const serialized = JSON.stringify(data);
    localStorage.setItem(STORAGE_KEY, serialized);
  } catch (error) {
    console.error('Error saving data to localStorage:', error);

    // Check if quota exceeded
    if (error instanceof DOMException && error.name === 'QuotaExceededError') {
      alert('Storage quota exceeded. Please export your data and clear some entries.');
    }
  }
}

/**
 * Create empty year data structure
 */
function createEmptyYearData(): YearData {
  return {
    year: 2026,
    days: {},
  };
}

/**
 * Archive old tracker data if it exists
 */
function archiveOldData(): void {
  if (typeof window === 'undefined') {
    return;
  }

  try {
    const oldData = localStorage.getItem(OLD_STORAGE_KEY);
    if (oldData) {
      // Move to archive
      localStorage.setItem(ARCHIVE_STORAGE_KEY, oldData);
      localStorage.removeItem(OLD_STORAGE_KEY);
      console.log('Old tracker data archived successfully');
    }
  } catch (error) {
    console.error('Error archiving old data:', error);
  }
}

/**
 * Export year data as JSON string
 */
export function exportYearData(data: YearData): string {
  return JSON.stringify(data, null, 2);
}

/**
 * Import year data from JSON string
 */
export function importYearData(jsonString: string): YearData {
  try {
    const data = JSON.parse(jsonString) as YearData;

    // Validate structure
    if (!data.year || !data.days || typeof data.days !== 'object') {
      throw new Error('Invalid data structure');
    }

    return data;
  } catch (error) {
    console.error('Error importing data:', error);
    throw new Error('Failed to import data. Please check the file format.');
  }
}

/**
 * Clear all data
 */
export function clearAllData(): void {
  if (typeof window === 'undefined') {
    return;
  }

  localStorage.removeItem(STORAGE_KEY);
}
