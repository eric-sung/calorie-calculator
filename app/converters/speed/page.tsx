'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { speedUnits, convertSpeed } from '@/lib/conversionUtils';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function SpeedConverter() {
  const [fromValue, setFromValue] = useState('1');
  const [fromUnit, setFromUnit] = useState('mps');
  const [toUnit, setToUnit] = useState('kmh');
  const [result, setResult] = useState('3.6');

  // Calculate the conversion
  useEffect(() => {
    if (!fromValue) {
      setResult('');
      return;
    }

    const numericValue = parseFloat(fromValue);
    if (isNaN(numericValue)) {
      setResult('Invalid input');
      return;
    }

    const convertedValue = convertSpeed(numericValue, fromUnit, toUnit);
    const formattedResult = convertedValue.toFixed(8).replace(/\.?0+$/, '');
    setResult(convertedValue === 0 ? '0' : formattedResult);
  }, [fromValue, fromUnit, toUnit]);

  // Swap the units
  const swapUnits = () => {
    setFromUnit(toUnit);
    setToUnit(fromUnit);
    setFromValue(result);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <Link href="/converters" className="inline-flex items-center text-blue-600 hover:underline">
          <ArrowLeft className="w-4 h-4 mr-1" />
          Back to Converters
        </Link>
      </div>

      <h1 className="text-3xl font-bold mb-2">Speed Unit Converter</h1>
      <p className="text-gray-600 mb-8">Convert between different speed units including meters per second, kilometers per hour, miles per hour, and more.</p>

      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle>Speed Converter</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
              <div className="space-y-2">
                <Label htmlFor="fromValue">Value</Label>
                <Input
                  id="fromValue"
                  type="number"
                  value={fromValue}
                  onChange={(e) => setFromValue(e.target.value)}
                  className="text-lg"
                  placeholder="Enter value"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="fromUnit">From</Label>
                <Select value={fromUnit} onValueChange={setFromUnit}>
                  <SelectTrigger id="fromUnit" className="w-full">
                    <SelectValue placeholder="Select unit" />
                  </SelectTrigger>
                  <SelectContent>
                    {speedUnits.map((unit) => (
                      <SelectItem key={`from-${unit.value}`} value={unit.value}>
                        {unit.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <button
                onClick={swapUnits}
                className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
                aria-label="Swap units"
              >
                <svg
                  className="w-6 h-6 text-gray-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"
                  />
                </svg>
              </button>

              <div className="space-y-2">
                <Label htmlFor="toUnit">To</Label>
                <Select value={toUnit} onValueChange={setToUnit}>
                  <SelectTrigger id="toUnit" className="w-full">
                    <SelectValue placeholder="Select unit" />
                  </SelectTrigger>
                  <SelectContent>
                    {speedUnits.map((unit) => (
                      <SelectItem key={`to-${unit.value}`} value={unit.value}>
                        {unit.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Result</Label>
                <div className="h-10 flex items-center px-3 py-2 rounded-md border border-input bg-background text-sm ring-offset-background">
                  {result}
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
