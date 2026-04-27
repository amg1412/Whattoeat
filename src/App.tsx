/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Utensils, 
  Database, 
  History as HistoryIcon, 
  Sparkles, 
  Dice5, 
  Plus, 
  Trophy,
  Filter,
  Search,
  Settings2
} from 'lucide-react';
import { useAppState } from './useAppState';
import { DecideView } from './components/DecideView';
import { VaultView } from './components/VaultView';
import { HistoryView } from './components/HistoryView';

type Tab = 'decide' | 'vault' | 'history';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('decide');
  const appState = useAppState();

  return (
    <div className="min-h-screen max-w-md mx-auto bg-zinc-50 flex flex-col shadow-xl">
      {/* Header */}
      <header className="p-6 pb-2 bg-white">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-brand-orange rounded-xl flex items-center justify-center text-white shadow-lg shadow-brand-orange/30">
              <Utensils size={24} />
            </div>
            <div>
              <h1 className="font-display font-extra-bold text-2xl tracking-tight leading-none text-brand-dark">
                WhatToEat<span className="text-brand-orange">.</span>
              </h1>
              <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-zinc-400 mt-1">Decision Engine</p>
            </div>
          </div>
          <button 
            onClick={() => appState.setMode(appState.mode === 'Smart' ? 'Pure' : 'Smart')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-full border transition-all duration-300 ${
              appState.mode === 'Smart' 
                ? 'bg-brand-dark text-white border-brand-dark' 
                : 'bg-white text-zinc-500 border-zinc-200'
            }`}
          >
            {appState.mode === 'Smart' ? <Sparkles size={14} className="text-brand-yellow" /> : <Dice5 size={14} />}
            <span className="text-xs font-bold">{appState.mode} Pick</span>
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 px-6 overflow-y-auto">
        <AnimatePresence mode="wait">
          {activeTab === 'decide' && (
            <motion.div
              key="decide"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.2 }}
            >
              <DecideView appState={appState} />
            </motion.div>
          )}

          {activeTab === 'vault' && (
            <motion.div
              key="vault"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
            >
              <VaultView appState={appState} />
            </motion.div>
          )}

          {activeTab === 'history' && (
            <motion.div
              key="history"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2 }}
            >
              <HistoryView appState={appState} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Bottom Nav */}
      <nav className="bg-white border-t border-zinc-100 p-4 pb-8 flex justify-around items-center">
        <NavButton 
          active={activeTab === 'decide'} 
          onClick={() => setActiveTab('decide')}
          icon={<Sparkles size={20} />}
          label="Decide"
        />
        <NavButton 
          active={activeTab === 'vault'} 
          onClick={() => setActiveTab('vault')}
          icon={<Database size={20} />}
          label="Vault"
        />
        <NavButton 
          active={activeTab === 'history'} 
          onClick={() => setActiveTab('history')}
          icon={<HistoryIcon size={20} />}
          label="History"
        />
      </nav>
    </div>
  );
}

function NavButton({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) {
  return (
    <button 
      onClick={onClick}
      className={`flex flex-col items-center gap-1 transition-colors ${active ? 'text-brand-orange' : 'text-zinc-400'}`}
    >
      <div className={`p-2 rounded-xl transition-all ${active ? 'bg-brand-orange/10 mb-0.5' : ''}`}>
        {icon}
      </div>
      <span className={`text-[10px] font-bold uppercase tracking-wider ${active ? 'opacity-100' : 'opacity-60'}`}>{label}</span>
    </button>
  );
}
