'use client';

import React, { useState, useEffect } from 'react';
import { useYearData } from '../contexts/YearDataContext';
import { formatDateLong } from '../lib/dateUtils';

interface NoteEditorProps {
  isOpen: boolean;
  date: string | null;
  hour: number | null;
  onClose: () => void;
}

export default function NoteEditor({ isOpen, date, hour, onClose }: NoteEditorProps) {
  const { getHourData, updateNote } = useYearData();
  const [noteText, setNoteText] = useState('');

  // Load existing note when dialog opens
  useEffect(() => {
    if (isOpen && date !== null && hour !== null) {
      const hourData = getHourData(date, hour);
      setNoteText(hourData.note || '');
    }
  }, [isOpen, date, hour, getHourData]);

  if (!isOpen || date === null || hour === null) {
    return null;
  }

  const handleSave = () => {
    updateNote(date, hour, noteText);
    onClose();
  };

  const handleCancel = () => {
    setNoteText('');
    onClose();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      handleCancel();
    } else if (e.key === 'Enter' && e.ctrlKey) {
      handleSave();
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" onClick={onClose}>
      <div
        className="bg-white rounded-lg shadow-xl p-6 max-w-md w-full mx-4"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="text-lg font-semibold mb-2">
          Edit Note
        </h3>
        <p className="text-sm text-gray-600 mb-4">
          {formatDateLong(date)} - {hour}:00
        </p>

        <textarea
          value={noteText}
          onChange={(e) => setNoteText(e.target.value)}
          onKeyDown={handleKeyDown}
          className="w-full h-32 p-3 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Add a note for this hour..."
          autoFocus
        />

        <div className="flex justify-end gap-2 mt-4">
          <button
            onClick={handleCancel}
            className="px-4 py-2 text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 text-white bg-blue-500 rounded-lg hover:bg-blue-600 transition-colors"
          >
            Save
          </button>
        </div>

        <p className="text-xs text-gray-500 mt-2">
          Press Ctrl+Enter to save, Esc to cancel
        </p>
      </div>
    </div>
  );
}
