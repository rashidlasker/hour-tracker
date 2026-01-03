'use client';

import React, { useEffect, useMemo } from 'react';
import MonthSection from './MonthSection';
import { generateYear2026, groupByMonth } from '../lib/dateUtils';
import { CategoryId } from '../types';

interface YearGridProps {
  selectedCategory: CategoryId | null;
  isPainting: boolean;
  startPainting: () => void;
  stopPainting: () => void;
  getIsPainting: () => boolean;
  setLastPainted: (date: string, hour: number) => void;
  getLastPainted: () => { date: string; hour: number } | null;
  onOpenNoteEditor: (date: string, hour: number) => void;
}

export default function YearGrid({
  selectedCategory,
  isPainting,
  startPainting,
  stopPainting,
  getIsPainting,
  setLastPainted,
  getLastPainted,
  onOpenNoteEditor,
}: YearGridProps) {
  // Generate all dates and group by month (memoized)
  const monthsData = useMemo(() => {
    const allDates = generateYear2026();
    return groupByMonth(allDates);
  }, []);

  // Stop painting when mouse is released globally
  useEffect(() => {
    const handleMouseUp = () => {
      stopPainting();
    };

    window.addEventListener('mouseup', handleMouseUp);
    return () => window.removeEventListener('mouseup', handleMouseUp);
  }, [stopPainting]);

  return (
    <div className="max-w-full overflow-x-auto">
      <div className="min-w-[900px]">
        {monthsData.map(monthData => (
          <MonthSection
            key={monthData.name}
            monthData={monthData}
            selectedCategory={selectedCategory}
            isPainting={isPainting}
            startPainting={startPainting}
            getIsPainting={getIsPainting}
            setLastPainted={setLastPainted}
            getLastPainted={getLastPainted}
            onOpenNoteEditor={onOpenNoteEditor}
          />
        ))}
      </div>
    </div>
  );
}
