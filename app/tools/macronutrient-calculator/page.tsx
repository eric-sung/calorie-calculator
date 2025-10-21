import { Apple } from 'lucide-react';

export default function MacronutrientCalculator() {
  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 mb-4">
          <Apple className="w-8 h-8 text-blue-600" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Macronutrient Calculator</h1>
        <p className="text-lg text-gray-600">
          Calculate your ideal macronutrient distribution for your fitness goals.
        </p>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Gender
              </label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500">
                <option>Male</option>
                <option>Female</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Age (years)
              </label>
              <input 
                type="number" 
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                placeholder="e.g. 30"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Weight (kg)
              </label>
              <input 
                type="number" 
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                placeholder="e.g. 70"
              />
            </div>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Height (cm)
              </label>
              <input 
                type="number" 
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                placeholder="e.g. 175"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Activity Level
              </label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500">
                <option>Sedentary (little or no exercise)</option>
                <option>Lightly active (light exercise 1-3 days/week)</option>
                <option>Moderately active (moderate exercise 3-5 days/week)</option>
                <option>Very active (hard exercise 6-7 days/week)</option>
                <option>Extra active (very hard exercise & physical job)</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Goal
              </label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500">
                <option>Weight Loss</option>
                <option>Maintenance</option>
                <option>Muscle Gain</option>
              </select>
            </div>
          </div>
        </div>
        
        <div className="mt-8">
          <button className="w-full bg-blue-600 text-white py-3 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
            Calculate Macros
          </button>
        </div>
        
        <div className="mt-8 pt-6 border-t border-gray-200">
          <h2 className="text-lg font-medium text-gray-900 mb-4">Your Macronutrient Targets</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-blue-50 p-4 rounded-lg">
              <div className="text-sm font-medium text-blue-800">Protein</div>
              <div className="text-2xl font-bold text-blue-600">--- g</div>
              <div className="text-sm text-blue-600">--- kcal</div>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <div className="text-sm font-medium text-green-800">Carbs</div>
              <div className="text-2xl font-bold text-green-600">--- g</div>
              <div className="text-sm text-green-600">--- kcal</div>
            </div>
            <div className="bg-yellow-50 p-4 rounded-lg">
              <div className="text-sm font-medium text-yellow-800">Fats</div>
              <div className="text-2xl font-bold text-yellow-600">--- g</div>
              <div className="text-sm text-yellow-600">--- kcal</div>
            </div>
          </div>
          
          <div className="mt-6 bg-gray-50 p-4 rounded-lg">
            <div className="text-sm font-medium text-gray-700 mb-2">Daily Calorie Target</div>
            <div className="text-3xl font-bold text-gray-900">--- kcal</div>
          </div>
        </div>
      </div>
      
      <div className="mt-12 bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">About Macronutrients</h2>
        <div className="prose max-w-none text-gray-600">
          <p className="mb-4">
            Macronutrients are the nutrients that provide calories or energy. They are required in large amounts to maintain body functions and carry out daily activities. The three primary macronutrients are:
          </p>
          <ul className="list-disc pl-5 space-y-2 mb-4">
            <li><strong>Proteins</strong> - Essential for building and repairing tissues, making enzymes and hormones.</li>
            <li><strong>Carbohydrates</strong> - The body's main source of energy.</li>
            <li><strong>Fats</strong> - Important for energy, supporting cell growth, and protecting organs.</li>
          </ul>
          <p>
            The ideal macronutrient ratio varies based on individual goals, activity level, age, and health status. This calculator provides personalized recommendations based on your inputs.
          </p>
        </div>
      </div>
    </div>
  );
}
