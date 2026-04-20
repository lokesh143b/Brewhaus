'use client';
import { useState } from 'react';
import { useStore } from '@/store';
import { formatPrice, getAverageRating } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Edit2, Trash2, Eye, EyeOff, Star, Search, X } from 'lucide-react';
import Image from 'next/image';
import { MenuItem, Category } from '@/types';
import toast from 'react-hot-toast';
import { categories } from '@/lib/data';

const emptyForm = {
  name: '',
  description: '',
  price: '',
  category: 'espresso' as Category,
  image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=600&q=80',
  tags: '',
  preparationTime: '5',
  calories: '',
  available: true,
  featured: false,
};

export default function AdminMenuPage() {
  const { menuItems, addMenuItem, updateMenuItem, deleteMenuItem, toggleAvailability } = useStore();
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [filterCat, setFilterCat] = useState('all');

  const filtered = menuItems.filter((m) => {
    const matchSearch = m.name.toLowerCase().includes(search.toLowerCase()) || m.description.toLowerCase().includes(search.toLowerCase());
    const matchCat = filterCat === 'all' || m.category === filterCat;
    return matchSearch && matchCat;
  });

  const openAdd = () => {
    setForm(emptyForm);
    setEditId(null);
    setShowForm(true);
  };

  const openEdit = (item: MenuItem) => {
    setForm({
      name: item.name,
      description: item.description,
      price: item.price.toString(),
      category: item.category,
      image: item.image,
      tags: item.tags.join(', '),
      preparationTime: item.preparationTime.toString(),
      calories: item.calories?.toString() || '',
      available: item.available,
      featured: item.featured,
    });
    setEditId(item.id);
    setShowForm(true);
  };

  const handleSave = () => {
    if (!form.name.trim() || !form.price || !form.description.trim()) {
      toast.error('Please fill in all required fields');
      return;
    }
    const payload = {
      name: form.name,
      description: form.description,
      price: parseFloat(form.price),
      category: form.category,
      image: form.image,
      tags: form.tags.split(',').map(t => t.trim()).filter(Boolean),
      preparationTime: parseInt(form.preparationTime) || 5,
      calories: form.calories ? parseInt(form.calories) : undefined,
      available: form.available,
      featured: form.featured,
      customizations: [],
    };
    if (editId) {
      updateMenuItem(editId, payload);
      toast.success('Item updated!');
    } else {
      addMenuItem(payload);
      toast.success('Item added!');
    }
    setShowForm(false);
    setEditId(null);
  };

  const handleDelete = (id: string, name: string) => {
    if (confirm(`Delete "${name}"?`)) {
      deleteMenuItem(id);
      toast.success('Item deleted');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold text-cream-100">Menu Management</h1>
          <p className="text-cream-400/50 text-sm">{menuItems.length} items · {menuItems.filter(m => m.available).length} available</p>
        </div>
        <button
          onClick={openAdd}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-sm text-espresso-900"
          style={{ background: 'linear-gradient(135deg, #e8c48a, #c9903a)' }}
        >
          <Plus className="w-4 h-4" /> Add Item
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-cream-400/40" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search items..."
            className="w-full pl-9 pr-4 py-2.5 rounded-xl text-sm text-cream-100 placeholder-cream-400/30 bg-espresso-800/50 border border-cream-400/10 focus:outline-none focus:border-cream-400/30"
          />
        </div>
        <select
          value={filterCat}
          onChange={(e) => setFilterCat(e.target.value)}
          className="px-4 py-2.5 rounded-xl text-sm bg-espresso-800/50 border border-cream-400/10 text-cream-300 focus:outline-none"
        >
          {categories.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
        </select>
      </div>

      {/* Table */}
      <div className="glass rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-cream-400/10">
                <th className="text-left px-5 py-3 text-xs font-medium text-cream-400/50 uppercase tracking-wider">Item</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-cream-400/50 uppercase tracking-wider hidden sm:table-cell">Category</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-cream-400/50 uppercase tracking-wider">Price</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-cream-400/50 uppercase tracking-wider hidden md:table-cell">Rating</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-cream-400/50 uppercase tracking-wider">Status</th>
                <th className="text-right px-5 py-3 text-xs font-medium text-cream-400/50 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item) => (
                <tr key={item.id} className="border-b border-cream-400/5 hover:bg-cream-400/3 transition-colors">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="relative w-10 h-10 rounded-lg overflow-hidden flex-shrink-0">
                        <Image src={item.image} alt={item.name} fill className="object-cover" sizes="40px" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-cream-200">{item.name}</p>
                        {item.featured && <span className="text-[10px] text-cream-400/50">✦ Featured</span>}
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4 hidden sm:table-cell">
                    <span className="text-xs text-cream-400/60 capitalize">{item.category.replace('-', ' ')}</span>
                  </td>
                  <td className="px-4 py-4">
                    <span className="text-sm font-medium text-cream-300">{formatPrice(item.price)}</span>
                  </td>
                  <td className="px-4 py-4 hidden md:table-cell">
                    <div className="flex items-center gap-1">
                      <Star className="w-3 h-3 fill-cream-400 text-cream-400" />
                      <span className="text-xs text-cream-300">{item.ratings.length > 0 ? getAverageRating(item.ratings).toFixed(1) : '—'}</span>
                      <span className="text-xs text-cream-400/40">({item.ratings.length})</span>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <button
                      onClick={() => toggleAvailability(item.id)}
                      className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border transition-all ${
                        item.available
                          ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-400'
                          : 'bg-red-500/10 border-red-500/20 text-red-400'
                      }`}
                    >
                      {item.available ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                      {item.available ? 'Available' : 'Hidden'}
                    </button>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => openEdit(item)}
                        className="p-1.5 rounded-lg glass-light hover:bg-cream-400/10 text-cream-400/60 hover:text-cream-300 transition-all"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDelete(item.id, item.name)}
                        className="p-1.5 rounded-lg hover:bg-red-500/10 text-cream-400/30 hover:text-red-400 transition-all"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="text-center py-12 text-cream-400/40">
              <p>No items found</p>
            </div>
          )}
        </div>
      </div>

      {/* Add/Edit Modal */}
      <AnimatePresence>
        {showForm && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50" onClick={() => setShowForm(false)} />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[60] w-full max-w-lg max-h-[90vh] overflow-y-auto"
              style={{ background: '#120a04', border: '1px solid rgba(201,144,58,0.2)', borderRadius: '1.5rem' }}
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="font-display text-xl font-bold text-cream-100">{editId ? 'Edit Item' : 'Add New Item'}</h2>
                  <button onClick={() => setShowForm(false)} className="p-2 rounded-lg glass-light text-cream-400 hover:text-cream-200">
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="space-y-4">
                  {/* Image preview */}
                  {form.image && (
                    <div className="relative h-32 rounded-xl overflow-hidden">
                      <Image src={form.image} alt="Preview" fill className="object-cover" />
                      <div className="absolute inset-0 bg-espresso-900/40" />
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-4">
                    <div className="col-span-2">
                      <label className="text-xs text-cream-400/60 mb-1 block">Name *</label>
                      <input value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="Item name" className="w-full px-4 py-2.5 rounded-xl text-sm text-cream-100 placeholder-cream-400/30 bg-espresso-800/70 border border-cream-400/10 focus:outline-none focus:border-cream-400/30" />
                    </div>
                    <div>
                      <label className="text-xs text-cream-400/60 mb-1 block">Price *</label>
                      <input type="number" step="0.01" value={form.price} onChange={e => setForm({...form, price: e.target.value})} placeholder="0.00" className="w-full px-4 py-2.5 rounded-xl text-sm text-cream-100 placeholder-cream-400/30 bg-espresso-800/70 border border-cream-400/10 focus:outline-none focus:border-cream-400/30" />
                    </div>
                    <div>
                      <label className="text-xs text-cream-400/60 mb-1 block">Category</label>
                      <select value={form.category} onChange={e => setForm({...form, category: e.target.value as Category})} className="w-full px-4 py-2.5 rounded-xl text-sm text-cream-100 bg-espresso-800/70 border border-cream-400/10 focus:outline-none">
                        {categories.filter(c => c.id !== 'all').map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
                      </select>
                    </div>
                    <div className="col-span-2">
                      <label className="text-xs text-cream-400/60 mb-1 block">Description *</label>
                      <textarea value={form.description} onChange={e => setForm({...form, description: e.target.value})} placeholder="Describe this item..." rows={3} className="w-full px-4 py-2.5 rounded-xl text-sm text-cream-100 placeholder-cream-400/30 bg-espresso-800/70 border border-cream-400/10 focus:outline-none focus:border-cream-400/30 resize-none" />
                    </div>
                    <div className="col-span-2">
                      <label className="text-xs text-cream-400/60 mb-1 block">Image URL</label>
                      <input value={form.image} onChange={e => setForm({...form, image: e.target.value})} placeholder="https://..." className="w-full px-4 py-2.5 rounded-xl text-sm text-cream-100 placeholder-cream-400/30 bg-espresso-800/70 border border-cream-400/10 focus:outline-none focus:border-cream-400/30" />
                    </div>
                    <div>
                      <label className="text-xs text-cream-400/60 mb-1 block">Prep Time (min)</label>
                      <input type="number" value={form.preparationTime} onChange={e => setForm({...form, preparationTime: e.target.value})} className="w-full px-4 py-2.5 rounded-xl text-sm text-cream-100 bg-espresso-800/70 border border-cream-400/10 focus:outline-none focus:border-cream-400/30" />
                    </div>
                    <div>
                      <label className="text-xs text-cream-400/60 mb-1 block">Calories</label>
                      <input type="number" value={form.calories} onChange={e => setForm({...form, calories: e.target.value})} placeholder="Optional" className="w-full px-4 py-2.5 rounded-xl text-sm text-cream-100 placeholder-cream-400/30 bg-espresso-800/70 border border-cream-400/10 focus:outline-none focus:border-cream-400/30" />
                    </div>
                    <div className="col-span-2">
                      <label className="text-xs text-cream-400/60 mb-1 block">Tags (comma separated)</label>
                      <input value={form.tags} onChange={e => setForm({...form, tags: e.target.value})} placeholder="bestseller, popular, seasonal" className="w-full px-4 py-2.5 rounded-xl text-sm text-cream-100 placeholder-cream-400/30 bg-espresso-800/70 border border-cream-400/10 focus:outline-none focus:border-cream-400/30" />
                    </div>
                    <div className="flex items-center gap-3">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" checked={form.available} onChange={e => setForm({...form, available: e.target.checked})} className="w-4 h-4 rounded accent-cream-400" />
                        <span className="text-sm text-cream-300">Available</span>
                      </label>
                    </div>
                    <div className="flex items-center gap-3">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" checked={form.featured} onChange={e => setForm({...form, featured: e.target.checked})} className="w-4 h-4 rounded accent-cream-400" />
                        <span className="text-sm text-cream-300">Featured</span>
                      </label>
                    </div>
                  </div>

                  <div className="flex gap-3 pt-2">
                    <button onClick={handleSave} className="flex-1 py-3 rounded-xl font-semibold text-sm text-espresso-900" style={{ background: 'linear-gradient(135deg, #e8c48a, #c9903a)' }}>
                      {editId ? 'Save Changes' : 'Add Item'}
                    </button>
                    <button onClick={() => setShowForm(false)} className="px-6 py-3 rounded-xl glass-light text-cream-400 text-sm border border-cream-400/10 hover:text-cream-200">
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
