/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Restaurant, Mood } from './types';
import { MOOD_TAGS } from './constants';

export const calculateSmartScore = (restaurant: Restaurant, mood?: Mood): number => {
  let score = 1.0; // Base weight

  // Rating boost: 1-5 scale mapped to 0-0.5 bonus
  score += (restaurant.rating - 1) * 0.12;

  // Favorite boost
  if (restaurant.isFavorite) {
    score += 0.4;
  }

  // Recency penalty
  if (restaurant.lastVisited) {
    const daysSince = (Date.now() - restaurant.lastVisited) / (1000 * 60 * 60 * 24);
    if (daysSince < 2) {
      score -= 0.8; // Heavy penalty for yesterday/today
    } else if (daysSince < 7) {
      score -= 0.3; // Light penalty for this week
    }
  }

  // Mood match boost
  if (mood) {
    const requiredTags = MOOD_TAGS[mood];
    const matchCount = restaurant.tags.filter(t => requiredTags.includes(t.toLowerCase())).length;
    score += matchCount * 0.3;
  }

  return Math.max(0.1, score); // Ensure at least some chance
};

export const pickRestaurant = (
  restaurants: Restaurant[],
  mode: 'Pure' | 'Smart',
  mood?: Mood,
  categoryFilter?: string
): Restaurant | null => {
  let list = restaurants;
  
  if (categoryFilter && categoryFilter !== 'All') {
    list = list.filter(r => r.category === categoryFilter);
  }

  if (list.length === 0) return null;

  if (mode === 'Pure') {
    return list[Math.floor(Math.random() * list.length)];
  }

  // Smart Weighted Random
  const weightedList = list.map(r => ({
    restaurant: r,
    weight: calculateSmartScore(r, mood)
  }));

  const totalWeight = weightedList.reduce((acc, curr) => acc + curr.weight, 0);
  let random = Math.random() * totalWeight;

  for (const item of weightedList) {
    if (random < item.weight) {
      return item.restaurant;
    }
    random -= item.weight;
  }

  return weightedList[weightedList.length - 1].restaurant;
};
