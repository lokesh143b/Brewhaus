'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { useStore } from '@/store';
import { formatPrice } from '@/lib/utils';
import Image from 'next/image';
import Link from 'next/link';

export function CartDrawer() {
  const { isCartOpen, setCartOpen, cart, removeFromCart, updateCartItemQuantity, cartTotal, clearCart } = useStore();
  const total = cartTotal();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[60]"
            onClick={() => setCartOpen(false)}
          />
          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed top-0 right-0 h-full w-full max-w-md z-[70] flex flex-col"
            style={{ background: '#120a04', borderLeft: '1px solid rgba(201,144,58,0.15)' }}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-5 border-b border-cream-400/10">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-cream-300" />
                <h2 className="font-display text-xl font-semibold text-cream-100">Your Order</h2>
                {cart.length > 0 && (
                  <span className="ml-1 px-2 py-0.5 bg-roast-medium/30 text-cream-300 text-xs rounded-full">
                    {cart.reduce((s, i) => s + i.quantity, 0)} items
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2">
                {cart.length > 0 && (
                  <button onClick={clearCart} className="text-xs text-cream-400/50 hover:text-red-400 transition-colors flex items-center gap-1">
                    <Trash2 className="w-3 h-3" /> Clear
                  </button>
                )}
                <button
                  onClick={() => setCartOpen(false)}
                  className="w-8 h-8 rounded-full glass-light flex items-center justify-center hover:bg-cream-400/10 transition-colors"
                >
                  <X className="w-4 h-4 text-cream-300" />
                </button>
              </div>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              <AnimatePresence mode="popLayout">
                {cart.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex flex-col items-center justify-center h-64 gap-4 text-cream-400/40"
                  >
                    <ShoppingBag className="w-12 h-12" />
                    <p className="font-body text-sm">Your cart is empty</p>
                    <button
                      onClick={() => setCartOpen(false)}
                      className="text-xs text-cream-300 hover:text-cream-100 underline underline-offset-2"
                    >
                      Browse the menu →
                    </button>
                  </motion.div>
                ) : (
                  cart.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="flex gap-3 p-3 rounded-xl glass-light"
                    >
                      <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                        <Image
                          src={item.menuItem.image}
                          alt={item.menuItem.name}
                          fill
                          className="object-cover"
                          sizes="64px"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-body font-medium text-cream-100 text-sm truncate">{item.menuItem.name}</p>
                        {Object.entries(item.selectedCustomizations).length > 0 && (
                          <p className="text-xs text-cream-400/50 mt-0.5 truncate">
                            {Object.values(item.selectedCustomizations).join(', ')}
                          </p>
                        )}
                        {item.specialInstructions && (
                          <p className="text-xs text-cream-400/40 mt-0.5 italic truncate">{item.specialInstructions}</p>
                        )}
                        <p className="text-sm font-medium text-cream-300 mt-1">{formatPrice(item.totalPrice)}</p>
                      </div>
                      <div className="flex flex-col items-end justify-between gap-2">
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-cream-400/30 hover:text-red-400 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => updateCartItemQuantity(item.id, item.quantity - 1)}
                            className="w-6 h-6 rounded-full glass flex items-center justify-center hover:bg-cream-400/10 transition-colors"
                          >
                            <Minus className="w-3 h-3 text-cream-300" />
                          </button>
                          <span className="text-sm text-cream-100 w-4 text-center">{item.quantity}</span>
                          <button
                            onClick={() => updateCartItemQuantity(item.id, item.quantity + 1)}
                            className="w-6 h-6 rounded-full glass flex items-center justify-center hover:bg-cream-400/10 transition-colors"
                          >
                            <Plus className="w-3 h-3 text-cream-300" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="p-5 border-t border-cream-400/10 space-y-4">
                <div className="flex justify-between text-sm text-cream-400/60">
                  <span>Subtotal</span>
                  <span>{formatPrice(total)}</span>
                </div>
                <div className="flex justify-between text-sm text-cream-400/60">
                  <span>Tax (8%)</span>
                  <span>{formatPrice(total * 0.08)}</span>
                </div>
                <div className="flex justify-between font-semibold text-cream-100 border-t border-cream-400/10 pt-3">
                  <span className="font-display text-lg">Total</span>
                  <span className="font-display text-lg text-cream-300">{formatPrice(total * 1.08)}</span>
                </div>
                <Link
                  href="/cart"
                  onClick={() => setCartOpen(false)}
                  className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-gradient-to-r from-roast-medium to-cream-400 text-espresso-900 font-semibold text-sm hover:opacity-90 transition-opacity"
                >
                  Proceed to Checkout
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
