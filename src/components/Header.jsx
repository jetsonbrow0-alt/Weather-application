export function Header({ unit, onUnitChange }) {
  return (
    <header className="app-header">
      <div className="header-brand">
        <h1 className="app-title">Weather Checker</h1>
        <p className="app-subtitle">Live local &amp; global forecasts via Open-Meteo</p>
      </div>

      <div className="unit-toggle" role="group" aria-label="Temperature unit">
        <button
          type="button"
          className={`unit-btn ${unit === 'C' ? 'is-active' : ''}`}
          aria-pressed={unit === 'C'}
          onClick={() => onUnitChange('C')}
        >
          °C
        </button>
        <button
          type="button"
          className={`unit-btn ${unit === 'F' ? 'is-active' : ''}`}
          aria-pressed={unit === 'F'}
          onClick={() => onUnitChange('F')}
        >
          °F
        </button>
      </div>
    </header>
  );
}
