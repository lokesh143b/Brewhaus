import { MenuItem, Rating } from '@/types';
import { clsx, type ClassValue } from 'clsx';

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatPrice(price: number): string {
  return `$${price.toFixed(2)}`;
}

export function getAverageRating(ratings: Rating[]): number {
  if (!ratings.length) return 0;
  return ratings.reduce((sum, r) => sum + r.score, 0) / ratings.length;
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function formatTime(dateStr: string): string {
  return new Date(dateStr).toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function getTimeUntilReady(readyTime: string): string {
  const diff = new Date(readyTime).getTime() - Date.now();
  if (diff <= 0) return 'Ready!';
  const mins = Math.ceil(diff / 60000);
  return `~${mins} min`;
}

export function searchMenuItems(items: MenuItem[], query: string): MenuItem[] {
  const q = query.toLowerCase().trim();
  if (!q) return items;
  return items.filter(
    (item) =>
      item.name.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.tags.some((t) => t.toLowerCase().includes(q))
  );
}
