import { MenuItem } from '@/types';

export const initialMenuItems: MenuItem[] = [
  {
    id: '1',
    name: 'Signature Espresso',
    description: 'Our flagship double shot pulled from single-origin Ethiopian Yirgacheffe beans. Deep, velvety crema with notes of dark chocolate and bergamot.',
    price: 3.50,
    category: 'espresso',
    image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=600&q=80',
    tags: ['bestseller', 'strong', 'single-origin'],
    available: true,
    featured: true,
    preparationTime: 3,
    calories: 10,
    customizations: [
      {
        id: 'c1', name: 'Size', required: true,
        options: [
          { id: 'solo', label: 'Solo (1 shot)', priceModifier: -0.50 },
          { id: 'doppio', label: 'Doppio (2 shots)', priceModifier: 0 },
          { id: 'triple', label: 'Triple (3 shots)', priceModifier: 0.75 },
        ]
      }
    ],
    ratings: [
      { id: 'r1', userId: 'u1', userName: 'Arjun M.', score: 5, comment: 'Absolutely perfect espresso. The crema is divine!', date: '2024-11-15' },
      { id: 'r2', userId: 'u2', userName: 'Priya S.', score: 4, comment: 'Rich and bold. My morning ritual.', date: '2024-11-20' },
    ],
  },
  {
    id: '2',
    name: 'Velvet Latte',
    description: 'Silky microfoam milk artfully poured over a rich espresso base. Choose your milk, choose your mood.',
    price: 5.20,
    category: 'espresso',
    image: 'https://images.unsplash.com/photo-1561882468-9110e03e0f78?w=600&q=80',
    tags: ['popular', 'creamy', 'customizable'],
    available: true,
    featured: true,
    preparationTime: 5,
    calories: 190,
    customizations: [
      {
        id: 'c2', name: 'Milk', required: true,
        options: [
          { id: 'whole', label: 'Whole Milk', priceModifier: 0 },
          { id: 'oat', label: 'Oat Milk', priceModifier: 0.60 },
          { id: 'almond', label: 'Almond Milk', priceModifier: 0.60 },
          { id: 'soy', label: 'Soy Milk', priceModifier: 0.50 },
        ]
      },
      {
        id: 'c3', name: 'Syrup', required: false,
        options: [
          { id: 'none', label: 'No Syrup', priceModifier: 0 },
          { id: 'vanilla', label: 'Vanilla', priceModifier: 0.50 },
          { id: 'caramel', label: 'Caramel', priceModifier: 0.50 },
          { id: 'hazelnut', label: 'Hazelnut', priceModifier: 0.50 },
        ]
      }
    ],
    ratings: [
      { id: 'r3', userId: 'u3', userName: 'Kavya R.', score: 5, comment: 'The oat milk latte is my absolute favourite!', date: '2024-11-18' },
    ],
  },
  {
    id: '3',
    name: 'Midnight Cold Brew',
    description: 'Steeped for 20 hours in chilled water. Smooth, low-acid concentrate with a natural sweetness that hits differently.',
    price: 5.80,
    category: 'cold-brew',
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&q=80',
    tags: ['cold', 'smooth', 'summer'],
    available: true,
    featured: true,
    preparationTime: 2,
    calories: 15,
    customizations: [
      {
        id: 'c4', name: 'Style', required: true,
        options: [
          { id: 'black', label: 'Black', priceModifier: 0 },
          { id: 'cream', label: 'With Sweet Cream', priceModifier: 0.80 },
          { id: 'nitro', label: 'Nitro', priceModifier: 1.20 },
        ]
      }
    ],
    ratings: [
      { id: 'r4', userId: 'u4', userName: 'Rohan K.', score: 5, comment: 'The nitro cold brew changed my life honestly.', date: '2024-11-10' },
      { id: 'r5', userId: 'u5', userName: 'Meera V.', score: 4, comment: 'So smooth! Perfect for hot days.', date: '2024-11-22' },
    ],
  },
  {
    id: '4',
    name: 'Cardamom Cappuccino',
    description: 'A playful twist on the classic — espresso and velvety foam kissed with hand-ground cardamom from Keralan spice gardens.',
    price: 4.80,
    category: 'espresso',
    image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=600&q=80',
    tags: ['spiced', 'aromatic', 'classic'],
    available: true,
    featured: false,
    preparationTime: 5,
    calories: 120,
    customizations: [],
    ratings: [
      { id: 'r6', userId: 'u6', userName: 'Aisha T.', score: 5, comment: 'The cardamom makes it so special. Love it!', date: '2024-11-19' },
    ],
  },
  {
    id: '5',
    name: 'Ceremonial Matcha Latte',
    description: 'Japanese ceremonial-grade matcha whisked to perfection and blended with steamed milk. Earthy, vibrant, and absolutely stunning.',
    price: 6.20,
    category: 'tea',
    image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=600&q=80',
    tags: ['matcha', 'green', 'instagram-worthy'],
    available: true,
    featured: true,
    preparationTime: 6,
    calories: 150,
    customizations: [
      {
        id: 'c5', name: 'Milk', required: true,
        options: [
          { id: 'oat', label: 'Oat Milk', priceModifier: 0 },
          { id: 'whole', label: 'Whole Milk', priceModifier: 0 },
          { id: 'coconut', label: 'Coconut Milk', priceModifier: 0.60 },
        ]
      }
    ],
    ratings: [
      { id: 'r7', userId: 'u7', userName: 'Divya N.', score: 5, comment: 'Best matcha in the city, no competition.', date: '2024-11-21' },
    ],
  },
  {
    id: '6',
    name: 'Almond Croissant',
    description: 'Buttery, flaky layers filled with rich frangipane and topped with toasted almond flakes. Baked fresh every morning.',
    price: 4.50,
    category: 'pastries',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&q=80',
    tags: ['baked', 'sweet', 'morning'],
    available: true,
    featured: false,
    preparationTime: 2,
    calories: 420,
    customizations: [
      {
        id: 'c6', name: 'Temperature', required: false,
        options: [
          { id: 'warm', label: 'Warmed', priceModifier: 0 },
          { id: 'room', label: 'Room Temperature', priceModifier: 0 },
        ]
      }
    ],
    ratings: [
      { id: 'r8', userId: 'u8', userName: 'Sanjana P.', score: 4, comment: 'Perfectly flaky. Pairs beautifully with the espresso.', date: '2024-11-16' },
    ],
  },
  {
    id: '7',
    name: 'Spiced Chai Latte',
    description: 'A warming blend of black tea and hand-ground spices — cinnamon, ginger, cardamom, clove — steamed with creamy milk.',
    price: 5.00,
    category: 'tea',
    image: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=600&q=80',
    tags: ['spiced', 'warming', 'popular'],
    available: true,
    featured: false,
    preparationTime: 5,
    calories: 200,
    customizations: [
      {
        id: 'c7', name: 'Sweetness', required: true,
        options: [
          { id: 'no-sugar', label: 'No Sugar', priceModifier: 0 },
          { id: 'less', label: 'Less Sweet', priceModifier: 0 },
          { id: 'normal', label: 'Normal', priceModifier: 0 },
          { id: 'extra', label: 'Extra Sweet', priceModifier: 0 },
        ]
      }
    ],
    ratings: [],
  },
  {
    id: '8',
    name: 'Seasonal: Saffron Rose Latte',
    description: 'Limited edition winter warmer — espresso infused with Persian saffron and rose water, finished with edible gold flakes.',
    price: 7.50,
    category: 'seasonal',
    image: 'https://images.unsplash.com/photo-1512568400610-62da28bc8a13?w=600&q=80',
    tags: ['limited', 'luxury', 'seasonal', 'unique'],
    available: true,
    featured: true,
    preparationTime: 7,
    calories: 180,
    customizations: [],
    ratings: [
      { id: 'r9', userId: 'u9', userName: 'Fatima A.', score: 5, comment: 'This is unlike anything I have ever tasted. Magical!', date: '2024-11-23' },
    ],
  },
  {
    id: '9',
    name: 'Dark Chocolate Brownie',
    description: '70% Valrhona dark chocolate brownie — dense, fudgy, with a crackle-top crust. Gluten-free option available.',
    price: 3.80,
    category: 'pastries',
    image: 'https://images.unsplash.com/photo-1607920592519-bab2a80efd05?w=600&q=80',
    tags: ['chocolate', 'dessert', 'gluten-free'],
    available: true,
    featured: false,
    preparationTime: 1,
    calories: 380,
    customizations: [],
    ratings: [
      { id: 'r10', userId: 'u10', userName: 'Vikram S.', score: 5, comment: 'The best brownie I have ever had. Dangerously good.', date: '2024-11-14' },
    ],
  },
  {
    id: '10',
    name: 'Sparkling Hibiscus Cooler',
    description: 'House-made hibiscus syrup, sparkling water, fresh mint, and a squeeze of lime. Caffeine-free and beautiful.',
    price: 4.20,
    category: 'non-coffee',
    image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=600&q=80',
    tags: ['non-coffee', 'refreshing', 'colorful'],
    available: true,
    featured: false,
    preparationTime: 3,
    calories: 80,
    customizations: [],
    ratings: [],
  },
];

export const categories = [
  { id: 'all', label: 'All Items', emoji: '☕' },
  { id: 'espresso', label: 'Espresso', emoji: '🍵' },
  { id: 'cold-brew', label: 'Cold Brew', emoji: '🧊' },
  { id: 'tea', label: 'Tea & Matcha', emoji: '🍃' },
  { id: 'seasonal', label: 'Seasonal', emoji: '🌸' },
  { id: 'pastries', label: 'Pastries', emoji: '🥐' },
  { id: 'non-coffee', label: 'Non-Coffee', emoji: '🌿' },
];

export const statusColors: Record<string, string> = {
  pending: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30',
  confirmed: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
  preparing: 'bg-orange-500/20 text-orange-300 border-orange-500/30',
  ready: 'bg-green-500/20 text-green-300 border-green-500/30',
  completed: 'bg-stone-500/20 text-stone-300 border-stone-500/30',
  cancelled: 'bg-red-500/20 text-red-300 border-red-500/30',
};

export const statusLabels: Record<string, string> = {
  pending: 'Pending',
  confirmed: 'Confirmed',
  preparing: 'Preparing',
  ready: 'Ready for Pickup',
  completed: 'Completed',
  cancelled: 'Cancelled',
};
