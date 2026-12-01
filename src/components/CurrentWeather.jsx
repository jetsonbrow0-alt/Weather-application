import { formatTemperature } from '../utils/conversions';
import { formatLocationCurrentTime, formatUpdatedTimestamp } from '../utils/dateTime';
import { getWeatherInfo } from '../utils/weatherCodes';
import { WeatherIcon } from './WeatherIcon';

export function CurrentWeather({ location, weather, unit, lastUpdated, currentHourRainProb }) {
  if (!weather || !weather.current) return null;

  const { current, timezone, timezoneAbbreviation } = weather;
  const info = getWeatherInfo(current.weatherCode);
  const localTime = formatLocationCurrentTime(timezone);
  const updatedStr = formatUpdatedTimestamp(lastUpdated);

  const locationSubtitle = [location.admin1, location.country].filter(Boolean).join(', ');

  return (
    <section className="card current-weather-card" aria-labelledby="current-weather-heading">
      <div className="current-location-row">
        <div>
          <div className="location-heading-wrap">
            <h2 id="current-weather-heading" className="location-name">
              {location.name}
              {locationSubtitle ? `, ${locationSubtitle}` : ''}
            </h2>
            {location.isDefault && (
              <span className="badge badge-neutral">Default city</span>
            )}
          </div>
          <p className="location-meta">
            {localTime ? `Local time: ${localTime}` : 'Local time unavailable'}
            {timezoneAbbreviation ? ` (${timezoneAbbreviation})` : ''}
            {updatedStr ? ` · Updated ${updatedStr}` : ''}
          </p>
        </div>
      </div>

      <div className="current-main-row">
        <div className="current-temp-group">
          <WeatherIcon
            iconType={info.iconType}
            isDay={current.isDay}
            size={72}
            label={info.description}
          />
          <div className="current-temp-text">
            <div className="current-temp">
              {formatTemperature(current.temperature, unit)}
            </div>
            <p className="current-condition">{info.description}</p>
          </div>
        </div>

        <div className="current-secondary">
          <p className="current-feels-like">
            Feels like{' '}
            <strong>{formatTemperature(current.feelsLike, unit)}</strong>
          </p>
          <p className="current-rain-summary">
            Rain probability (this hour):{' '}
            <strong>
              {currentHourRainProb !== null && currentHourRainProb !== undefined
                ? `${Math.round(currentHourRainProb)}%`
                : 'Not available'}
            </strong>
          </p>
        </div>
      </div>
    </section>
  );
}
