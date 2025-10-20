import Link from 'next/link';
import { Card } from '@/components/ui/card';

const conversionCategories = [
  {
    name: 'Length',
    slug: 'length',
    description: 'Convert between meters, feet, inches, centimeters, and more',
    icon: '📏',
  },
  {
    name: 'Weight',
    slug: 'weight',
    description: 'Convert between kilograms, pounds, ounces, grams, and more',
    icon: '⚖️',
  },
  {
    name: 'Volume',
    slug: 'volume',
    description: 'Convert between liters, milliliters, gallons, pints, and more',
    icon: '🧪',
  },
  {
    name: 'Temperature',
    slug: 'temperature',
    description: 'Convert between Celsius, Fahrenheit, Kelvin, and more',
    icon: '🌡️',
  },
  {
    name: 'Area',
    slug: 'area',
    description: 'Convert between square meters, square feet, hectares, acres, and more',
    icon: '📐',
  },
  {
    name: 'Speed',
    slug: 'speed',
    description: 'Convert between km/h, m/s, mph, and more',
    icon: '🚀',
  },
  {
    name: 'Data',
    slug: 'data',
    description: 'Convert between bytes, kilobytes, megabytes, gigabytes, and more',
    icon: '💾',
  },
  {
    name: 'Time',
    slug: 'time',
    description: 'Convert between seconds, minutes, hours, days, and more',
    icon: '⏱️',
  },
];

export default function ConvertersPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Unit Converters</h1>
      <p className="text-gray-600 mb-8">
        Select the type of unit conversion you need. Supports conversions between common and scientific units.
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {conversionCategories.map((category) => (
          <Link 
            href={`/converters/${category.slug}`} 
            key={category.slug}
            className="block hover:scale-105 transition-transform duration-200"
          >
            <Card className="h-full p-6 hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">{category.icon}</div>
              <h2 className="text-xl font-semibold mb-2">{category.name}</h2>
              <p className="text-gray-600">{category.description}</p>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
