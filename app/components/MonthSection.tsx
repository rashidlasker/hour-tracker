'use client';

import React, { memo } from 'react';
import DayRow from './DayRow';
import { MonthData } from '../lib/dateUtils';
import { CategoryId } from '../types';

interface MonthSectionProps {
  monthData: MonthData;
  selectedCategory: CategoryId | null;
  isPainting: boolean;
  startPainting: () => void;
  getIsPainting: () => boolean;
  setLastPainted: (date: string, hour: number) => void;
  getLastPainted: () => { date: string; hour: number } | null;
  onOpenNoteEditor: (date: string, hour: number) => void;
}

function MonthSection({
  monthData,
  selectedCategory,
  isPainting,
  startPainting,
  getIsPainting,
  setLastPainted,
  getLastPainted,
  onOpenNoteEditor,
}: MonthSectionProps) {
  return (
    <div className="mb-6">
      {/* Month header */}
      <div className="sticky top-0 bg-gray-50 z-10 py-2 px-4 rounded-t-lg border-b-2 border-gray-300">
        <h3 className="text-lg font-bold text-gray-700">{monthData.name}</h3>

        {/* Hour labels */}
        <div className="flex items-center gap-1 mt-2">
          <div className="w-16 text-xs text-gray-500 font-medium flex-shrink-0">Day</div>
          <div className="flex gap-0.5">
            {Array.from({ length: 24 }, (_, hour) => (
              <div
                key={hour}
                className="w-8 text-[10px] text-center text-gray-500 font-medium"
              >
                {hour}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Days in month */}
      <div className="bg-white p-4 rounded-b-lg shadow space-y-1">
        {monthData.dates.map(date => (
          <DayRow
            key={date}
            date={date}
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

// Memoize - include selectedCategory and isPainting
export default memo(MonthSection, (prevProps, nextProps) => {
  return (
    prevProps.monthData === nextProps.monthData &&
    prevProps.selectedCategory === nextProps.selectedCategory &&
    prevProps.isPainting === nextProps.isPainting
  );
});
