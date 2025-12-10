'use client';

import { useState, useMemo } from 'react';
import { items, Category, Rarity, Action, getAllCategories } from '@/data/items';
import ItemCard from '@/components/ItemCard';
import ItemModal from '@/components/ItemModal';
import SearchFilter from '@/components/SearchFilter';
import type { Item } from '@/data/items';

const allRarities: Rarity[] = ['Common', 'Uncommon', 'Rare', 'Epic', 'Legendary'];
const allActions: Action[] = ['Keep', 'Recycle', 'Sell'];

export default function ItemsPage() {
  const [search, setSearch] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<Category[]>([]);
  const [selectedRarities, setSelectedRarities] = useState<Rarity[]>([]);
  const [selectedActions, setSelectedActions] = useState<Action[]>([]);
  const [selectedItem, setSelectedItem] = useState<Item | null>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'compact'>('grid');

  const categories = useMemo(() => getAllCategories(), []);

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      // Search filter
      if (search && !item.name.toLowerCase().includes(search.toLowerCase()) &&
          !item.description.toLowerCase().includes(search.toLowerCase())) {
        return false;
      }

      // Category filter
      if (selectedCategories.length > 0 && !selectedCategories.includes(item.category)) {
        return false;
      }

      // Rarity filter
      if (selectedRarities.length > 0 && !selectedRarities.includes(item.rarity)) {
        return false;
      }

      // Action filter
      if (selectedActions.length > 0 && !selectedActions.includes(item.recommendedAction)) {
        return false;
      }

      return true;
    });
  }, [search, selectedCategories, selectedRarities, selectedActions]);

  // Group items by category for better organization
  const groupedItems = useMemo(() => {
    const groups: Record<string, Item[]> = {};
    filteredItems.forEach((item) => {
      if (!groups[item.category]) {
        groups[item.category] = [];
      }
      groups[item.category].push(item);
    });
    return groups;
  }, [filteredItems]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-2">Items Database</h1>
        <p className="text-[#a1a1aa]">
          Browse all {items.length} items in Arc Raiders. Filter by category, rarity, or recommended action.
        </p>
      </div>

      {/* Search and Filters */}
      <SearchFilter
        onSearchChange={setSearch}
        onCategoryChange={setSelectedCategories}
        onRarityChange={setSelectedRarities}
        onActionChange={setSelectedActions}
        categories={categories}
        rarities={allRarities}
        actions={allActions}
        selectedCategories={selectedCategories}
        selectedRarities={selectedRarities}
        selectedActions={selectedActions}
      />

      {/* View Toggle & Results Count */}
      <div className="flex items-center justify-between mb-6">
        <div className="text-[#71717a]">
          Showing <span className="text-white font-medium">{filteredItems.length}</span> items
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setViewMode('grid')}
            className={`p-2 rounded-lg transition-colors ${
              viewMode === 'grid' ? 'bg-orange-500/20 text-orange-400' : 'text-[#71717a] hover:text-white'
            }`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
            </svg>
          </button>
          <button
            onClick={() => setViewMode('compact')}
            className={`p-2 rounded-lg transition-colors ${
              viewMode === 'compact' ? 'bg-orange-500/20 text-orange-400' : 'text-[#71717a] hover:text-white'
            }`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Items Grid/List */}
      {viewMode === 'grid' ? (
        <div className="space-y-8">
          {Object.entries(groupedItems).map(([category, categoryItems]) => (
            <div key={category}>
              <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-orange-500"></span>
                {category}
                <span className="text-sm font-normal text-[#71717a]">({categoryItems.length})</span>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {categoryItems.map((item) => (
                  <ItemCard
                    key={item.id}
                    item={item}
                    onClick={() => setSelectedItem(item)}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-2">
          {filteredItems.map((item) => (
            <ItemCard
              key={item.id}
              item={item}
              onClick={() => setSelectedItem(item)}
              compact
            />
          ))}
        </div>
      )}

      {/* Empty State */}
      {filteredItems.length === 0 && (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-xl font-semibold text-white mb-2">No items found</h3>
          <p className="text-[#71717a]">Try adjusting your search or filters</p>
        </div>
      )}

      {/* Item Modal */}
      {selectedItem && (
        <ItemModal item={selectedItem} onClose={() => setSelectedItem(null)} />
      )}
    </div>
  );
}
