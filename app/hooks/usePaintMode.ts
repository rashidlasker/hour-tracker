'use client';

import { useState, useRef, useCallback } from 'react';
import { CategoryId } from '../types';

export function usePaintMode() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | null>(null);
  const [isPainting, setIsPainting] = useState(false);

  // Use ref for synchronous access during drag operations
  const isPaintingRef = useRef(false);
  const lastPaintedRef = useRef<{ date: string; hour: number } | null>(null);

  const startPainting = useCallback(() => {
    isPaintingRef.current = true;
    setIsPainting(true);
  }, []);

  const stopPainting = useCallback(() => {
    isPaintingRef.current = false;
    lastPaintedRef.current = null;
    setIsPainting(false);
  }, []);

  const getIsPainting = useCallback(() => {
    return isPaintingRef.current;
  }, []);

  const setLastPainted = useCallback((date: string, hour: number) => {
    lastPaintedRef.current = { date, hour };
  }, []);

  const getLastPainted = useCallback(() => {
    return lastPaintedRef.current;
  }, []);

  return {
    selectedCategory,
    setSelectedCategory,
    isPainting,
    startPainting,
    stopPainting,
    getIsPainting,
    setLastPainted,
    getLastPainted,
  };
}
