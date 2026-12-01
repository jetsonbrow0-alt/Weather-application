export function celsiusToFahrenheit(celsius) {
  return (celsius * 9) / 5 + 32;
}

export function fahrenheitToCelsius(fahrenheit) {
  return ((fahrenheit - 32) * 5) / 9;
}

export function convertTemperature(tempC, unit) {
  if (tempC === null || tempC === undefined || Number.isNaN(Number(tempC))) {
    return null;
  }
  const numeric = Number(tempC);
  return unit === 'F' ? celsiusToFahrenheit(numeric) : numeric;
}

export function formatTemperature(tempC, unit, includeUnit = true) {
  const converted = convertTemperature(tempC, unit);
  if (converted === null) {
    return 'Not available';
  }
  const rounded = Math.round(converted);
  return includeUnit ? `${rounded}°${unit}` : `${rounded}°`;
}

const COMPASS_DIRECTIONS = [
  'N',
  'NNE',
  'NE',
  'ENE',
  'E',
  'ESE',
  'SE',
  'SSE',
  'S',
  'SSW',
  'SW',
  'WSW',
  'W',
  'WNW',
  'NW',
  'NNW',
];

export function degreesToCompass(degrees) {
  if (degrees === null || degrees === undefined || Number.isNaN(Number(degrees))) {
    return 'Not available';
  }
  const normalized = ((Number(degrees) % 360) + 360) % 360;
  const index = Math.round(normalized / 22.5) % 16;
  return COMPASS_DIRECTIONS[index];
}

export function formatVisibilityKm(value, unit = 'm') {
  if (value === null || value === undefined || Number.isNaN(Number(value))) {
    return 'Not available';
  }
  const numeric = Number(value);
  const km = unit === 'km' ? numeric : numeric / 1000;
  if (km < 0.1 && km > 0) {
    return '< 0.1 km';
  }
  return `${km >= 10 ? Math.round(km) : km.toFixed(1)} km`;
}

export function getUvCategory(uvIndex) {
  if (uvIndex === null || uvIndex === undefined || Number.isNaN(Number(uvIndex))) {
    return null;
  }
  const uv = Number(uvIndex);
  if (uv < 3) return { label: 'Low', level: 'low' };
  if (uv < 6) return { label: 'Moderate', level: 'moderate' };
  if (uv < 8) return { label: 'High', level: 'high' };
  if (uv < 11) return { label: 'Very high', level: 'very-high' };
  return { label: 'Extreme', level: 'extreme' };
}

export function getEuropeanAqiCategory(aqi) {
  if (aqi === null || aqi === undefined || Number.isNaN(Number(aqi))) {
    return null;
  }
  const value = Number(aqi);
  if (value <= 20) return { label: 'Good', level: 'low' };
  if (value <= 40) return { label: 'Fair', level: 'moderate' };
  if (value <= 60) return { label: 'Moderate', level: 'moderate' };
  if (value <= 80) return { label: 'Poor', level: 'high' };
  if (value <= 100) return { label: 'Very poor', level: 'very-high' };
  return { label: 'Extremely poor', level: 'extreme' };
}

export function getUsAqiCategory(aqi) {
  if (aqi === null || aqi === undefined || Number.isNaN(Number(aqi))) {
    return null;
  }
  const value = Number(aqi);
  if (value <= 50) return { label: 'Good', level: 'low' };
  if (value <= 100) return { label: 'Moderate', level: 'moderate' };
  if (value <= 150) return { label: 'Unhealthy for sensitive groups', level: 'high' };
  if (value <= 200) return { label: 'Unhealthy', level: 'high' };
  if (value <= 300) return { label: 'Very unhealthy', level: 'very-high' };
  return { label: 'Hazardous', level: 'extreme' };
}
