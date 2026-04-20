'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Coffee, ShoppingBag, BarChart3, Settings } from 'lucide-react';
import { cn } from '@/lib/utils';

const adminNav = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/menu', label: 'Menu Items', icon: Coffee },
  { href: '/admin/orders', label: 'Orders', icon: ShoppingBag },
  { href: '/admin/analytics', label: 'Analytics', icon: BarChart3 },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen flex pt-16">
      {/* Sidebar */}
      <aside className="fixed left-0 top-16 bottom-0 w-56 glass border-r border-cream-400/10 flex flex-col py-6 px-3 z-30 hidden md:flex">
        <div className="mb-6 px-3">
          <p className="text-xs font-semibold tracking-widest uppercase text-cream-400/40">Admin Panel</p>
        </div>
        <nav className="flex-1 space-y-1">
          {adminNav.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200',
                pathname === href
                  ? 'bg-cream-400/15 text-cream-200 border border-cream-400/20'
                  : 'text-cream-400/50 hover:text-cream-300 hover:bg-cream-400/5'
              )}
            >
              <Icon className="w-4 h-4" />
              {label}
            </Link>
          ))}
        </nav>
        <div className="px-3 pt-4 border-t border-cream-400/10">
          <Link href="/" className="flex items-center gap-2 text-xs text-cream-400/40 hover:text-cream-300 transition-colors">
            ← Back to Store
          </Link>
        </div>
      </aside>

      {/* Mobile bottom nav */}
      <div className="fixed bottom-0 left-0 right-0 md:hidden glass border-t border-cream-400/10 z-30 flex items-center justify-around px-4 py-2">
        {adminNav.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className={cn(
              'flex flex-col items-center gap-1 px-3 py-1.5 rounded-lg transition-all',
              pathname === href ? 'text-cream-300' : 'text-cream-400/40'
            )}
          >
            <Icon className="w-5 h-5" />
            <span className="text-[10px]">{label}</span>
          </Link>
        ))}
      </div>

      {/* Main */}
      <main className="flex-1 md:ml-56 p-6 pb-24 md:pb-6">
        {children}
      </main>
    </div>
  );
}
