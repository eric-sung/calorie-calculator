'use client';

import { useState } from 'react';
import { FoodItem, FoodCategory, foodItems } from '@/types/food';

interface FoodSelectorProps {
  onAddFood: (food: FoodItem) => void;
}

export default function FoodSelector({ onAddFood }: FoodSelectorProps) {
  const [selectedCategory, setSelectedCategory] = useState<FoodCategory>('fruits');
  const [searchTerm, setSearchTerm] = useState('');
  const categories: FoodCategory[] = ['fruits', 'vegetables', 'meals', 'beverages', 'snacks'];

  const filteredFoods = foodItems[selectedCategory].filter(food =>
    food.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="mb-4">
        <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-1">
          Search Food
        </label>
        <input
          type="text"
          id="search"
          placeholder="Search for food..."
          className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                selectedCategory === category
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
              onClick={() => setSelectedCategory(category)}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2 max-h-96 overflow-y-auto pr-2">
        {filteredFoods.map((food) => (
          <div
            key={food.id}
            className="flex justify-between items-center p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <div>
              <h3 className="font-medium text-gray-800">{food.name}</h3>
              <p className="text-sm text-gray-500">{food.servingSize} • {food.calories} cal</p>
            </div>
            <button
              onClick={() => onAddFood(food)}
              className="px-3 py-1 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700 transition-colors"
            >
              Add
            </button>
          </div>
        ))}
        {filteredFoods.length === 0 && (
          <p className="text-center text-gray-500 py-4">No food items found.</p>
        )}
      </div>
    </div>
  );
}
