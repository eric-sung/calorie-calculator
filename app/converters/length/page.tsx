'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

const lengthUnits = [
  { name: 'Meter (m)', value: 'm', toMeter: 1 },
  { name: 'Kilometer (km)', value: 'km', toMeter: 1000 },
  { name: 'Centimeter (cm)', value: 'cm', toMeter: 0.01 },
  { name: 'Millimeter (mm)', value: 'mm', toMeter: 0.001 },
  { name: 'Micrometer (μm)', value: 'um', toMeter: 0.000001 },
  { name: 'Nanometer (nm)', value: 'nm', toMeter: 1e-9 },
  { name: 'Mile (mi)', value: 'mi', toMeter: 1609.344 },
  { name: 'Yard (yd)', value: 'yd', toMeter: 0.9144 },
  { name: 'Foot (ft)', value: 'ft', toMeter: 0.3048 },
  { name: 'Inch (in)', value: 'in', toMeter: 0.0254 },
  { name: 'Nautical Mile (nmi)', value: 'nmi', toMeter: 1852 },
  { name: 'Light Year (ly)', value: 'ly', toMeter: 9.461e+15 },
];

export default function LengthConverter() {
  const [fromValue, setFromValue] = useState('1');
  const [fromUnit, setFromUnit] = useState('m');
  const [toUnit, setToUnit] = useState('km');
  const [result, setResult] = useState('1');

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

    const fromUnitData = lengthUnits.find(unit => unit.value === fromUnit);
    const toUnitData = lengthUnits.find(unit => unit.value === toUnit);

    if (!fromUnitData || !toUnitData) {
      setResult('Error');
      return;
    }

    // Convert to meters first, then to target unit
    const valueInMeters = numericValue * fromUnitData.toMeter;
    const convertedValue = valueInMeters / toUnitData.toMeter;

    // Format the result with appropriate decimal places
    const formattedResult = convertedValue.toFixed(8).replace(/\.?0+$/, '');
    setResult(formattedResult === '0' ? '0' : formattedResult);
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

      <h1 className="text-3xl font-bold mb-2">Length Unit Converter</h1>
      <p className="text-gray-600 mb-8">Convert between common length units, including metric and imperial measurements.</p>

      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle>Length Converter</CardTitle>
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
                <Label>From</Label>
                <Select value={fromUnit} onValueChange={setFromUnit}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select unit" />
                  </SelectTrigger>
                  <SelectContent>
                    {lengthUnits.map((unit) => (
                      <SelectItem key={`from-${unit.value}`} value={unit.value}>
                        {unit.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex justify-center">
                <button
                  onClick={swapUnits}
                  className="p-2 rounded-full hover:bg-gray-100"
                  aria-label="Swap units"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="17 1 21 5 17 9"></polyline>
                    <path d="M3 11V9a4 4 0 0 1 4-4h14"></path>
                    <polyline points="7 23 3 19 7 15"></polyline>
                    <path d="M21 13v2a4 4 0 0 1-4 4H3"></path>
                  </svg>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>To</Label>
                <Select value={toUnit} onValueChange={setToUnit}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select target unit" />
                  </SelectTrigger>
                  <SelectContent>
                    {lengthUnits.map((unit) => (
                      <SelectItem key={`to-${unit.value}`} value={unit.value}>
                        {unit.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Result</Label>
                <div className="h-10 flex items-center px-3 py-2 rounded-md border border-input bg-background text-sm">
                  {result}
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="mt-12 max-w-3xl mx-auto">
        <h2 className="text-xl font-semibold mb-4">Common Length Units</h2>
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Unit</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Symbol</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Meters</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {lengthUnits.map((unit) => (
                <tr key={unit.value} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{unit.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{unit.value}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {unit.toMeter.toExponential(6).replace(/(\.\d*?[1-9])0+e/, '$1e').replace(/\.?0*e/, '×10^')} m
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
