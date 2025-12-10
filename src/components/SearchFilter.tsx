'use client';

import { useState } from 'react';
import { Category, Rarity, Action } from '@/data/items';

interface SearchFilterProps {
  onSearchChange: (search: string) => void;
  onCategoryChange: (categories: Category[]) => void;
  onRarityChange: (rarities: Rarity[]) => void;
  onActionChange: (actions: Action[]) => void;
  categories: Category[];
  rarities: Rarity[];
  actions: Action[];
  selectedCategories: Category[];
  selectedRarities: Rarity[];
  selectedActions: Action[];
}

export default function SearchFilter({
  onSearchChange,
  onCategoryChange,
  onRarityChange,
  onActionChange,
  categories,
  rarities,
  actions,
  selectedCategories,
  selectedRarities,
  selectedActions,
}: SearchFilterProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleCategory = (category: Category) => {
    if (selectedCategories.includes(category)) {
      onCategoryChange(selectedCategories.filter((c) => c !== category));
    } else {
      onCategoryChange([...selectedCategories, category]);
    }
  };

  const toggleRarity = (rarity: Rarity) => {
    if (selectedRarities.includes(rarity)) {
      onRarityChange(selectedRarities.filter((r) => r !== rarity));
    } else {
      onRarityChange([...selectedRarities, rarity]);
    }
  };

  const toggleAction = (action: Action) => {
    if (selectedActions.includes(action)) {
      onActionChange(selectedActions.filter((a) => a !== action));
    } else {
      onActionChange([...selectedActions, action]);
    }
  };

  const clearFilters = () => {
    onCategoryChange([]);
    onRarityChange([]);
    onActionChange([]);
  };

  const hasActiveFilters = selectedCategories.length > 0 || selectedRarities.length > 0 || selectedActions.length > 0;

  return (
    <div className="bg-[#18181b] border border-[#3f3f46] rounded-xl p-4 mb-6">
      {/* Search Input */}
      <div className="flex items-center gap-3 mb-4">
        <div className="relative flex-1">
          <input
            type="text"
            placeholder="Search items..."
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full search-input rounded-lg px-4 py-3 pl-10 text-white placeholder-[#71717a]"
          />
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#71717a]"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className={`px-4 py-3 rounded-lg border transition-colors ${
            isExpanded || hasActiveFilters
              ? 'bg-orange-500/20 border-orange-500/30 text-orange-400'
              : 'bg-[#27272a] border-[#3f3f46] text-[#a1a1aa] hover:text-white'
          }`}
        >
          <span className="flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
            </svg>
            <span className="hidden sm:inline">Filters</span>
            {hasActiveFilters && (
              <span className="bg-orange-500 text-white text-xs px-1.5 py-0.5 rounded-full">
                {selectedCategories.length + selectedRarities.length + selectedActions.length}
              </span>
            )}
          </span>
        </button>
      </div>

      {/* Expanded Filters */}
      {isExpanded && (
        <div className="space-y-4 pt-4 border-t border-[#3f3f46] animate-fade-in">
          {/* Action Filter */}
          <div>
            <div className="text-sm font-medium text-[#a1a1aa] mb-2">Recommended Action</div>
            <div className="flex flex-wrap gap-2">
              {actions.map((action) => (
                <button
                  key={action}
                  onClick={() => toggleAction(action)}
                  className={`filter-chip px-3 py-1.5 rounded-full text-sm ${
                    selectedActions.includes(action) ? 'active' : ''
                  }`}
                >
                  {action === 'Keep' && '✓ '}
                  {action === 'Recycle' && '♻️ '}
                  {action === 'Sell' && '💰 '}
                  {action}
                </button>
              ))}
            </div>
          </div>

          {/* Rarity Filter */}
          <div>
            <div className="text-sm font-medium text-[#a1a1aa] mb-2">Rarity</div>
            <div className="flex flex-wrap gap-2">
              {rarities.map((rarity) => (
                <button
                  key={rarity}
                  onClick={() => toggleRarity(rarity)}
                  className={`px-3 py-1.5 rounded-full text-sm border transition-all ${
                    selectedRarities.includes(rarity)
                      ? `rarity-${rarity.toLowerCase()} border-transparent`
                      : 'bg-[#27272a] border-[#3f3f46] text-[#a1a1aa] hover:border-[#52525b]'
                  }`}
                >
                  {rarity}
                </button>
              ))}
            </div>
          </div>

          {/* Category Filter */}
          <div>
            <div className="text-sm font-medium text-[#a1a1aa] mb-2">Category</div>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => toggleCategory(category)}
                  className={`filter-chip px-3 py-1.5 rounded-full text-sm ${
                    selectedCategories.includes(category) ? 'active' : ''
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Clear Filters */}
          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="text-sm text-orange-400 hover:text-orange-300 transition-colors"
            >
              Clear all filters
            </button>
          )}
        </div>
      )}
    </div>
  );
}
