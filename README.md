# ☕ Brewhaus Coffee — Full-Stack Next.js App

A production-ready coffee shop ordering app built with **Next.js 14**, **TypeScript**, **Tailwind CSS**, **Zustand**, and **Framer Motion**.

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run development server
npm run dev

# 3. Open in browser
http://localhost:3000
```

---

## 🗂️ Project Structure

```
brewhaus/
├── app/
│   ├── page.tsx              # Homepage (hero, featured, top rated)
│   ├── menu/
│   │   ├── page.tsx          # Menu listing with search & filters
│   │   └── [id]/page.tsx     # Item detail with customizations & reviews
│   ├── cart/page.tsx         # Cart + multi-step checkout
│   ├── orders/page.tsx       # Order history & live tracking
│   └── admin/
│       ├── layout.tsx        # Admin sidebar layout
│       ├── page.tsx          # Dashboard overview
│       ├── menu/page.tsx     # Menu CRUD management
│       ├── orders/page.tsx   # Order status management
│       └── analytics/page.tsx # Revenue & performance charts
├── components/
│   ├── layout/Navbar.tsx     # Sticky nav with cart badge
│   ├── cart/CartDrawer.tsx   # Slide-in cart panel
│   ├── menu/MenuCard.tsx     # Product card with quick-add
│   └── ui/StarRating.tsx     # Interactive star rating
├── store/index.ts            # Zustand global state (persisted)
├── lib/
│   ├── data.ts               # Seed menu items & categories
│   └── utils.ts              # Helper functions
└── types/index.ts            # TypeScript interfaces
```

---

## ✨ Features

### Customer-Facing
- 🏠 **Homepage** — Hero, featured items, quote section, top-rated
- 📋 **Menu** — Search, filter by category, sort by price/rating
- ☕ **Item Detail** — Customizations, quantity, special instructions, reviews
- 🛒 **Cart Drawer** — Slide-in panel, quantity controls, totals
- 💳 **Checkout** — 2-step form (cart → details → confirmation)
- 📦 **Order Tracking** — Live status progress bar, history

### Admin Panel (`/admin`)
- 📊 **Dashboard** — Revenue, active orders, top-rated items
- 🍵 **Menu Management** — Add, edit, delete, toggle availability, featured
- 🎟️ **Order Management** — Advance order status, cancel, expand details
- 📈 **Analytics** — Bar charts, category revenue, top sellers, ratings

---

## 🎨 Design System

| Token | Value |
|-------|-------|
| Font Display | Playfair Display |
| Font Body | DM Sans |
| Primary | `#c9903a` (Roast Gold) |
| Background | `#0d0702` (Deep Espresso) |
| Text | `#f9f0e0` (Cream) |

---

## 🔧 Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 14 (App Router) | Framework |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| Zustand + persist | State management |
| Framer Motion | Animations |
| Lucide React | Icons |
| react-hot-toast | Notifications |
| uuid | Unique IDs |

---

## 🗃️ State Persistence

All state is persisted to `localStorage` via Zustand's `persist` middleware. This means:
- Cart survives page refresh
- Orders persist across sessions
- Menu edits are saved locally

For production, replace with a real backend (Supabase, PlanetScale, etc.)

---

## 🚢 Production Checklist

- [ ] Replace localStorage with a real database (Supabase / PostgreSQL)
- [ ] Add authentication (NextAuth.js / Clerk)
- [ ] Add payment processing (Stripe)
- [ ] Set up image hosting (Cloudinary / S3)
- [ ] Add real-time order updates (Pusher / Supabase Realtime)
- [ ] Add email notifications (Resend / SendGrid)
- [ ] Deploy to Vercel

---

## 📝 License

MIT — build something amazing!
