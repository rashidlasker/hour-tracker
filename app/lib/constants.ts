import { Category } from '../types';

export const CATEGORIES: Category[] = [
  {
    id: 'sleep',
    name: 'Sleep',
    color: '#6366f1',
    bgColor: 'bg-indigo-500',
    borderColor: 'border-indigo-600',
  },
  {
    id: 'work',
    name: 'Work',
    color: '#ef4444',
    bgColor: 'bg-red-500',
    borderColor: 'border-red-600',
  },
  {
    id: 'friends',
    name: 'Friends',
    color: '#f59e0b',
    bgColor: 'bg-amber-500',
    borderColor: 'border-amber-600',
  },
  {
    id: 'family',
    name: 'Family',
    color: '#10b981',
    bgColor: 'bg-emerald-500',
    borderColor: 'border-emerald-600',
  },
  {
    id: 'partner',
    name: 'Partner',
    color: '#ec4899',
    bgColor: 'bg-pink-500',
    borderColor: 'border-pink-600',
  },
  {
    id: 'productivity',
    name: 'Productivity',
    color: '#3b82f6',
    bgColor: 'bg-blue-500',
    borderColor: 'border-blue-600',
  },
  {
    id: 'creative-hobbies',
    name: 'Creative Hobbies',
    color: '#8b5cf6',
    bgColor: 'bg-violet-500',
    borderColor: 'border-violet-600',
  },
  {
    id: 'rest',
    name: 'Rest',
    color: '#14b8a6',
    bgColor: 'bg-teal-500',
    borderColor: 'border-teal-600',
  },
];

export const STORAGE_KEY = 'hourly-tracker-2026';
export const OLD_STORAGE_KEY = 'tracker-entries';
export const ARCHIVE_STORAGE_KEY = 'tracker-entries-archive';
