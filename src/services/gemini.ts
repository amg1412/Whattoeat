/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GoogleGenAI } from "@google/genai";
import { Category, Restaurant } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function parseRestaurantImport(text: string): Promise<Partial<Restaurant>[]> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `
        Extract a list of restaurants from the following text. 
        For each restaurant, determine its name, a likely category (choose one from: Breakfast, Lunch/Dinner, Dessert, Snacks), 
        a Likely cuisine type, and suitable tags (e.g., spicy, healthy, cheap, expensive, heavy, quick).
        
        Return the result as a JSON array of objects with the following schema:
        [{ "name": string, "category": string, "cuisine": string, "tags": string[], "rating": number }]
        
        Text to parse:
        "${text}"
      `,
    });
    
    const responseText = response.text || "";
    
    // Extract JSON from response (handling potential markdown blocks)
    const jsonMatch = responseText.match(/\[[\s\S]*\]/);
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0]);
      return parsed.map((item: any) => ({
        ...item,
        category: Object.values(Category).includes(item.category) ? item.category : Category.LunchDinner,
      }));
    }
    
    return [];
  } catch (error) {
    console.error("Gemini Import Error:", error);
    return [];
  }
}
