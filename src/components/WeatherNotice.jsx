import { getWeatherInfo } from '../utils/weatherCodes';

export function WeatherNotice({ weather }) {
  if (!weather) return null;

  const currentInfo = getWeatherInfo(weather.current?.weatherCode);
  const upcomingHours = (weather.hourly || []).slice(0, 24);
  const dailyList = weather.daily || [];

  const hasThunderNowOrSoon =
    currentInfo.isThunder ||
    upcomingHours.some((h) => getWeatherInfo(h.weatherCode).isThunder) ||
    dailyList.some((d) => getWeatherInfo(d.weatherCode).isThunder);

  const hasHeavyConditions =
    currentInfo.isSevere ||
    upcomingHours.some(
      (h) =>
        getWeatherInfo(h.weatherCode).isSevere ||
        (h.windSpeed !== null && h.windSpeed !== undefined && h.windSpeed >= 50)
    ) ||
    dailyList.some((d) => getWeatherInfo(d.weatherCode).isSevere);

  let noticeTitle = 'Weather condition notice';
  let noticeBody =
    'No thunderstorm or severe forecast codes detected in the current 7-day model data. Official government emergency alerts are not provided.';
  let noticeTone = 'neutral';

  if (hasThunderNowOrSoon) {
    noticeBody =
      'Thunderstorm conditions may occur during the forecast period based on Open-Meteo forecast codes. This is an informational forecast notice, not an official emergency warning.';
    noticeTone = 'caution';
  } else if (hasHeavyConditions) {
    noticeBody =
      'Heavy precipitation, freezing precipitation, or strong winds appear in the forecast period based on Open-Meteo forecast data. This is an informational forecast notice, not an official emergency warning.';
    noticeTone = 'caution';
  }

  return (
    <section className="card notice-card" aria-labelledby="weather-notice-heading">
      <div className="notice-grid">
        <div className={`notice-box notice-${noticeTone}`}>
          <h2 id="weather-notice-heading" className="notice-title">
            {noticeTitle}
          </h2>
          <p className="notice-text">{noticeBody}</p>
        </div>

        <div className="notice-box notice-neutral">
          <h3 className="notice-title">Radar map</h3>
          <p className="notice-text">
            Radar map is not included in this basic version. No live radar tile feed is attached.
          </p>
        </div>
      </div>
    </section>
  );
}
