'use client';

import React, { memo } from 'react';
import { CategoryId, HourData } from '../types';
import { CATEGORIES } from '../lib/constants';
import { useYearData } from '../contexts/YearDataContext';

interface HourCellProps {
  date: string;
  hour: number;
  hourData: HourData;
  selectedCategory: CategoryId | null;
  isPainting: boolean;
  startPainting: () => void;
  getIsPainting: () => boolean;
  setLastPainted: (date: string, hour: number) => void;
  getLastPainted: () => { date: string; hour: number } | null;
  onOpenNoteEditor: (date: string, hour: number) => void;
}

function HourCell({
  date,
  hour,
  hourData,
  selectedCategory,
  isPainting,
  startPainting,
  getIsPainting,
  setLastPainted,
  getLastPainted,
  onOpenNoteEditor,
}: HourCellProps) {
  const { updateHour, clearHour } = useYearData();

  const category = hourData.category
    ? CATEGORIES.find(c => c.id === hourData.category)
    : null;

  const hasNote = !!hourData.note;

  // Fill hours between last painted and current (same day only)
  const fillBetween = (lastDate: string, lastHour: number, currentDate: string, currentHour: number) => {
    if (lastDate !== currentDate || !selectedCategory) return;

    const minHour = Math.min(lastHour, currentHour);
    const maxHour = Math.max(lastHour, currentHour);

    for (let h = minHour; h <= maxHour; h++) {
      updateHour(currentDate, h, selectedCategory);
    }
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    // Left click only
    if (e.button !== 0) return;

    if (selectedCategory) {
      startPainting();
      updateHour(date, hour, selectedCategory);
      setLastPainted(date, hour);
    }
  };

  const handleMouseEnter = () => {
    // Use ref-based check for synchronous access
    if (getIsPainting() && selectedCategory) {
      const last = getLastPainted();

      if (last) {
        // Fill any gaps (interpolation for same day)
        fillBetween(last.date, last.hour, date, hour);
      } else {
        updateHour(date, hour, selectedCategory);
      }

      setLastPainted(date, hour);
    }
  };

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    clearHour(date, hour);
  };

  const handleClick = () => {
    // Only open note editor if not in paint mode
    if (!selectedCategory) {
      onOpenNoteEditor(date, hour);
    }
  };

  return (
    <div
      className={`
        w-8 h-8 border border-gray-200 cursor-pointer transition-colors select-none
        ${category ? category.bgColor : 'bg-gray-100'}
        hover:opacity-80
        relative group
      `}
      onMouseDown={handleMouseDown}
      onMouseEnter={handleMouseEnter}
      onContextMenu={handleContextMenu}
      onClick={handleClick}
      title={hourData.note || `${date} - ${hour}:00`}
    >
      {/* Note indicator */}
      {hasNote && (
        <div className="absolute top-0.5 right-0.5 w-1.5 h-1.5 bg-white rounded-full shadow-sm pointer-events-none" />
      )}

      {/* Tooltip on hover */}
      {hasNote && (
        <div className="
          absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2
          bg-gray-900 text-white text-xs rounded px-2 py-1
          whitespace-nowrap opacity-0 group-hover:opacity-100
          pointer-events-none transition-opacity z-10
          max-w-xs
        ">
          {hourData.note}
        </div>
      )}
    </div>
  );
}

// Memoize - now including selectedCategory and isPainting
export default memo(HourCell, (prevProps, nextProps) => {
  return (
    prevProps.date === nextProps.date &&
    prevProps.hour === nextProps.hour &&
    prevProps.hourData.category === nextProps.hourData.category &&
    prevProps.hourData.note === nextProps.hourData.note &&
    prevProps.selectedCategory === nextProps.selectedCategory &&
    prevProps.isPainting === nextProps.isPainting
  );
});
