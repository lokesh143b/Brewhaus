'use client';
import { useParams, useRouter } from 'next/navigation';
import { useStore } from '@/store';
import { formatPrice, getAverageRating, formatDate } from '@/lib/utils';
import Image from 'next/image';
import { ArrowLeft, Clock, Flame, Plus, Minus, ShoppingBag, Star } from 'lucide-react';
import { StarRating } from '@/components/ui/StarRating';
import { useState } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { v4 as uuidv4 } from 'uuid';
import Link from 'next/link';

export default function MenuItemPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { menuItems, addToCart, setCartOpen, addRating, currentUser } = useStore();
  const item = menuItems.find((m) => m.id === id);

  const [qty, setQty] = useState(1);
  const [customizations, setCustomizations] = useState<Record<string, string>>({});
  const [instructions, setInstructions] = useState('');
  const [ratingScore, setRatingScore] = useState(0);
  const [ratingComment, setRatingComment] = useState('');
  const [showReviewForm, setShowReviewForm] = useState(false);

  if (!item) {
    return (
      <div className="min-h-screen flex items-center justify-center text-cream-400/60">
        <div className="text-center">
          <p className="text-5xl mb-4">☕</p>
          <p>Item not found.</p>
          <Link href="/menu" className="text-cream-300 underline mt-2 inline-block">Back to menu</Link>
        </div>
      </div>
    );
  }

  const avg = getAverageRating(item.ratings);

  const computedPrice = () => {
    let base = item.price;
    if (item.customizations) {
      for (const cust of item.customizations) {
        const selected = customizations[cust.id];
        if (selected) {
          const opt = cust.options.find((o) => o.id === selected);
          if (opt) base += opt.priceModifier;
        }
      }
    }
    return base * qty;
  };

  const handleAddToCart = () => {
    if (!item.available) return;
    const missing = item.customizations?.filter((c) => c.required && !customizations[c.id]);
    if (missing?.length) {
      toast.error(`Please select: ${missing.map((c) => c.name).join(', ')}`);
      return;
    }
    addToCart({
      id: uuidv4(),
      menuItem: item,
      quantity: qty,
      selectedCustomizations: customizations,
      totalPrice: computedPrice(),
      specialInstructions: instructions,
    });
    toast.success(`${item.name} added to cart! ☕`);
    setCartOpen(true);
  };

  const handleSubmitReview = () => {
    if (!ratingScore) { toast.error('Please select a rating'); return; }
    if (!ratingComment.trim()) { toast.error('Please write a comment'); return; }
    addRating(item.id, {
      userId: currentUser?.id || 'anon',
      userName: currentUser?.name || 'Anonymous Guest',
      score: ratingScore,
      comment: ratingComment,
      date: new Date().toISOString().split('T')[0],
    });
    toast.success('Thank you for your review!');
    setRatingScore(0);
    setRatingComment('');
    setShowReviewForm(false);
  };

  return (
    <div className="min-h-screen pt-16">
      <div className="max-w-6xl mx-auto px-4 py-10">
        {/* Back */}
        <button onClick={() => router.back()} className="flex items-center gap-2 text-cream-400/60 hover:text-cream-300 transition-colors mb-8 text-sm">
          <ArrowLeft className="w-4 h-4" /> Back to Menu
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="relative aspect-square rounded-3xl overflow-hidden"
          >
            <Image src={item.image} alt={item.name} fill className="object-cover" sizes="(max-width:1024px) 100vw, 50vw" />
            <div className="absolute inset-0 bg-gradient-to-t from-espresso-900/50 to-transparent" />
            <div className="absolute bottom-4 left-4 flex gap-2 flex-wrap">
              {item.tags.map((tag) => (
                <span key={tag} className="px-2.5 py-1 rounded-full text-xs font-medium glass text-cream-300 border border-cream-400/20">
                  #{tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col gap-6"
          >
            {/* Name & rating */}
            <div>
              {item.featured && (
                <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-cream-400/20 text-cream-300 border border-cream-400/30 mb-3">
                  ✦ Featured Item
                </span>
              )}
              <h1 className="font-display text-4xl font-bold text-cream-100 mb-2">{item.name}</h1>
              <p className="text-cream-400/60 leading-relaxed">{item.description}</p>
            </div>

            {/* Meta */}
            <div className="flex items-center gap-4 flex-wrap">
              <div className="flex items-center gap-1.5">
                <StarRating value={avg} readonly size="sm" />
                <span className="text-sm text-cream-300 font-medium">{avg > 0 ? avg.toFixed(1) : 'No ratings'}</span>
                <span className="text-xs text-cream-400/40">({item.ratings.length} reviews)</span>
              </div>
              <div className="flex items-center gap-1.5 text-cream-400/50 text-sm">
                <Clock className="w-4 h-4" /> {item.preparationTime} min prep
              </div>
              {item.calories && (
                <div className="flex items-center gap-1.5 text-cream-400/50 text-sm">
                  <Flame className="w-4 h-4" /> {item.calories} kcal
                </div>
              )}
            </div>

            {/* Customizations */}
            {item.customizations && item.customizations.length > 0 && (
              <div className="space-y-4">
                {item.customizations.map((cust) => (
                  <div key={cust.id}>
                    <p className="text-sm font-medium text-cream-200 mb-2">
                      {cust.name}
                      {cust.required && <span className="ml-1 text-red-400 text-xs">*</span>}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {cust.options.map((opt) => (
                        <button
                          key={opt.id}
                          onClick={() => setCustomizations((prev) => ({ ...prev, [cust.id]: opt.id }))}
                          className={`px-3.5 py-2 rounded-xl text-sm border transition-all duration-200 ${
                            customizations[cust.id] === opt.id
                              ? 'bg-cream-400/20 border-cream-400/50 text-cream-200'
                              : 'border-cream-400/10 text-cream-400/60 hover:border-cream-400/25 hover:text-cream-300'
                          }`}
                        >
                          {opt.label}
                          {opt.priceModifier !== 0 && (
                            <span className="ml-1 text-xs text-cream-400/50">
                              {opt.priceModifier > 0 ? '+' : ''}{formatPrice(opt.priceModifier)}
                            </span>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Special instructions */}
            <div>
              <p className="text-sm font-medium text-cream-200 mb-2">Special Instructions</p>
              <textarea
                value={instructions}
                onChange={(e) => setInstructions(e.target.value)}
                placeholder="Any special requests? (e.g. extra hot, no sugar...)"
                rows={2}
                className="w-full px-4 py-3 rounded-xl text-sm text-cream-100 placeholder-cream-400/30 bg-espresso-800/50 border border-cream-400/10 focus:outline-none focus:border-cream-400/30 resize-none transition-colors"
              />
            </div>

            {/* Qty + Price + Add to cart */}
            <div className="glass rounded-2xl p-4 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs text-cream-400/50 mb-0.5">Total Price</p>
                <p className="font-display text-3xl font-bold text-cream-300">{formatPrice(computedPrice())}</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 glass-light rounded-xl px-3 py-2">
                  <button onClick={() => setQty(Math.max(1, qty - 1))} className="text-cream-400 hover:text-cream-100">
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="text-cream-100 font-medium w-4 text-center">{qty}</span>
                  <button onClick={() => setQty(qty + 1)} className="text-cream-400 hover:text-cream-100">
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <button
                  onClick={handleAddToCart}
                  disabled={!item.available}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm text-espresso-900 transition-all hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{ background: 'linear-gradient(135deg, #e8c48a, #c9903a)' }}
                >
                  <ShoppingBag className="w-4 h-4" />
                  {item.available ? 'Add to Cart' : 'Unavailable'}
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Reviews section */}
        <div className="mt-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-display text-3xl font-bold text-cream-100">
              Reviews <span className="italic text-cream-300">({item.ratings.length})</span>
            </h2>
            {!showReviewForm && (
              <button
                onClick={() => setShowReviewForm(true)}
                className="flex items-center gap-2 px-4 py-2 rounded-xl glass-light text-cream-300 text-sm hover:bg-cream-400/10 transition-colors border border-cream-400/10"
              >
                <Star className="w-4 h-4" /> Write a Review
              </button>
            )}
          </div>

          {/* Review form */}
          {showReviewForm && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass rounded-2xl p-6 mb-8"
            >
              <h3 className="font-display text-xl font-semibold text-cream-100 mb-4">Your Review</h3>
              <div className="mb-4">
                <p className="text-sm text-cream-400/60 mb-2">Rating</p>
                <StarRating value={ratingScore} onChange={setRatingScore} size="lg" />
              </div>
              <textarea
                value={ratingComment}
                onChange={(e) => setRatingComment(e.target.value)}
                placeholder="Share your experience..."
                rows={3}
                className="w-full px-4 py-3 rounded-xl text-sm text-cream-100 placeholder-cream-400/30 bg-espresso-800/50 border border-cream-400/10 focus:outline-none focus:border-cream-400/30 resize-none mb-4"
              />
              <div className="flex gap-3">
                <button
                  onClick={handleSubmitReview}
                  className="px-6 py-2.5 rounded-xl font-medium text-sm text-espresso-900"
                  style={{ background: 'linear-gradient(135deg, #e8c48a, #c9903a)' }}
                >
                  Submit Review
                </button>
                <button
                  onClick={() => setShowReviewForm(false)}
                  className="px-6 py-2.5 rounded-xl font-medium text-sm glass-light text-cream-400 hover:text-cream-200 transition-colors border border-cream-400/10"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          )}

          {/* Reviews list */}
          <div className="space-y-4">
            {item.ratings.length === 0 ? (
              <div className="text-center py-12 text-cream-400/40">
                <Star className="w-8 h-8 mx-auto mb-3 opacity-30" />
                <p className="text-sm">No reviews yet. Be the first!</p>
              </div>
            ) : (
              item.ratings.map((r) => (
                <motion.div
                  key={r.id}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="glass rounded-xl p-5"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="font-medium text-cream-200 text-sm">{r.userName}</p>
                      <p className="text-xs text-cream-400/40">{formatDate(r.date)}</p>
                    </div>
                    <StarRating value={r.score} readonly size="sm" />
                  </div>
                  <p className="text-cream-400/70 text-sm leading-relaxed">{r.comment}</p>
                </motion.div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
