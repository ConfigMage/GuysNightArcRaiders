'use client';

import { Item, getItemById } from '@/data/items';

interface ItemCardProps {
  item: Item;
  onClick?: () => void;
  compact?: boolean;
}

export function RarityBadge({ rarity }: { rarity: string }) {
  const rarityClass = `rarity-${rarity.toLowerCase()}`;
  return (
    <span className={`${rarityClass} px-2 py-0.5 rounded text-xs font-semibold`}>
      {rarity}
    </span>
  );
}

export function ActionBadge({ action }: { action: string }) {
  const actionClass = `action-${action.toLowerCase()}`;
  return (
    <span className={`${actionClass} px-2 py-0.5 rounded text-xs font-semibold text-white`}>
      {action}
    </span>
  );
}

export function RecycleOutput({ itemId, quantity }: { itemId: string; quantity: number }) {
  const item = getItemById(itemId);
  if (!item) return null;

  return (
    <div className="flex items-center gap-1 text-sm">
      <span className="text-cyan-400 font-mono">{quantity}x</span>
      <span className="text-[#e5e5e5]">{item.name}</span>
    </div>
  );
}

export default function ItemCard({ item, onClick, compact = false }: ItemCardProps) {
  if (compact) {
    return (
      <div
        onClick={onClick}
        className="bg-[#18181b] border border-[#3f3f46] rounded-lg p-3 card-hover cursor-pointer"
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex-1 min-w-0">
            <div className="font-medium text-white truncate">{item.name}</div>
            <div className="text-xs text-[#71717a]">{item.category}</div>
          </div>
          <div className="flex flex-col items-end gap-1">
            <RarityBadge rarity={item.rarity} />
            <ActionBadge action={item.recommendedAction} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      onClick={onClick}
      className="bg-[#18181b] border border-[#3f3f46] rounded-xl p-5 card-hover cursor-pointer"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-lg text-white">{item.name}</h3>
          <p className="text-sm text-[#71717a]">{item.category}</p>
        </div>
        <div className="flex flex-col items-end gap-2">
          <RarityBadge rarity={item.rarity} />
          <ActionBadge action={item.recommendedAction} />
        </div>
      </div>

      {/* Description */}
      <p className="text-sm text-[#a1a1aa] mb-4 line-clamp-2">{item.description}</p>

      {/* Stats */}
      <div className="flex items-center justify-between text-sm">
        <div className="text-[#71717a]">
          Sell: <span className="text-yellow-400 font-mono">{item.sellPrice}</span> CR
        </div>

        {item.recyclesInto && item.recyclesInto.length > 0 && (
          <div className="flex items-center gap-1 text-cyan-400">
            <span>♻️</span>
            <span className="text-xs">Recyclable</span>
          </div>
        )}
      </div>

      {/* Recycling Output */}
      {item.recyclesInto && item.recyclesInto.length > 0 && (
        <div className="mt-3 pt-3 border-t border-[#3f3f46]">
          <div className="text-xs text-[#71717a] mb-1">Recycles into:</div>
          <div className="flex flex-wrap gap-2">
            {item.recyclesInto.map((output, idx) => (
              <RecycleOutput key={idx} itemId={output.itemId} quantity={output.quantity} />
            ))}
          </div>
        </div>
      )}

      {/* Notes */}
      {item.notes && (
        <div className="mt-3 pt-3 border-t border-[#3f3f46]">
          <div className="text-xs text-orange-400 flex items-start gap-1">
            <span>⚠️</span>
            <span>{item.notes}</span>
          </div>
        </div>
      )}
    </div>
  );
}
