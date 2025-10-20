import FoodTracker from '../../../components/FoodTracker';

export default function FoodTrackerPage() {
  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Food Tracker</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Track your daily food intake and monitor your nutrition
          </p>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6">
          <FoodTracker />
        </div>
      </div>
    </main>
  );
}
