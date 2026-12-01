import { useState } from 'react';

export function SearchBar({
  onSearch,
  searchResults,
  searchLoading,
  searchError,
  hasSearched,
  onSelectCity,
  onClearSearch,
  onUseLocation,
  locationLoading,
  locationError,
  onRefresh,
  weatherLoading,
}) {
  const [query, setQuery] = useState('');
  const [validationError, setValidationError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) {
      setValidationError('Please enter a city name to search.');
      return;
    }
    setValidationError('');
    onSearch(trimmed);
  };

  const handleInputChange = (event) => {
    setQuery(event.target.value);
    if (validationError) {
      setValidationError('');
    }
  };

  const handlePickCity = (city) => {
    onSelectCity(city);
    setQuery('');
    setValidationError('');
  };

  return (
    <section className="search-section" aria-label="City search and location controls">
      <form className="search-form" onSubmit={handleSubmit} noValidate>
        <label htmlFor="city-search-input" className="sr-only">
          Search for a city
        </label>
        <div className="search-input-wrap">
          <input
            id="city-search-input"
            type="search"
            className="search-input"
            placeholder="Search city (e.g., Tokyo, Chennai, Toronto)..."
            value={query}
            onChange={handleInputChange}
            autoComplete="off"
          />
        </div>
        <div className="search-actions">
          <button type="submit" className="btn btn-primary" disabled={searchLoading}>
            {searchLoading ? 'Searching…' : 'Search'}
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onUseLocation}
            disabled={locationLoading}
          >
            {locationLoading ? 'Locating…' : 'Use my location'}
          </button>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={onRefresh}
            disabled={weatherLoading}
            aria-label="Refresh current weather"
            title="Refresh weather"
          >
            ↻ Refresh
          </button>
        </div>
      </form>

      {validationError && (
        <p className="feedback-message feedback-warning" role="alert">
          {validationError}
        </p>
      )}

      {searchError && (
        <p className="feedback-message feedback-error" role="alert">
          {searchError}
        </p>
      )}

      {locationError && (
        <p className="feedback-message feedback-warning" role="alert">
          {locationError}
        </p>
      )}

      {hasSearched && !searchLoading && !searchError && (
        <div className="search-results-panel" aria-live="polite">
          <div className="search-results-header">
            <span className="search-results-title">
              {searchResults.length > 0 ? 'Select a matching city' : 'Search results'}
            </span>
            <button
              type="button"
              className="btn-link"
              onClick={onClearSearch}
            >
              Close
            </button>
          </div>

          {searchResults.length === 0 ? (
            <p className="search-empty">No cities found. Try another spelling or city name.</p>
          ) : (
            <ul className="search-results-list">
              {searchResults.map((city) => (
                <li key={city.id}>
                  <button
                    type="button"
                    className="search-result-item"
                    onClick={() => handlePickCity(city)}
                  >
                    <span className="city-result-name">{city.name}</span>
                    <span className="city-result-meta">
                      {[city.admin1, city.country].filter(Boolean).join(', ')}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </section>
  );
}
