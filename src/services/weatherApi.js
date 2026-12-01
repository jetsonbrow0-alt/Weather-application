const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast';

const CURRENT_FIELDS = [
  'temperature_2m',
  'relative_humidity_2m',
  'apparent_temperature',
  'is_day',
  'precipitation',
  'weather_code',
  'cloud_cover',
  'pressure_msl',
  'wind_speed_10m',
  'wind_direction_10m',
  'visibility',
  'uv_index',
].join(',');

const HOURLY_FIELDS = [
  'temperature_2m',
  'relative_humidity_2m',
  'precipitation_probability',
  'precipitation',
  'weather_code',
  'wind_speed_10m',
  'uv_index',
  'visibility',
].join(',');

const DAILY_FIELDS = [
  'weather_code',
  'temperature_2m_max',
  'temperature_2m_min',
  'sunrise',
  'sunset',
  'uv_index_max',
  'precipitation_probability_max',
].join(',');

export async function fetchWeather(latitude, longitude, signal) {
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    current: CURRENT_FIELDS,
    hourly: HOURLY_FIELDS,
    daily: DAILY_FIELDS,
    timezone: 'auto',
    forecast_days: '7',
  });

  const response = await fetch(`${FORECAST_URL}?${params.toString()}`, { signal });

  if (response.status === 429) {
    throw new Error('Weather service is temporarily rate-limited. Please wait a moment and retry.');
  }

  if (!response.ok) {
    throw new Error('Unable to load weather forecast right now. Please try again.');
  }

  let data;
  try {
    data = await response.json();
  } catch {
    throw new Error('Received an invalid response from the weather service.');
  }

  if (!data || !data.current || !data.hourly || !data.daily) {
    throw new Error('Weather data returned in an unexpected format.');
  }

  const currentTime = data.current.time || '';
  const currentHourKey = currentTime.slice(0, 13);
  const hourlyTimes = Array.isArray(data.hourly.time) ? data.hourly.time : [];
  const currentHourIndex = hourlyTimes.findIndex((t) => typeof t === 'string' && t.slice(0, 13) === currentHourKey);

  const fallbackVisibility =
    currentHourIndex >= 0 && Array.isArray(data.hourly.visibility)
      ? data.hourly.visibility[currentHourIndex]
      : null;
  const fallbackUv =
    currentHourIndex >= 0 && Array.isArray(data.hourly.uv_index)
      ? data.hourly.uv_index[currentHourIndex]
      : null;

  return {
    timezone: data.timezone || '',
    timezoneAbbreviation: data.timezone_abbreviation || '',
    utcOffsetSeconds: data.utc_offset_seconds ?? 0,
    currentUnits: data.current_units || {},
    hourlyUnits: data.hourly_units || {},
    current: {
      time: currentTime,
      temperature: data.current.temperature_2m ?? null,
      feelsLike: data.current.apparent_temperature ?? null,
      humidity: data.current.relative_humidity_2m ?? null,
      isDay: data.current.is_day ?? 1,
      precipitation: data.current.precipitation ?? null,
      weatherCode: data.current.weather_code ?? null,
      cloudCover: data.current.cloud_cover ?? null,
      pressure: data.current.pressure_msl ?? null,
      windSpeed: data.current.wind_speed_10m ?? null,
      windDirection: data.current.wind_direction_10m ?? null,
      visibility: data.current.visibility ?? fallbackVisibility ?? null,
      visibilityUnit:
        data.current_units?.visibility || data.hourly_units?.visibility || 'm',
      uvIndex: data.current.uv_index ?? fallbackUv ?? null,
    },
    hourly: hourlyTimes.map((time, idx) => ({
      time,
      temperature: data.hourly.temperature_2m?.[idx] ?? null,
      humidity: data.hourly.relative_humidity_2m?.[idx] ?? null,
      precipitationProbability: data.hourly.precipitation_probability?.[idx] ?? null,
      precipitation: data.hourly.precipitation?.[idx] ?? null,
      weatherCode: data.hourly.weather_code?.[idx] ?? null,
      windSpeed: data.hourly.wind_speed_10m?.[idx] ?? null,
      uvIndex: data.hourly.uv_index?.[idx] ?? null,
    })),
    daily: (Array.isArray(data.daily.time) ? data.daily.time : []).map((date, idx) => ({
      date,
      weatherCode: data.daily.weather_code?.[idx] ?? null,
      tempMax: data.daily.temperature_2m_max?.[idx] ?? null,
      tempMin: data.daily.temperature_2m_min?.[idx] ?? null,
      sunrise: data.daily.sunrise?.[idx] ?? null,
      sunset: data.daily.sunset?.[idx] ?? null,
      uvIndexMax: data.daily.uv_index_max?.[idx] ?? null,
      precipitationProbabilityMax: data.daily.precipitation_probability_max?.[idx] ?? null,
    })),
  };
}
