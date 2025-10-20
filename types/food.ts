export type FoodCategory = 'fruits' | 'vegetables' | 'meals' | 'beverages' | 'snacks';

export interface FoodItem {
  id: string;
  name: string;
  calories: number;
  category: FoodCategory;
  servingSize: string;
}

export const foodItems: Record<FoodCategory, FoodItem[]> = {
  fruits: [
    { id: 'apple', name: 'Apple', calories: 95, category: 'fruits', servingSize: '1 medium' },
    { id: 'banana', name: 'Banana', calories: 105, category: 'fruits', servingSize: '1 medium' },
    { id: 'orange', name: 'Orange', calories: 62, category: 'fruits', servingSize: '1 medium' },
    { id: 'grapes', name: 'Grapes', calories: 62, category: 'fruits', servingSize: '1 cup' },
  ],
  vegetables: [
    { id: 'carrot', name: 'Carrot', calories: 25, category: 'vegetables', servingSize: '1 medium' },
    { id: 'broccoli', name: 'Broccoli', calories: 55, category: 'vegetables', servingSize: '1 cup' },
    { id: 'spinach', name: 'Spinach', calories: 7, category: 'vegetables', servingSize: '1 cup raw' },
  ],
  meals: [
    { id: 'chicken_breast', name: 'Chicken Breast', calories: 165, category: 'meals', servingSize: '100g' },
    { id: 'rice', name: 'White Rice', calories: 130, category: 'meals', servingSize: '1/2 cup cooked' },
    { id: 'pasta', name: 'Pasta', calories: 200, category: 'meals', servingSize: '1 cup cooked' },
  ],
  beverages: [
    { id: 'water', name: 'Water', calories: 0, category: 'beverages', servingSize: '1 cup' },
    { id: 'orange_juice', name: 'Orange Juice', calories: 112, category: 'beverages', servingSize: '1 cup' },
    { id: 'soda', name: 'Soda', calories: 150, category: 'beverages', servingSize: '12 oz' },
  ],
  snacks: [
    { id: 'chips', name: 'Potato Chips', calories: 152, category: 'snacks', servingSize: '1 oz' },
    { id: 'chocolate', name: 'Chocolate Bar', calories: 210, category: 'snacks', servingSize: '1 bar (45g)' },
    { id: 'cookies', name: 'Chocolate Chip Cookies', calories: 150, category: 'snacks', servingSize: '2 cookies' },
  ],
};
