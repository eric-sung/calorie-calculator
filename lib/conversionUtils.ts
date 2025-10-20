// Weight conversion
const weightUnits = [
  { name: 'Kilogram (kg)', value: 'kg', toKg: 1 },
  { name: 'Gram (g)', value: 'g', toKg: 0.001 },
  { name: 'Milligram (mg)', value: 'mg', toKg: 0.000001 },
  { name: 'Pound (lb)', value: 'lb', toKg: 0.453592 },
  { name: 'Ounce (oz)', value: 'oz', toKg: 0.0283495 },
  { name: 'Stone (st)', value: 'st', toKg: 6.35029 },
  { name: 'Metric Ton (t)', value: 't', toKg: 1000 },
];

// Volume conversion
const volumeUnits = [
  { name: 'Liter (L)', value: 'l', toLiter: 1 },
  { name: 'Milliliter (mL)', value: 'ml', toLiter: 0.001 },
  { name: 'Cubic Meter (m³)', value: 'm3', toLiter: 1000 },
  { name: 'Gallon (US)', value: 'gal', toLiter: 3.78541 },
  { name: 'Quart (US)', value: 'qt', toLiter: 0.946353 },
  { name: 'Pint (US)', value: 'pt', toLiter: 0.473176 },
  { name: 'Cup (US)', value: 'cup', toLiter: 0.24 },
  { name: 'Fluid Ounce (US)', value: 'fl-oz', toLiter: 0.0295735 },
];

// Temperature conversion
const temperatureUnits = [
  { name: 'Celsius (°C)', value: 'c' },
  { name: 'Fahrenheit (°F)', value: 'f' },
  { name: 'Kelvin (K)', value: 'k' },
];

// Conversion functions
export function convertWeight(value: number, fromUnit: string, toUnit: string): number {
  const from = weightUnits.find(u => u.value === fromUnit);
  const to = weightUnits.find(u => u.value === toUnit);
  
  if (!from || !to) return value;
  
  // Convert to kg first, then to target unit
  const valueInKg = value * from.toKg;
  return valueInKg / to.toKg;
}

export function convertVolume(value: number, fromUnit: string, toUnit: string): number {
  const from = volumeUnits.find(u => u.value === fromUnit);
  const to = volumeUnits.find(u => u.value === toUnit);
  
  if (!from || !to) return value;
  
  // Convert to liters first, then to target unit
  const valueInLiters = value * from.toLiter;
  return valueInLiters / to.toLiter;
}

export function convertTemperature(value: number, fromUnit: string, toUnit: string): number {
  // Convert to Celsius first
  let celsius: number;
  
  switch (fromUnit) {
    case 'c':
      celsius = value;
      break;
    case 'f':
      celsius = (value - 32) * 5/9;
      break;
    case 'k':
      celsius = value - 273.15;
      break;
    default:
      return value;
  }
  
  // Convert from Celsius to target unit
  switch (toUnit) {
    case 'c':
      return celsius;
    case 'f':
      return (celsius * 9/5) + 32;
    case 'k':
      return celsius + 273.15;
    default:
      return value;
  }
}

// Area conversion
const areaUnits = [
  { name: 'Square Meter (m²)', value: 'm2', toSqMeter: 1 },
  { name: 'Square Kilometer (km²)', value: 'km2', toSqMeter: 1000000 },
  { name: 'Square Centimeter (cm²)', value: 'cm2', toSqMeter: 0.0001 },
  { name: 'Square Millimeter (mm²)', value: 'mm2', toSqMeter: 0.000001 },
  { name: 'Hectare (ha)', value: 'ha', toSqMeter: 10000 },
  { name: 'Acre (ac)', value: 'ac', toSqMeter: 4046.86 },
  { name: 'Square Mile (mi²)', value: 'mi2', toSqMeter: 2589988.11 },
  { name: 'Square Yard (yd²)', value: 'yd2', toSqMeter: 0.836127 },
  { name: 'Square Foot (ft²)', value: 'ft2', toSqMeter: 0.092903 },
  { name: 'Square Inch (in²)', value: 'in2', toSqMeter: 0.00064516 },
];

// Speed conversion
const speedUnits = [
  { name: 'Meter per Second (m/s)', value: 'mps', toMps: 1 },
  { name: 'Kilometer per Hour (km/h)', value: 'kmh', toMps: 0.277778 },
  { name: 'Mile per Hour (mph)', value: 'mph', toMps: 0.44704 },
  { name: 'Knot (kn)', value: 'kn', toMps: 0.514444 },
  { name: 'Foot per Second (ft/s)', value: 'fps', toMps: 0.3048 },
];

// Data conversion
const dataUnits = [
  { name: 'Bit (b)', value: 'bit', toBit: 1 },
  { name: 'Byte (B)', value: 'byte', toBit: 8 },
  { name: 'Kilobit (Kb)', value: 'kbit', toBit: 1000 },
  { name: 'Kilobyte (KB)', value: 'kb', toBit: 8000 },
  { name: 'Megabit (Mb)', value: 'mbit', toBit: 1000000 },
  { name: 'Megabyte (MB)', value: 'mb', toBit: 8000000 },
  { name: 'Gigabit (Gb)', value: 'gbit', toBit: 1000000000 },
  { name: 'Gigabyte (GB)', value: 'gb', toBit: 8000000000 },
  { name: 'Terabit (Tb)', value: 'tbit', toBit: 1000000000000 },
  { name: 'Terabyte (TB)', value: 'tb', toBit: 8000000000000 },
];

// Time conversion
const timeUnits = [
  { name: 'Nanosecond (ns)', value: 'ns', toSecond: 1e-9 },
  { name: 'Microsecond (μs)', value: 'us', toSecond: 1e-6 },
  { name: 'Millisecond (ms)', value: 'ms', toSecond: 0.001 },
  { name: 'Second (s)', value: 's', toSecond: 1 },
  { name: 'Minute (min)', value: 'min', toSecond: 60 },
  { name: 'Hour (h)', value: 'h', toSecond: 3600 },
  { name: 'Day (d)', value: 'd', toSecond: 86400 },
  { name: 'Week (wk)', value: 'wk', toSecond: 604800 },
  { name: 'Month (mo)', value: 'mo', toSecond: 2629746 }, // Average month length
  { name: 'Year (yr)', value: 'yr', toSecond: 31556952 },  // Average year length
];

// Conversion functions for new units
export function convertArea(value: number, fromUnit: string, toUnit: string): number {
  const from = areaUnits.find(u => u.value === fromUnit);
  const to = areaUnits.find(u => u.value === toUnit);
  
  if (!from || !to) return value;
  
  // Convert to square meters first, then to target unit
  const valueInSqMeters = value * from.toSqMeter;
  return valueInSqMeters / to.toSqMeter;
}

export function convertSpeed(value: number, fromUnit: string, toUnit: string): number {
  const from = speedUnits.find(u => u.value === fromUnit);
  const to = speedUnits.find(u => u.value === toUnit);
  
  if (!from || !to) return value;
  
  // Convert to meters per second first, then to target unit
  const valueInMps = value * from.toMps;
  return valueInMps / to.toMps;
}

export function convertData(value: number, fromUnit: string, toUnit: string): number {
  const from = dataUnits.find(u => u.value === fromUnit);
  const to = dataUnits.find(u => u.value === toUnit);
  
  if (!from || !to) return value;
  
  // Convert to bits first, then to target unit
  const valueInBits = value * from.toBit;
  return valueInBits / to.toBit;
}

export function convertTime(value: number, fromUnit: string, toUnit: string): number {
  const from = timeUnits.find(u => u.value === fromUnit);
  const to = timeUnits.find(u => u.value === toUnit);
  
  if (!from || !to) return value;
  
  // Convert to seconds first, then to target unit
  const valueInSeconds = value * from.toSecond;
  return valueInSeconds / to.toSecond;
}

export { 
  weightUnits, volumeUnits, temperatureUnits,
  areaUnits, speedUnits, dataUnits, timeUnits 
};
