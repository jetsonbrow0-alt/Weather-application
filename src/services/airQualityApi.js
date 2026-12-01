const AIR_QUALITY_URL = 'https://air-quality-api.open-meteo.com/v1/air-quality';

export async function fetchAirQuality(latitude, longitude, signal) {
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    current: 'european_aqi,us_aqi,pm10,pm2_5,nitrogen_dioxide,ozone',
    timezone: 'auto',
  });

  const response = await fetch(`${AIR_QUALITY_URL}?${params.toString()}`, { signal });

  if (response.status === 429) {
    throw new Error('Air quality service is temporarily rate-limited.');
  }

  if (!response.ok) {
    throw new Error('Air quality data unavailable');
  }

  const data = await response.json();
  if (!data || !data.current) {
    throw new Error('Air quality data unavailable');
  }

  return {
    time: data.current.time || null,
    europeanAqi: data.current.european_aqi ?? null,
    usAqi: data.current.us_aqi ?? null,
    pm25: data.current.pm2_5 ?? null,
    pm10: data.current.pm10 ?? null,
    no2: data.current.nitrogen_dioxide ?? null,
    ozone: data.current.ozone ?? null,
    units: data.current_units || {},
  };
}
