'use client';

import { CategoryId } from '../types';
import { CATEGORIES } from '../lib/constants';

interface CategorySelectorProps {
  selectedCategory: CategoryId | null;
  onSelectCategory: (category: CategoryId | null) => void;
}

export default function CategorySelector({ selectedCategory, onSelectCategory }: CategorySelectorProps) {
  const handleCategoryClick = (categoryId: CategoryId) => {
    // Toggle: if already selected, deselect it
    if (selectedCategory === categoryId) {
      onSelectCategory(null);
    } else {
      onSelectCategory(categoryId);
    }
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow mb-4">
      <h2 className="text-lg font-semibold mb-3">Select Category to Paint</h2>
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map(category => {
          const isSelected = selectedCategory === category.id;

          return (
            <button
              key={category.id}
              onClick={() => handleCategoryClick(category.id)}
              className={`
                px-4 py-2 rounded-lg font-medium transition-all
                ${category.bgColor} text-white
                ${isSelected ? `ring-4 ring-offset-2 ${category.borderColor} scale-105` : 'hover:scale-105'}
              `}
              title={isSelected ? 'Click to deselect' : `Click to paint with ${category.name}`}
            >
              {category.name}
            </button>
          );
        })}

        {selectedCategory && (
          <button
            onClick={() => onSelectCategory(null)}
            className="px-4 py-2 rounded-lg font-medium bg-gray-300 text-gray-700 hover:bg-gray-400 transition-all"
            title="Clear selection"
          >
            Clear Selection
          </button>
        )}
      </div>

      {selectedCategory && (
        <p className="mt-3 text-sm text-gray-600">
          Click or drag cells to paint with <span className="font-semibold">
            {CATEGORIES.find(c => c.id === selectedCategory)?.name}
          </span>. Right-click a cell to clear it.
        </p>
      )}
    </div>
  );
}
