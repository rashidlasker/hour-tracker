'use client';

import { useState, useCallback } from 'react';
import { YearDataProvider } from './contexts/YearDataContext';
import CategorySelector from './components/CategorySelector';
import YearGrid from './components/YearGrid';
import NoteEditor from './components/NoteEditor';
import Legend from './components/Legend';
import { usePaintMode } from './hooks/usePaintMode';

function HourlyTrackerContent() {
  const {
    selectedCategory,
    setSelectedCategory,
    isPainting,
    startPainting,
    stopPainting,
    getIsPainting,
    setLastPainted,
    getLastPainted,
  } = usePaintMode();

  // Note editor state
  const [noteEditor, setNoteEditor] = useState<{
    isOpen: boolean;
    date: string | null;
    hour: number | null;
  }>({
    isOpen: false,
    date: null,
    hour: null,
  });

  const handleOpenNoteEditor = useCallback((date: string, hour: number) => {
    setNoteEditor({
      isOpen: true,
      date,
      hour,
    });
  }, []);

  const closeNoteEditor = useCallback(() => {
    setNoteEditor({
      isOpen: false,
      date: null,
      hour: null,
    });
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-[1400px] mx-auto p-6">
        {/* Header */}
        <header className="mb-6">
          <h1 className="text-4xl font-bold mb-2">2026 Hourly Time Classifier</h1>
          <p className="text-gray-600">
            Classify every hour of 2026 into categories and track your time usage patterns
          </p>
        </header>

        {/* Category Selector */}
        <CategorySelector
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />

        {/* Main content: Grid and Legend */}
        <div className="grid lg:grid-cols-[1fr_300px] gap-6">
          {/* Year Grid */}
          <div>
            <YearGrid
              selectedCategory={selectedCategory}
              isPainting={isPainting}
              startPainting={startPainting}
              stopPainting={stopPainting}
              getIsPainting={getIsPainting}
              setLastPainted={setLastPainted}
              getLastPainted={getLastPainted}
              onOpenNoteEditor={handleOpenNoteEditor}
            />
          </div>

          {/* Legend and Stats */}
          <div className="lg:sticky lg:top-6 lg:self-start">
            <Legend />
          </div>
        </div>

        {/* Note Editor Modal */}
        <NoteEditor
          isOpen={noteEditor.isOpen}
          date={noteEditor.date}
          hour={noteEditor.hour}
          onClose={closeNoteEditor}
        />
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <YearDataProvider>
      <HourlyTrackerContent />
    </YearDataProvider>
  );
}
