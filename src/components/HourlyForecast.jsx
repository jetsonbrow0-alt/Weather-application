import { formatTemperature } from '../utils/conversions';
import { formatHourLabel, getHourKey } from '../utils/dateTime';
import { getWeatherInfo } from '../utils/weatherCodes';
import { WeatherIcon } from './WeatherIcon';

export function HourlyForecast({ weather, unit }) {
  if (!weather || !Array.isArray(weather.hourly) || weather.hourly.length === 0) {
    return null;
  }

  const currentHourKey = getHourKey(weather.current?.time);
  const upcomingHours = weather.hourly
    .filter((entry) => {
      if (!currentHourKey) return true;
      return getHourKey(entry.time) >= currentHourKey;
    })
    .slice(0, 24);

  if (upcomingHours.length === 0) {
    return null;
  }

  return (
    <section className="card" aria-labelledby="hourly-forecast-heading">
      <div className="section-header-row">
        <h2 id="hourly-forecast-heading" className="section-title">
          Next 24 hours
        </h2>
        <span className="section-note">Hourly rain probability (%)</span>
      </div>

      <div
        className="hourly-scroll"
        tabIndex={0}
        role="region"
        aria-label="Hourly forecast list"
      >
        {upcomingHours.map((hour, index) => {
          const isNow = index === 0 && getHourKey(hour.time) === currentHourKey;
          const info = getWeatherInfo(hour.weatherCode);
          const rainText =
            hour.precipitationProbability !== null &&
            hour.precipitationProbability !== undefined
              ? `${Math.round(hour.precipitationProbability)}%`
              : 'N/A';

          return (
            <div
              key={hour.time}
              className={`hourly-item ${isNow ? 'is-now' : ''}`}
            >
              <span className="hourly-time">
                {isNow ? 'Now' : formatHourLabel(hour.time)}
              </span>
              <WeatherIcon
                iconType={info.iconType}
                size={32}
                label={info.description}
              />
              <span className="hourly-temp">
                {formatTemperature(hour.temperature, unit, false)}
              </span>
              <span className="hourly-rain" title="Hourly rain probability">
                Rain {rainText}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
