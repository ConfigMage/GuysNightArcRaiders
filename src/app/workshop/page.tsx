'use client';

import { useState } from 'react';
import { workshops, Workshop, WorkshopLevel } from '@/data/materials';
import { getItemById } from '@/data/items';

function WorkshopCard({ workshop }: { workshop: Workshop }) {
  const [selectedLevel, setSelectedLevel] = useState(1);

  const icons: Record<string, string> = {
    refiner: '⚙️',
    gunsmith: '🔫',
    'utility-station': '🧰',
    'medical-lab': '💊',
    'shield-station': '🛡️',
    'augment-station': '⚡',
  };

  const currentLevel = workshop.levels.find((l) => l.level === selectedLevel);

  return (
    <div className="bg-[#18181b] border border-[#3f3f46] rounded-xl overflow-hidden">
      {/* Header */}
      <div className="p-5 border-b border-[#3f3f46]">
        <div className="flex items-center gap-3 mb-2">
          <span className="text-3xl">{icons[workshop.id] || '🏭'}</span>
          <div>
            <h3 className="text-xl font-bold text-white">{workshop.name}</h3>
            <p className="text-sm text-[#71717a]">{workshop.description}</p>
          </div>
        </div>
      </div>

      {/* Level Tabs */}
      <div className="flex border-b border-[#3f3f46]">
        {workshop.levels.map((level) => (
          <button
            key={level.level}
            onClick={() => setSelectedLevel(level.level)}
            className={`flex-1 py-3 text-sm font-medium transition-colors ${
              selectedLevel === level.level
                ? 'bg-orange-500/20 text-orange-400 border-b-2 border-orange-500'
                : 'text-[#71717a] hover:text-white hover:bg-[#27272a]'
            }`}
          >
            Level {level.level}
          </button>
        ))}
      </div>

      {/* Level Content */}
      {currentLevel && (
        <div className="p-5 space-y-4">
          {/* Unlocks */}
          <div>
            <h4 className="text-sm font-medium text-[#71717a] mb-2">Unlocks</h4>
            <div className="space-y-2">
              {currentLevel.unlocks.map((unlock, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2 text-green-400"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-sm text-white">{unlock}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Requirements */}
          {currentLevel.requirements.length > 0 ? (
            <div>
              <h4 className="text-sm font-medium text-[#71717a] mb-2">Upgrade Requirements</h4>
              <div className="bg-[#27272a] rounded-lg p-4 space-y-3">
                {currentLevel.requirements.map((req, idx) => {
                  const item = getItemById(req.itemId);
                  return (
                    <div
                      key={idx}
                      className="flex items-center justify-between"
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-orange-400">•</span>
                        <span className="text-white">{req.itemName}</span>
                        {item?.rarity && (
                          <span className={`text-xs px-1.5 py-0.5 rounded ${
                            item.rarity === 'Common' ? 'bg-gray-500/30 text-gray-400' :
                            item.rarity === 'Uncommon' ? 'bg-green-500/30 text-green-400' :
                            item.rarity === 'Rare' ? 'bg-blue-500/30 text-blue-400' :
                            item.rarity === 'Epic' ? 'bg-purple-500/30 text-purple-400' :
                            'bg-orange-500/30 text-orange-400'
                          }`}>
                            {item.rarity}
                          </span>
                        )}
                      </div>
                      <span className="text-cyan-400 font-mono">x{req.quantity}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
              <div className="flex items-center gap-2 text-green-400">
                <span>✓</span>
                <span className="text-sm">Available from the start - no upgrade required!</span>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function WorkshopPage() {
  // Calculate total requirements across all workshops
  const allRequirements = workshops.flatMap((w) =>
    w.levels.flatMap((l) => l.requirements)
  );

  const totalsByItem = allRequirements.reduce((acc, req) => {
    acc[req.itemName] = (acc[req.itemName] || 0) + req.quantity;
    return acc;
  }, {} as Record<string, number>);

  const sortedTotals = Object.entries(totalsByItem)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-2">Workshop Upgrades</h1>
        <p className="text-[#a1a1aa]">
          Plan your workshop upgrades. See what each station unlocks and what materials you need.
        </p>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
        {workshops.map((workshop) => {
          const icons: Record<string, string> = {
            refiner: '⚙️',
            gunsmith: '🔫',
            'utility-station': '🧰',
            'medical-lab': '💊',
            'shield-station': '🛡️',
            'augment-station': '⚡',
          };
          return (
            <div key={workshop.id} className="bg-[#18181b] border border-[#3f3f46] rounded-xl p-4 text-center">
              <div className="text-3xl mb-2">{icons[workshop.id] || '🏭'}</div>
              <div className="font-medium text-white text-sm">{workshop.name}</div>
              <div className="text-xs text-[#71717a]">{workshop.levels.length} levels</div>
            </div>
          );
        })}
      </div>

      {/* Top Required Materials */}
      <div className="bg-[#18181b] border border-[#3f3f46] rounded-xl p-5 mb-8">
        <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <span>📊</span> Most Needed Materials (All Workshops)
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {sortedTotals.map(([itemName, quantity]) => (
            <div
              key={itemName}
              className="bg-[#27272a] rounded-lg p-3 flex items-center justify-between"
            >
              <span className="text-sm text-white truncate mr-2">{itemName}</span>
              <span className="text-orange-400 font-mono text-sm">x{quantity}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Tips */}
      <div className="bg-gradient-to-r from-orange-500/10 to-yellow-500/10 border border-orange-500/30 rounded-xl p-4 mb-8">
        <h3 className="font-semibold text-orange-400 mb-2 flex items-center gap-2">
          <span>💡</span> Workshop Upgrade Tips
        </h3>
        <ul className="text-sm text-[#a1a1aa] space-y-1">
          <li>• <strong>Priority #1:</strong> Upgrade the Refiner to Level 2 (needs 3 Toasters) - unlocks Metal Parts → Mechanical Components conversion</li>
          <li>• <strong>Don&apos;t discard broken items!</strong> Fried Motherboards, Rusted Medical Kits, and Damaged Heat Sinks are needed for upgrades</li>
          <li>• <strong>Track resources:</strong> Use the in-game resource tracking feature to see which items you still need</li>
          <li>• <strong>Total needed:</strong> You need ~1,195 items total to fully upgrade everything!</li>
        </ul>
      </div>

      {/* Workshop Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {workshops.map((workshop) => (
          <WorkshopCard key={workshop.id} workshop={workshop} />
        ))}
      </div>
    </div>
  );
}
