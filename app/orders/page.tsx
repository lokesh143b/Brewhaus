'use client';
import { useStore } from '@/store';
import { formatPrice, formatDate, formatTime, getTimeUntilReady } from '@/lib/utils';
import { statusColors, statusLabels } from '@/lib/data';
import { motion } from 'framer-motion';
import { Package, Clock, Coffee, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

const statusSteps = ['pending', 'confirmed', 'preparing', 'ready', 'completed'];

export default function OrdersPage() {
  const { orders } = useStore();

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-10">
          <p className="text-xs tracking-[0.25em] uppercase text-cream-400/50 mb-2">Your History</p>
          <h1 className="font-display text-5xl font-bold text-cream-100">
            My <span className="italic text-cream-300">Orders</span>
          </h1>
        </div>

        {orders.length === 0 ? (
          <div className="text-center py-24">
            <Package className="w-16 h-16 text-cream-400/20 mx-auto mb-4" />
            <h2 className="font-display text-2xl font-semibold text-cream-300 mb-2">No orders yet</h2>
            <p className="text-cream-400/50 mb-8 text-sm">Your past orders will appear here</p>
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-semibold text-espresso-900 text-sm"
              style={{ background: 'linear-gradient(135deg, #e8c48a, #c9903a)' }}
            >
              Order Now <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order, i) => {
              const isActive = !['completed', 'cancelled'].includes(order.status);
              const stepIndex = statusSteps.indexOf(order.status);
              return (
                <motion.div
                  key={order.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="glass rounded-2xl overflow-hidden"
                >
                  {/* Order header */}
                  <div className="p-5 flex flex-wrap items-center justify-between gap-3 border-b border-cream-400/10">
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <span className="font-mono text-cream-300 font-bold">{order.id}</span>
                        <span className={`badge ${statusColors[order.status]}`}>
                          {statusLabels[order.status]}
                        </span>
                      </div>
                      <p className="text-xs text-cream-400/40">
                        Placed {formatDate(order.createdAt)} at {formatTime(order.createdAt)} · {order.orderType === 'dine-in' ? `🪑 Dine-in ${order.tableNumber ? `(Table ${order.tableNumber})` : ''}` : '🥡 Takeaway'}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-display text-2xl font-bold text-cream-300">{formatPrice(order.totalAmount)}</p>
                      {isActive && (
                        <div className="flex items-center gap-1 text-xs text-cream-400/50 justify-end mt-0.5">
                          <Clock className="w-3 h-3" />
                          <span>{getTimeUntilReady(order.estimatedReadyTime)}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Progress bar (active orders) */}
                  {isActive && order.status !== 'cancelled' && (
                    <div className="px-5 py-4 border-b border-cream-400/10">
                      <div className="flex items-center justify-between mb-2">
                        {statusSteps.slice(0, -1).map((s, idx) => {
                          const reached = idx <= stepIndex;
                          const active = idx === stepIndex;
                          return (
                            <div key={s} className="flex items-center flex-1">
                              <div className={`flex flex-col items-center gap-1 ${idx === statusSteps.length - 2 ? '' : 'flex-1'}`}>
                                <div
                                  className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-500 ${
                                    active
                                      ? 'bg-gradient-to-br from-cream-300 to-roast-medium text-espresso-900 scale-110 shadow-lg'
                                      : reached
                                      ? 'bg-roast-medium/60 text-cream-300'
                                      : 'bg-espresso-800 text-cream-400/30'
                                  }`}
                                >
                                  {reached && !active ? '✓' : idx + 1}
                                </div>
                                <span className={`text-[9px] hidden sm:block whitespace-nowrap ${active ? 'text-cream-300' : reached ? 'text-cream-400/50' : 'text-cream-400/20'}`}>
                                  {statusLabels[s]}
                                </span>
                              </div>
                              {idx < statusSteps.length - 2 && (
                                <div className={`h-0.5 flex-1 mx-1 transition-all duration-500 ${idx < stepIndex ? 'bg-roast-medium/60' : 'bg-espresso-800'}`} />
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Items */}
                  <div className="p-5">
                    <div className="flex flex-wrap gap-3 mb-3">
                      {order.items.map((ci) => (
                        <div key={ci.id} className="flex items-center gap-2 glass-light rounded-lg px-3 py-2">
                          <div className="relative w-8 h-8 rounded overflow-hidden">
                            <Image src={ci.menuItem.image} alt={ci.menuItem.name} fill className="object-cover" sizes="32px" />
                          </div>
                          <div>
                            <p className="text-xs font-medium text-cream-200">{ci.quantity}× {ci.menuItem.name}</p>
                            {Object.values(ci.selectedCustomizations).length > 0 && (
                              <p className="text-[10px] text-cream-400/40">{Object.values(ci.selectedCustomizations).join(', ')}</p>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                    {order.notes && (
                      <p className="text-xs text-cream-400/40 italic">Note: {order.notes}</p>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
