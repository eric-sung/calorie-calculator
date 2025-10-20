'use client';

import { FoodItem } from '@/types/food';

interface SelectedFoodsProps {
  foods: FoodItem[];
  onRemove: (index: number) => void;
}

export default function SelectedFoods({ foods, onRemove }: SelectedFoodsProps) {
  if (foods.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        <p>No food items selected yet.</p>
        <p className="text-sm mt-2">Select items from the left to calculate total calories.</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {foods.map((food, index) => (
        <div
          key={`${food.id}-${index}`}
          className="flex justify-between items-center p-3 bg-gray-50 rounded-lg"
        >
          <div>
            <h3 className="font-medium text-gray-800">{food.name}</h3>
            <p className="text-sm text-gray-500">
              {food.servingSize} • {food.calories} cal
            </p>
          </div>
          <button
            onClick={() => onRemove(index)}
            className="text-red-500 hover:text-red-700 transition-colors p-1"
            aria-label="Remove food item"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
              />
            </svg>
          </button>
        </div>
      ))}
    </div>
  );
}
