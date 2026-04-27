/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Dice5, Trophy, Star, ChevronRight, RefreshCcw } from 'lucide-react';
import { Category, Mood, Restaurant } from '../types';
import { pickRestaurant } from '../engine';

export function DecideView({ appState }: { appState: any }) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedMood, setSelectedMood] = useState<Mood | undefined>(undefined);
  const [result, setResult] = useState<Restaurant | null>(null);
  const [isPicking, setIsPicking] = useState(false);

  const handlePick = () => {
    setIsPicking(true);
    setResult(null);
    
    // Simulate thinking/rolling
    setTimeout(() => {
      const picked = pickRestaurant(
        appState.restaurants, 
        appState.mode, 
        selectedMood, 
        selectedCategory
      );
      setResult(picked);
      setIsPicking(false);
      if (picked) {
        appState.recordVisit(picked.id);
      }
    }, 1200);
  };

  return (
    <div className="py-2 space-y-8">
      {/* Category Selection */}
      <section>
        <h3 className="font-display font-bold text-sm uppercase tracking-widest text-zinc-400 mb-4 px-1">Meal Time</h3>
        <div className="grid grid-cols-2 gap-3">
          {['All', ...Object.values(Category)].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`p-4 rounded-2xl text-left transition-all border-2 ${
                selectedCategory === cat 
                  ? 'bg-brand-orange border-brand-orange text-white shadow-lg shadow-brand-orange/20' 
                  : 'bg-white border-zinc-100 text-brand-dark'
              }`}
            >
              <span className="font-display font-bold text-lg">{cat}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Mood Filters */}
      <section>
        <div className="flex justify-between items-end mb-4 px-1">
          <h3 className="font-display font-bold text-sm uppercase tracking-widest text-zinc-400">Current Mood</h3>
          {selectedMood && (
            <button 
              onClick={() => setSelectedMood(undefined)}
              className="text-[10px] font-bold text-brand-orange uppercase tracking-wider"
            >
              Clear
            </button>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          {Object.values(Mood).map((mood) => (
            <button
              key={mood}
              onClick={() => setSelectedMood(mood)}
              className={`px-4 py-2.5 rounded-full font-bold text-sm transition-all border ${
                selectedMood === mood 
                  ? 'bg-brand-dark text-white border-brand-dark shadow-md' 
                  : 'bg-white text-zinc-600 border-zinc-200'
              }`}
            >
              {mood}
            </button>
          ))}
        </div>
      </section>

      {/* The Magic Button */}
      <div className="py-4">
        <AnimatePresence mode="wait">
          {!result && !isPicking ? (
            <motion.button
              key="action"
              onClick={handlePick}
              className="w-full h-32 food-card-gradient rounded-3xl flex flex-col items-center justify-center gap-2 text-white shadow-2xl shadow-brand-orange/40 active:scale-95 transition-transform"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-md">
                {appState.mode === 'Smart' ? <Sparkles size={28} /> : <Dice5 size={28} />}
              </div>
              <span className="font-display font-extra-bold text-xl uppercase tracking-wider">Pick for me</span>
            </motion.button>
          ) : isPicking ? (
            <motion.div
              key="picking"
              className="w-full h-32 bg-brand-dark rounded-3xl flex flex-col items-center justify-center gap-4 text-white"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
              >
                <RefreshCcw size={32} className="text-brand-yellow" />
              </motion.div>
              <span className="font-display font-bold text-sm uppercase tracking-[0.3em] opacity-60">Consulting Engine...</span>
            </motion.div>
          ) : (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative"
            >
              <div className="w-full bg-brand-dark rounded-3xl p-6 text-white shadow-2xl">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Trophy size={16} className="text-brand-yellow" />
                      <span className="text-[10px] font-bold uppercase tracking-widest text-brand-yellow">Today's Pick</span>
                    </div>
                    <h2 className="font-display font-extra-bold text-3xl leading-tight">{result?.name}</h2>
                    <p className="text-brand-yellow/80 font-bold text-sm">{result?.cuisine || result?.category}</p>
                  </div>
                  {result?.isFavorite && (
                    <div className="bg-brand-orange text-white p-2 rounded-xl">
                      <Star size={16} fill="currentColor" />
                    </div>
                  )}
                </div>
                
                <div className="flex gap-2 flex-wrap mb-6">
                  {result?.tags.map(tag => (
                    <span key={tag} className="px-2 py-0.5 bg-white/10 rounded-md text-[10px] font-bold uppercase tracking-wider">
                      #{tag}
                    </span>
                  ))}
                </div>

                <button 
                  onClick={() => setResult(null)}
                  className="w-full py-3 bg-white text-brand-dark rounded-2xl font-display font-bold text-sm uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-brand-yellow transition-colors"
                >
                  <RefreshCcw size={16} />
                  Try Again
                </button>
              </div>
              
              {/* Animation decoration */}
              <motion.div 
                className="absolute -top-4 -right-4 w-12 h-12 bg-brand-yellow rounded-full z-[-1]"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Quick Insights */}
      <section className="bg-white rounded-3xl p-5 border border-zinc-100">
        <h4 className="font-display font-bold text-xs uppercase tracking-widest text-zinc-400 mb-3">Engine Pulse</h4>
        <div className="flex items-center gap-4">
          <div className="flex-1">
            <div className="flex justify-between items-end mb-1">
              <span className="text-[10px] font-bold text-zinc-400">FAVORITES BOOST</span>
              <span className="text-[10px] font-bold text-brand-orange">+40%</span>
            </div>
            <div className="h-1 bg-zinc-100 rounded-full overflow-hidden">
              <div className="h-full bg-brand-orange w-[40%]" />
            </div>
          </div>
          <div className="flex-1">
            <div className="flex justify-between items-end mb-1">
              <span className="text-[10px] font-bold text-zinc-400">DIVERSITY SCORE</span>
              <span className="text-[10px] font-bold text-brand-green">8.4</span>
            </div>
            <div className="h-1 bg-zinc-100 rounded-full overflow-hidden">
              <div className="h-full bg-brand-green w-[84%]" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
