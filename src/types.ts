/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum Category {
  Breakfast = 'Breakfast',
  LunchDinner = 'Lunch/Dinner',
  Dessert = 'Dessert',
  Snacks = 'Snacks',
}

export enum Mood {
  QuickBite = 'Quick bite ⚡',
  HeavyMeal = 'Heavy meal 🍛',
  Sweet = 'Sweet 🍰',
  Healthy = 'Healthy 🥗',
}

export interface Restaurant {
  id: string;
  name: string;
  category: Category;
  cuisine?: string;
  tags: string[]; // spicy, healthy, cheap, heavy, quick
  rating: number; // 1-5
  lastVisited?: number; // timestamp
  isFavorite: boolean;
}

export interface HistoryItem {
  id: string;
  restaurantId: string;
  timestamp: number;
  restaurantName: string;
}

export interface AppState {
  restaurants: Restaurant[];
  history: HistoryItem[];
  mode: 'Pure' | 'Smart';
}
