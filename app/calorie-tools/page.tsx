import Link from 'next/link';
import { Calculator, Apple, Dumbbell, HeartPulse, Scale, Droplets, Utensils, Activity } from 'lucide-react';

type ToolCardProps = {
  title: string;
  description: string;
  href: string;
  icon: React.ReactNode;
};

const ToolCard = ({ title, description, href, icon }: ToolCardProps) => (
  <Link 
    href={href}
    className="group block p-6 bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-300 h-full"
  >
    <div className="flex flex-col h-full">
      <div className="text-blue-600 mb-4">
        {icon}
      </div>
      <h3 className="text-xl font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600 flex-grow">{description}</p>
      <div className="mt-4 text-blue-600 font-medium inline-flex items-center group-hover:translate-x-1 transition-transform">
        Use Tool
        <svg 
          className="w-4 h-4 ml-1" 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth={2} 
            d="M14 5l7 7m0 0l-7 7m7-7H3" 
          />
        </svg>
      </div>
    </div>
  </Link>
);

export default function CalorieToolsPage() {
  const tools = [
    {
      title: 'Calorie Calculator',
      description: 'Calculate your daily calorie needs based on your goals and activity level.',
      href: '/tools/calculator',
      icon: <Calculator className="w-8 h-8" />
    },
    {
      title: 'Exercise Tracker',
      description: 'Track your workouts and estimate calories burned.',
      href: '/tools/exercise',
      icon: <Activity className="w-8 h-8" />
    },
    {
      title: 'Food Tracker',
      description: 'Log and track your daily food intake and nutrition.',
      href: '/tools/food-tracker',
      icon: <Utensils className="w-8 h-8" />
    },
    {
      title: 'Macronutrient Calculator',
      description: 'Determine your ideal protein, carbs, and fat distribution.',
      href: '/tools/macronutrient-calculator',
      icon: <Apple className="w-8 h-8" />
    },
    {
      title: 'Body Fat Calculator',
      description: 'Estimate your body fat percentage using different methods.',
      href: '/tools/body-fat-calculator',
      icon: <Scale className="w-8 h-8" />
    },
    {
      title: 'Calorie Burn Calculator',
      description: 'Calculate calories burned during exercise and daily activities.',
      href: '/tools/calorie-burn-calculator',
      icon: <Dumbbell className="w-8 h-8" />
    },
    {
      title: 'Healthy Weight Calculator',
      description: 'Determine your ideal weight range based on various factors.',
      href: '/tools/healthy-weight-calculator',
      icon: <HeartPulse className="w-8 h-8" />
    },
    {
      title: 'Water Intake Calculator',
      description: 'Calculate your recommended daily water intake.',
      href: '/tools/water-intake-calculator',
      icon: <Droplets className="w-8 h-8" />
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Calorie & Nutrition Tools</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive collection of free calculators to help you track and manage your nutrition and fitness goals.
          </p>
        </div>

        {/* Tools Grid */}
        <div className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Core Tools</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {tools.slice(0, 3).map((tool, index) => (
              <ToolCard
                key={index}
                title={tool.title}
                description={tool.description}
                href={tool.href}
                icon={tool.icon}
              />
            ))}
          </div>
          
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Additional Calculators</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tools.slice(3).map((tool, index) => (
              <ToolCard
                key={index + 3}
                title={tool.title}
                description={tool.description}
                href={tool.href}
                icon={tool.icon}
              />
            ))}
          </div>
        </div>

        {/* Additional Information */}
        <div className="bg-white p-8 rounded-lg shadow-sm">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">About Our Calorie Tools</h2>
          <div className="prose max-w-none text-gray-600">
            <p className="mb-4">
              Our calorie and nutrition calculators are designed to help you make informed decisions about your diet and health. 
              Whether you're looking to lose weight, gain muscle, or maintain a healthy lifestyle, our tools provide the information you need.
            </p>
            <p className="mb-4">
              Each calculator is based on established scientific formulas and research. We strive to make complex nutritional information 
              accessible and easy to understand for everyone.
            </p>
            <p>
              For best results, combine these tools with a balanced diet and regular exercise. Remember that individual results may vary, 
              and it's always a good idea to consult with a healthcare professional before making significant changes to your diet or exercise routine.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
