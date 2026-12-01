import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AirQuality } from './components/AirQuality';
import { CurrentWeather } from './components/CurrentWeather';
import { DailyForecast } from './components/DailyForecast';
import { Header } from './components/Header';
import { HourlyForecast } from './components/HourlyForecast';
import { SearchBar } from './components/SearchBar';
import { WeatherDetails } from './components/WeatherDetails';
import { WeatherNotice } from './components/WeatherNotice';
import { fetchAirQuality } from './services/airQualityApi';
import { reverseGeocode, searchCities } from './services/geocodingApi';
import { fetchWeather } from './services/weatherApi';
import { getHourKey } from './utils/dateTime';

const STORAGE_UNIT_KEY = 'weather_checker_unit';
const STORAGE_LOCATION_KEY = 'weather_checker_location';

const DEFAULT_LOCATION = {
  name: 'London',
  admin1: 'England',
  country: 'United Kingdom',
  latitude: 51.5085,
  longitude: -0.1257,
  isDefault: true,
};

function loadSavedUnit() {
  try {
    const saved = localStorage.getItem(STORAGE_UNIT_KEY);
    return saved === 'F' ? 'F' : 'C';
  } catch {
    return 'C';
  }
}

function loadSavedLocation() {
  try {
    const raw = localStorage.getItem(STORAGE_LOCATION_KEY);
    if (!raw) return DEFAULT_LOCATION;
    const parsed = JSON.parse(raw);
    if (
      parsed &&
      typeof parsed.latitude === 'number' &&
      typeof parsed.longitude === 'number' &&
      typeof parsed.name === 'string'
    ) {
      return { ...parsed, isDefault: false };
    }
    return DEFAULT_LOCATION;
  } catch {
    return DEFAULT_LOCATION;
  }
}

export default function App() {
  const [unit, setUnit] = useState(loadSavedUnit);
  const [selectedLocation, setSelectedLocation] = useState(loadSavedLocation);

  const [weather, setWeather] = useState(null);
  const [weatherLoading, setWeatherLoading] = useState(true);
  const [weatherError, setWeatherError] = useState('');
  const [lastUpdated, setLastUpdated] = useState(null);

  const [airQuality, setAirQuality] = useState(null);
  const [airQualityLoading, setAirQualityLoading] = useState(false);
  const [airQualityError, setAirQualityError] = useState('');

  const [searchResults, setSearchResults] = useState([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchError, setSearchError] = useState('');
  const [hasSearched, setHasSearched] = useState(false);

  const [locationLoading, setLocationLoading] = useState(false);
  const [locationError, setLocationError] = useState('');

  const searchAbortRef = useRef(null);
  const searchRequestIdRef = useRef(0);
  const weatherAbortRef = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_UNIT_KEY, unit);
    } catch {
      // Ignore storage failures in restricted browser modes.
    }
  }, [unit]);

  useEffect(() => {
    if (!selectedLocation.isDefault) {
      try {
        localStorage.setItem(
          STORAGE_LOCATION_KEY,
          JSON.stringify({
            name: selectedLocation.name,
            admin1: selectedLocation.admin1 || '',
            country: selectedLocation.country || '',
            latitude: selectedLocation.latitude,
            longitude: selectedLocation.longitude,
          })
        );
      } catch {
        // Ignore storage failures in restricted browser modes.
      }
    }
  }, [selectedLocation]);

  const loadWeatherData = useCallback(async (loc) => {
    if (weatherAbortRef.current) {
      weatherAbortRef.current.abort();
    }
    const controller = new AbortController();
    weatherAbortRef.current = controller;

    setWeatherLoading(true);
    setWeatherError('');
    setAirQualityLoading(true);
    setAirQualityError('');

    const weatherPromise = fetchWeather(loc.latitude, loc.longitude, controller.signal);
    const aqPromise = fetchAirQuality(loc.latitude, loc.longitude, controller.signal);

    try {
      const weatherData = await weatherPromise;
      if (controller.signal.aborted) return;
      setWeather(weatherData);
      setLastUpdated(Date.now());
      setWeatherLoading(false);
    } catch (err) {
      if (controller.signal.aborted || err.name === 'AbortError') return;
      setWeatherError(
        err.message || 'Unable to fetch weather data. Please check your connection and try again.'
      );
      setWeatherLoading(false);
    }

    try {
      const aqData = await aqPromise;
      if (controller.signal.aborted) return;
      setAirQuality(aqData);
      setAirQualityLoading(false);
    } catch (err) {
      if (controller.signal.aborted || err.name === 'AbortError') return;
      setAirQuality(null);
      setAirQualityError(err.message || 'Air quality data unavailable');
      setAirQualityLoading(false);
    }
  }, []);

  useEffect(() => {
    loadWeatherData(selectedLocation);
    return () => {
      if (weatherAbortRef.current) {
        weatherAbortRef.current.abort();
      }
    };
  }, [selectedLocation, loadWeatherData]);

  const handleSearch = async (query) => {
    if (searchAbortRef.current) {
      searchAbortRef.current.abort();
    }
    const controller = new AbortController();
    searchAbortRef.current = controller;
    const requestId = ++searchRequestIdRef.current;

    setSearchLoading(true);
    setSearchError('');
    setHasSearched(true);

    try {
      const results = await searchCities(query, controller.signal);
      if (requestId !== searchRequestIdRef.current) return;
      setSearchResults(results);
    } catch (err) {
      if (err.name === 'AbortError' || requestId !== searchRequestIdRef.current) return;
      setSearchResults([]);
      setSearchError(err.message || 'City search failed. Please try again.');
    } finally {
      if (requestId === searchRequestIdRef.current) {
        setSearchLoading(false);
      }
    }
  };

  const handleSelectCity = (city) => {
    setLocationError('');
    setHasSearched(false);
    setSearchResults([]);
    setSelectedLocation({
      name: city.name,
      admin1: city.admin1 || '',
      country: city.country || '',
      latitude: city.latitude,
      longitude: city.longitude,
      isDefault: false,
    });
  };

  const handleClearSearch = () => {
    setHasSearched(false);
    setSearchResults([]);
    setSearchError('');
  };

  const handleUseLocation = () => {
    setLocationError('');

    if (!window.isSecureContext && window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1') {
      setLocationError(
        'Location detection requires HTTPS or localhost. You can search for your city manually above.'
      );
      return;
    }

    if (!('geolocation' in navigator)) {
      setLocationError(
        'Geolocation is not supported by your browser. Please search for your city manually.'
      );
      return;
    }

    setLocationLoading(true);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        const resolved = await reverseGeocode(latitude, longitude);
        setLocationLoading(false);
        setHasSearched(false);
        setSearchResults([]);
        setSelectedLocation({
          name: resolved?.name || 'Your location',
          admin1: resolved?.admin1 || '',
          country: resolved?.country || '',
          latitude,
          longitude,
          isDefault: false,
        });
      },
      (error) => {
        setLocationLoading(false);
        if (error.code === error.PERMISSION_DENIED) {
          setLocationError(
            'Location permission was denied. You can still search for any city using the search box above.'
          );
        } else if (error.code === error.POSITION_UNAVAILABLE) {
          setLocationError(
            'Your current position is unavailable. Please search for your city manually.'
          );
        } else if (error.code === error.TIMEOUT) {
          setLocationError(
            'Location request timed out. Please try again or search for your city manually.'
          );
        } else {
          setLocationError(
            'Unable to determine your location. Please search for your city manually.'
          );
        }
      },
      {
        enableHighAccuracy: false,
        timeout: 10000,
        maximumAge: 300000,
      }
    );
  };

  const currentHourRainProb = useMemo(() => {
    if (!weather?.current?.time || !Array.isArray(weather.hourly)) return null;
    const key = getHourKey(weather.current.time);
    const match = weather.hourly.find((h) => getHourKey(h.time) === key);
    return match ? match.precipitationProbability : null;
  }, [weather]);

  return (
    <div className="app-shell">
      <Header unit={unit} onUnitChange={setUnit} />

      <main className="app-main">
        <SearchBar
          onSearch={handleSearch}
          searchResults={searchResults}
          searchLoading={searchLoading}
          searchError={searchError}
          hasSearched={hasSearched}
          onSelectCity={handleSelectCity}
          onClearSearch={handleClearSearch}
          onUseLocation={handleUseLocation}
          locationLoading={locationLoading}
          locationError={locationError}
          onRefresh={() => loadWeatherData(selectedLocation)}
          weatherLoading={weatherLoading}
        />

        {weatherLoading && !weather && (
          <section className="card state-card" aria-live="polite">
            <div className="spinner" aria-hidden="true" />
            <p className="state-text">Loading live weather for {selectedLocation.name}…</p>
          </section>
        )}

        {weatherError && (
          <section className="card state-card state-error" role="alert">
            <p className="state-title">Could not load weather data</p>
            <p className="state-text">{weatherError}</p>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => loadWeatherData(selectedLocation)}
            >
              Try again
            </button>
          </section>
        )}

        {weather && (
          <div className={`weather-content ${weatherLoading ? 'is-refreshing' : ''}`}>
            {weatherLoading && (
              <p className="refresh-banner" aria-live="polite">
                Updating weather for {selectedLocation.name}…
              </p>
            )}

            <CurrentWeather
              location={selectedLocation}
              weather={weather}
              unit={unit}
              lastUpdated={lastUpdated}
              currentHourRainProb={currentHourRainProb}
            />

            <WeatherDetails
              weather={weather}
              currentHourRainProb={currentHourRainProb}
            />

            <HourlyForecast weather={weather} unit={unit} />

            <DailyForecast weather={weather} unit={unit} />

            <AirQuality
              weather={weather}
              airQuality={airQuality}
              airQualityLoading={airQualityLoading}
              airQualityError={airQualityError}
            />

            <WeatherNotice weather={weather} />
          </div>
        )}
      </main>

      <footer className="app-footer">
        <p>
          Weather &amp; Air Quality data provided by{' '}
          <a href="https://open-meteo.com/" target="_blank" rel="noreferrer">
            Open-Meteo
          </a>
          . Forecast notices are informational only and not official emergency alerts.
        </p>
      </footer>
    </div>
  );
}
