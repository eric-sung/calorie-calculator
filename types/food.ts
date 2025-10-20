export type FoodCategory = 'fruits' | 'vegetables' | 'meals' | 'beverages' | 'snacks';

export interface FoodItem {
  id: string;
  name: string;
  calories: number;
  protein?: number;
  carbs?: number;
  fat?: number;
  category: FoodCategory;
  servingSize: string;
  quantity?: number;
}

export const foodItems: Record<FoodCategory, FoodItem[]> = {
  fruits: [
    { id: 'apple', name: 'Apple', calories: 95, protein: 0.5, carbs: 25, fat: 0.3, category: 'fruits', servingSize: '1 medium' },
    { id: 'banana', name: 'Banana', calories: 105, protein: 1.3, carbs: 27, fat: 0.4, category: 'fruits', servingSize: '1 medium' },
    { id: 'orange', name: 'Orange', calories: 62, protein: 1.2, carbs: 15, fat: 0.2, category: 'fruits', servingSize: '1 medium' },
    { id: 'grapes', name: 'Grapes', calories: 62, protein: 0.6, carbs: 16, fat: 0.4, category: 'fruits', servingSize: '1 cup' },
  ],
  vegetables: [
    { id: 'carrot', name: 'Carrot', calories: 25, protein: 0.6, carbs: 6, fat: 0.1, category: 'vegetables', servingSize: '1 medium' },
    { id: 'broccoli', name: 'Broccoli', calories: 55, protein: 3.7, carbs: 11, fat: 0.6, category: 'vegetables', servingSize: '1 cup' },
    { id: 'spinach', name: 'Spinach', calories: 7, protein: 0.9, carbs: 1.1, fat: 0.1, category: 'vegetables', servingSize: '1 cup raw' },
  ],
  meals: [
    { id: 'chicken-salad', name: 'Chicken Salad', calories: 350, protein: 30, carbs: 10, fat: 20, category: 'meals', servingSize: '1 plate' },
    { id: 'pasta', name: 'Pasta', calories: 220, protein: 8, carbs: 43, fat: 1.3, category: 'meals', servingSize: '1 cup' },
    { id: 'grilled-salmon', name: 'Grilled Salmon', calories: 280, protein: 25, carbs: 0, fat: 18, category: 'meals', servingSize: '1 fillet' },
  ],
  beverages: [
    { id: 'water', name: 'Water', calories: 0, protein: 0, carbs: 0, fat: 0, category: 'beverages', servingSize: '1 cup' },
    { id: 'coffee', name: 'Coffee', calories: 2, protein: 0.3, carbs: 0, fat: 0, category: 'beverages', servingSize: '1 cup' },
    { id: 'orange-juice', name: 'Orange Juice', calories: 110, protein: 2, carbs: 26, fat: 0.5, category: 'beverages', servingSize: '1 cup' },
  ],
  snacks: [
    { id: 'chips', name: 'Potato Chips', calories: 152, protein: 2, carbs: 15, fat: 10, category: 'snacks', servingSize: '1 oz' },
    { id: 'chocolate', name: 'Chocolate Bar', calories: 210, protein: 3, carbs: 24, fat: 13, category: 'snacks', servingSize: '1 bar (45g)' },
    { id: 'nuts', name: 'Mixed Nuts', calories: 170, protein: 6, carbs: 6, fat: 15, category: 'snacks', servingSize: '1 oz' },
  ],
};
