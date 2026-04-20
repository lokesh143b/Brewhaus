'use client';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { Clock, Plus, Star } from 'lucide-react';
import { MenuItem } from '@/types';
import { formatPrice, getAverageRating } from '@/lib/utils';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { useStore } from '@/store';
import toast from 'react-hot-toast';
import { v4 as uuidv4 } from 'uuid';

interface MenuCardProps {
  item: MenuItem;
  index?: number;
}

export function MenuCard({ item, index = 0 }: MenuCardProps) {
  const { addToCart, setCartOpen } = useStore();
  const avg = getAverageRating(item.ratings);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!item.available) return;
    addToCart({
      id: uuidv4(),
      menuItem: item,
      quantity: 1,
      selectedCustomizations: {},
      totalPrice: item.price,
    });
    toast.success(`${item.name} added to cart`, { icon: '☕' });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      className="card-lift"
    >
      <Link href={`/menu/${item.id}`}>
        <div
          className={cn(
            'relative rounded-2xl overflow-hidden group',
            'border border-cream-400/10 hover:border-cream-400/25 transition-all duration-300',
            !item.available && 'opacity-60'
          )}
          style={{ background: 'rgba(26,15,3,0.6)' }}
        >
          {/* Image */}
          <div className="relative h-48 overflow-hidden">
            <Image
              src={item.image}
              alt={item.name}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-espresso-900/80 to-transparent" />

            {/* Badges */}
            <div className="absolute top-3 left-3 flex gap-1.5 flex-wrap">
              {item.featured && (
                <span className="px-2 py-0.5 text-[10px] font-medium bg-cream-400/90 text-espresso-900 rounded-full">
                  Featured
                </span>
              )}
              {item.tags.includes('bestseller') && (
                <span className="px-2 py-0.5 text-[10px] font-medium bg-roast-medium/80 text-cream-100 rounded-full">
                  Bestseller
                </span>
              )}
              {item.tags.includes('limited') && (
                <span className="px-2 py-0.5 text-[10px] font-medium bg-red-900/80 text-red-200 rounded-full">
                  Limited
                </span>
              )}
              {!item.available && (
                <span className="px-2 py-0.5 text-[10px] font-medium bg-espresso-800/90 text-cream-400/60 rounded-full">
                  Unavailable
                </span>
              )}
            </div>

            {/* Quick add */}
            {item.available && (
              <button
                onClick={handleQuickAdd}
                className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-cream-300 text-espresso-900 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 hover:scale-110 shadow-lg"
              >
                <Plus className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Content */}
          <div className="p-4">
            <div className="flex items-start justify-between gap-2 mb-1.5">
              <h3 className="font-display font-semibold text-cream-100 text-base leading-tight">{item.name}</h3>
              <span className="font-body font-semibold text-cream-300 text-sm whitespace-nowrap">{formatPrice(item.price)}</span>
            </div>

            <p className="text-cream-400/60 text-xs leading-relaxed mb-3 line-clamp-2">{item.description}</p>

            <div className="flex items-center justify-between">
              {/* Rating */}
              <div className="flex items-center gap-1">
                <Star className="w-3 h-3 fill-cream-400 text-cream-400" />
                <span className="text-xs text-cream-300">{avg > 0 ? avg.toFixed(1) : 'New'}</span>
                {item.ratings.length > 0 && (
                  <span className="text-xs text-cream-400/40">({item.ratings.length})</span>
                )}
              </div>

              {/* Prep time */}
              <div className="flex items-center gap-1 text-cream-400/40">
                <Clock className="w-3 h-3" />
                <span className="text-xs">{item.preparationTime} min</span>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
