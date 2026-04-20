'use client';
import { useStore } from '@/store';
import { formatPrice, getAverageRating } from '@/lib/utils';
import { motion } from 'framer-motion';
import { TrendingUp, Award, Coffee, Star } from 'lucide-react';
import { categories } from '@/lib/data';

export default function AdminAnalyticsPage() {
  const { orders, menuItems } = useStore();

  const completedOrders = orders.filter(o => o.status !== 'cancelled');
  const totalRevenue = completedOrders.reduce((s, o) => s + o.totalAmount, 0);
  const avgOrderValue = completedOrders.length ? totalRevenue / completedOrders.length : 0;

  // Items sold count
  const soldMap: Record<string, number> = {};
  completedOrders.forEach(o => o.items.forEach(i => {
    soldMap[i.menuItem.id] = (soldMap[i.menuItem.id] || 0) + i.quantity;
  }));
  const topSelling = Object.entries(soldMap)
    .sort(([,a],[,b]) => b - a)
    .slice(0, 5)
    .map(([id, count]) => ({ item: menuItems.find(m => m.id === id)!, count }))
    .filter(({ item }) => item);

  // Revenue by category
  const catRevenue: Record<string, number> = {};
  completedOrders.forEach(o => o.items.forEach(i => {
    const cat = i.menuItem.category;
    catRevenue[cat] = (catRevenue[cat] || 0) + i.totalPrice;
  }));
  const maxCatRev = Math.max(...Object.values(catRevenue), 1);

  // Orders over time (last 7 days)
  const last7 = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    return d.toISOString().split('T')[0];
  });
  const ordersByDay = last7.map(day => ({
    day: new Date(day).toLocaleDateString('en', { weekday: 'short' }),
    count: orders.filter(o => o.createdAt.startsWith(day)).length,
    revenue: orders.filter(o => o.createdAt.startsWith(day) && o.status !== 'cancelled').reduce((s, o) => s + o.totalAmount, 0),
  }));
  const maxDayOrders = Math.max(...ordersByDay.map(d => d.count), 1);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl font-bold text-cream-100">Analytics</h1>
        <p className="text-cream-400/50 text-sm">Store performance overview</p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Revenue', value: formatPrice(totalRevenue), icon: TrendingUp, color: 'text-emerald-400' },
          { label: 'Total Orders', value: orders.length, icon: Coffee, color: 'text-amber-400' },
          { label: 'Avg Order Value', value: formatPrice(avgOrderValue), icon: Award, color: 'text-blue-400' },
          { label: 'Menu Rating', value: menuItems.flatMap(m=>m.ratings).length > 0 ? (menuItems.flatMap(m=>m.ratings).reduce((s,r)=>s+r.score,0)/menuItems.flatMap(m=>m.ratings).length).toFixed(1)+'★' : 'N/A', icon: Star, color: 'text-purple-400' },
        ].map(({ label, value, icon: Icon, color }, i) => (
          <motion.div key={label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }} className="glass rounded-2xl p-5">
            <div className="flex items-start justify-between mb-3">
              <p className="text-xs text-cream-400/50">{label}</p>
              <Icon className={`w-4 h-4 ${color}`} />
            </div>
            <p className={`font-display text-2xl font-bold ${color}`}>{value}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Orders per day chart */}
        <div className="glass rounded-2xl p-5">
          <h2 className="font-display text-lg font-semibold text-cream-100 mb-5">Orders — Last 7 Days</h2>
          <div className="flex items-end gap-2 h-32">
            {ordersByDay.map(({ day, count }) => (
              <div key={day} className="flex-1 flex flex-col items-center gap-1.5">
                <span className="text-xs text-cream-300 font-medium">{count > 0 ? count : ''}</span>
                <div className="w-full rounded-t-lg transition-all duration-500" style={{
                  height: `${(count / maxDayOrders) * 100}%`,
                  minHeight: count > 0 ? '8px' : '2px',
                  background: count > 0 ? 'linear-gradient(to top, #8b5e2a, #e8c48a)' : 'rgba(255,255,255,0.05)',
                }} />
                <span className="text-[10px] text-cream-400/40">{day}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Revenue by category */}
        <div className="glass rounded-2xl p-5">
          <h2 className="font-display text-lg font-semibold text-cream-100 mb-5">Revenue by Category</h2>
          <div className="space-y-3">
            {categories.filter(c => c.id !== 'all').map(cat => {
              const rev = catRevenue[cat.id] || 0;
              const pct = (rev / maxCatRev) * 100;
              return (
                <div key={cat.id}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-cream-300">{cat.emoji} {cat.label}</span>
                    <span className="text-cream-400/60">{formatPrice(rev)}</span>
                  </div>
                  <div className="h-2 bg-espresso-800 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{ width: `${pct}%`, background: 'linear-gradient(to right, #8b5e2a, #e8c48a)' }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Top selling items */}
        <div className="glass rounded-2xl p-5">
          <h2 className="font-display text-lg font-semibold text-cream-100 mb-5">Top Selling Items</h2>
          {topSelling.length === 0 ? (
            <p className="text-cream-400/40 text-sm text-center py-6">No sales data yet</p>
          ) : (
            <div className="space-y-3">
              {topSelling.map(({ item, count }, i) => (
                <div key={item.id} className="flex items-center gap-3">
                  <span className="font-mono text-xs text-cream-400/40 w-4">#{i+1}</span>
                  <div className="flex-1">
                    <div className="flex justify-between mb-1">
                      <span className="text-sm text-cream-200">{item.name}</span>
                      <span className="text-xs text-cream-400/60">{count} sold</span>
                    </div>
                    <div className="h-1.5 bg-espresso-800 rounded-full overflow-hidden">
                      <div className="h-full rounded-full" style={{ width: `${(count / (topSelling[0]?.count || 1)) * 100}%`, background: 'linear-gradient(to right, #8b5e2a, #e8c48a)' }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Top rated items */}
        <div className="glass rounded-2xl p-5">
          <h2 className="font-display text-lg font-semibold text-cream-100 mb-5">Highest Rated</h2>
          <div className="space-y-3">
            {[...menuItems].filter(m => m.ratings.length > 0).sort((a,b) => getAverageRating(b.ratings) - getAverageRating(a.ratings)).slice(0,5).map((item, i) => {
              const avg = getAverageRating(item.ratings);
              return (
                <div key={item.id} className="flex items-center justify-between glass-light rounded-lg px-4 py-2.5">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-cream-400/40 w-4">#{i+1}</span>
                    <p className="text-sm text-cream-200">{item.name}</p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="flex">
                      {[1,2,3,4,5].map(s => (
                        <span key={s} className={`text-xs ${s <= Math.round(avg) ? 'text-cream-400' : 'text-espresso-700'}`}>★</span>
                      ))}
                    </div>
                    <span className="text-xs text-cream-300 font-medium">{avg.toFixed(1)}</span>
                  </div>
                </div>
              );
            })}
            {menuItems.filter(m => m.ratings.length > 0).length === 0 && (
              <p className="text-cream-400/40 text-sm text-center py-6">No ratings yet</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
