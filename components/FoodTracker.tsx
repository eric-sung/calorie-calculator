'use client';

import { useState, useEffect } from 'react';
import { FoodItem, FoodCategory } from '@/types/food';
import FoodSelector from './FoodSelector';

type FoodItemWithQuantity = FoodItem & {
  quantity: number;
  unit?: string;
};

interface Meal {
  id: string;
  name: string;
  foods: FoodItemWithQuantity[];
  totalCalories: number;
}

const mealTypes = ['Breakfast', 'Lunch', 'Dinner', 'Snacks'];

const FoodTracker = () => {
  const [meals, setMeals] = useState<Meal[]>(() => 
    mealTypes.map(meal => ({
      id: meal.toLowerCase(),
      name: meal,
      foods: [],
      totalCalories: 0
    }))
  );
  const [activeMeal, setActiveMeal] = useState<string>(mealTypes[0].toLowerCase());
  const [dailyTotal, setDailyTotal] = useState<number>(0);
  const [dailyGoal, setDailyGoal] = useState<number>(2000);
  const [date, setDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [showFoodSelector, setShowFoodSelector] = useState<boolean>(false);
  const [selectedMealType, setSelectedMealType] = useState<string>('breakfast');
  const [selectedFood, setSelectedFood] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);
  const [unit, setUnit] = useState<string>('g');
  
  // Common foods data
  const commonFoods: FoodItem[] = [
    { 
      id: 'chicken-breast', 
      name: 'Chicken Breast', 
      calories: 165, 
      protein: 31, 
      carbs: 0, 
      fat: 3.6, 
      category: 'meals', 
      servingSize: '100g',
      quantity: 100 
    },
    { 
      id: 'white-rice', 
      name: 'White Rice', 
      calories: 130, 
      protein: 2.7, 
      carbs: 28, 
      fat: 0.3, 
      category: 'meals', 
      servingSize: '100g',
      quantity: 100 
    },
    { 
      id: 'broccoli', 
      name: 'Broccoli', 
      calories: 55, 
      protein: 3.7, 
      carbs: 11, 
      fat: 0.6, 
      category: 'vegetables', 
      servingSize: '100g',
      quantity: 100 
    },
    { 
      id: 'egg', 
      name: 'Egg', 
      calories: 68, 
      protein: 5.5, 
      carbs: 0.4, 
      fat: 4.8, 
      category: 'meals', 
      servingSize: '1 large',
      quantity: 1 
    },
    { 
      id: 'salmon', 
      name: 'Salmon', 
      calories: 208, 
      protein: 20, 
      carbs: 0, 
      fat: 13, 
      category: 'meals', 
      servingSize: '100g',
      quantity: 100 
    },
  ];

  // Add food to the current meal
  const addFood = () => {
    if (!selectedFood) return;
    
    const foodToAdd = commonFoods.find(food => food.id === selectedFood);
    if (!foodToAdd) return;
    
    // Calculate nutrition based on quantity
    const baseQuantity = foodToAdd.quantity || 100; // Default to 100g if quantity is not set
    const quantityMultiplier = quantity / baseQuantity;
    
    const foodWithQuantity: FoodItemWithQuantity = {
      ...foodToAdd,
      id: `${foodToAdd.id}-${Date.now()}`,
      calories: Math.round(foodToAdd.calories * quantityMultiplier),
      protein: foodToAdd.protein ? Math.round(foodToAdd.protein * quantityMultiplier * 10) / 10 : 0,
      carbs: foodToAdd.carbs ? Math.round(foodToAdd.carbs * quantityMultiplier * 10) / 10 : 0,
      fat: foodToAdd.fat ? Math.round(foodToAdd.fat * quantityMultiplier * 10) / 10 : 0,
      quantity,
      servingSize: `${quantity}${unit}`
    };
    
    setMeals(prevMeals => 
      prevMeals.map(meal => 
        meal.id === selectedMealType
          ? {
              ...meal,
              foods: [...meal.foods, foodWithQuantity],
              totalCalories: meal.totalCalories + foodWithQuantity.calories
            }
          : meal
      )
    );
    
    // Reset form
    setSelectedFood('');
    setQuantity(1);
  };

  // Update daily total when meals change
  useEffect(() => {
    const total = meals.reduce((sum, meal) => sum + meal.totalCalories, 0);
    setDailyTotal(total);
  }, [meals]);

  // Handle food selection from FoodSelector
  const handleFoodSelected = (food: FoodItem) => {
    // Create a new food item with quantity and unit
    const foodWithQuantity: FoodItemWithQuantity = {
      ...food,
      quantity: 1, // Default quantity
      unit: 'g'    // Default unit
    };

    setMeals(prevMeals => 
      prevMeals.map(meal => 
        meal.id === activeMeal
          ? {
              ...meal,
              foods: [...meal.foods, foodWithQuantity],
              totalCalories: meal.totalCalories + food.calories
            }
          : meal
      )
    );
    setShowFoodSelector(false);
  };

  // Update food quantity and recalculate nutrition
  const updateFoodQuantity = (mealId: string, foodId: string, newQuantity: number) => {
    if (newQuantity < 0.1) return; // Minimum quantity is 0.1

    setMeals(prevMeals => 
      prevMeals.map(meal => {
        if (meal.id !== mealId) return meal;
        
        const updatedFoods = meal.foods.map(food => {
          if (food.id !== foodId) return food;
          
          // Calculate the ratio of new quantity to old quantity
          const quantityRatio = newQuantity / food.quantity;
          
          return {
            ...food,
            quantity: newQuantity,
            calories: Math.round(food.calories * quantityRatio),
            protein: food.protein ? Math.round(food.protein * quantityRatio * 10) / 10 : 0,
            carbs: food.carbs ? Math.round(food.carbs * quantityRatio * 10) / 10 : 0,
            fat: food.fat ? Math.round(food.fat * quantityRatio * 10) / 10 : 0
          };
        });
        
        // Recalculate total calories for the meal
        const totalCalories = updatedFoods.reduce((sum, food) => sum + food.calories, 0);
        
        return {
          ...meal,
          foods: updatedFoods,
          totalCalories
        };
      })
    );
  };

  // Remove food from meal
  const removeFood = (mealId: string, foodId: string) => {
    setMeals(prevMeals => 
      prevMeals.map(meal => {
        if (meal.id !== mealId) return meal;
        
        const foodToRemove = meal.foods.find(f => f.id === foodId);
        if (!foodToRemove) return meal;
        
        return {
          ...meal,
          foods: meal.foods.filter(f => f.id !== foodId),
          totalCalories: meal.totalCalories - foodToRemove.calories
        };
      })
    );
  };

  // Clear all foods from a meal
  const clearMeal = (mealId: string) => {
    setMeals(prevMeals => 
      prevMeals.map(meal => 
        meal.id === mealId 
          ? { ...meal, foods: [], totalCalories: 0 } 
          : meal
      )
    );
  };

  const removeFoodFromList = (mealId: string, foodId: string) => {
    setMeals(prevMeals => 
      prevMeals.map(meal => {
        if (meal.id !== mealId) return meal;
        const foodToRemove = meal.foods.find(f => f.id === foodId);
        if (!foodToRemove) return meal;
        return {
          ...meal,
          foods: meal.foods.filter(f => f.id !== foodId),
          totalCalories: meal.totalCalories - foodToRemove.calories
        };
      })
    );
  };

  // Calculate totals for the current active meal
  const activeMealData = meals.find(meal => meal.id === activeMeal) || { foods: [] };
  const totalCalories = activeMealData.foods.reduce((sum, food) => sum + food.calories, 0);
  const totalProtein = activeMealData.foods.reduce((sum, food) => sum + (food.protein || 0), 0);
  const totalCarbs = activeMealData.foods.reduce((sum, food) => sum + (food.carbs || 0), 0);
  const totalFat = activeMealData.foods.reduce((sum, food) => sum + (food.fat || 0), 0);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div>
          <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-1">
            Date
          </label>
          <input
            type="date"
            id="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md"
          />
        </div>
        
        <div>
          <label htmlFor="mealType" className="block text-sm font-medium text-gray-700 mb-1">
            Meal Type
          </label>
          <select
            id="mealType"
            value={selectedMealType}
            onChange={(e) => setSelectedMealType(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="breakfast">Breakfast</option>
            <option value="lunch">Lunch</option>
            <option value="dinner">Dinner</option>
            <option value="snack">Snack</option>
          </select>
        </div>

        <div>
          <label htmlFor="food" className="block text-sm font-medium text-gray-700 mb-1">
            Food Item
          </label>
          <select
            id="food"
            value={selectedFood}
            onChange={(e) => setSelectedFood(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">Select a food</option>
            {commonFoods.map((food) => (
              <option key={food.name} value={food.name}>
                {food.name}
              </option>
            ))}
          </select>
        </div>

        <div className="flex space-x-2">
          <div className="flex-1">
            <label htmlFor="quantity" className="block text-sm font-medium text-gray-700 mb-1">
              Quantity
            </label>
            <div className="flex">
              <input
                type="number"
                id="quantity"
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-l-md"
                min="0.1"
                step="0.1"
              />
              <select
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
                className="border-l-0 rounded-r-md border-gray-300"
              >
                <option value="g">g</option>
                <option value="ml">ml</option>
                <option value="serving">serving</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-end mt-4">
        <button
          onClick={addFood}
          disabled={!selectedFood}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
        >
          Add Food
        </button>
      </div>

      {meals.some(meal => meal.foods.length > 0) && (
        <div className="mt-8">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Today's Food Log - {new Date(date).toLocaleDateString()}</h3>
          
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Food</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Quantity</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Calories</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Protein (g)</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Carbs (g)</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Fat (g)</th>
                  <th className="px-6 py-3"></th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {activeMealData.foods.map((food) => (
                  <tr key={food.id}>
                    <td className="px-6 py-4 whitespace-nowrap">{food.name}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <input
                        type="number"
                        value={food.quantity}
                        onChange={(e) => updateFoodQuantity(activeMeal, food.id, parseFloat(e.target.value) || 0.1)}
                        className="w-20 px-2 py-1 border rounded"
                        min="0.1"
                        step="0.1"
                      />
                      <span className="ml-2">{food.unit || 'g'}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">{food.calories}</td>
                    <td className="px-6 py-4 whitespace-nowrap">{food.protein?.toFixed(1) || '0.0'}g</td>
                    <td className="px-6 py-4 whitespace-nowrap">{food.carbs?.toFixed(1) || '0.0'}g</td>
                    <td className="px-6 py-4 whitespace-nowrap">{food.fat?.toFixed(1) || '0.0'}g</td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <button
                        onClick={() => removeFood(activeMeal, food.id)}
                        className="text-red-600 hover:text-red-900"
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="bg-gray-50 font-medium">
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap">Total</td>
                  <td></td>
                  <td className="px-6 py-4 whitespace-nowrap">{totalCalories} cal</td>
                  <td className="px-6 py-4 whitespace-nowrap">{totalProtein.toFixed(1)}g</td>
                  <td className="px-6 py-4 whitespace-nowrap">{totalCarbs.toFixed(1)}g</td>
                  <td className="px-6 py-4 whitespace-nowrap">{totalFat.toFixed(1)}g</td>
                  <td></td>
                  <td className="px-6 py-4 whitespace-nowrap">{totalProtein.toFixed(1)}g</td>
                  <td className="px-6 py-4 whitespace-nowrap">{totalCarbs.toFixed(1)}g</td>
                  <td className="px-6 py-4 whitespace-nowrap">{totalFat.toFixed(1)}g</td>
                  <td></td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export default FoodTracker;
