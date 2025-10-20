export const metadata = {
  title: 'Terms of Service - Calorie Tracker',
  description: 'Read our Terms of Service to understand the rules and guidelines for using Calorie Tracker.',
};

export default function TermsPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Terms of Service</h1>
        <p className="text-gray-600 mb-8">Last updated: October 20, 2025</p>
        
        <div className="prose max-w-none">
          <section className="mb-8">
            <p className="text-gray-600 mb-6">
              Welcome to Calorie Tracker. By accessing or using our service, you agree to be bound by these terms and conditions.
              Please read them carefully before using our service.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">1. Acceptance of Terms</h2>
            <p className="text-gray-600 mb-6">
              By accessing or using Calorie Tracker, you agree to be bound by these Terms of Service and our Privacy Policy. 
              If you do not agree with any part of these terms, you may not access the service.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">2. Use of Service</h2>
            <p className="text-gray-600 mb-4">You agree to use the service only for lawful purposes and in accordance with these terms. You agree not to:</p>
            <ul className="list-disc pl-6 text-gray-600 space-y-2 mb-6">
              <li>Use the service in any way that violates any applicable laws or regulations</li>
              <li>Attempt to gain unauthorized access to any portion of the service</li>
              <li>Interfere with or disrupt the service or servers connected to the service</li>
              <li>Use any automated means to access the service without our prior written consent</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">3. User Accounts</h2>
            <p className="text-gray-600 mb-6">
              When you create an account with us, you must provide accurate and complete information. You are responsible 
              for maintaining the confidentiality of your account and password and for restricting access to your computer. 
              You agree to accept responsibility for all activities that occur under your account.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">4. Intellectual Property</h2>
            <p className="text-gray-600 mb-6">
              The service and its original content, features, and functionality are and will remain the exclusive property 
              of Calorie Tracker and its licensors. Our service is protected by copyright, trademark, and other laws of both 
              the United States and foreign countries.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">5. Limitation of Liability</h2>
            <p className="text-gray-600 mb-6">
              In no event shall Calorie Tracker, nor its directors, employees, partners, agents, suppliers, or affiliates, 
              be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, 
              loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or 
              inability to access or use the service.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">6. Changes to Terms</h2>
            <p className="text-gray-600 mb-6">
              We reserve the right to modify or replace these Terms at any time. We will provide notice of any changes by 
              posting the new Terms on this page and updating the "Last updated" date. Your continued use of the service 
              after any such changes constitutes your acceptance of the new Terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">7. Contact Us</h2>
            <p className="text-gray-600">
              If you have any questions about these Terms, please contact us at{' '}
              <a href="mailto:legal@calorietracker.com" className="text-blue-600 hover:underline">
                legal@calorietracker.com
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
