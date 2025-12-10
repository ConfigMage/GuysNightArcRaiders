'use client';

import { useState } from 'react';
import { arcEnemies, ARCEnemy } from '@/data/materials';

function ThreatBadge({ threat }: { threat: ARCEnemy['threat'] }) {
  const colors = {
    Low: 'bg-green-500/20 text-green-400 border-green-500/30',
    Medium: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
    High: 'bg-red-500/20 text-red-400 border-red-500/30',
    Boss: 'bg-purple-500/20 text-purple-400 border-purple-500/30 animate-pulse',
  };

  const icons = {
    Low: '🟢',
    Medium: '🟡',
    High: '🔴',
    Boss: '💀',
  };

  return (
    <span className={`px-2 py-1 rounded text-xs font-semibold border flex items-center gap-1 ${colors[threat]}`}>
      <span>{icons[threat]}</span>
      {threat} Threat
    </span>
  );
}

function ARCCard({ enemy }: { enemy: ARCEnemy }) {
  const [isExpanded, setIsExpanded] = useState(false);

  const threatBorder = {
    Low: 'hover:border-green-500/50',
    Medium: 'hover:border-yellow-500/50',
    High: 'hover:border-red-500/50',
    Boss: 'hover:border-purple-500/50 border-purple-500/30',
  };

  return (
    <div
      className={`bg-[#18181b] border border-[#3f3f46] rounded-xl overflow-hidden card-hover transition-all ${threatBorder[enemy.threat]}`}
    >
      <div
        className="p-5 cursor-pointer"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div>
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <span className="text-2xl">🤖</span>
              {enemy.name}
            </h3>
          </div>
          <ThreatBadge threat={enemy.threat} />
        </div>

        <p className="text-sm text-[#a1a1aa] mb-4">{enemy.description}</p>

        {/* Guaranteed Drops Preview */}
        <div className="flex flex-wrap gap-2">
          {enemy.guaranteedDrops.map((drop, idx) => (
            <span
              key={idx}
              className="bg-orange-500/20 text-orange-400 px-2 py-1 rounded text-xs font-medium"
            >
              ✓ {drop}
            </span>
          ))}
        </div>

        {/* Expand Button */}
        <button
          className="mt-4 text-[#71717a] hover:text-white transition-colors text-sm flex items-center gap-1"
        >
          {isExpanded ? 'Show less' : 'Show more'}
          <svg
            className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      </div>

      {/* Expanded Content */}
      {isExpanded && (
        <div className="px-5 pb-5 space-y-4 border-t border-[#3f3f46] pt-4 animate-fade-in">
          {/* Guaranteed Drops */}
          <div>
            <h4 className="text-sm font-medium text-[#71717a] mb-2">Guaranteed Drops</h4>
            <div className="space-y-2">
              {enemy.guaranteedDrops.map((drop, idx) => (
                <div key={idx} className="flex items-center gap-2 text-green-400">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-white">{drop}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Possible Drops */}
          <div>
            <h4 className="text-sm font-medium text-[#71717a] mb-2">Possible Drops</h4>
            <div className="flex flex-wrap gap-2">
              {enemy.possibleDrops.map((drop, idx) => (
                <span
                  key={idx}
                  className="bg-[#27272a] text-[#a1a1aa] px-2 py-1 rounded text-xs"
                >
                  {drop}
                </span>
              ))}
            </div>
          </div>

          {/* Farming Tips */}
          <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-lg p-3">
            <h4 className="text-sm font-medium text-cyan-400 mb-1 flex items-center gap-1">
              <span>💡</span> Farming Tip
            </h4>
            <p className="text-sm text-[#a1a1aa]">{enemy.farmingTips}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ARCsPage() {
  const [filterThreat, setFilterThreat] = useState<ARCEnemy['threat'] | 'All'>('All');

  const threats: (ARCEnemy['threat'] | 'All')[] = ['All', 'Low', 'Medium', 'High', 'Boss'];

  const filteredEnemies = arcEnemies.filter((e) =>
    filterThreat === 'All' || e.threat === filterThreat
  );

  // Group by threat level
  const groupedEnemies = {
    Boss: filteredEnemies.filter((e) => e.threat === 'Boss'),
    High: filteredEnemies.filter((e) => e.threat === 'High'),
    Medium: filteredEnemies.filter((e) => e.threat === 'Medium'),
    Low: filteredEnemies.filter((e) => e.threat === 'Low'),
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-2">ARC Enemy Guide</h1>
        <p className="text-[#a1a1aa]">
          Know your enemy. Learn what each ARC drops and how to farm them efficiently.
        </p>
      </div>

      {/* Required Components Summary */}
      <div className="bg-gradient-to-r from-red-500/10 to-orange-500/10 border border-red-500/30 rounded-xl p-5 mb-8">
        <h2 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
          <span>⚠️</span> Critical ARC Components Needed
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-[#18181b]/50 rounded-lg p-3">
            <div className="text-2xl font-bold text-orange-400">8x</div>
            <div className="text-sm text-white">Leaper Pulse Unit</div>
            <div className="text-xs text-[#71717a]">From Leaper ARCs</div>
          </div>
          <div className="bg-[#18181b]/50 rounded-lg p-3">
            <div className="text-2xl font-bold text-orange-400">6x</div>
            <div className="text-sm text-white">Surveyor Vault</div>
            <div className="text-xs text-[#71717a]">From Surveyor ARCs</div>
          </div>
          <div className="bg-[#18181b]/50 rounded-lg p-3">
            <div className="text-2xl font-bold text-orange-400">6x</div>
            <div className="text-sm text-white">Bastion Cell</div>
            <div className="text-xs text-[#71717a]">From Bastion ARCs</div>
          </div>
          <div className="bg-[#18181b]/50 rounded-lg p-3">
            <div className="text-2xl font-bold text-orange-400">6x</div>
            <div className="text-sm text-white">Bombardier Cell</div>
            <div className="text-xs text-[#71717a]">From Bombardier ARCs</div>
          </div>
        </div>
        <p className="text-xs text-[#71717a] mt-3">
          These components are required for workshop upgrades. Always loot the driver/cell from every ARC you destroy!
        </p>
      </div>

      {/* Threat Filter */}
      <div className="bg-[#18181b] border border-[#3f3f46] rounded-xl p-4 mb-8">
        <div className="text-sm font-medium text-[#a1a1aa] mb-2">Filter by Threat Level</div>
        <div className="flex flex-wrap gap-2">
          {threats.map((threat) => (
            <button
              key={threat}
              onClick={() => setFilterThreat(threat)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                filterThreat === threat
                  ? threat === 'Boss'
                    ? 'bg-purple-500 text-white'
                    : threat === 'High'
                    ? 'bg-red-500 text-white'
                    : threat === 'Medium'
                    ? 'bg-yellow-500 text-black'
                    : threat === 'Low'
                    ? 'bg-green-500 text-white'
                    : 'bg-orange-500 text-white'
                  : 'bg-[#27272a] text-[#a1a1aa] hover:text-white'
              }`}
            >
              {threat === 'All' ? 'All ARCs' : `${threat} Threat`}
            </button>
          ))}
        </div>
      </div>

      {/* ARC Cards by Threat Level */}
      <div className="space-y-8">
        {(['Boss', 'High', 'Medium', 'Low'] as const).map((threat) => {
          const enemies = groupedEnemies[threat];
          if (enemies.length === 0) return null;

          const threatColors = {
            Boss: 'text-purple-400',
            High: 'text-red-400',
            Medium: 'text-yellow-400',
            Low: 'text-green-400',
          };

          const threatIcons = {
            Boss: '💀',
            High: '🔴',
            Medium: '🟡',
            Low: '🟢',
          };

          return (
            <div key={threat}>
              <h2 className={`text-xl font-semibold mb-4 flex items-center gap-2 ${threatColors[threat]}`}>
                <span>{threatIcons[threat]}</span>
                {threat} Threat ARCs
                <span className="text-sm font-normal text-[#71717a]">({enemies.length})</span>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {enemies.map((enemy) => (
                  <ARCCard key={enemy.id} enemy={enemy} />
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Empty State */}
      {filteredEnemies.length === 0 && (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">🤖</div>
          <h3 className="text-xl font-semibold text-white mb-2">No ARCs found</h3>
          <p className="text-[#71717a]">Try adjusting your filter</p>
        </div>
      )}
    </div>
  );
}
