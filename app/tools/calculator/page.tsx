import CalorieCalculator from '@/components/CalorieCalculator';

export default function CalculatorPage() {
  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Daily Calorie Calculator</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Calculate your daily calorie needs based on your personal information and activity level.
          </p>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6">
          <CalorieCalculator />
        </div>
      </div>
    </main>
  );
}
