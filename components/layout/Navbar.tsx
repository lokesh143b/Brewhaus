'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShoppingBag, User, Menu, X, Coffee, LayoutDashboard } from 'lucide-react';
import { useStore } from '@/store';
import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/menu', label: 'Menu' },
  { href: '/orders', label: 'My Orders' },
];

export function Navbar() {
  const pathname = usePathname();
  const { cartCount, setCartOpen, currentUser, setUser } = useStore();
  const count = cartCount();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const isAdmin = pathname.startsWith('/admin');

  return (
    <>
      <nav
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
          scrolled || isAdmin
            ? 'glass border-b border-cream-400/10 py-3'
            : 'bg-transparent py-5'
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cream-300 to-roast-medium flex items-center justify-center shadow-lg">
              <Coffee className="w-4 h-4 text-espresso-900" />
            </div>
            <span className="font-display font-bold text-xl text-cream-100 tracking-tight group-hover:text-cream-300 transition-colors">
              Brewhaus
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={cn(
                  'text-sm font-medium transition-colors duration-200',
                  pathname === href
                    ? 'text-cream-300'
                    : 'text-cream-100/60 hover:text-cream-100'
                )}
              >
                {label}
              </Link>
            ))}
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-3">
            {/* Admin link */}
            <Link
              href="/admin"
              className={cn(
                'hidden md:flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full border transition-all duration-200',
                pathname.startsWith('/admin')
                  ? 'bg-cream-400/20 border-cream-400/40 text-cream-200'
                  : 'border-cream-400/20 text-cream-400/60 hover:border-cream-400/50 hover:text-cream-400'
              )}
            >
              <LayoutDashboard className="w-3 h-3" />
              Admin
            </Link>

            {/* Auth */}
            <button
              onClick={() => {
                if (currentUser) {
                  setUser(null);
                } else {
                  setUser({ id: 'demo', name: 'Guest User', email: 'guest@brewhaus.com', role: 'customer' });
                }
              }}
              className="hidden md:flex items-center gap-1.5 text-cream-100/60 hover:text-cream-100 transition-colors"
            >
              <User className="w-4 h-4" />
              <span className="text-xs">{currentUser ? currentUser.name.split(' ')[0] : 'Sign In'}</span>
            </button>

            {/* Cart */}
            <button
              onClick={() => setCartOpen(true)}
              className="relative flex items-center justify-center w-9 h-9 rounded-full glass-light hover:bg-cream-400/10 transition-all duration-200 group"
            >
              <ShoppingBag className="w-4 h-4 text-cream-200 group-hover:text-cream-100 transition-colors" />
              <AnimatePresence>
                {count > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -top-1 -right-1 w-4 h-4 bg-roast-light text-espresso-900 text-[10px] font-bold rounded-full flex items-center justify-center"
                  >
                    {count}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            {/* Mobile menu toggle */}
            <button
              className="md:hidden p-2 text-cream-200"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden glass border-t border-cream-400/10 overflow-hidden"
            >
              <div className="px-4 py-4 flex flex-col gap-4">
                {navLinks.map(({ href, label }) => (
                  <Link
                    key={href}
                    href={href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      'text-sm font-medium py-2',
                      pathname === href ? 'text-cream-300' : 'text-cream-100/60'
                    )}
                  >
                    {label}
                  </Link>
                ))}
                <Link href="/admin" onClick={() => setMobileOpen(false)} className="text-sm text-cream-400/60 py-2">
                  Admin Dashboard
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}
