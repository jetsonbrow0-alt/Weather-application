// WMO Weather interpretation codes used by Open-Meteo.
const WMO_CODE_MAP = {
  0: { description: 'Clear sky', iconType: 'clear', isThunder: false, isSevere: false },
  1: { description: 'Mainly clear', iconType: 'mainly-clear', isThunder: false, isSevere: false },
  2: { description: 'Partly cloudy', iconType: 'partly-cloudy', isThunder: false, isSevere: false },
  3: { description: 'Overcast', iconType: 'overcast', isThunder: false, isSevere: false },
  45: { description: 'Fog', iconType: 'fog', isThunder: false, isSevere: false },
  48: { description: 'Depositing rime fog', iconType: 'fog', isThunder: false, isSevere: false },
  51: { description: 'Light drizzle', iconType: 'drizzle', isThunder: false, isSevere: false },
  53: { description: 'Moderate drizzle', iconType: 'drizzle', isThunder: false, isSevere: false },
  55: { description: 'Dense drizzle', iconType: 'drizzle', isThunder: false, isSevere: false },
  56: { description: 'Light freezing drizzle', iconType: 'freezing-rain', isThunder: false, isSevere: true },
  57: { description: 'Dense freezing drizzle', iconType: 'freezing-rain', isThunder: false, isSevere: true },
  61: { description: 'Slight rain', iconType: 'rain', isThunder: false, isSevere: false },
  63: { description: 'Moderate rain', iconType: 'rain', isThunder: false, isSevere: false },
  65: { description: 'Heavy rain', iconType: 'rain-heavy', isThunder: false, isSevere: true },
  66: { description: 'Light freezing rain', iconType: 'freezing-rain', isThunder: false, isSevere: true },
  67: { description: 'Heavy freezing rain', iconType: 'freezing-rain', isThunder: false, isSevere: true },
  71: { description: 'Slight snowfall', iconType: 'snow', isThunder: false, isSevere: false },
  73: { description: 'Moderate snowfall', iconType: 'snow', isThunder: false, isSevere: false },
  75: { description: 'Heavy snowfall', iconType: 'snow-heavy', isThunder: false, isSevere: true },
  77: { description: 'Snow grains', iconType: 'snow', isThunder: false, isSevere: false },
  80: { description: 'Slight rain showers', iconType: 'rain', isThunder: false, isSevere: false },
  81: { description: 'Moderate rain showers', iconType: 'rain', isThunder: false, isSevere: false },
  82: { description: 'Violent rain showers', iconType: 'rain-heavy', isThunder: false, isSevere: true },
  85: { description: 'Slight snow showers', iconType: 'snow', isThunder: false, isSevere: false },
  86: { description: 'Heavy snow showers', iconType: 'snow-heavy', isThunder: false, isSevere: true },
  95: { description: 'Thunderstorm', iconType: 'thunderstorm', isThunder: true, isSevere: true },
  96: { description: 'Thunderstorm with slight hail', iconType: 'thunderstorm-hail', isThunder: true, isSevere: true },
  99: { description: 'Thunderstorm with heavy hail', iconType: 'thunderstorm-hail', isThunder: true, isSevere: true },
};

export function getWeatherInfo(code) {
  if (code === null || code === undefined || Number.isNaN(Number(code))) {
    return {
      description: 'Weather conditions unavailable',
      iconType: 'unknown',
      isThunder: false,
      isSevere: false,
    };
  }

  const numericCode = Number(code);
  return (
    WMO_CODE_MAP[numericCode] || {
      description: 'Weather conditions unavailable',
      iconType: 'unknown',
      isThunder: false,
      isSevere: false,
    }
  );
}
