'use client';

import { Item, getItemById } from '@/data/items';
import { RarityBadge, ActionBadge } from './ItemCard';

interface ItemModalProps {
  item: Item;
  onClose: () => void;
}

export default function ItemModal({ item, onClose }: ItemModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

      {/* Modal */}
      <div
        className="relative bg-[#18181b] border border-[#3f3f46] rounded-2xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-[#71717a] hover:text-white transition-colors"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Header */}
        <div className="mb-6">
          <div className="flex items-start gap-4 mb-3">
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-white mb-1">{item.name}</h2>
              <p className="text-[#71717a]">{item.category}</p>
            </div>
            <div className="flex flex-col items-end gap-2">
              <RarityBadge rarity={item.rarity} />
              <ActionBadge action={item.recommendedAction} />
            </div>
          </div>
          <p className="text-[#a1a1aa]">{item.description}</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-[#27272a] rounded-lg p-4">
            <div className="text-sm text-[#71717a] mb-1">Sell Price</div>
            <div className="text-xl font-bold text-yellow-400">{item.sellPrice} CR</div>
          </div>
          <div className="bg-[#27272a] rounded-lg p-4">
            <div className="text-sm text-[#71717a] mb-1">Recommended</div>
            <div className={`text-xl font-bold ${
              item.recommendedAction === 'Keep' ? 'text-green-400' :
              item.recommendedAction === 'Recycle' ? 'text-blue-400' :
              'text-yellow-400'
            }`}>
              {item.recommendedAction}
            </div>
          </div>
        </div>

        {/* Recycling Info */}
        {item.recyclesInto && item.recyclesInto.length > 0 && (
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
              <span className="text-cyan-400">♻️</span> Recycles Into
            </h3>
            <div className="bg-[#27272a] rounded-lg p-4 space-y-2">
              {item.recyclesInto.map((output, idx) => {
                const outputItem = getItemById(output.itemId);
                return (
                  <div key={idx} className="flex items-center justify-between">
                    <span className="text-white">{outputItem?.name || output.itemId}</span>
                    <span className="text-cyan-400 font-mono">x{output.quantity}</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Crafting Uses */}
        {item.usedIn && item.usedIn.length > 0 && (
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
              <span className="text-purple-400">🔨</span> Used In Crafting
            </h3>
            <div className="bg-[#27272a] rounded-lg p-4 space-y-2">
              {item.usedIn.map((use, idx) => (
                <div key={idx} className="flex items-center justify-between">
                  <span className="text-white">{use.recipe}</span>
                  <span className="text-purple-400 font-mono">x{use.quantity}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Where to Find */}
        {item.obtainedFrom && item.obtainedFrom.length > 0 && (
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
              <span className="text-green-400">📍</span> Where to Find
            </h3>
            <div className="flex flex-wrap gap-2">
              {item.obtainedFrom.map((source, idx) => (
                <span key={idx} className="bg-[#27272a] px-3 py-1.5 rounded-full text-sm text-[#a1a1aa]">
                  {source}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Quest Uses */}
        {item.questUse && item.questUse.length > 0 && (
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
              <span className="text-yellow-400">📜</span> Quest Uses
            </h3>
            <div className="flex flex-wrap gap-2">
              {item.questUse.map((quest, idx) => (
                <span key={idx} className="bg-yellow-500/20 text-yellow-400 px-3 py-1.5 rounded-full text-sm">
                  {quest}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Workshop Uses */}
        {item.workshopUse && item.workshopUse.length > 0 && (
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
              <span className="text-orange-400">🏭</span> Workshop Uses
            </h3>
            <div className="flex flex-wrap gap-2">
              {item.workshopUse.map((workshop, idx) => (
                <span key={idx} className="bg-orange-500/20 text-orange-400 px-3 py-1.5 rounded-full text-sm">
                  {workshop}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Notes */}
        {item.notes && (
          <div className="bg-orange-500/10 border border-orange-500/30 rounded-lg p-4">
            <div className="flex items-start gap-2">
              <span className="text-orange-400">⚠️</span>
              <p className="text-orange-300">{item.notes}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
