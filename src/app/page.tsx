import Link from 'next/link';
import { items } from '@/data/items';
import { materials, workshops, arcEnemies } from '@/data/materials';

export default function HomePage() {
  // Calculate some stats
  const totalItems = items.length;
  const keepItems = items.filter((i) => i.recommendedAction === 'Keep').length;
  const recycleItems = items.filter((i) => i.recommendedAction === 'Recycle').length;
  const sellItems = items.filter((i) => i.recommendedAction === 'Sell').length;

  const quickTips = [
    {
      icon: '🔧',
      title: 'Metal Parts are King',
      description: 'You will always need more Metal Parts. Prioritize items that recycle into them.',
    },
    {
      icon: '🍞',
      title: 'Keep Your Toasters!',
      description: 'You need exactly 3 Toasters to upgrade the Refiner to Level 2 - a critical early upgrade.',
    },
    {
      icon: '🤖',
      title: 'Loot Every ARC',
      description: 'Always grab the driver/cell from destroyed ARCs. You need 8 Leaper Pulse Units, 6 Surveyor Vaults, 6 Bastion Cells, and 6 Bombardier Cells.',
    },
    {
      icon: '💎',
      title: 'Sell Trinkets',
      description: 'Items with a diamond symbol are Trinkets - pure profit items. Sell them for credits.',
    },
    {
      icon: '🏚️',
      title: 'Keep Broken Items',
      description: 'Fried Motherboards, Rusted Medical Kits, and Damaged Heat Sinks are needed for workshop upgrades!',
    },
    {
      icon: '👑',
      title: 'Guard the Queen Reactor',
      description: 'The rarest drop in the game. Used for legendary weapons. Never sell or recycle it!',
    },
  ];

  const features = [
    {
      href: '/items',
      icon: '📦',
      title: 'Items Database',
      description: `Browse all ${totalItems} items with filtering, search, and detailed info.`,
      color: 'from-orange-500 to-red-500',
    },
    {
      href: '/materials',
      icon: '🔧',
      title: 'Materials Guide',
      description: 'Learn what each material does and where to find it.',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      href: '/recycling',
      icon: '♻️',
      title: 'Recycling Chart',
      description: 'See exactly what items break down into.',
      color: 'from-green-500 to-emerald-500',
    },
    {
      href: '/workshop',
      icon: '🏭',
      title: 'Workshop Upgrades',
      description: `Track requirements for all ${workshops.length} workshop stations.`,
      color: 'from-purple-500 to-pink-500',
    },
    {
      href: '/arcs',
      icon: '🤖',
      title: 'ARC Enemy Guide',
      description: `Learn drops and tactics for ${arcEnemies.length} ARC types.`,
      color: 'from-red-500 to-orange-500',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-orange-500/10 via-transparent to-transparent" />
        <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 relative">
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-4">
              Arc Raiders
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">
                Loot Guide
              </span>
            </h1>
            <p className="text-xl text-[#a1a1aa] max-w-2xl mx-auto">
              The complete database for Arc Raiders. Know what to keep, sell, or recycle.
              Master the loot game.
            </p>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            <div className="bg-[#18181b]/80 backdrop-blur border border-[#3f3f46] rounded-xl p-5 text-center">
              <div className="text-4xl font-bold text-white">{totalItems}</div>
              <div className="text-[#71717a]">Total Items</div>
            </div>
            <div className="bg-[#18181b]/80 backdrop-blur border border-[#3f3f46] rounded-xl p-5 text-center">
              <div className="text-4xl font-bold text-green-400">{keepItems}</div>
              <div className="text-[#71717a]">Keep</div>
            </div>
            <div className="bg-[#18181b]/80 backdrop-blur border border-[#3f3f46] rounded-xl p-5 text-center">
              <div className="text-4xl font-bold text-blue-400">{recycleItems}</div>
              <div className="text-[#71717a]">Recycle</div>
            </div>
            <div className="bg-[#18181b]/80 backdrop-blur border border-[#3f3f46] rounded-xl p-5 text-center">
              <div className="text-4xl font-bold text-yellow-400">{sellItems}</div>
              <div className="text-[#71717a]">Sell</div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/items"
              className="px-8 py-4 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold rounded-xl transition-all transform hover:scale-105 shadow-lg shadow-orange-500/25"
            >
              Browse All Items
            </Link>
            <Link
              href="/recycling"
              className="px-8 py-4 bg-[#27272a] hover:bg-[#3f3f46] text-white font-semibold rounded-xl transition-all border border-[#3f3f46]"
            >
              Recycling Guide
            </Link>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-white text-center mb-12">
          Everything You Need
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <Link
              key={feature.href}
              href={feature.href}
              className="group bg-[#18181b] border border-[#3f3f46] rounded-2xl p-6 card-hover"
            >
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform`}>
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
              <p className="text-[#a1a1aa]">{feature.description}</p>
            </Link>
          ))}
        </div>
      </div>

      {/* Quick Tips */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-white text-center mb-4">
          Pro Tips
        </h2>
        <p className="text-[#a1a1aa] text-center mb-12 max-w-2xl mx-auto">
          Essential knowledge to maximize your loot runs
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {quickTips.map((tip, idx) => (
            <div
              key={idx}
              className="bg-[#18181b] border border-[#3f3f46] rounded-xl p-5"
            >
              <div className="flex items-start gap-3">
                <span className="text-2xl">{tip.icon}</span>
                <div>
                  <h3 className="font-semibold text-white mb-1">{tip.title}</h3>
                  <p className="text-sm text-[#a1a1aa]">{tip.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Action Guide */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-white text-center mb-12">
          Keep, Recycle, or Sell?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-green-500/10 border border-green-500/30 rounded-2xl p-6">
            <div className="w-12 h-12 rounded-xl bg-green-500 flex items-center justify-center text-xl mb-4">
              ✓
            </div>
            <h3 className="text-xl font-semibold text-green-400 mb-2">Keep</h3>
            <p className="text-[#a1a1aa] mb-4">
              Items needed for quests, workshop upgrades, or crafting recipes you&apos;ll use.
            </p>
            <ul className="text-sm text-[#a1a1aa] space-y-1">
              <li>• ARC Components (Drivers, Cells)</li>
              <li>• Quest items</li>
              <li>• Crafting materials</li>
              <li>• Workshop upgrade items</li>
            </ul>
          </div>

          <div className="bg-blue-500/10 border border-blue-500/30 rounded-2xl p-6">
            <div className="w-12 h-12 rounded-xl bg-blue-500 flex items-center justify-center text-xl mb-4">
              ♻️
            </div>
            <h3 className="text-xl font-semibold text-blue-400 mb-2">Recycle</h3>
            <p className="text-[#a1a1aa] mb-4">
              Items that give you more value as raw materials than their sell price.
            </p>
            <ul className="text-sm text-[#a1a1aa] space-y-1">
              <li>• Items tagged &quot;Recyclable&quot;</li>
              <li>• Junk with high material yield</li>
              <li>• Excess common materials</li>
              <li>• Items you have too many of</li>
            </ul>
          </div>

          <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-2xl p-6">
            <div className="w-12 h-12 rounded-xl bg-yellow-500 flex items-center justify-center text-xl mb-4">
              💰
            </div>
            <h3 className="text-xl font-semibold text-yellow-400 mb-2">Sell</h3>
            <p className="text-[#a1a1aa] mb-4">
              Items that are worth more as credits than materials.
            </p>
            <ul className="text-sm text-[#a1a1aa] space-y-1">
              <li>• Trinkets (diamond symbol)</li>
              <li>• Collectibles</li>
              <li>• High-value non-recyclables</li>
              <li>• Excess rare items</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-[#3f3f46] mt-16">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-[#71717a] text-sm">
              Arc Raiders Loot Guide - Community Resource
            </div>
            <div className="flex items-center gap-6 text-sm text-[#71717a]">
              <span>Data from community research</span>
              <span>•</span>
              <span>Not affiliated with Embark Studios</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
