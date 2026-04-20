'use client';
import { useState } from 'react';
import { useStore } from '@/store';
import { formatPrice } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { Minus, Plus, Trash2, ArrowRight, ShoppingBag, CheckCircle } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';

type Step = 'cart' | 'details' | 'confirm';

export default function CartPage() {
  const { cart, removeFromCart, updateCartItemQuantity, cartTotal, clearCart, placeOrder, currentUser } = useStore();
  const router = useRouter();
  const total = cartTotal();
  const tax = total * 0.08;
  const grand = total + tax;

  const [step, setStep] = useState<Step>('cart');
  const [form, setForm] = useState({
    name: currentUser?.name || '',
    email: currentUser?.email || '',
    orderType: 'takeaway' as 'dine-in' | 'takeaway',
    tableNumber: '',
    notes: '',
  });
  const [placedOrder, setPlacedOrder] = useState<{ id: string } | null>(null);

  const handlePlaceOrder = () => {
    if (!form.name.trim() || !form.email.trim()) {
      toast.error('Please fill in your name and email');
      return;
    }
    const order = placeOrder({
      items: cart,
      status: 'pending',
      customerName: form.name,
      customerEmail: form.email,
      orderType: form.orderType,
      tableNumber: form.tableNumber,
      totalAmount: grand,
      notes: form.notes,
    });
    clearCart();
    setPlacedOrder({ id: order.id });
    setStep('confirm');
  };

  if (step === 'confirm' && placedOrder) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center px-4">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="max-w-md w-full text-center glass rounded-3xl p-12"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', delay: 0.2 }}
            className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
            style={{ background: 'linear-gradient(135deg, #e8c48a, #c9903a)' }}
          >
            <CheckCircle className="w-8 h-8 text-espresso-900" />
          </motion.div>
          <h2 className="font-display text-3xl font-bold text-cream-100 mb-2">Order Placed!</h2>
          <p className="text-cream-400/60 mb-2">Your order has been received.</p>
          <div className="glass-light rounded-xl px-6 py-4 my-6">
            <p className="text-xs text-cream-400/50 mb-1">Order ID</p>
            <p className="font-mono font-bold text-cream-300 text-xl">{placedOrder.id}</p>
          </div>
          <p className="text-sm text-cream-400/50 mb-8">Estimated ready in ~15 minutes. We'll have it waiting for you!</p>
          <div className="flex flex-col gap-3">
            <Link
              href="/orders"
              className="w-full py-3 rounded-xl font-semibold text-espresso-900 text-sm"
              style={{ background: 'linear-gradient(135deg, #e8c48a, #c9903a)' }}
            >
              Track My Order
            </Link>
            <Link href="/menu" className="w-full py-3 rounded-xl glass-light text-cream-300 text-sm border border-cream-400/10">
              Back to Menu
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  if (cart.length === 0 && step !== 'confirm') {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center px-4">
        <div className="text-center">
          <ShoppingBag className="w-16 h-16 text-cream-400/20 mx-auto mb-4" />
          <h2 className="font-display text-3xl font-bold text-cream-100 mb-2">Cart is empty</h2>
          <p className="text-cream-400/50 mb-8">Add some amazing items from our menu!</p>
          <Link href="/menu" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-semibold text-espresso-900 text-sm" style={{ background: 'linear-gradient(135deg, #e8c48a, #c9903a)' }}>
            Browse Menu <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-display text-4xl font-bold text-cream-100 mb-1">
            {step === 'cart' ? 'Your Cart' : 'Your Details'}
          </h1>
          <p className="text-cream-400/50 text-sm">{cart.length} {cart.length === 1 ? 'item' : 'items'} in your order</p>
        </div>

        {/* Step tabs */}
        <div className="flex gap-3 mb-8">
          {(['cart', 'details'] as Step[]).map((s, i) => (
            <button
              key={s}
              onClick={() => step === 'details' && s === 'cart' && setStep('cart')}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border transition-all ${
                step === s
                  ? 'border-cream-400/40 text-cream-200 bg-cream-400/10'
                  : step === 'details' && s === 'cart'
                  ? 'border-cream-400/20 text-cream-400/60 cursor-pointer hover:text-cream-300'
                  : 'border-cream-400/10 text-cream-400/30 cursor-default'
              }`}
            >
              <span className="w-5 h-5 rounded-full flex items-center justify-center text-xs" style={{ background: step === s ? 'rgba(201,144,58,0.3)' : 'rgba(255,255,255,0.05)' }}>
                {i + 1}
              </span>
              {s === 'cart' ? 'Cart' : 'Details'}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-4">
            <AnimatePresence mode="wait">
              {step === 'cart' && (
                <motion.div key="cart" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }} className="space-y-3">
                  {cart.map((item) => (
                    <div key={item.id} className="glass rounded-2xl p-4 flex gap-4">
                      <div className="relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                        <Image src={item.menuItem.image} alt={item.menuItem.name} fill className="object-cover" sizes="80px" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between gap-2">
                          <h3 className="font-display font-semibold text-cream-100">{item.menuItem.name}</h3>
                          <p className="text-cream-300 font-semibold whitespace-nowrap">{formatPrice(item.totalPrice)}</p>
                        </div>
                        {Object.values(item.selectedCustomizations).length > 0 && (
                          <p className="text-xs text-cream-400/50 mt-0.5">{Object.values(item.selectedCustomizations).join(' · ')}</p>
                        )}
                        {item.specialInstructions && (
                          <p className="text-xs text-cream-400/40 italic mt-0.5">{item.specialInstructions}</p>
                        )}
                        <div className="flex items-center justify-between mt-3">
                          <div className="flex items-center gap-2 glass-light rounded-lg px-2 py-1">
                            <button onClick={() => updateCartItemQuantity(item.id, item.quantity - 1)} className="text-cream-400 hover:text-cream-100 transition-colors">
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="text-cream-100 text-sm font-medium w-4 text-center">{item.quantity}</span>
                            <button onClick={() => updateCartItemQuantity(item.id, item.quantity + 1)} className="text-cream-400 hover:text-cream-100 transition-colors">
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <button onClick={() => removeFromCart(item.id)} className="text-cream-400/30 hover:text-red-400 transition-colors">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}

              {step === 'details' && (
                <motion.div key="details" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} className="glass rounded-2xl p-6 space-y-5">
                  <h3 className="font-display text-xl font-semibold text-cream-100">Contact Details</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs text-cream-400/60 mb-1.5 block">Full Name *</label>
                      <input
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Your name"
                        className="w-full px-4 py-3 rounded-xl text-sm text-cream-100 placeholder-cream-400/30 bg-espresso-800/60 border border-cream-400/10 focus:outline-none focus:border-cream-400/30 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-cream-400/60 mb-1.5 block">Email *</label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@example.com"
                        className="w-full px-4 py-3 rounded-xl text-sm text-cream-100 placeholder-cream-400/30 bg-espresso-800/60 border border-cream-400/10 focus:outline-none focus:border-cream-400/30 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs text-cream-400/60 mb-2 block">Order Type</label>
                    <div className="grid grid-cols-2 gap-3">
                      {(['takeaway', 'dine-in'] as const).map((type) => (
                        <button
                          key={type}
                          onClick={() => setForm({ ...form, orderType: type })}
                          className={`py-3 rounded-xl text-sm font-medium border capitalize transition-all ${
                            form.orderType === type
                              ? 'border-cream-400/50 bg-cream-400/15 text-cream-200'
                              : 'border-cream-400/10 text-cream-400/50 hover:border-cream-400/25'
                          }`}
                        >
                          {type === 'dine-in' ? '🪑 Dine In' : '🥡 Takeaway'}
                        </button>
                      ))}
                    </div>
                  </div>

                  {form.orderType === 'dine-in' && (
                    <div>
                      <label className="text-xs text-cream-400/60 mb-1.5 block">Table Number</label>
                      <input
                        value={form.tableNumber}
                        onChange={(e) => setForm({ ...form, tableNumber: e.target.value })}
                        placeholder="e.g. Table 5"
                        className="w-full px-4 py-3 rounded-xl text-sm text-cream-100 placeholder-cream-400/30 bg-espresso-800/60 border border-cream-400/10 focus:outline-none focus:border-cream-400/30 transition-colors"
                      />
                    </div>
                  )}

                  <div>
                    <label className="text-xs text-cream-400/60 mb-1.5 block">Additional Notes</label>
                    <textarea
                      value={form.notes}
                      onChange={(e) => setForm({ ...form, notes: e.target.value })}
                      placeholder="Any special requests for your order..."
                      rows={3}
                      className="w-full px-4 py-3 rounded-xl text-sm text-cream-100 placeholder-cream-400/30 bg-espresso-800/60 border border-cream-400/10 focus:outline-none focus:border-cream-400/30 resize-none transition-colors"
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Order summary */}
          <div className="lg:col-span-1">
            <div className="glass rounded-2xl p-5 sticky top-24">
              <h3 className="font-display text-lg font-semibold text-cream-100 mb-4">Order Summary</h3>
              <div className="space-y-2 text-sm mb-4">
                {cart.map((item) => (
                  <div key={item.id} className="flex justify-between text-cream-400/60">
                    <span className="truncate mr-2">{item.quantity}× {item.menuItem.name}</span>
                    <span className="whitespace-nowrap">{formatPrice(item.totalPrice)}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-cream-400/10 pt-4 space-y-2 text-sm">
                <div className="flex justify-between text-cream-400/60">
                  <span>Subtotal</span>
                  <span>{formatPrice(total)}</span>
                </div>
                <div className="flex justify-between text-cream-400/60">
                  <span>Tax (8%)</span>
                  <span>{formatPrice(tax)}</span>
                </div>
                <div className="flex justify-between font-bold text-cream-100 pt-2 border-t border-cream-400/10">
                  <span className="font-display text-base">Total</span>
                  <span className="font-display text-base text-cream-300">{formatPrice(grand)}</span>
                </div>
              </div>

              <div className="mt-5 space-y-3">
                {step === 'cart' && (
                  <button
                    onClick={() => setStep('details')}
                    className="w-full py-3.5 rounded-xl font-semibold text-sm text-espresso-900 flex items-center justify-center gap-2"
                    style={{ background: 'linear-gradient(135deg, #e8c48a, #c9903a)' }}
                  >
                    Continue <ArrowRight className="w-4 h-4" />
                  </button>
                )}
                {step === 'details' && (
                  <button
                    onClick={handlePlaceOrder}
                    className="w-full py-3.5 rounded-xl font-semibold text-sm text-espresso-900 flex items-center justify-center gap-2"
                    style={{ background: 'linear-gradient(135deg, #e8c48a, #c9903a)' }}
                  >
                    Place Order <CheckCircle className="w-4 h-4" />
                  </button>
                )}
                <Link href="/menu" className="block w-full py-3 rounded-xl glass-light text-cream-400 text-sm text-center border border-cream-400/10 hover:text-cream-200 transition-colors">
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
