'use client';

import React, { memo } from 'react';
import HourCell from './HourCell';
import { useYearData } from '../contexts/YearDataContext';
import { formatDateShort } from '../lib/dateUtils';
import { CategoryId } from '../types';

interface DayRowProps {
  date: string;
  selectedCategory: CategoryId | null;
  isPainting: boolean;
  startPainting: () => void;
  getIsPainting: () => boolean;
  setLastPainted: (date: string, hour: number) => void;
  getLastPainted: () => { date: string; hour: number } | null;
  onOpenNoteEditor: (date: string, hour: number) => void;
}

function DayRow({
  date,
  selectedCategory,
  isPainting,
  startPainting,
  getIsPainting,
  setLastPainted,
  getLastPainted,
  onOpenNoteEditor,
}: DayRowProps) {
  const { getHourData } = useYearData();

  return (
    <div className="flex items-center gap-1">
      {/* Date label */}
      <div className="w-16 text-xs text-gray-600 font-medium flex-shrink-0">
        {formatDateShort(date)}
      </div>

      {/* 24 hour cells */}
      <div className="flex gap-0.5">
        {Array.from({ length: 24 }, (_, hour) => {
          const hourData = getHourData(date, hour);

          return (
            <HourCell
              key={`${date}-${hour}`}
              date={date}
              hour={hour}
              hourData={hourData}
              selectedCategory={selectedCategory}
              isPainting={isPainting}
              startPainting={startPainting}
              getIsPainting={getIsPainting}
              setLastPainted={setLastPainted}
              getLastPainted={getLastPainted}
              onOpenNoteEditor={onOpenNoteEditor}
            />
          );
        })}
      </div>
    </div>
  );
}

// Memoize - include selectedCategory and isPainting
export default memo(DayRow, (prevProps, nextProps) => {
  return (
    prevProps.date === nextProps.date &&
    prevProps.selectedCategory === nextProps.selectedCategory &&
    prevProps.isPainting === nextProps.isPainting
  );
});
