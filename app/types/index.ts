export type CategoryId =
  | 'sleep'
  | 'work'
  | 'friends'
  | 'family'
  | 'partner'
  | 'productivity'
  | 'creative-hobbies'
  | 'rest';

export interface Category {
  id: CategoryId;
  name: string;
  color: string;      // Hex color for visual distinction
  bgColor: string;    // Tailwind class for backgrounds
  borderColor: string; // Tailwind class for borders
}

export interface HourData {
  category: CategoryId | null;  // null = unclassified
  note?: string;
}

export interface DayData {
  date: string;       // YYYY-MM-DD format
  hours: HourData[];  // Array of 24 items (indices 0-23)
}

export interface YearData {
  year: number;
  days: Record<string, DayData>;  // Keyed by YYYY-MM-DD (sparse storage)
}

export interface PaintState {
  selectedCategory: CategoryId | null;
  isPainting: boolean;
}

export interface NoteEditState {
  isOpen: boolean;
  date: string | null;
  hour: number | null;
  currentNote: string;
}
