'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
  { href: '/', label: 'Home', icon: '🏠' },
  { href: '/items', label: 'Items', icon: '📦' },
  { href: '/materials', label: 'Materials', icon: '🔧' },
  { href: '/recycling', label: 'Recycling', icon: '♻️' },
  { href: '/workshop', label: 'Workshop', icon: '🏭' },
  { href: '/arcs', label: 'ARCs', icon: '🤖' },
];

export default function Navigation() {
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0f]/95 backdrop-blur-md border-b border-[#3f3f46]">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-orange-500 to-orange-700 flex items-center justify-center font-bold text-xl text-white group-hover:scale-105 transition-transform">
              AR
            </div>
            <div className="hidden sm:block">
              <div className="font-bold text-lg text-white">Arc Raiders</div>
              <div className="text-xs text-[#71717a]">Loot Guide</div>
            </div>
          </Link>

          {/* Navigation Links */}
          <div className="flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`
                    px-3 py-2 rounded-lg text-sm font-medium transition-all
                    flex items-center gap-2
                    ${isActive
                      ? 'bg-orange-500/20 text-orange-400 border border-orange-500/30'
                      : 'text-[#a1a1aa] hover:text-white hover:bg-[#27272a]'
                    }
                  `}
                >
                  <span className="text-base">{item.icon}</span>
                  <span className="hidden md:inline">{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
}
