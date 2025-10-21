import { Scale } from 'lucide-react';

export default function BodyFatCalculator() {
  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 mb-4">
          <Scale className="w-8 h-8 text-blue-600" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Body Fat Calculator</h1>
        <p className="text-lg text-gray-600">
          Estimate your body fat percentage using different methods.
        </p>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <div className="mb-6">
          <h2 className="text-lg font-medium text-gray-900 mb-3">Measurement Method</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <button className="px-4 py-2 border border-blue-500 text-blue-600 rounded-md font-medium bg-blue-50">
              US Navy
            </button>
            <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md font-medium hover:bg-gray-50">
              BMI Method
            </button>
            <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md font-medium hover:bg-gray-50">
              Skin Fold
            </button>
            <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md font-medium hover:bg-gray-50">
              Circumference
            </button>
          </div>
        </div>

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
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Neck (cm)
              </label>
              <input 
                type="number" 
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                placeholder="e.g. 38"
              />
            </div>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Waist (cm)
              </label>
              <input 
                type="number" 
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                placeholder="e.g. 80"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Hip (cm) - Women only
              </label>
              <input 
                type="number" 
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                placeholder="e.g. 95"
                disabled
              />
            </div>
            
            <div className="pt-6">
              <button className="w-full bg-blue-600 text-white py-3 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                Calculate Body Fat
              </button>
            </div>
          </div>
        </div>
      </div>
      
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Your Results</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-blue-50 p-6 rounded-lg text-center">
            <div className="text-4xl font-bold text-blue-600 mb-2">--%</div>
            <div className="text-sm font-medium text-blue-800">Body Fat Percentage</div>
          </div>
          
          <div className="bg-green-50 p-6 rounded-lg text-center">
            <div className="text-4xl font-bold text-green-600 mb-2">-- kg</div>
            <div className="text-sm font-medium text-green-800">Fat Mass</div>
          </div>
          
          <div className="bg-purple-50 p-6 rounded-lg text-center">
            <div className="text-4xl font-bold text-purple-600 mb-2">-- kg</div>
            <div className="text-sm font-medium text-purple-800">Lean Body Mass</div>
          </div>
        </div>
        
        <div className="mt-8">
          <h3 className="text-lg font-medium text-gray-900 mb-3">Body Fat Category</h3>
          <div className="w-full bg-gray-200 rounded-full h-6">
            <div 
              className="bg-gradient-to-r from-green-400 via-yellow-400 to-red-500 h-6 rounded-full" 
              style={{ width: '0%' }}
            ></div>
          </div>
          <div className="flex justify-between text-sm text-gray-600 mt-2">
            <span>Essential</span>
            <span>Athlete</span>
            <span>Fitness</span>
            <span>Average</span>
            <span>Obese</span>
          </div>
        </div>
      </div>
      
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">About Body Fat Percentage</h2>
        <div className="prose max-w-none text-gray-600">
          <p className="mb-4">
            Body fat percentage is a measure of the amount of fat in your body compared to your total body weight. It's a more accurate indicator of health than body weight alone, as it distinguishes between fat mass and lean body mass.
          </p>
          
          <h3 className="text-lg font-medium text-gray-900 mt-6 mb-2">Body Fat Categories for Adults</h3>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Category
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Women
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Men
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Essential Fat</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">10-13%</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">2-5%</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Athletes</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">14-20%</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">6-13%</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Fitness</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">21-24%</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">14-17%</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Average</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">25-31%</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">18-24%</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Obese</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">32%+</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">25%+</td>
                </tr>
              </tbody>
            </table>
          </div>
          
          <div className="mt-6 p-4 bg-yellow-50 border-l-4 border-yellow-400">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-yellow-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm text-yellow-700">
                  This calculator provides an estimate based on the US Navy body fat formula. For a more accurate measurement, consider methods like DEXA scans, hydrostatic weighing, or skinfold caliper tests performed by a professional.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
