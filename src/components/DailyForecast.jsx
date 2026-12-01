import { formatTemperature } from '../utils/conversions';
import { formatDayEntry } from '../utils/dateTime';
import { getWeatherInfo } from '../utils/weatherCodes';
import { WeatherIcon } from './WeatherIcon';

export function DailyForecast({ weather, unit }) {
  if (!weather || !Array.isArray(weather.daily) || weather.daily.length === 0) {
    return null;
  }

  return (
    <section className="card" aria-labelledby="daily-forecast-heading">
      <div className="section-header-row">
        <h2 id="daily-forecast-heading" className="section-title">
          7-day forecast
        </h2>
        <span className="section-note">Daily max / min &amp; rain probability</span>
      </div>

      <ul className="daily-list">
        {weather.daily.slice(0, 7).map((day, index) => {
          const { dayName, dateLabel } = formatDayEntry(day.date, index);
          const info = getWeatherInfo(day.weatherCode);
          const rainText =
            day.precipitationProbabilityMax !== null &&
            day.precipitationProbabilityMax !== undefined
              ? `Rain ${Math.round(day.precipitationProbabilityMax)}%`
              : 'Rain N/A';

          return (
            <li key={day.date} className="daily-row">
              <div className="daily-day">
                <span className="daily-day-name">{dayName}</span>
                <span className="daily-date">{dateLabel}</span>
              </div>

              <div className="daily-condition">
                <WeatherIcon iconType={info.iconType} size={28} />
                <span className="daily-desc">{info.description}</span>
              </div>

              <div className="daily-rain" aria-label={`Daily rain probability ${rainText}`}>
                {rainText}
              </div>

              <div className="daily-temps">
                <span className="daily-temp-max">
                  {formatTemperature(day.tempMax, unit, false)}
                </span>
                <span className="daily-temp-sep" aria-hidden="true">/</span>
                <span className="daily-temp-min">
                  {formatTemperature(day.tempMin, unit, false)}
                </span>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
