import { HeartPulse } from 'lucide-react';

export default function HealthyWeightCalculator() {
  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 mb-4">
          <HeartPulse className="w-8 h-8 text-blue-600" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Healthy Weight Calculator</h1>
        <p className="text-lg text-gray-600">
          Determine your healthy weight range based on various methods.
        </p>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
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
                min="18"
                max="100"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Height
              </label>
              <div className="flex space-x-2">
                <input 
                  type="number" 
                  className="w-1/2 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Feet"
                  min="4"
                  max="8"
                />
                <input 
                  type="number" 
                  className="w-1/2 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Inches"
                  min="0"
                  max="11"
                />
              </div>
              <div className="mt-2">
                <input 
                  type="number" 
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Or enter height in cm"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Wrist Size (for frame size)
              </label>
              <div className="flex space-x-2">
                <input 
                  type="number" 
                  className="w-1/2 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Inches"
                  step="0.1"
                />
                <input 
                  type="number" 
                  className="w-1/2 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  placeholder="cm"
                  step="0.1"
                />
              </div>
            </div>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Current Weight
              </label>
              <div className="flex space-x-2">
                <input 
                  type="number" 
                  className="w-1/2 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Pounds"
                />
                <input 
                  type="number" 
                  className="w-1/2 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  placeholder="kg"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Body Type
              </label>
              <div className="grid grid-cols-3 gap-2">
                <button className="px-3 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                  Small Frame
                </button>
                <button className="px-3 py-2 border border-blue-500 bg-blue-50 text-blue-700 rounded-md text-sm font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                  Medium Frame
                </button>
                <button className="px-3 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                  Large Frame
                </button>
              </div>
            </div>
            
            <div className="pt-4">
              <button className="w-full bg-blue-600 text-white py-3 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                Calculate Healthy Weight
              </button>
            </div>
          </div>
        </div>
        
        <div className="mt-8 pt-6 border-t border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Your Results</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-lg font-medium text-blue-800 mb-3">Body Mass Index (BMI)</h3>
              <div className="text-4xl font-bold text-blue-600 mb-2">--</div>
              <div className="text-sm text-blue-700 mb-2">Category: <span className="font-medium">--</span></div>
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-green-400 via-yellow-400 to-red-500 w-0"></div>
              </div>
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>Underweight</span>
                <span>Normal</span>
                <span>Overweight</span>
                <span>Obese</span>
              </div>
            </div>
            
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-lg font-medium text-green-800 mb-3">Ideal Weight Range</h3>
              <div className="space-y-2">
                <div>
                  <div className="text-sm text-green-700">Hamwi Method:</div>
                  <div className="font-medium">--- to --- lbs (--- to --- kg)</div>
                </div>
                <div>
                  <div className="text-sm text-green-700">Robinson Method:</div>
                  <div className="font-medium">--- to --- lbs (--- to --- kg)</div>
                </div>
                <div>
                  <div className="text-sm text-green-700">Devine Method:</div>
                  <div className="font-medium">--- to --- lbs (--- to --- kg)</div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-yellow-50 p-4 rounded-md border-l-4 border-yellow-400">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-yellow-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm text-yellow-700">
                  <strong>Note:</strong> These calculations are estimates. A healthy weight depends on many factors including muscle mass, bone density, and overall body composition. Consult with a healthcare provider for personalized advice.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Understanding Your Results</h2>
        
        <div className="prose max-w-none text-gray-600">
          <h3 className="text-lg font-medium text-gray-900 mt-6 mb-2">Body Mass Index (BMI)</h3>
          <p className="mb-4">
            BMI is a numerical value of your weight in relation to your height. While it's a useful screening tool, it doesn't measure body fat directly or account for factors like muscle mass.
          </p>
          
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    BMI
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Weight Status
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Health Risk
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Below 18.5</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Underweight</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Possible nutritional deficiency and osteoporosis</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">18.5 - 24.9</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Normal weight</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Low risk (healthy range)</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">25.0 - 29.9</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Overweight</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Moderate risk of developing heart disease, high blood pressure, stroke, diabetes</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">30.0 and Above</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Obese</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">High risk of developing heart disease, high blood pressure, stroke, diabetes</td>
                </tr>
              </tbody>
            </table>
          </div>
          
          <h3 className="text-lg font-medium text-gray-900 mt-8 mb-2">Ideal Weight Calculation Methods</h3>
          <ul className="list-disc pl-5 space-y-2 mb-4">
            <li><strong>Hamwi Method (1964):</strong> Primarily for adults over 5 feet tall.</li>
            <li><strong>Robinson Formula (1983):</strong> Modification of the Devine formula.</li>
            <li><strong>Devine Formula (1974):</strong> Originally developed for medication dosing.</li>
          </ul>
          
          <div className="mt-6 p-4 bg-blue-50 rounded-md">
            <h4 className="font-medium text-blue-800 mb-2">Maintaining a Healthy Weight</h4>
            <ul className="list-disc pl-5 space-y-1 text-blue-700">
              <li>Eat a balanced diet with plenty of fruits, vegetables, and whole grains</li>
              <li>Engage in regular physical activity (at least 150 minutes per week)</li>
              <li>Get adequate sleep (7-9 hours per night)</li>
              <li>Manage stress through relaxation techniques</li>
              <li>Limit processed foods and added sugars</li>
              <li>Stay hydrated by drinking plenty of water</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
