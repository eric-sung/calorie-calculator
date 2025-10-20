'use client';

import { useState, useEffect } from 'react';
import { FoodItem, FoodCategory, foodItems } from '@/types/food';

interface SelectedFood extends FoodItem {
  quantity: number;
  totalCalories: number;
}

interface FoodSelectorProps {
  onUpdateTotal: (totalCalories: number) => void;
}

export default function FoodSelector({ onUpdateTotal }: FoodSelectorProps) {
  const [selectedCategory, setSelectedCategory] = useState<FoodCategory>('fruits');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFoods, setSelectedFoods] = useState<SelectedFood[]>([]);
  const categories: FoodCategory[] = ['fruits', 'vegetables', 'meals', 'beverages', 'snacks'];

  // Filter foods based on search term and selected category
  const filteredFoods = foodItems[selectedCategory].filter(food =>
    food.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Add food to selected foods
  const addFood = (food: FoodItem) => {
    setSelectedFoods(prev => {
      const existingIndex = prev.findIndex(item => item.id === food.id);
      let newFoods;
      
      if (existingIndex >= 0) {
        // Update quantity if food already exists
        newFoods = [...prev];
        newFoods[existingIndex] = {
          ...newFoods[existingIndex],
          quantity: newFoods[existingIndex].quantity + 1,
          totalCalories: newFoods[existingIndex].calories * (newFoods[existingIndex].quantity + 1)
        };
      } else {
        // Add new food with quantity 1
        newFoods = [
          ...prev,
          {
            ...food,
            quantity: 1,
            totalCalories: food.calories
          }
        ];
      }
      
      return newFoods;
    });
  };

  // Update quantity of a selected food
  const updateQuantity = (id: string, newQuantity: number) => {
    if (newQuantity < 1) return;
    
    setSelectedFoods(prev => {
      const newFoods = prev.map(item => 
        item.id === id 
          ? { 
              ...item, 
              quantity: newQuantity,
              totalCalories: item.calories * newQuantity 
            } 
          : item
      );
      
      return newFoods;
    });
  };

  // Remove food from selected foods
  const removeFood = (id: string) => {
    setSelectedFoods(prev => prev.filter(item => item.id !== id));
  };

  // Calculate total calories
  const getTotalCalories = () => {
    return selectedFoods.reduce((sum, item) => sum + item.totalCalories, 0);
  };

  // Update parent component with total calories whenever selectedFoods changes
  useEffect(() => {
    onUpdateTotal(getTotalCalories());
  }, [selectedFoods]);

  return (
    <div className="space-y-6">
      {/* Food Selection */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-lg font-semibold mb-4">Add Food Items</h2>
        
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
                type="button"
                className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                  selectedCategory === category
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
                onClick={() => {
                  setSelectedCategory(category);
                  setSearchTerm('');
                }}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="max-h-60 overflow-y-auto mb-4 border rounded-md">
          {filteredFoods.length > 0 ? (
            <ul className="divide-y divide-gray-200">
              {filteredFoods.map((food) => (
                <li key={food.id} className="p-3 hover:bg-gray-50 flex justify-between items-center">
                  <div>
                    <p className="font-medium">{food.name}</p>
                    <p className="text-sm text-gray-500">
                      {food.calories} cal • {food.servingSize}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => addFood(food)}
                    className="ml-4 px-3 py-1 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm transition-colors"
                  >
                    Add
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="p-4 text-center text-gray-500">
              {searchTerm 
                ? "No matching foods found. Try a different search term."
                : `No foods available in this category.`}
            </div>
          )}
        </div>
      </div>

      {/* Selected Foods */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-lg font-semibold mb-4">Selected Foods</h2>
        
        {selectedFoods.length > 0 ? (
          <>
            <div className="space-y-3 mb-4">
              {selectedFoods.map((food) => (
                <div key={food.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                  <div>
                    <p className="font-medium">{food.name}</p>
                    <p className="text-sm text-gray-500">{food.calories} cal per serving</p>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <div className="flex items-center border rounded-md overflow-hidden">
                      <button
                        type="button"
                        onClick={() => updateQuantity(food.id, food.quantity - 1)}
                        className="px-2 py-1 bg-gray-100 hover:bg-gray-200 transition-colors"
                        aria-label="Decrease quantity"
                      >
                        -
                      </button>
                      <span className="px-3 py-1">{food.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(food.id, food.quantity + 1)}
                        className="px-2 py-1 bg-gray-100 hover:bg-gray-200 transition-colors"
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>
                    
                    <span className="font-medium w-20 text-right">
                      {food.totalCalories} cal
                    </span>
                    
                    <button
                      type="button"
                      onClick={() => removeFood(food.id)}
                      className="text-red-500 hover:text-red-700 ml-2 transition-colors"
                      aria-label="Remove food"
                    >
                      ×
                    </button>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="border-t pt-4 flex justify-between items-center">
              <span className="font-medium">Total Calories:</span>
              <span className="text-lg font-bold text-blue-600">{getTotalCalories()} cal</span>
            </div>
          </>
        ) : (
          <div className="text-center py-6 text-gray-500">
            No foods added yet. Search and add foods to track your calories.
          </div>
        )}
      </div>
    </div>
  );
}
