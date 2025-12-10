'use client';

import { useState } from 'react';
import { materials, MaterialInfo } from '@/data/materials';

function PriorityBadge({ priority }: { priority: MaterialInfo['priority'] }) {
  const colors = {
    Critical: 'bg-red-500/20 text-red-400 border-red-500/30',
    High: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
    Medium: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
    Low: 'bg-green-500/20 text-green-400 border-green-500/30',
  };

  return (
    <span className={`px-2 py-0.5 rounded text-xs font-semibold border ${colors[priority]}`}>
      {priority} Priority
    </span>
  );
}

function TierBadge({ tier }: { tier: MaterialInfo['tier'] }) {
  const colors = {
    Basic: 'bg-gray-500/20 text-gray-400',
    Refined: 'bg-blue-500/20 text-blue-400',
    Advanced: 'bg-purple-500/20 text-purple-400',
    ARC: 'bg-cyan-500/20 text-cyan-400',
  };

  return (
    <span className={`px-2 py-0.5 rounded text-xs font-semibold ${colors[tier]}`}>
      {tier}
    </span>
  );
}

function MaterialCard({ material }: { material: MaterialInfo }) {
  const [isExpanded, setIsExpanded] = useState(false);

  const priorityBorder = {
    Critical: 'priority-critical',
    High: 'priority-high',
    Medium: 'priority-medium',
    Low: 'priority-low',
  };

  return (
    <div
      className={`bg-[#18181b] border border-[#3f3f46] rounded-xl overflow-hidden card-hover ${priorityBorder[material.priority]}`}
    >
      {/* Header */}
      <div
        className="p-5 cursor-pointer"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-start justify-between gap-3 mb-3">
          <div>
            <h3 className="text-lg font-semibold text-white">{material.name}</h3>
            <div className="flex items-center gap-2 mt-1">
              <TierBadge tier={material.tier} />
              <PriorityBadge priority={material.priority} />
            </div>
          </div>
          <button className="text-[#71717a] hover:text-white transition-colors">
            <svg
              className={`w-5 h-5 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>
        <p className="text-sm text-[#a1a1aa]">{material.description}</p>
      </div>

      {/* Expanded Content */}
      {isExpanded && (
        <div className="px-5 pb-5 pt-0 space-y-4 border-t border-[#3f3f46] animate-fade-in">
          {/* Primary Uses */}
          <div className="pt-4">
            <h4 className="text-sm font-medium text-[#71717a] mb-2">Primary Uses</h4>
            <ul className="space-y-1">
              {material.primaryUses.map((use, idx) => (
                <li key={idx} className="text-sm text-white flex items-start gap-2">
                  <span className="text-orange-400">•</span>
                  {use}
                </li>
              ))}
            </ul>
          </div>

          {/* Workshop Uses */}
          {material.workshopUses.length > 0 && (
            <div>
              <h4 className="text-sm font-medium text-[#71717a] mb-2">Workshop Uses</h4>
              <div className="flex flex-wrap gap-2">
                {material.workshopUses.map((use, idx) => (
                  <span key={idx} className="bg-orange-500/20 text-orange-400 px-2 py-1 rounded text-xs">
                    {use}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Best Sources */}
          <div>
            <h4 className="text-sm font-medium text-[#71717a] mb-2">Best Sources</h4>
            <ul className="space-y-1">
              {material.bestSources.map((source, idx) => (
                <li key={idx} className="text-sm text-cyan-400 flex items-start gap-2">
                  <span className="text-cyan-400">→</span>
                  {source}
                </li>
              ))}
            </ul>
          </div>

          {/* Farming Tips */}
          <div className="bg-[#27272a] rounded-lg p-3">
            <h4 className="text-sm font-medium text-green-400 mb-1 flex items-center gap-1">
              <span>💡</span> Farming Tip
            </h4>
            <p className="text-sm text-[#a1a1aa]">{material.farmingTips}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default function MaterialsPage() {
  const [selectedTier, setSelectedTier] = useState<MaterialInfo['tier'] | 'All'>('All');
  const [selectedPriority, setSelectedPriority] = useState<MaterialInfo['priority'] | 'All'>('All');

  const tiers: (MaterialInfo['tier'] | 'All')[] = ['All', 'Basic', 'Refined', 'Advanced', 'ARC'];
  const priorities: (MaterialInfo['priority'] | 'All')[] = ['All', 'Critical', 'High', 'Medium', 'Low'];

  const filteredMaterials = materials.filter((m) => {
    if (selectedTier !== 'All' && m.tier !== selectedTier) return false;
    if (selectedPriority !== 'All' && m.priority !== selectedPriority) return false;
    return true;
  });

  // Group by tier
  const groupedMaterials = filteredMaterials.reduce((acc, m) => {
    if (!acc[m.tier]) acc[m.tier] = [];
    acc[m.tier].push(m);
    return acc;
  }, {} as Record<string, MaterialInfo[]>);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-2">Materials Guide</h1>
        <p className="text-[#a1a1aa]">
          Learn what each material does, where to find it, and why it matters.
        </p>
      </div>

      {/* Quick Reference */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-[#18181b] border border-[#3f3f46] rounded-xl p-4">
          <div className="text-3xl mb-2">🔴</div>
          <div className="font-semibold text-white">Critical</div>
          <div className="text-sm text-[#71717a]">Always prioritize these</div>
        </div>
        <div className="bg-[#18181b] border border-[#3f3f46] rounded-xl p-4">
          <div className="text-3xl mb-2">🟠</div>
          <div className="font-semibold text-white">High</div>
          <div className="text-sm text-[#71717a]">Important for progression</div>
        </div>
        <div className="bg-[#18181b] border border-[#3f3f46] rounded-xl p-4">
          <div className="text-3xl mb-2">🟡</div>
          <div className="font-semibold text-white">Medium</div>
          <div className="text-sm text-[#71717a]">Useful, stock up when you can</div>
        </div>
        <div className="bg-[#18181b] border border-[#3f3f46] rounded-xl p-4">
          <div className="text-3xl mb-2">🟢</div>
          <div className="font-semibold text-white">Low</div>
          <div className="text-sm text-[#71717a]">Nice to have extras</div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-[#18181b] border border-[#3f3f46] rounded-xl p-4 mb-6">
        <div className="flex flex-wrap gap-6">
          {/* Tier Filter */}
          <div>
            <div className="text-sm font-medium text-[#a1a1aa] mb-2">Material Tier</div>
            <div className="flex flex-wrap gap-2">
              {tiers.map((tier) => (
                <button
                  key={tier}
                  onClick={() => setSelectedTier(tier)}
                  className={`px-3 py-1.5 rounded-full text-sm transition-all ${
                    selectedTier === tier
                      ? 'bg-orange-500 text-white'
                      : 'bg-[#27272a] text-[#a1a1aa] hover:text-white'
                  }`}
                >
                  {tier}
                </button>
              ))}
            </div>
          </div>

          {/* Priority Filter */}
          <div>
            <div className="text-sm font-medium text-[#a1a1aa] mb-2">Priority</div>
            <div className="flex flex-wrap gap-2">
              {priorities.map((priority) => (
                <button
                  key={priority}
                  onClick={() => setSelectedPriority(priority)}
                  className={`px-3 py-1.5 rounded-full text-sm transition-all ${
                    selectedPriority === priority
                      ? 'bg-orange-500 text-white'
                      : 'bg-[#27272a] text-[#a1a1aa] hover:text-white'
                  }`}
                >
                  {priority}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Materials by Tier */}
      <div className="space-y-8">
        {Object.entries(groupedMaterials).map(([tier, tierMaterials]) => (
          <div key={tier}>
            <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
              <TierBadge tier={tier as MaterialInfo['tier']} />
              <span>{tier} Materials</span>
              <span className="text-sm font-normal text-[#71717a]">({tierMaterials.length})</span>
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {tierMaterials.map((material) => (
                <MaterialCard key={material.id} material={material} />
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredMaterials.length === 0 && (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">🔧</div>
          <h3 className="text-xl font-semibold text-white mb-2">No materials found</h3>
          <p className="text-[#71717a]">Try adjusting your filters</p>
        </div>
      )}
    </div>
  );
}
