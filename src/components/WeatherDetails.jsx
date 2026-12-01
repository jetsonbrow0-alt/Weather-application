import {
  degreesToCompass,
  formatVisibilityKm,
  getUvCategory,
} from '../utils/conversions';
import { formatWallClockTime } from '../utils/dateTime';

export function WeatherDetails({ weather, currentHourRainProb }) {
  if (!weather || !weather.current) return null;

  const { current, daily } = weather;
  const today = daily?.[0];

  const humidityText =
    current.humidity !== null && current.humidity !== undefined
      ? `${Math.round(current.humidity)}%`
      : 'Not available';

  const windSpeedText =
    current.windSpeed !== null && current.windSpeed !== undefined
      ? `${Math.round(current.windSpeed)} km/h`
      : 'Not available';

  const windDirectionText = degreesToCompass(current.windDirection);

  const windText =
    windSpeedText === 'Not available'
      ? 'Not available'
      : windDirectionText === 'Not available'
        ? windSpeedText
        : `${windSpeedText} ${windDirectionText}`;

  const pressureText =
    current.pressure !== null && current.pressure !== undefined
      ? `${Math.round(current.pressure)} hPa`
      : 'Not available';

  const visibilityText = formatVisibilityKm(current.visibility, current.visibilityUnit);
  const sunriseText = today?.sunrise ? formatWallClockTime(today.sunrise) : 'Not available';
  const sunsetText = today?.sunset ? formatWallClockTime(today.sunset) : 'Not available';

  const rainProbText =
    currentHourRainProb !== null && currentHourRainProb !== undefined
      ? `${Math.round(currentHourRainProb)}%`
      : 'Not available';

  const uvValue = current.uvIndex;
  const uvCategory = getUvCategory(uvValue);
  const uvText =
    uvValue !== null && uvValue !== undefined && uvCategory
      ? `${Number(uvValue).toFixed(1)} (${uvCategory.label})`
      : 'Not available';

  const items = [
    { label: 'Humidity', value: humidityText },
    { label: 'Wind', value: windText },
    { label: 'Pressure', value: pressureText },
    { label: 'Visibility', value: visibilityText },
    { label: 'Sunrise', value: sunriseText },
    { label: 'Sunset', value: sunsetText },
    { label: 'Rain probability (hourly)', value: rainProbText },
    { label: 'UV index', value: uvText },
  ];

  return (
    <section className="card" aria-labelledby="weather-details-heading">
      <h2 id="weather-details-heading" className="section-title">
        Weather details
      </h2>
      <div className="details-grid">
        {items.map((item) => (
          <div key={item.label} className="detail-tile">
            <span className="detail-label">{item.label}</span>
            <span className="detail-value">{item.value}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
