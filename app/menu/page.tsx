'use client';
import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { useStore } from '@/store';
import { MenuCard } from '@/components/menu/MenuCard';
import { categories } from '@/lib/data';
import { searchMenuItems } from '@/lib/utils';
import { Category } from '@/types';

export default function MenuPage() {
  const { menuItems, activeCategory, setActiveCategory } = useStore();
  const [search, setSearch] = useState('');
  const [showAvailableOnly, setShowAvailableOnly] = useState(false);
  const [sortBy, setSortBy] = useState<'default' | 'price-asc' | 'price-desc' | 'rating'>('default');
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    let items = menuItems;
    if (activeCategory !== 'all') items = items.filter((m) => m.category === activeCategory as Category);
    if (showAvailableOnly) items = items.filter((m) => m.available);
    if (search) items = searchMenuItems(items, search);
    if (sortBy === 'price-asc') items = [...items].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') items = [...items].sort((a, b) => b.price - a.price);
    if (sortBy === 'rating') {
      items = [...items].sort((a, b) => {
        const ra = a.ratings.length ? a.ratings.reduce((s, r) => s + r.score, 0) / a.ratings.length : 0;
        const rb = b.ratings.length ? b.ratings.reduce((s, r) => s + r.score, 0) / b.ratings.length : 0;
        return rb - ra;
      });
    }
    return items;
  }, [menuItems, activeCategory, search, showAvailableOnly, sortBy]);

  return (
    <div className="min-h-screen pt-20">
      {/* Header */}
      <div className="relative py-16 px-4 text-center overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 100%, rgba(201,144,58,0.07) 0%, transparent 70%)' }}
        />
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-xs tracking-[0.25em] uppercase text-cream-400/50 mb-3"
        >
          Brewhaus Coffee
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="font-display text-5xl md:text-6xl font-bold text-cream-100"
        >
          Our <span className="italic text-cream-300">Menu</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-cream-400/50 mt-3 max-w-md mx-auto"
        >
          {menuItems.length} items crafted with single-origin beans and seasonal ingredients
        </motion.p>
      </div>

      {/* Controls */}
      <div className="sticky top-16 z-30 px-4 py-3 glass border-b border-cream-400/10">
        <div className="max-w-7xl mx-auto space-y-3">
          {/* Search + Filter toggle */}
          <div className="flex gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-cream-400/40" />
              <input
                type="text"
                placeholder="Search menu..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-9 py-2.5 rounded-xl text-sm text-cream-100 placeholder-cream-400/40 bg-espresso-800/50 border border-cream-400/10 focus:outline-none focus:border-cream-400/30 transition-colors"
              />
              {search && (
                <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-cream-400/40 hover:text-cream-400">
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm border transition-all ${showFilters ? 'border-cream-400/40 text-cream-300 bg-cream-400/10' : 'border-cream-400/10 text-cream-400/60 hover:border-cream-400/20'}`}
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filters
            </button>
          </div>

          {/* Filter row */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="flex flex-wrap gap-3 py-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={showAvailableOnly}
                      onChange={(e) => setShowAvailableOnly(e.target.checked)}
                      className="w-4 h-4 rounded accent-cream-400"
                    />
                    <span className="text-sm text-cream-300">Available only</span>
                  </label>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                    className="px-3 py-1.5 rounded-lg text-sm bg-espresso-800/70 border border-cream-400/10 text-cream-300 focus:outline-none"
                  >
                    <option value="default">Sort: Default</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="rating">Highest Rated</option>
                  </select>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Categories */}
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                  activeCategory === cat.id
                    ? 'bg-gradient-to-r from-roast-medium to-cream-400 text-espresso-900'
                    : 'glass-light text-cream-400/60 hover:text-cream-300 hover:bg-cream-400/10'
                }`}
              >
                <span>{cat.emoji}</span>
                <span>{cat.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-4 py-10">
        {filtered.length === 0 ? (
          <div className="text-center py-24 text-cream-400/40">
            <p className="text-4xl mb-4">☕</p>
            <p className="font-display text-xl font-semibold text-cream-300 mb-2">Nothing found</p>
            <p className="text-sm">Try adjusting your search or filters</p>
          </div>
        ) : (
          <>
            <p className="text-xs text-cream-400/40 mb-6">{filtered.length} items</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {filtered.map((item, i) => (
                <MenuCard key={item.id} item={item} index={i} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
