'use client';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Star, Clock, MapPin, Coffee } from 'lucide-react';
import { useStore } from '@/store';
import { MenuCard } from '@/components/menu/MenuCard';
import { getAverageRating } from '@/lib/utils';

const stats = [
  { value: '200+', label: 'Menu Items' },
  { value: '4.9★', label: 'Average Rating' },
  { value: '15 min', label: 'Avg. Wait Time' },
  { value: '100%', label: 'Ethically Sourced' },
];

export default function HomePage() {
  const { menuItems } = useStore();
  const featured = menuItems.filter((m) => m.featured && m.available).slice(0, 3);
  const topRated = [...menuItems]
    .filter((m) => m.ratings.length > 0)
    .sort((a, b) => getAverageRating(b.ratings) - getAverageRating(a.ratings))
    .slice(0, 3);

  return (
    <div className="grain">
      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* BG Image */}
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1600&q=80"
            alt="Coffee shop atmosphere"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-espresso-900/70 via-espresso-900/60 to-espresso-900" />
        </div>

        {/* Steam particles */}
        <div className="absolute bottom-1/3 left-1/2 -translate-x-20 pointer-events-none">
          <div className="relative">
            <div className="w-1 h-8 bg-white/20 rounded-full steam-1" />
            <div className="absolute left-4 top-2 w-1 h-6 bg-white/15 rounded-full steam-2" />
            <div className="absolute -left-3 top-1 w-0.5 h-5 bg-white/10 rounded-full steam-3" />
          </div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-light mb-6 text-xs font-medium text-cream-300 tracking-wide"
          >
            <Coffee className="w-3 h-3" />
            Specialty Coffee & Artisan Pastries
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display text-6xl md:text-8xl font-bold text-cream-100 leading-none mb-6"
          >
            Crafted with
            <br />
            <span
              className="italic"
              style={{
                background: 'linear-gradient(135deg, #e8c48a 0%, #c9903a 50%, #dba85a 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Obsession.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-cream-400/70 text-lg md:text-xl max-w-xl mx-auto mb-10 leading-relaxed font-body"
          >
            Every cup tells a story. From single-origin Ethiopian espresso to handcrafted seasonal specials — this is coffee the way it was meant to be.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              href="/menu"
              className="flex items-center gap-2 px-8 py-3.5 rounded-full text-espresso-900 font-semibold text-sm transition-all duration-300 hover:scale-105 hover:shadow-2xl"
              style={{ background: 'linear-gradient(135deg, #e8c48a, #c9903a)' }}
            >
              Explore Menu
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/orders"
              className="flex items-center gap-2 px-8 py-3.5 rounded-full glass-light text-cream-200 font-medium text-sm hover:bg-cream-400/10 transition-all duration-300"
            >
              Track Order
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto"
          >
            {stats.map(({ value, label }) => (
              <div key={label} className="glass-light rounded-xl px-4 py-3 text-center">
                <p className="font-display font-bold text-xl text-cream-300">{value}</p>
                <p className="text-xs text-cream-400/50 mt-0.5">{label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-cream-400/30">
          <div className="w-px h-12 bg-gradient-to-b from-transparent to-cream-400/30" />
          <span className="text-[10px] tracking-widest uppercase rotate-0">Scroll</span>
        </div>
      </section>

      {/* ── FEATURED SECTION ── */}
      <section className="py-24 px-4 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-end justify-between mb-10"
        >
          <div>
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-cream-400/50 mb-2">Handpicked</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-cream-100">
              Featured <span className="italic text-cream-300">Today</span>
            </h2>
          </div>
          <Link
            href="/menu"
            className="hidden sm:flex items-center gap-2 text-sm text-cream-400/60 hover:text-cream-300 transition-colors"
          >
            View all <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((item, i) => (
            <MenuCard key={item.id} item={item} index={i} />
          ))}
        </div>
      </section>

      {/* ── ATMOSPHERE BANNER ── */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1600&q=80"
            alt="Coffee shop interior"
            fill
            className="object-cover opacity-30"
          />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(13,7,2,0.9) 0%, rgba(74,42,10,0.4) 100%)' }} />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <p className="text-xs tracking-[0.3em] uppercase text-cream-400/50 mb-4">Our Promise</p>
            <h2 className="font-display text-5xl md:text-6xl font-bold text-cream-100 leading-tight mb-6">
              "Good coffee takes<br />
              <span className="italic text-cream-300">time and intention."</span>
            </h2>
            <p className="text-cream-400/60 max-w-lg mx-auto leading-relaxed mb-10">
              We source our beans from smallholder farms across Ethiopia, Colombia, and Sumatra — paying above fair-trade prices to ensure quality that starts at the root.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <div className="flex items-center gap-2 glass-light px-5 py-2.5 rounded-full text-sm text-cream-300">
                <MapPin className="w-4 h-4 text-cream-400" />
                <span>Hyderabad, Telangana</span>
              </div>
              <div className="flex items-center gap-2 glass-light px-5 py-2.5 rounded-full text-sm text-cream-300">
                <Clock className="w-4 h-4 text-cream-400" />
                <span>Mon–Sun · 7AM – 10PM</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── TOP RATED ── */}
      {topRated.length > 0 && (
        <section className="py-24 px-4 max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-cream-400/50 mb-2">Community Favourites</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-cream-100">
              Top <span className="italic text-cream-300">Rated</span>
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {topRated.map((item, i) => (
              <MenuCard key={item.id} item={item} index={i} />
            ))}
          </div>
        </section>
      )}

      {/* ── CTA ── */}
      <section className="py-24 px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto text-center glass rounded-3xl p-12"
        >
          <Coffee className="w-10 h-10 text-cream-300 mx-auto mb-4" />
          <h2 className="font-display text-4xl font-bold text-cream-100 mb-3">Ready to Order?</h2>
          <p className="text-cream-400/60 mb-8 leading-relaxed">
            Browse our full menu, customize your drinks, and have your order ready in minutes. Skip the queue.
          </p>
          <Link
            href="/menu"
            className="inline-flex items-center gap-2 px-10 py-4 rounded-full text-espresso-900 font-semibold transition-all duration-300 hover:scale-105"
            style={{ background: 'linear-gradient(135deg, #e8c48a, #c9903a)' }}
          >
            Order Now <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
