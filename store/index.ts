import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CartItem, MenuItem, Order, OrderStatus, User } from '@/types';
import { v4 as uuidv4 } from 'uuid';
import { initialMenuItems } from '@/lib/data';

interface AppState {
  // Auth
  currentUser: User | null;
  setUser: (user: User | null) => void;

  // Menu
  menuItems: MenuItem[];
  addMenuItem: (item: Omit<MenuItem, 'id' | 'ratings'>) => void;
  updateMenuItem: (id: string, updates: Partial<MenuItem>) => void;
  deleteMenuItem: (id: string) => void;
  toggleAvailability: (id: string) => void;

  // Cart
  cart: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (cartItemId: string) => void;
  updateCartItemQuantity: (cartItemId: string, quantity: number) => void;
  clearCart: () => void;
  cartTotal: () => number;
  cartCount: () => number;

  // Orders
  orders: Order[];
  placeOrder: (orderData: Omit<Order, 'id' | 'createdAt' | 'updatedAt' | 'estimatedReadyTime'>) => Order;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;

  // Ratings
  addRating: (menuItemId: string, rating: Omit<import('@/types').Rating, 'id'>) => void;

  // UI
  isCartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  activeCategory: string;
  setActiveCategory: (cat: string) => void;
}

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Auth
      currentUser: null,
      setUser: (user) => set({ currentUser: user }),

      // Menu
      menuItems: initialMenuItems,
      addMenuItem: (item) =>
        set((state) => ({
          menuItems: [
            ...state.menuItems,
            { ...item, id: uuidv4(), ratings: [] },
          ],
        })),
      updateMenuItem: (id, updates) =>
        set((state) => ({
          menuItems: state.menuItems.map((m) =>
            m.id === id ? { ...m, ...updates } : m
          ),
        })),
      deleteMenuItem: (id) =>
        set((state) => ({
          menuItems: state.menuItems.filter((m) => m.id !== id),
        })),
      toggleAvailability: (id) =>
        set((state) => ({
          menuItems: state.menuItems.map((m) =>
            m.id === id ? { ...m, available: !m.available } : m
          ),
        })),

      // Cart
      cart: [],
      addToCart: (item) =>
        set((state) => {
          const existing = state.cart.find(
            (c) =>
              c.menuItem.id === item.menuItem.id &&
              JSON.stringify(c.selectedCustomizations) ===
                JSON.stringify(item.selectedCustomizations)
          );
          if (existing) {
            return {
              cart: state.cart.map((c) =>
                c.id === existing.id
                  ? {
                      ...c,
                      quantity: c.quantity + item.quantity,
                      totalPrice: c.totalPrice + item.totalPrice,
                    }
                  : c
              ),
            };
          }
          return { cart: [...state.cart, { ...item, id: uuidv4() }] };
        }),
      removeFromCart: (cartItemId) =>
        set((state) => ({
          cart: state.cart.filter((c) => c.id !== cartItemId),
        })),
      updateCartItemQuantity: (cartItemId, quantity) =>
        set((state) => ({
          cart:
            quantity <= 0
              ? state.cart.filter((c) => c.id !== cartItemId)
              : state.cart.map((c) =>
                  c.id === cartItemId
                    ? {
                        ...c,
                        quantity,
                        totalPrice:
                          (c.totalPrice / c.quantity) * quantity,
                      }
                    : c
                ),
        })),
      clearCart: () => set({ cart: [] }),
      cartTotal: () =>
        get().cart.reduce((sum, item) => sum + item.totalPrice, 0),
      cartCount: () =>
        get().cart.reduce((sum, item) => sum + item.quantity, 0),

      // Orders
      orders: [],
      placeOrder: (orderData) => {
        const now = new Date();
        const ready = new Date(now.getTime() + 15 * 60000);
        const order: Order = {
          ...orderData,
          id: `BH-${Date.now().toString().slice(-6)}`,
          createdAt: now.toISOString(),
          updatedAt: now.toISOString(),
          estimatedReadyTime: ready.toISOString(),
        };
        set((state) => ({ orders: [order, ...state.orders] }));
        return order;
      },
      updateOrderStatus: (orderId, status) =>
        set((state) => ({
          orders: state.orders.map((o) =>
            o.id === orderId
              ? { ...o, status, updatedAt: new Date().toISOString() }
              : o
          ),
        })),

      // Ratings
      addRating: (menuItemId, rating) =>
        set((state) => ({
          menuItems: state.menuItems.map((m) =>
            m.id === menuItemId
              ? {
                  ...m,
                  ratings: [
                    ...m.ratings,
                    { ...rating, id: uuidv4() },
                  ],
                }
              : m
          ),
        })),

      // UI
      isCartOpen: false,
      setCartOpen: (open) => set({ isCartOpen: open }),
      activeCategory: 'all',
      setActiveCategory: (cat) => set({ activeCategory: cat }),
    }),
    {
      name: 'brewhaus-store',
      partialize: (state) => ({
        cart: state.cart,
        orders: state.orders,
        currentUser: state.currentUser,
        menuItems: state.menuItems,
      }),
    }
  )
);
