/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { HistoryItem } from '../types';
import { Clock, BarChart3, PieChart, Info } from 'lucide-react';

export function HistoryView({ appState }: { appState: any }) {
  const history = appState.history as HistoryItem[];
  
  // Simple Insights Logic
  const getInsights = () => {
    if (history.length === 0) return null;
    
    const categories = history.map(h => {
      const r = appState.restaurants.find((res: any) => res.id === h.restaurantId);
      return r?.category;
    }).filter(Boolean);
    
    const counts = categories.reduce((acc: any, cat: string) => {
      acc[cat] = (acc[cat] || 0) + 1;
      return acc;
    }, {});
    
    const mostPopular = Object.entries(counts).sort((a: any, b: any) => b[1] - a[1])[0];
    
    return {
      mostPopular: mostPopular?.[0] || 'N/A',
      totalDecisions: history.length
    };
  };

  const insights = getInsights();

  return (
    <div className="py-2 space-y-8">
      {/* Insights Cards */}
      <section className="grid grid-cols-2 gap-4">
        <div className="bg-brand-orange rounded-3xl p-5 text-white shadow-xl shadow-brand-orange/20 overflow-hidden relative">
          <div className="relative z-10">
            <PieChart size={18} className="mb-2 opacity-60" />
            <h4 className="text-[10px] font-bold uppercase tracking-widest opacity-60 mb-1">Top Vibe</h4>
            <span className="font-display font-extra-bold text-xl block truncate">{insights?.mostPopular || 'None yet'}</span>
          </div>
          <div className="absolute -right-4 -bottom-4 opacity-10">
            <BarChart3 size={100} />
          </div>
        </div>
        <div className="bg-brand-dark rounded-3xl p-5 text-white shadow-xl shadow-brand-dark/20 overflow-hidden relative">
          <div className="relative z-10">
            <Clock size={18} className="mb-2 opacity-60" />
            <h4 className="text-[10px] font-bold uppercase tracking-widest opacity-60 mb-1">Decisions</h4>
            <span className="font-display font-extra-bold text-4xl block">{insights?.totalDecisions || 0}</span>
          </div>
          <div className="absolute -right-4 -bottom-4 opacity-10">
            <HistoryItemIcon size={100} />
          </div>
        </div>
      </section>

      {/* Habits Info */}
      <section className="bg-brand-yellow/20 rounded-3xl p-5 border border-brand-yellow/30 flex gap-4 items-center">
        <div className="w-10 h-10 bg-brand-yellow rounded-2xl flex items-center justify-center text-brand-dark flex-shrink-0">
          <Info size={20} />
        </div>
        <div>
          <h5 className="font-display font-bold text-sm text-brand-dark">Engine Insight</h5>
          <p className="text-xs font-medium text-brand-dark/60 leading-relaxed mt-0.5">
            {history.length < 5 
              ? "Feed the engine more decisions to unlock personalized behavior analysis."
              : `You've been leaning towards ${insights?.mostPopular}. Maybe try a different category next time?`}
          </p>
        </div>
      </section>

      {/* Timeline */}
      <section className="space-y-4 pb-8">
        <h3 className="font-display font-bold text-sm uppercase tracking-widest text-zinc-400 px-1">Log Timeline</h3>
        
        {history.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-16 h-16 bg-zinc-100 rounded-full flex items-center justify-center mx-auto mb-4 text-zinc-300">
              <Clock size={32} />
            </div>
            <p className="font-bold text-zinc-400 uppercase tracking-[0.2em] text-[10px]">No decisions logged yet</p>
          </div>
        ) : (
          <div className="space-y-4">
            {history.map((item, index) => (
              <motion.div 
                key={item.id} 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="flex gap-4 group"
              >
                <div className="flex flex-col items-center">
                  <div className="w-2 h-2 rounded-full bg-brand-orange mt-2 ring-4 ring-brand-orange/10" />
                  <div className="flex-1 w-0.5 bg-zinc-100 group-last:bg-transparent mt-2" />
                </div>
                <div className="flex-1 pb-6">
                  <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-1">
                    {new Date(item.timestamp).toLocaleString(undefined, { 
                      month: 'short', 
                      day: 'numeric', 
                      hour: '2-digit', 
                      minute: '2-digit' 
                    })}
                  </p>
                  <h4 className="font-display font-bold text-base text-brand-dark">{item.restaurantName}</h4>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function HistoryItemIcon({ size, className }: { size: number, className?: string }) {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}
