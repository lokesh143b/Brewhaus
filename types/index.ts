export type Category = 'espresso' | 'cold-brew' | 'tea' | 'pastries' | 'seasonal' | 'non-coffee';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  image: string;
  tags: string[];
  available: boolean;
  featured: boolean;
  preparationTime: number; // minutes
  calories?: number;
  customizations?: Customization[];
  ratings: Rating[];
}

export interface Customization {
  id: string;
  name: string;
  options: CustomizationOption[];
  required: boolean;
}

export interface CustomizationOption {
  id: string;
  label: string;
  priceModifier: number;
}

export interface Rating {
  id: string;
  userId: string;
  userName: string;
  score: number; // 1-5
  comment: string;
  date: string;
}

export interface CartItem {
  id: string;
  menuItem: MenuItem;
  quantity: number;
  selectedCustomizations: Record<string, string>;
  totalPrice: number;
  specialInstructions?: string;
}

export type OrderStatus = 'pending' | 'confirmed' | 'preparing' | 'ready' | 'completed' | 'cancelled';

export interface Order {
  id: string;
  items: CartItem[];
  status: OrderStatus;
  customerName: string;
  customerEmail: string;
  orderType: 'dine-in' | 'takeaway';
  tableNumber?: string;
  totalAmount: number;
  createdAt: string;
  updatedAt: string;
  estimatedReadyTime: string;
  notes?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'customer' | 'admin';
  avatar?: string;
}
