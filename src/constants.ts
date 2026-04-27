/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Category, Mood, Restaurant } from './types';

export const MOOD_TAGS: Record<Mood, string[]> = {
  [Mood.QuickBite]: ['quick', 'cheap', 'snacks'],
  [Mood.HeavyMeal]: ['heavy', 'spicy', 'rich'],
  [Mood.Sweet]: ['sweet', 'dessert'],
  [Mood.Healthy]: ['healthy', 'salad', 'light'],
};

export const INITIAL_RESTAURANTS: Restaurant[] = [
  {
    id: '1',
    name: 'Spice Garden',
    category: Category.LunchDinner,
    cuisine: 'North Indian',
    tags: ['spicy', 'heavy', 'rich'],
    rating: 5,
    isFavorite: true,
    lastVisited: Date.now() - 86400000 * 5, // 5 days ago
  },
  {
    id: '2',
    name: 'Green Bowl',
    category: Category.LunchDinner,
    cuisine: 'Continental',
    tags: ['healthy', 'light', 'salad'],
    rating: 4,
    isFavorite: false,
    lastVisited: Date.now() - 86400000 * 2, // 2 days ago
  },
  {
    id: '3',
    name: 'Waffle House',
    category: Category.Dessert,
    cuisine: 'American',
    tags: ['sweet', 'quick'],
    rating: 4,
    isFavorite: true,
  },
  {
    id: '4',
    name: 'Sushi Zen',
    category: Category.LunchDinner,
    cuisine: 'Japanese',
    tags: ['healthy', 'light', 'expensive'],
    rating: 5,
    isFavorite: false,
  },
  {
    id: '5',
    name: 'Burger Blast',
    category: Category.Snacks,
    cuisine: 'Fast Food',
    tags: ['quick', 'cheap', 'heavy'],
    rating: 3,
    isFavorite: false,
  },
  {
    id: '6',
    name: 'Pasta Primavera',
    category: Category.LunchDinner,
    cuisine: 'Italian',
    tags: ['healthy', 'fresh', 'expensive'],
    rating: 4,
    isFavorite: true,
  },
  {
    id: '7',
    name: 'Dim Sum Palace',
    category: Category.LunchDinner,
    cuisine: 'Chinese',
    tags: ['spicy', 'heavy', 'cheap'],
    rating: 5,
    isFavorite: false,
  },
  {
    id: '8',
    name: 'Berry Bliss',
    category: Category.Dessert,
    cuisine: 'Gelato',
    tags: ['sweet', 'light'],
    rating: 5,
    isFavorite: false,
  }
];
