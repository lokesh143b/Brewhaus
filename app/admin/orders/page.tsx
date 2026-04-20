'use client';
import { useStore } from '@/store';
import { formatPrice, formatDate, formatTime } from '@/lib/utils';
import { statusColors, statusLabels } from '@/lib/data';
import { motion } from 'framer-motion';
import { ChevronDown, Clock } from 'lucide-react';
import Image from 'next/image';
import { OrderStatus } from '@/types';
import toast from 'react-hot-toast';
import { useState } from 'react';

const allStatuses: OrderStatus[] = ['pending', 'confirmed', 'preparing', 'ready', 'completed', 'cancelled'];
const nextStatus: Partial<Record<OrderStatus, OrderStatus>> = {
  pending: 'confirmed',
  confirmed: 'preparing',
  preparing: 'ready',
  ready: 'completed',
};

export default function AdminOrdersPage() {
  const { orders, updateOrderStatus } = useStore();
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [expanded, setExpanded] = useState<string | null>(null);

  const filtered = filterStatus === 'all' ? orders : orders.filter(o => o.status === filterStatus);
  const activeCount = orders.filter(o => ['pending','confirmed','preparing','ready'].includes(o.status)).length;

  const handleAdvance = (orderId: string, current: OrderStatus) => {
    const next = nextStatus[current];
    if (!next) return;
    updateOrderStatus(orderId, next);
    toast.success(`Order moved to: ${statusLabels[next]}`);
  };

  const handleCancel = (orderId: string) => {
    if (confirm('Cancel this order?')) {
      updateOrderStatus(orderId, 'cancelled');
      toast.error('Order cancelled');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold text-cream-100">Orders</h1>
        <p className="text-cream-400/50 text-sm">{activeCount} active · {orders.length} total</p>
      </div>

      {/* Status filter */}
      <div className="flex gap-2 flex-wrap">
        {['all', ...allStatuses].map((s) => (
          <button
            key={s}
            onClick={() => setFilterStatus(s)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium border capitalize transition-all ${
              filterStatus === s
                ? 'border-cream-400/40 bg-cream-400/15 text-cream-200'
                : 'border-cream-400/10 text-cream-400/50 hover:border-cream-400/20'
            }`}
          >
            {s === 'all' ? 'All Orders' : statusLabels[s as OrderStatus]}
            {s !== 'all' && (
              <span className="ml-1.5 opacity-60">
                {orders.filter(o => o.status === s).length}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Orders list */}
      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="text-center py-16 text-cream-400/40">
            <Clock className="w-10 h-10 mx-auto mb-3 opacity-30" />
            <p>No orders in this category</p>
          </div>
        ) : (
          filtered.map((order, i) => (
            <motion.div
              key={order.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="glass rounded-2xl overflow-hidden"
            >
              {/* Order row */}
              <button
                className="w-full flex flex-wrap items-center justify-between gap-3 p-5 text-left hover:bg-cream-400/3 transition-colors"
                onClick={() => setExpanded(expanded === order.id ? null : order.id)}
              >
                <div className="flex items-center gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="font-mono font-bold text-cream-200">{order.id}</span>
                      <span className={`badge ${statusColors[order.status]}`}>{statusLabels[order.status]}</span>
                    </div>
                    <p className="text-xs text-cream-400/50">
                      {order.customerName} · {formatDate(order.createdAt)} {formatTime(order.createdAt)}
                      {' · '}{order.orderType === 'dine-in' ? `🪑 Table ${order.tableNumber || '?'}` : '🥡 Takeaway'}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-display font-bold text-cream-300">{formatPrice(order.totalAmount)}</span>
                  <ChevronDown className={`w-4 h-4 text-cream-400/40 transition-transform ${expanded === order.id ? 'rotate-180' : ''}`} />
                </div>
              </button>

              {/* Expanded */}
              {expanded === order.id && (
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: 'auto' }}
                  className="border-t border-cream-400/10"
                >
                  <div className="p-5 space-y-4">
                    {/* Items */}
                    <div>
                      <p className="text-xs text-cream-400/50 mb-3 uppercase tracking-wider">Items Ordered</p>
                      <div className="space-y-2">
                        {order.items.map((ci) => (
                          <div key={ci.id} className="flex items-center gap-3 glass-light rounded-lg p-3">
                            <div className="relative w-10 h-10 rounded-lg overflow-hidden flex-shrink-0">
                              <Image src={ci.menuItem.image} alt={ci.menuItem.name} fill className="object-cover" sizes="40px" />
                            </div>
                            <div className="flex-1">
                              <p className="text-sm font-medium text-cream-200">{ci.quantity}× {ci.menuItem.name}</p>
                              {Object.values(ci.selectedCustomizations).length > 0 && (
                                <p className="text-xs text-cream-400/40">{Object.values(ci.selectedCustomizations).join(', ')}</p>
                              )}
                              {ci.specialInstructions && <p className="text-xs text-cream-400/30 italic">{ci.specialInstructions}</p>}
                            </div>
                            <span className="text-sm text-cream-300">{formatPrice(ci.totalPrice)}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {order.notes && (
                      <div className="glass-light rounded-lg px-4 py-3">
                        <p className="text-xs text-cream-400/50 mb-1">Customer Note</p>
                        <p className="text-sm text-cream-300 italic">"{order.notes}"</p>
                      </div>
                    )}

                    {/* Actions */}
                    <div className="flex gap-3">
                      {nextStatus[order.status] && (
                        <button
                          onClick={() => handleAdvance(order.id, order.status)}
                          className="flex-1 py-2.5 rounded-xl font-medium text-sm text-espresso-900"
                          style={{ background: 'linear-gradient(135deg, #e8c48a, #c9903a)' }}
                        >
                          Mark as: {statusLabels[nextStatus[order.status]!]}
                        </button>
                      )}
                      {!['completed', 'cancelled'].includes(order.status) && (
                        <button
                          onClick={() => handleCancel(order.id)}
                          className="px-5 py-2.5 rounded-xl text-sm border border-red-500/30 text-red-400 hover:bg-red-500/10 transition-colors"
                        >
                          Cancel
                        </button>
                      )}
                      {['completed', 'cancelled'].includes(order.status) && (
                        <p className="text-xs text-cream-400/40 self-center">
                          Order {order.status} at {formatTime(order.updatedAt)}
                        </p>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}
