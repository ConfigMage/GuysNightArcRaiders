'use client';

import { useState, useMemo } from 'react';
import { items, getItemById, Item } from '@/data/items';
import { RarityBadge } from '@/components/ItemCard';

interface RecycleChainNode {
  item: Item;
  quantity: number;
  children: RecycleChainNode[];
}

function buildRecycleTree(item: Item, quantity: number = 1): RecycleChainNode {
  const children: RecycleChainNode[] = [];

  if (item.recyclesInto) {
    for (const output of item.recyclesInto) {
      const childItem = getItemById(output.itemId);
      if (childItem) {
        children.push(buildRecycleTree(childItem, output.quantity * quantity));
      }
    }
  }

  return { item, quantity, children };
}

function RecycleTreeView({ node, depth = 0 }: { node: RecycleChainNode; depth?: number }) {
  const isRoot = depth === 0;

  return (
    <div className={`${depth > 0 ? 'ml-6 border-l-2 border-[#3f3f46] pl-4' : ''}`}>
      <div className={`flex items-center gap-3 py-2 ${isRoot ? 'text-lg' : 'text-sm'}`}>
        {depth > 0 && (
          <span className="text-cyan-400 font-mono">→</span>
        )}
        <span className={`font-mono ${isRoot ? 'text-white' : 'text-cyan-400'}`}>
          {node.quantity}x
        </span>
        <span className={isRoot ? 'font-semibold text-white' : 'text-[#e5e5e5]'}>
          {node.item.name}
        </span>
        <RarityBadge rarity={node.item.rarity} />
      </div>
      {node.children.map((child, idx) => (
        <RecycleTreeView key={idx} node={child} depth={depth + 1} />
      ))}
    </div>
  );
}

function RecycleCard({ item }: { item: Item }) {
  const [showTree, setShowTree] = useState(false);
  const tree = useMemo(() => buildRecycleTree(item), [item]);

  // Calculate total base materials
  const getBaseMaterials = (node: RecycleChainNode): Record<string, number> => {
    if (node.children.length === 0) {
      return { [node.item.name]: node.quantity };
    }

    const result: Record<string, number> = {};
    for (const child of node.children) {
      const childMaterials = getBaseMaterials(child);
      for (const [name, qty] of Object.entries(childMaterials)) {
        result[name] = (result[name] || 0) + qty;
      }
    }
    return result;
  };

  const baseMaterials = getBaseMaterials(tree);

  return (
    <div className="bg-[#18181b] border border-[#3f3f46] rounded-xl overflow-hidden card-hover">
      <div className="p-4">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div>
            <h3 className="font-semibold text-white">{item.name}</h3>
            <p className="text-sm text-[#71717a]">{item.category}</p>
          </div>
          <RarityBadge rarity={item.rarity} />
        </div>

        {/* Direct Recycle Output */}
        <div className="mb-3">
          <div className="text-xs text-[#71717a] mb-2">Recycles into:</div>
          <div className="flex flex-wrap gap-2">
            {item.recyclesInto?.map((output, idx) => {
              const outputItem = getItemById(output.itemId);
              return (
                <div
                  key={idx}
                  className="bg-[#27272a] px-3 py-1.5 rounded-lg flex items-center gap-2"
                >
                  <span className="text-cyan-400 font-mono">{output.quantity}x</span>
                  <span className="text-white">{outputItem?.name}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Base Materials Summary */}
        {Object.keys(baseMaterials).length > 1 && (
          <div className="mb-3 pt-3 border-t border-[#3f3f46]">
            <div className="text-xs text-[#71717a] mb-2">Final base materials:</div>
            <div className="flex flex-wrap gap-2">
              {Object.entries(baseMaterials).map(([name, qty]) => (
                <div
                  key={name}
                  className="bg-green-500/10 border border-green-500/30 px-2 py-1 rounded text-xs"
                >
                  <span className="text-green-400 font-mono">{qty}x</span>
                  <span className="text-green-300 ml-1">{name}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Sell Value Comparison */}
        <div className="flex items-center justify-between text-sm pt-3 border-t border-[#3f3f46]">
          <div className="text-[#71717a]">
            Sell Price: <span className="text-yellow-400 font-mono">{item.sellPrice} CR</span>
          </div>
          <button
            onClick={() => setShowTree(!showTree)}
            className="text-cyan-400 hover:text-cyan-300 text-xs flex items-center gap-1"
          >
            {showTree ? 'Hide' : 'Show'} full breakdown
            <svg
              className={`w-4 h-4 transition-transform ${showTree ? 'rotate-180' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>
      </div>

      {/* Full Tree View */}
      {showTree && (
        <div className="p-4 bg-[#0f0f12] border-t border-[#3f3f46] animate-fade-in">
          <RecycleTreeView node={tree} />
        </div>
      )}
    </div>
  );
}

export default function RecyclingPage() {
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState<'name' | 'rarity' | 'value'>('name');

  // Get only items that can be recycled
  const recyclableItems = useMemo(() => {
    return items
      .filter((item) => item.recyclesInto && item.recyclesInto.length > 0)
      .filter((item) =>
        search === '' ||
        item.name.toLowerCase().includes(search.toLowerCase())
      )
      .sort((a, b) => {
        if (sortBy === 'name') return a.name.localeCompare(b.name);
        if (sortBy === 'value') return b.sellPrice - a.sellPrice;
        if (sortBy === 'rarity') {
          const rarityOrder = ['Common', 'Uncommon', 'Rare', 'Epic', 'Legendary'];
          return rarityOrder.indexOf(b.rarity) - rarityOrder.indexOf(a.rarity);
        }
        return 0;
      });
  }, [search, sortBy]);

  // Group by category
  const groupedItems = useMemo(() => {
    const groups: Record<string, Item[]> = {};
    recyclableItems.forEach((item) => {
      if (!groups[item.category]) {
        groups[item.category] = [];
      }
      groups[item.category].push(item);
    });
    return groups;
  }, [recyclableItems]);

  // Calculate stats
  const stats = useMemo(() => {
    const totalRecyclable = recyclableItems.length;
    const byRarity = recyclableItems.reduce((acc, item) => {
      acc[item.rarity] = (acc[item.rarity] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    return { totalRecyclable, byRarity };
  }, [recyclableItems]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-2">Recycling Guide</h1>
        <p className="text-[#a1a1aa]">
          See exactly what each item breaks down into. Every recyclable item in one place.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
        <div className="bg-[#18181b] border border-[#3f3f46] rounded-xl p-4 text-center">
          <div className="text-3xl font-bold text-white">{stats.totalRecyclable}</div>
          <div className="text-sm text-[#71717a]">Total Recyclable</div>
        </div>
        {['Common', 'Uncommon', 'Rare', 'Epic', 'Legendary'].map((rarity) => (
          <div key={rarity} className="bg-[#18181b] border border-[#3f3f46] rounded-xl p-4 text-center">
            <div className={`text-3xl font-bold ${
              rarity === 'Common' ? 'text-gray-400' :
              rarity === 'Uncommon' ? 'text-green-400' :
              rarity === 'Rare' ? 'text-blue-400' :
              rarity === 'Epic' ? 'text-purple-400' :
              'text-orange-400'
            }`}>
              {stats.byRarity[rarity] || 0}
            </div>
            <div className="text-sm text-[#71717a]">{rarity}</div>
          </div>
        ))}
      </div>

      {/* Tips */}
      <div className="bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/30 rounded-xl p-4 mb-8">
        <h3 className="font-semibold text-cyan-400 mb-2 flex items-center gap-2">
          <span>💡</span> Recycling Tips
        </h3>
        <ul className="text-sm text-[#a1a1aa] space-y-1">
          <li>• <strong>In Speranza:</strong> Full recycling - get all materials listed</li>
          <li>• <strong>In-Raid (Salvage):</strong> Fewer or lower-quality materials</li>
          <li>• <strong>Compare values:</strong> Sometimes selling is more profitable than recycling!</li>
          <li>• <strong>Metal Parts:</strong> Always in demand - prioritize items that give more</li>
        </ul>
      </div>

      {/* Search and Sort */}
      <div className="bg-[#18181b] border border-[#3f3f46] rounded-xl p-4 mb-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <input
              type="text"
              placeholder="Search recyclable items..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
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
          <div className="flex items-center gap-2">
            <span className="text-sm text-[#71717a]">Sort:</span>
            {(['name', 'rarity', 'value'] as const).map((sort) => (
              <button
                key={sort}
                onClick={() => setSortBy(sort)}
                className={`px-3 py-2 rounded-lg text-sm capitalize transition-colors ${
                  sortBy === sort
                    ? 'bg-orange-500/20 text-orange-400'
                    : 'bg-[#27272a] text-[#a1a1aa] hover:text-white'
                }`}
              >
                {sort}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Recyclable Items */}
      <div className="space-y-8">
        {Object.entries(groupedItems).map(([category, categoryItems]) => (
          <div key={category}>
            <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
              <span className="text-cyan-400">♻️</span>
              {category}
              <span className="text-sm font-normal text-[#71717a]">({categoryItems.length})</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {categoryItems.map((item) => (
                <RecycleCard key={item.id} item={item} />
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {recyclableItems.length === 0 && (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">♻️</div>
          <h3 className="text-xl font-semibold text-white mb-2">No recyclable items found</h3>
          <p className="text-[#71717a]">Try adjusting your search</p>
        </div>
      )}
    </div>
  );
}
