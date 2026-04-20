'use client';
import { useStore } from '@/store';
import { formatPrice, getAverageRating } from '@/lib/utils';
import { motion } from 'framer-motion';
import { TrendingUp, ShoppingBag, Coffee, Star, Clock, Users } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { statusColors, statusLabels } from '@/lib/data';

export default function AdminDashboard() {
  const { orders, menuItems } = useStore();

  const totalRevenue = orders.filter(o => o.status !== 'cancelled').reduce((s, o) => s + o.totalAmount, 0);
  const activeOrders = orders.filter(o => ['pending', 'confirmed', 'preparing', 'ready'].includes(o.status));
  const completedOrders = orders.filter(o => o.status === 'completed');
  const availableItems = menuItems.filter(m => m.available).length;
  const avgRating = menuItems.flatMap(m => m.ratings).reduce((s, r, _, a) => s + r.score / a.length, 0);

  const stats = [
    { label: 'Total Revenue', value: formatPrice(totalRevenue), icon: TrendingUp, color: 'from-emerald-600/30 to-emerald-500/10', border: 'border-emerald-500/20', text: 'text-emerald-400' },
    { label: 'Active Orders', value: activeOrders.length, icon: ShoppingBag, color: 'from-amber-600/30 to-amber-500/10', border: 'border-amber-500/20', text: 'text-amber-400' },
    { label: 'Menu Items', value: `${availableItems}/${menuItems.length}`, icon: Coffee, color: 'from-blue-600/30 to-blue-500/10', border: 'border-blue-500/20', text: 'text-blue-400' },
    { label: 'Avg. Rating', value: avgRating > 0 ? avgRating.toFixed(1) + '★' : 'N/A', icon: Star, color: 'from-purple-600/30 to-purple-500/10', border: 'border-purple-500/20', text: 'text-purple-400' },
    { label: 'Completed', value: completedOrders.length, icon: Clock, color: 'from-cyan-600/30 to-cyan-500/10', border: 'border-cyan-500/20', text: 'text-cyan-400' },
    { label: 'Total Orders', value: orders.length, icon: Users, color: 'from-rose-600/30 to-rose-500/10', border: 'border-rose-500/20', text: 'text-rose-400' },
  ];

  const topItems = [...menuItems]
    .filter(m => m.ratings.length > 0)
    .sort((a, b) => getAverageRating(b.ratings) - getAverageRating(a.ratings))
    .slice(0, 5);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl font-bold text-cream-100 mb-1">Dashboard</h1>
        <p className="text-cream-400/50 text-sm">Welcome back! Here's what's happening at Brewhaus.</p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        {stats.map(({ label, value, icon: Icon, color, border, text }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
            className={`rounded-2xl p-5 bg-gradient-to-br ${color} border ${border}`}
          >
            <div className="flex items-start justify-between mb-3">
              <p className="text-xs text-cream-400/60">{label}</p>
              <Icon className={`w-4 h-4 ${text}`} />
            </div>
            <p className={`font-display text-2xl font-bold ${text}`}>{value}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Active orders */}
        <div className="glass rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-lg font-semibold text-cream-100">Active Orders</h2>
            <Link href="/admin/orders" className="text-xs text-cream-400/50 hover:text-cream-300 transition-colors">View all →</Link>
          </div>
          <div className="space-y-3">
            {activeOrders.length === 0 ? (
              <p className="text-cream-400/40 text-sm text-center py-6">No active orders right now</p>
            ) : (
              activeOrders.slice(0, 5).map((order) => (
                <div key={order.id} className="flex items-center justify-between glass-light rounded-xl px-4 py-3">
                  <div>
                    <p className="font-mono text-sm text-cream-200 font-medium">{order.id}</p>
                    <p className="text-xs text-cream-400/50">{order.customerName} · {order.items.length} items</p>
                  </div>
                  <div className="text-right">
                    <span className={`badge ${statusColors[order.status]} mb-1`}>{statusLabels[order.status]}</span>
                    <p className="text-xs text-cream-300">{formatPrice(order.totalAmount)}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Top rated items */}
        <div className="glass rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-lg font-semibold text-cream-100">Top Rated Items</h2>
            <Link href="/admin/menu" className="text-xs text-cream-400/50 hover:text-cream-300 transition-colors">Manage →</Link>
          </div>
          <div className="space-y-3">
            {topItems.length === 0 ? (
              <p className="text-cream-400/40 text-sm text-center py-6">No ratings yet</p>
            ) : (
              topItems.map((item, i) => (
                <div key={item.id} className="flex items-center gap-3 glass-light rounded-xl p-3">
                  <span className="font-mono text-xs text-cream-400/40 w-4">#{i + 1}</span>
                  <div className="relative w-10 h-10 rounded-lg overflow-hidden flex-shrink-0">
                    <Image src={item.image} alt={item.name} fill className="object-cover" sizes="40px" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-cream-200 truncate">{item.name}</p>
                    <p className="text-xs text-cream-400/50">{item.ratings.length} reviews</p>
                  </div>
                  <div className="text-right">
                    <p className="text-cream-300 font-semibold text-sm">
                      ★ {getAverageRating(item.ratings).toFixed(1)}
                    </p>
                    <p className="text-xs text-cream-400/50">{formatPrice(item.price)}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
