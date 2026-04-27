/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Restaurant, HistoryItem, AppState } from './types';
import { INITIAL_RESTAURANTS } from './constants';

export function useAppState() {
  const [restaurants, setRestaurants] = useState<Restaurant[]>(() => {
    const saved = localStorage.getItem('whattoeat_restaurants');
    return saved ? JSON.parse(saved) : INITIAL_RESTAURANTS;
  });

  const [history, setHistory] = useState<HistoryItem[]>(() => {
    const saved = localStorage.getItem('whattoeat_history');
    return saved ? JSON.parse(saved) : [];
  });

  const [mode, setMode] = useState<'Pure' | 'Smart'>(() => {
    const saved = localStorage.getItem('whattoeat_mode');
    return (saved as 'Pure' | 'Smart') || 'Smart';
  });

  useEffect(() => {
    localStorage.setItem('whattoeat_restaurants', JSON.stringify(restaurants));
  }, [restaurants]);

  useEffect(() => {
    localStorage.setItem('whattoeat_history', JSON.stringify(history));
  }, [history]);

  useEffect(() => {
    localStorage.setItem('whattoeat_mode', mode);
  }, [mode]);

  const addRestaurant = (r: Omit<Restaurant, 'id'>) => {
    const newR = { ...r, id: crypto.randomUUID() };
    setRestaurants(prev => [...prev, newR]);
  };

  const updateRestaurant = (id: string, updates: Partial<Restaurant>) => {
    setRestaurants(prev => prev.map(r => r.id === id ? { ...r, ...updates } : r));
  };

  const deleteRestaurant = (id: string) => {
    setRestaurants(prev => prev.filter(r => r.id !== id));
  };

  const recordVisit = (restaurantId: string) => {
    const restaurant = restaurants.find(r => r.id === restaurantId);
    if (!restaurant) return;

    const newHistoryItem: HistoryItem = {
      id: crypto.randomUUID(),
      restaurantId,
      restaurantName: restaurant.name,
      timestamp: Date.now(),
    };

    setHistory(prev => [newHistoryItem, ...prev].slice(0, 50));
    updateRestaurant(restaurantId, { lastVisited: Date.now() });
  };

  return {
    restaurants,
    history,
    mode,
    setMode,
    addRestaurant,
    updateRestaurant,
    deleteRestaurant,
    recordVisit,
  };
}
