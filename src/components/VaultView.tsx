/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Plus, Trash2, Star, ChevronRight, X, Heart, Sparkles, Loader2, MapPin } from 'lucide-react';
import { Category, Restaurant } from '../types';
import { parseRestaurantImport } from '../services/gemini';

export function VaultView({ appState }: { appState: any }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [isAdding, setIsAdding] = useState(false);
  const [addMode, setAddMode] = useState<'manual' | 'smart'>('manual');
  
  const filtered = appState.restaurants.filter((r: Restaurant) => 
    r.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.cuisine?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="py-2 space-y-6">
      {/* Action Header */}
      <div className="flex gap-3">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" size={18} />
          <input 
            type="text" 
            placeholder="Search vault..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white border border-zinc-200 rounded-2xl py-3 pl-10 pr-4 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-brand-orange/20"
          />
        </div>
        <button 
          onClick={() => { setIsAdding(true); setAddMode('manual'); }}
          className="bg-brand-orange text-white w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg shadow-brand-orange/20 active:scale-95 transition-transform"
        >
          <Plus size={24} />
        </button>
      </div>

      {/* Restaurant List */}
      <div className="space-y-3">
        <div className="flex justify-between items-center px-1">
          <h3 className="font-display font-bold text-sm uppercase tracking-widest text-zinc-400">
            Vault ({appState.restaurants.length})
          </h3>
          <button 
            onClick={() => { setIsAdding(true); setAddMode('smart'); }}
            className="flex items-center gap-1.5 px-3 py-1 bg-brand-orange/10 rounded-full text-brand-orange"
          >
            <Sparkles size={12} />
            <span className="text-[10px] font-bold uppercase tracking-wider">Smart Import</span>
          </button>
        </div>
        
        <AnimatePresence mode="popLayout">
          {filtered.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-3xl border border-dashed border-zinc-200">
              <p className="text-zinc-400 text-sm font-medium">No spots found in vault</p>
            </div>
          ) : (
            filtered.map((restaurant: Restaurant, index: number) => (
              <motion.div
                key={restaurant.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: index * 0.05 }}
                className="bg-white p-4 rounded-2xl border border-zinc-100 flex items-center justify-between group"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <h4 className="font-display font-bold text-base truncate">{restaurant.name}</h4>
                    {restaurant.isFavorite && <Star size={12} className="text-brand-orange fill-brand-orange" />}
                  </div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-zinc-400">
                    <span className="text-brand-orange">{restaurant.category}</span>
                    <span>•</span>
                    <span>{restaurant.cuisine || 'No Cuisine'}</span>
                    <span>•</span>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map(s => (
                        <div key={s} className={`w-1 h-1 rounded-full ${s <= restaurant.rating ? 'bg-brand-orange' : 'bg-zinc-200'}`} />
                      ))}
                    </div>
                  </div>
                </div>
                
                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button 
                    onClick={() => appState.updateRestaurant(restaurant.id, { isFavorite: !restaurant.isFavorite })}
                    className={`p-2 rounded-xl transition-colors ${restaurant.isFavorite ? 'bg-brand-orange/10 text-brand-orange' : 'bg-zinc-50 text-zinc-400 hover:text-brand-orange'}`}
                  >
                    <Heart size={16} fill={restaurant.isFavorite ? 'currentColor' : 'none'} />
                  </button>
                  <button 
                    onClick={() => appState.deleteRestaurant(restaurant.id)}
                    className="p-2 bg-zinc-50 text-zinc-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>

      {/* Add Modal */}
      <AnimatePresence>
        {isAdding && (
          <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center p-0 sm:p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAdding(false)}
              className="absolute inset-0 bg-brand-dark/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              className="relative w-full max-w-md bg-white rounded-t-[2.5rem] sm:rounded-[2.5rem] p-8 pb-10 shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
            >
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="font-display font-extra-bold text-2xl tracking-tight">
                    {addMode === 'manual' ? 'New Spot' : 'Smart Import'}
                  </h3>
                  <div className="flex gap-2 mt-1">
                    <button 
                      onClick={() => setAddMode('manual')}
                      className={`text-[10px] font-bold uppercase tracking-widest ${addMode === 'manual' ? 'text-brand-orange underline underline-offset-4' : 'text-zinc-400'}`}
                    >
                      Manual
                    </button>
                    <button 
                      onClick={() => setAddMode('smart')}
                      className={`text-[10px] font-bold uppercase tracking-widest ${addMode === 'smart' ? 'text-brand-orange underline underline-offset-4' : 'text-zinc-400'}`}
                    >
                      Smart
                    </button>
                  </div>
                </div>
                <button onClick={() => setIsAdding(false)} className="p-2 bg-zinc-100 rounded-full text-zinc-500">
                  <X size={20} />
                </button>
              </div>

              {addMode === 'manual' ? (
                <AddRestaurantForm onAdd={(r) => { appState.addRestaurant(r); setIsAdding(false); }} />
              ) : (
                <SmartImportForm 
                  onAdd={(results) => { 
                    results.forEach((r: any) => appState.addRestaurant(r)); 
                    setIsAdding(false); 
                  }} 
                />
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function SmartImportForm({ onAdd }: { onAdd: (results: any[]) => void }) {
  const [text, setText] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleImport = async () => {
    if (!text.trim()) return;
    setIsLoading(true);
    try {
      const results = await parseRestaurantImport(text);
      if (results.length > 0) {
        onAdd(results);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="bg-brand-orange/10 p-4 rounded-2xl border border-brand-orange/20 flex gap-3 text-brand-orange">
        <Sparkles size={20} className="shrink-0" />
        <p className="text-xs font-bold leading-relaxed">
          Paste a list of restaurant names, a Google Maps share description, or even a messy text. AI will extract and categorize them for you.
        </p>
      </div>

      <textarea
        placeholder="Paste restaurant info here..."
        className="w-full bg-zinc-50 border border-zinc-100 rounded-3xl p-6 h-48 font-medium text-brand-dark focus:outline-none focus:ring-2 focus:ring-brand-orange/20 resize-none"
        value={text}
        onChange={e => setText(e.target.value)}
      />

      <button 
        disabled={isLoading || !text.trim()}
        onClick={handleImport}
        className="w-full py-4 bg-brand-dark text-white rounded-3xl font-display font-extra-bold uppercase tracking-[0.2em] shadow-xl shadow-brand-dark/20 active:scale-95 transition-all disabled:opacity-50 disabled:scale-100 flex items-center justify-center gap-2"
      >
        {isLoading ? <Loader2 size={18} className="animate-spin" /> : <MapPin size={18} />}
        {isLoading ? 'Processing...' : 'Analyze & Import'}
      </button>
    </div>
  );
}

function AddRestaurantForm({ onAdd }: { onAdd: (r: any) => void }) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState(Category.LunchDinner);
  const [cuisine, setCuisine] = useState('');
  const [rating, setRating] = useState(5);
  const [tags, setTags] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) return;
    onAdd({
      name,
      category,
      cuisine,
      rating,
      tags: tags.split(',').map(t => t.trim().toLowerCase()).filter(Boolean),
      isFavorite: false,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 block mb-1 ml-1">Name</label>
        <input 
          autoFocus
          required
          placeholder="e.g. Taco Town"
          className="w-full bg-zinc-50 border border-zinc-100 rounded-2xl p-4 font-bold text-brand-dark focus:outline-none focus:ring-2 focus:ring-brand-orange/20"
          value={name}
          onChange={e => setName(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 block mb-1 ml-1">Category</label>
          <select 
            value={category}
            onChange={e => setCategory(e.target.value as Category)}
            className="w-full bg-zinc-50 border border-zinc-100 rounded-2xl p-4 font-bold text-brand-dark focus:outline-none"
          >
            {Object.values(Category).map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 block mb-1 ml-1">Cuisine</label>
          <input 
            placeholder="e.g. Mexican"
            className="w-full bg-zinc-50 border border-zinc-100 rounded-2xl p-4 font-bold text-brand-dark focus:outline-none"
            value={cuisine}
            onChange={e => setCuisine(e.target.value)}
          />
        </div>
      </div>

      <div>
        <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 block mb-1 ml-1">Tags (Comma separated)</label>
        <input 
          placeholder="spicy, cheap, quick"
          className="w-full bg-zinc-50 border border-zinc-100 rounded-2xl p-4 font-bold text-brand-dark focus:outline-none"
          value={tags}
          onChange={e => setTags(e.target.value)}
        />
      </div>

      <div className="flex items-center gap-4 py-2">
        <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 ml-1">Rating</span>
        <div className="flex gap-2">
          {[1, 2, 3, 4, 5].map(s => (
            <button 
              type="button"
              key={s} 
              onClick={() => setRating(s)}
              className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all ${s <= rating ? 'bg-brand-orange text-white' : 'bg-zinc-100 text-zinc-400'}`}
            >
              <Star size={14} fill={s <= rating ? 'currentColor' : 'none'} />
            </button>
          ))}
        </div>
      </div>

      <button className="w-full py-4 bg-brand-dark text-white rounded-3xl font-display font-extra-bold uppercase tracking-[0.2em] shadow-xl shadow-brand-dark/20 active:scale-95 transition-transform">
        Secure to Vault
      </button>
    </form>
  );
}
