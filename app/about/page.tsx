export const metadata = {
  title: 'About - Calorie Tracker',
  description: 'Learn more about our calorie tracking application and our mission to help you maintain a healthy lifestyle.',
};

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">About Calorie Tracker</h1>
        
        <div className="prose max-w-none">
          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Our Mission</h2>
            <p className="text-gray-600 mb-6">
              At Calorie Tracker, we believe that maintaining a healthy lifestyle should be simple and accessible to everyone. 
              Our mission is to provide an intuitive and user-friendly platform that helps you track your daily calorie intake 
              and make informed decisions about your nutrition.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Why Choose Us?</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                <h3 className="text-lg font-medium text-gray-900 mb-2">Comprehensive Food Database</h3>
                <p className="text-gray-600">
                  Access thousands of food items with accurate nutritional information to help you make better dietary choices.
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                <h3 className="text-lg font-medium text-gray-900 mb-2">Easy Tracking</h3>
                <p className="text-gray-600">
                  Log your meals quickly with our simple and intuitive interface, designed for both beginners and experienced users.
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                <h3 className="text-lg font-medium text-gray-900 mb-2">Nutritional Insights</h3>
                <p className="text-gray-600">
                  Get detailed insights into your eating habits and receive personalized recommendations.
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                <h3 className="text-lg font-medium text-gray-900 mb-2">Privacy Focused</h3>
                <p className="text-gray-600">
                  We take your privacy seriously. Your data is secure and never shared without your consent.
                </p>
              </div>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Our Team</h2>
            <p className="text-gray-600 mb-6">
              Calorie Tracker was created by a team of nutritionists, developers, and health enthusiasts who are passionate 
              about making nutrition tracking accessible to everyone. We combine scientific research with user-friendly design 
              to help you achieve your health and wellness goals.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Contact Us</h2>
            <p className="text-gray-600 mb-4">
              Have questions or feedback? We'd love to hear from you!
            </p>
            <p className="text-gray-600">
              Email us at: <a href="mailto:contact@calorietracker.com" className="text-blue-600 hover:underline">contact@calorietracker.com</a>
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
