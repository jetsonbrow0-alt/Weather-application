# Weather Checker

A clean, responsive Weather Checker web application built with **React + Vite + JavaScript + plain CSS**, powered by free **Open-Meteo** APIs (no API key required).

## Features

- **Current weather**: Temperature, feels-like temperature, weather condition & icon, local city time, and last-updated timestamp.
- **City search**: Search cities worldwide via the Open-Meteo Geocoding API with support for selecting among multiple matches and handling empty/no-result states.
- **Current location detection**: Optional browser geolocation (`Use my location`) with reverse-geocoding lookup and graceful fallback when permission is denied or unavailable.
- **Celsius / Fahrenheit switching**: Instant `°C` / `°F` toggle saved in `localStorage`.
- **Weather details**: Humidity (`%`), wind speed (`km/h`) and compass direction, atmospheric pressure (`hPa`), visibility (`km`), sunrise & sunset (location local time), hourly rain probability (`%`), and UV index with risk category.
- **Hourly forecast**: Upcoming 24 hours with a clearly marked `"Now"` indicator and horizontal scrolling on mobile.
- **7-day forecast**: Daily weather conditions, rain probability (`%`), and high/low temperatures in the location's local timezone.
- **Air quality**: Displays European AQI (EEA) and US AQI (EPA) with clearly labeled scales and key pollutants (`PM2.5`, `PM10`, `NO₂`, `O₃`) when available, handled independently so an air-quality outage never breaks the main weather display.
- **Weather notices & radar transparency**: Informational forecast notices derived strictly from Open-Meteo forecast codes (never fake emergency alerts), and an explicit note that live radar imagery is not included in this basic version.
- **Responsive & accessible**: Tested for mobile (360px), tablet, and desktop widths, with semantic HTML, keyboard focus indicators, and `prefers-reduced-motion` support.

## Direct Netlify Drop Deployment (No Command Prompt Needed)

This project already includes a built production `dist/` folder ready for static hosting:

1. Go to [https://app.netlify.com/drop](https://app.netlify.com/drop) in your browser.
2. Drag and drop the **`dist`** folder from this project onto the Netlify Drop page.
3. Netlify will immediately publish the site and give you a live HTTPS URL (HTTPS also enables the browser's **Use my location** button).

## Local Development & Build Commands

If you want to run or rebuild the project locally:

```bash
npm install
npm run dev
```

To regenerate the production `dist/` folder:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## API Data Sources

- **Weather Forecast**: [Open-Meteo Forecast API](https://open-meteo.com/en/docs)
- **City Search**: [Open-Meteo Geocoding API](https://open-meteo.com/en/docs/geocoding-api)
- **Air Quality**: [Open-Meteo Air Quality API](https://open-meteo.com/en/docs/air-quality-api)
- **Reverse Geocode (for "Use my location")**: [BigDataCloud Client Reverse Geocode](https://www.bigdatacloud.com/free-api/free-reverse-geocode-to-city-api) (falls back to `"Your location"` if unavailable)

## Known Limitations

- **No official emergency alerts**: Open-Meteo does not provide government severe-weather alert feeds for all regions. Forecast notices are informational only.
- **No live radar map**: Live radar tiles require a separate imagery/tile provider and are intentionally omitted in this basic version.
- **Missing fields**: Certain locations or hours may omit visibility, UV index, or air quality; the app displays `"Not available"` instead of fabricated values.
- **Geolocation**: Browser location requires HTTPS (such as Netlify Drop) or `localhost`.
