const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const REVERSE_GEOCODE_URL = 'https://api.bigdatacloud.net/data/reverse-geocode-client';

export async function searchCities(query, signal) {
  const trimmed = query.trim();
  if (!trimmed) {
    return [];
  }

  const url = `${GEOCODING_URL}?name=${encodeURIComponent(trimmed)}&count=6&language=en&format=json`;
  const response = await fetch(url, { signal });

  if (response.status === 429) {
    throw new Error('City search is temporarily rate-limited. Please wait a moment and try again.');
  }

  if (!response.ok) {
    throw new Error('Unable to search cities right now. Please try again.');
  }

  let data;
  try {
    data = await response.json();
  } catch {
    throw new Error('Received an invalid response while searching for cities.');
  }

  if (!data || !Array.isArray(data.results)) {
    return [];
  }

  return data.results.map((item) => ({
    id: item.id ?? `${item.latitude},${item.longitude}`,
    name: item.name || 'Unknown city',
    admin1: item.admin1 || '',
    country: item.country || '',
    latitude: item.latitude,
    longitude: item.longitude,
    timezone: item.timezone || '',
  }));
}

export async function reverseGeocode(latitude, longitude, signal) {
  try {
    const url = `${REVERSE_GEOCODE_URL}?latitude=${encodeURIComponent(latitude)}&longitude=${encodeURIComponent(longitude)}&localityLanguage=en`;
    const response = await fetch(url, { signal });
    if (!response.ok) {
      return null;
    }
    const data = await response.json();
    const cityName = data.city || data.locality || data.principalSubdivision || '';
    if (!cityName) {
      return null;
    }
    return {
      name: cityName,
      admin1: data.principalSubdivision && data.principalSubdivision !== cityName ? data.principalSubdivision : '',
      country: data.countryName || '',
    };
  } catch {
    return null;
  }
}
