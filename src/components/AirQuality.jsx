import {
  getEuropeanAqiCategory,
  getUsAqiCategory,
  getUvCategory,
} from '../utils/conversions';

export function AirQuality({ weather, airQuality, airQualityLoading, airQualityError }) {
  const currentUv = weather?.current?.uvIndex;
  const maxUvToday = weather?.daily?.[0]?.uvIndexMax;
  const currentUvCategory = getUvCategory(currentUv);
  const maxUvCategory = getUvCategory(maxUvToday);

  const euroAqi = airQuality?.europeanAqi;
  const usAqi = airQuality?.usAqi;
  const euroCategory = getEuropeanAqiCategory(euroAqi);
  const usCategory = getUsAqiCategory(usAqi);

  const hasAnyAqi =
    (euroAqi !== null && euroAqi !== undefined) ||
    (usAqi !== null && usAqi !== undefined);

  const pollutants = [
    { label: 'PM2.5', value: airQuality?.pm25, unit: airQuality?.units?.pm2_5 || 'µg/m³' },
    { label: 'PM10', value: airQuality?.pm10, unit: airQuality?.units?.pm10 || 'µg/m³' },
    { label: 'NO₂', value: airQuality?.no2, unit: airQuality?.units?.nitrogen_dioxide || 'µg/m³' },
    { label: 'O₃', value: airQuality?.ozone, unit: airQuality?.units?.ozone || 'µg/m³' },
  ].filter((item) => item.value !== null && item.value !== undefined);

  return (
    <div className="two-col-grid">
      <section className="card" aria-labelledby="uv-heading">
        <h2 id="uv-heading" className="section-title">
          UV index
        </h2>
        {currentUv !== null && currentUv !== undefined && currentUvCategory ? (
          <div className="metric-highlight">
            <div className="metric-main-row">
              <span className="metric-big-number">{Number(currentUv).toFixed(1)}</span>
              <span className={`level-badge level-${currentUvCategory.level}`}>
                {currentUvCategory.label}
              </span>
            </div>
            {maxUvToday !== null && maxUvToday !== undefined && maxUvCategory && (
              <p className="metric-subtext">
                Today&apos;s peak UV: {Number(maxUvToday).toFixed(1)} ({maxUvCategory.label})
              </p>
            )}
            <p className="metric-disclaimer">
              General sun-exposure guidance only, not medical advice.
            </p>
          </div>
        ) : (
          <p className="muted-message">Not available for this location.</p>
        )}
      </section>

      <section className="card" aria-labelledby="aqi-heading">
        <h2 id="aqi-heading" className="section-title">
          Air quality
        </h2>

        {airQualityLoading && (
          <p className="muted-message">Checking air quality data…</p>
        )}

        {!airQualityLoading && (airQualityError || !hasAnyAqi) && (
          <p className="muted-message">Air quality data unavailable</p>
        )}

        {!airQualityLoading && !airQualityError && hasAnyAqi && (
          <div className="metric-highlight">
            <div className="aqi-scales">
              {euroAqi !== null && euroAqi !== undefined && euroCategory && (
                <div className="aqi-scale-box">
                  <span className="aqi-scale-name">European AQI (EEA)</span>
                  <div className="metric-main-row">
                    <span className="metric-big-number">{Math.round(euroAqi)}</span>
                    <span className={`level-badge level-${euroCategory.level}`}>
                      {euroCategory.label}
                    </span>
                  </div>
                </div>
              )}

              {usAqi !== null && usAqi !== undefined && usCategory && (
                <div className="aqi-scale-box">
                  <span className="aqi-scale-name">US AQI (EPA)</span>
                  <div className="metric-main-row">
                    <span className="metric-big-number">{Math.round(usAqi)}</span>
                    <span className={`level-badge level-${usCategory.level}`}>
                      {usCategory.label}
                    </span>
                  </div>
                </div>
              )}
            </div>

            {pollutants.length > 0 && (
              <div className="pollutants-row">
                {pollutants.map((p) => (
                  <span key={p.label} className="pollutant-chip">
                    {p.label}: {Number(p.value).toFixed(1)} {p.unit}
                  </span>
                ))}
              </div>
            )}

            <p className="metric-disclaimer">
              AQI scales differ by country/region and are not directly interchangeable.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
