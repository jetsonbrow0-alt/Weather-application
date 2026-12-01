# Weather App --- Build Specification for Google Antigravity

**Project type:** Beginner-friendly, responsive weather web application\
**Build target:** A basic, working app that can be completed within a
free AI-coding/tool usage limit\
**Priority:** Working core features first; avoid paid APIs, paid
hosting, complex backend services, and unnecessary dependencies.

------------------------------------------------------------------------

## 1. Project goal

Build a clean, modern weather application that lets a user:

-   See the current weather for their location.
-   Search for weather in any city.
-   Switch between Celsius and Fahrenheit.
-   View the next 24 hours and a 7-day forecast.
-   Understand important weather details such as humidity, wind,
    pressure, visibility, sunrise, and sunset.
-   See rain probability and UV index when the weather provider supplies
    them.
-   View air-quality information when available.
-   Receive clear warnings when severe-weather information is available.

The application must be simple to use, fast, mobile-friendly, and easy
for a beginner to understand and maintain.

**Important scope rule:** Build a reliable basic weather app, not a
production-grade meteorological platform. Do not spend the free build
budget implementing complex radar infrastructure, user accounts,
databases, notifications, or a custom backend.

------------------------------------------------------------------------

## 2. Free-first technology choices

Use this stack unless the existing project already has a working
equivalent:

  -----------------------------------------------------------------------
  Part                    Technology              Reason
  ----------------------- ----------------------- -----------------------
  UI                      React                   Component-based
                                                  interface

  Build tool              Vite                    Lightweight setup and
                                                  fast development

  Language                JavaScript              Keep the project
                                                  beginner-friendly

  Styling                 Plain CSS               Avoid extra UI-library
                                                  setup

  Weather data            Open-Meteo Forecast API Free access for
                                                  eligible non-commercial
                                                  use; no API key for
                                                  basic requests

  City search             Open-Meteo Geocoding    Search cities without a
                          API                     paid geocoding key

  Air quality             Open-Meteo Air Quality  Free-first data source;
                          API                     show availability
                                                  limitations

  Location                Browser Geolocation API Uses the device's
                                                  permission-based
                                                  location

  Icons                   Simple inline SVG or    Avoid large icon
                          CSS symbols             packages

  Storage                 localStorage            Remember unit and last
                                                  selected city without a
                                                  database

  Hosting                 Optional static hosting Use a free tier only if
                                                  available; no hosting
                                                  is required to run
                                                  locally
  -----------------------------------------------------------------------

### API references

-   Forecast API: https://open-meteo.com/en/docs
-   Geocoding API: https://open-meteo.com/en/docs/geocoding-api
-   Air Quality API: https://open-meteo.com/en/docs/air-quality-api

Read the providers' current terms, attribution requirements, rate
limits, and commercial-use conditions before publishing. Do not assume
that a free service has unlimited usage.

### Avoid these choices for this project

-   Paid weather API subscriptions.
-   Paid map or radar services.
-   Firebase/Supabase unless a real requirement appears.
-   Login, registration, and user profiles.
-   A backend server when direct public API requests are sufficient.
-   Large component libraries or animation libraries.
-   Multiple weather providers "just in case".
-   API keys committed to the source code.

------------------------------------------------------------------------

## 3. Feature scope and priority

Build in this order. A working core app is more important than checking
every advanced feature box.

### Phase 1 --- Must work

1.  Current weather.
2.  Search for a city.
3.  Current location using browser permission.
4.  Celsius/Fahrenheit switch.
5.  Weather condition and matching icon.
6.  Humidity.
7.  Wind speed and direction.
8.  Atmospheric pressure.
9.  Sunrise and sunset.
10. Visibility.
11. Hourly forecast.
12. 7-day forecast.
13. Rain probability.
14. Loading, empty, and error states.

### Phase 2 --- Add if time and free usage remain

1.  UV index.
2.  Air Quality Index (AQI) or a clearly labelled air-quality indicator.
3.  Basic severe-weather notice based on available forecast data.
4.  A simple radar/map section only if a genuinely free, permitted,
    reliable data source is available.

### Important limitations

-   Open-Meteo forecast data does not guarantee official emergency
    alerts for every country or region. Do not invent storm or thunder
    alerts. If no official alert feed is integrated, label any notice as
    a **weather condition notice**, not an official emergency warning.
-   AQI standards differ by country. Always show the provider's
    index/scale and explain that values may not be directly comparable
    across different AQI systems.
-   A true weather radar requires radar imagery or tile data from a
    suitable provider. Do not draw a fake radar and present it as live
    data. For the first version, use a clearly labelled "Radar map ---
    not included in the basic version" placeholder or omit the section.
-   Forecast visibility and some weather fields may be missing for
    certain locations or time periods. Display "Not available" instead
    of making up values.

------------------------------------------------------------------------

## 4. App design and layout

Create a calm, modern weather dashboard. Use a light background with
dark readable text, soft cards, rounded corners, and restrained accent
colours. The design should remain readable on small screens.

### Desktop layout

``` text
+--------------------------------------------------------------+
| WEATHER APP                         [Search city...] [°C/°F] |
+--------------------------------------------------------------+
| Current city, country                         [Use my location]
| Updated time                                                   |
+--------------------------------------------------------------+
|             CURRENT WEATHER CARD                              |
|        Weather icon       28°C                                 |
|                           Partly cloudy                        |
|                           Feels like 30°C                      |
+--------------------------------------------------------------+
| Humidity | Wind | Pressure | Visibility | Sunrise | Sunset    |
+--------------------------------------------------------------+
| HOURLY FORECAST                                                |
| [Now] [1 PM] [2 PM] [3 PM] [4 PM] ...                          |
+--------------------------------------------------------------+
| 7-DAY FORECAST                                                 |
| Mon  icon  30° / 24°  Rain 20%                                 |
| Tue  icon  29° / 23°  Rain 40%                                 |
| ...                                                            |
+--------------------------------------------------------------+
| UV INDEX                 AIR QUALITY                           |
| [value + label]          [value + label]                       |
+--------------------------------------------------------------+
| Weather notices / Radar availability                           |
+--------------------------------------------------------------+
| Data source: Open-Meteo                                        |
+--------------------------------------------------------------+
```

### Mobile layout

-   Put the app title and unit switch at the top.
-   Make the city search full width.
-   Stack weather detail cards in a two-column grid where space allows.
-   Make hourly forecast horizontally scrollable.
-   Keep the 7-day forecast vertically readable.
-   Avoid horizontal page overflow.
-   Make buttons large enough to tap.

### Visual rules

-   Use one consistent spacing scale.
-   Use clear typography and strong contrast.
-   Use subtle shadows and borders, not heavy gradients everywhere.
-   Use weather icons consistently.
-   Use colour to support meaning, but never rely on colour alone.
-   Add a visible focus style for keyboard users.
-   Respect `prefers-reduced-motion`.
-   Do not use excessive animations or autoplay effects.

------------------------------------------------------------------------

## 5. Required behaviour

### 5.1 Current weather

Show:

-   City and country.
-   Current local time for the selected location, if available.
-   Temperature.
-   Weather description.
-   Weather icon.
-   Feels-like temperature, if available.
-   Last updated time.

The main temperature must be prominent. Do not display raw API field
names to users.

### 5.2 Current location

-   Add a "Use my location" button.
-   Request location only after the user clicks it.
-   Use `navigator.geolocation.getCurrentPosition`.
-   Convert latitude and longitude into a city name using the
    geocoding/reverse-geocoding capability available from the chosen
    provider, if supported.
-   If a city name cannot be resolved, show a friendly label such as
    "Your location".
-   If permission is denied or location is unavailable, explain how the
    user can search manually.
-   Do not repeatedly request location permission.
-   The app must still work when location permission is denied.

Geolocation generally requires HTTPS or localhost. Explain this if the
user tests the app from an insecure network address.

### 5.3 City search

-   Provide a search input with a Search button.
-   Search after the user submits, not on every keystroke.
-   Trim whitespace and reject an empty query.
-   Show a small list of matching cities when there are multiple
    results.
-   Each result should show city, region/admin area, and country where
    available.
-   Selecting a result loads weather for its coordinates.
-   Show "No cities found" for an empty result.
-   Prevent an old, slower request from overwriting the newest search
    result.

### 5.4 Temperature unit

-   Provide Celsius and Fahrenheit controls.
-   Default to Celsius.
-   Remember the selection in localStorage.
-   Convert displayed temperatures correctly.
-   Prefer requesting the provider's supported unit parameter where
    practical; otherwise convert consistently in one utility function.
-   Do not convert wind speed, pressure, or visibility as if they were
    temperatures.

Conversion: - Fahrenheit = (Celsius × 9/5) + 32 - Celsius = (Fahrenheit
− 32) × 5/9

### 5.5 Weather details

Show the following where available:

  Detail           Suggested display
  ---------------- ------------------------------
  Humidity         Percentage
  Wind speed       km/h
  Wind direction   Compass direction such as NW
  Pressure         hPa
  Sunrise          Local time
  Sunset           Local time
  Visibility       km
  UV index         Number and simple risk label

Keep units visible. Do not silently mix mph and km/h.

### 5.6 Hourly forecast

-   Show approximately the next 24 hours.
-   Each item should include local time, weather icon, temperature, and
    rain probability when available.
-   Make the row horizontally scrollable on mobile.
-   Clearly identify the current hour or "Now".
-   Do not show past hours.

### 5.7 7-day forecast

For each day, show:

-   Day name and date.
-   Weather icon and description.
-   Maximum temperature.
-   Minimum temperature.
-   Rain probability, if available.

Use the location's local timezone when formatting dates.

### 5.8 Rain probability

-   Display precipitation probability as a percentage.
-   Make clear whether it is an hourly or daily probability.
-   If the field is absent, show "Not available".
-   Do not confuse precipitation amount (mm) with probability (%).

### 5.9 UV index

Show the numeric UV index and a simple category:

    UV index Label
  ---------- -----------
        0--2 Low
        3--5 Moderate
        6--7 High
       8--10 Very high
         11+ Extreme

This is general guidance, not medical advice. If the API has no UV
value, show "Not available".

### 5.10 Air quality

-   Request air-quality data for the selected coordinates.
-   Display the AQI only with its scale clearly identified.
-   If the provider returns European AQI or US AQI, label it accurately.
-   Optionally show the main pollutant values when supplied.
-   Provide a simple category label based on the selected index's
    documented scale.
-   Handle missing or delayed air-quality data separately from the main
    weather request.
-   If unavailable, show "Air quality data unavailable" without breaking
    the app.

### 5.11 Storm and thunder notices

For the basic version:

-   Use available forecast weather codes and precipitation/thunderstorm
    fields to show a cautious notice.
-   Do not call this an official alert unless the data comes from an
    official alert source.
-   Do not claim a storm is approaching unless the provider data
    supports that statement.
-   Show a neutral notice such as "Thunderstorm conditions may occur in
    the forecast period" only when the data supports it.
-   If no suitable data is available, show "No alert data available".

### 5.12 Radar map

Radar is optional and outside the core MVP.

-   Do not create a fake radar animation.
-   Do not scrape map tiles.
-   Do not use a paid map/radar API.
-   Add radar only after confirming a free provider permits the intended
    use and provides the required data.
-   If no suitable provider is available within the free scope, hide the
    radar feature or show a clearly marked "Radar is not available in
    this basic version" message.

------------------------------------------------------------------------

## 6. API integration plan

Use Open-Meteo as the first-choice provider. Check its latest
documentation for exact parameter names and supported fields before
implementation.

### 6.1 City geocoding

Endpoint pattern:

``` text
https://geocoding-api.open-meteo.com/v1/search?name={CITY}&count=5&language=en&format=json
```

Use the returned latitude and longitude for the weather request. Encode
user input with `encodeURIComponent`.

### 6.2 Forecast request

Endpoint pattern:

``` text
https://api.open-meteo.com/v1/forecast
```

Request only the fields needed by the interface. Typical fields to
investigate in the current documentation include:

**Current:** - temperature_2m - relative_humidity_2m -
apparent_temperature - is_day - precipitation - weather_code -
cloud_cover - pressure_msl - wind_speed_10m - wind_direction_10m -
visibility - uv_index

**Hourly:** - temperature_2m - relative_humidity_2m -
precipitation_probability - precipitation - weather_code -
wind_speed_10m - uv_index

**Daily:** - weather_code - temperature_2m_max - temperature_2m_min -
sunrise - sunset - uv_index_max - precipitation_probability_max

Also request an appropriate timezone, such as `timezone=auto`, and a
suitable forecast length. Verify each variable in the provider's current
documentation; do not assume every field is available for every model or
location.

Example request structure (adapt and validate against the current API
docs):

``` text
https://api.open-meteo.com/v1/forecast?latitude=13.08&longitude=80.27&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,pressure_msl,wind_speed_10m,wind_direction_10m&hourly=temperature_2m,precipitation_probability,weather_code,uv_index&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max,precipitation_probability_max&timezone=auto&forecast_days=7
```

The example coordinates are only an example. Never hardcode them as the
user's location.

### 6.3 Air quality request

Use the Open-Meteo Air Quality API documented at:

https://open-meteo.com/en/docs/air-quality-api

Request only the AQI scale and pollutant values that the interface will
actually display. Verify the exact field names and supported forecast
range in the latest documentation.

### 6.4 API request rules

-   Use `fetch` with `async/await`.
-   Check `response.ok` before parsing the response.
-   Handle invalid JSON and missing fields safely.
-   Use a loading state.
-   Handle network errors and rate-limit responses.
-   Avoid duplicate requests.
-   Use `AbortController` when a newer search should cancel an older
    request.
-   Do not make API calls in a render loop.
-   Do not fetch every second. Refresh only when the user requests it or
    at a sensible interval.
-   Keep the API layer separate from UI components.
-   Never invent weather data when an API request fails.

------------------------------------------------------------------------

## 7. Weather code mapping

Open-Meteo uses WMO weather codes. Create one utility function that maps
the code to a short description and a suitable icon.

Use the provider's current WMO code documentation. At minimum, handle
these common groups:

  WMO code     Description
  ------------ ---------------------------------------
  0            Clear sky
  1, 2, 3      Mainly clear, partly cloudy, overcast
  45, 48       Fog
  51, 53, 55   Drizzle
  56, 57       Freezing drizzle
  61, 63, 65   Rain
  66, 67       Freezing rain
  71, 73, 75   Snowfall
  77           Snow grains
  80, 81, 82   Rain showers
  85, 86       Snow showers
  95           Thunderstorm
  96, 99       Thunderstorm with hail

For unknown or missing codes, display "Weather conditions unavailable"
and a neutral icon. Do not crash.

------------------------------------------------------------------------

## 8. Suggested project structure

Keep the project small. Do not create files that are not needed.

``` text
weather-app/
├── public/
│   └── (small static assets, if needed)
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── SearchBar.jsx
│   │   ├── CurrentWeather.jsx
│   │   ├── WeatherDetails.jsx
│   │   ├── HourlyForecast.jsx
│   │   ├── DailyForecast.jsx
│   │   ├── AirQuality.jsx
│   │   └── WeatherNotice.jsx
│   ├── services/
│   │   ├── weatherApi.js
│   │   ├── geocodingApi.js
│   │   └── airQualityApi.js
│   ├── utils/
│   │   ├── weatherCodes.js
│   │   ├── conversions.js
│   │   └── dateTime.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
└── README.md
```

If Antigravity creates a slightly different but clean Vite structure,
keep it. Do not restructure the project just to match this diagram.

------------------------------------------------------------------------

## 9. Component responsibilities

-   **Header:** App name and temperature unit switch.
-   **SearchBar:** City input, submit action, and city result selection.
-   **CurrentWeather:** Selected city, current temperature, feels-like
    temperature, description, and icon.
-   **WeatherDetails:** Humidity, wind, pressure, visibility, sunrise,
    and sunset.
-   **HourlyForecast:** Next 24 hours.
-   **DailyForecast:** Seven-day forecast.
-   **AirQuality:** AQI and pollutant information when available.
-   **WeatherNotice:** Supported weather notices and unavailable radar
    message.
-   **App:** Owns selected location, weather data, loading/error state,
    and unit preference.

Keep API fetching in service files, not inside every visual component.
Pass data to components through props.

------------------------------------------------------------------------

## 10. State and data handling

The app should manage these main pieces of state:

-   Selected city/location (name, country, latitude, longitude).
-   Current weather response.
-   Hourly forecast response.
-   Daily forecast response.
-   Air-quality response.
-   Temperature unit (`C` or `F`).
-   Loading state.
-   Error message.
-   Search results.
-   Last updated timestamp.

Use one selected location as the source of truth. When the location
changes, refresh the weather and air-quality data for those coordinates.

Store only small preferences in localStorage:

-   Temperature unit.
-   Last selected city and coordinates, if useful.

Do not store API responses permanently or create a database.

------------------------------------------------------------------------

## 11. Error and empty states

The app must handle these situations gracefully:

  -----------------------------------------------------------------------
  Situation                           Expected behaviour
  ----------------------------------- -----------------------------------
  First load                          Show a clear loading indicator

  No location permission              Show city search and a helpful
                                      message

  GPS unavailable                     Explain and allow manual search

  Empty search                        Ask the user to enter a city

  No matching city                    Show "No cities found"

  Network failure                     Show retry guidance

  API rate limit                      Show a temporary service message

  Missing weather field               Show "Not available"

  Air-quality request fails           Keep the main weather app working

  Unknown weather code                Show a neutral icon and fallback
                                      text

  No saved city                       Load a safe default city only if
                                      clearly labelled as a default
  -----------------------------------------------------------------------

Do not show a blank screen or raw JavaScript error to the user.

------------------------------------------------------------------------

## 12. Accessibility and responsive requirements

-   Use semantic HTML (`header`, `main`, `section`, `button`, and
    headings).
-   Give search inputs a visible label or accessible name.
-   All controls must work with a keyboard.
-   Add visible focus indicators.
-   Use readable text sizes and colour contrast.
-   Give meaningful icons accessible labels; mark decorative icons as
    hidden from screen readers.
-   Do not communicate weather status by colour alone.
-   Test at approximately 360px mobile width, tablet width, and desktop
    width.
-   Prevent content from overflowing horizontally.
-   Keep motion subtle and respect reduced-motion preferences.

------------------------------------------------------------------------

## 13. Build instructions for Antigravity

Paste the following instructions into Antigravity after adding this file
to the project context.

### Antigravity master build prompt

> Read this complete `WEATHER_APP_SPEC.md` before writing code. Build
> the application according to it.
>
> Work in **free-first MVP mode**. The goal is a complete, working
> beginner-level weather app, not an enterprise application. Use React +
> Vite + JavaScript + plain CSS unless the current project already has a
> suitable working setup.
>
> **Strict cost and scope limits:** - Do not use paid APIs, paid
> services, paid packages, or services that require a credit card. - Use
> Open-Meteo endpoints for weather, geocoding, and air-quality data,
> subject to their current terms and limits. - Do not create a backend,
> database, authentication system, or user accounts. - Do not add
> complex radar maps. Radar is optional and must be omitted or clearly
> marked unavailable unless a genuinely free and permitted source is
> confirmed. - Do not install unnecessary dependencies. - Do not
> generate elaborate animations or decorative features that do not help
> the weather experience. - Keep the number of files and components
> reasonable.
>
> **Implementation order:** 1. Inspect the existing workspace. If it is
> empty, create a Vite React JavaScript project. 2. Build the responsive
> layout using plain CSS. 3. Implement city search using the geocoding
> API. 4. Implement current weather and 7-day/hourly forecast. 5.
> Implement browser geolocation after a button click. 6. Implement
> Celsius/Fahrenheit switching and persist the preference. 7. Add
> humidity, wind, pressure, sunrise, sunset, visibility, and rain
> probability. 8. Add UV and air quality only when valid API data is
> available. 9. Add honest loading, error, missing-data, and retry
> states. 10. Test the app and fix errors before finishing.
>
> **Coding rules:** - Use reusable, small React components. - Keep API
> calls in service modules. - Keep weather-code mapping, unit
> conversions, and date formatting in utility modules. - Use
> `async/await`, check HTTP responses, and handle errors. - Prevent
> stale search requests from replacing newer results. - Never hardcode
> sample weather as if it were live weather. - Never fabricate alerts,
> AQI, radar imagery, or unavailable values. - Use the selected
> location's timezone for forecast times and dates. - Add comments only
> where they clarify non-obvious logic. - Do not overengineer or create
> unnecessary abstractions.
>
> **Free usage discipline:** - Plan the implementation before editing. -
> Build in small stages and reuse the existing code. - Do not repeatedly
> regenerate the whole project. - Do not run unnecessary agents or
> parallel tasks. - Avoid installing packages unless essential. - If a
> feature threatens the time or free usage budget, finish and test the
> core weather experience first, then omit that optional feature
> cleanly.
>
> **Completion requirements:** - Run the project using the appropriate
> development command. - Fix all build errors and browser-console errors
> that can be reproduced. - Test city search, unit switching, location
> permission failure, loading, API failure, and mobile layout. - Verify
> that the main weather screen uses real API responses. - Provide a
> short README with setup and run commands, API sources, known
> limitations, and a list of completed features. - At the end, report
> what works, what was intentionally omitted, and how to run the app.
>
> Do not stop after creating a design mockup. Deliver a functioning app.

------------------------------------------------------------------------

## 14. Manual testing checklist

Test each item before calling the app complete.

### Core features

-   [ ] App starts without build errors.
-   [ ] Current weather loads from a real API response.
-   [ ] City search returns matching locations.
-   [ ] Selecting a city updates all weather sections.
-   [ ] Empty and invalid searches are handled.
-   [ ] Location permission works when allowed.
-   [ ] App remains usable when location permission is denied.
-   [ ] Celsius/Fahrenheit switch updates all temperature displays.
-   [ ] Unit preference remains after refresh.
-   [ ] Humidity and wind display correct units.
-   [ ] Wind direction is readable.
-   [ ] Pressure displays in hPa.
-   [ ] Sunrise and sunset use local time.
-   [ ] Visibility displays in km when available.
-   [ ] Hourly forecast shows upcoming hours.
-   [ ] Seven-day forecast shows the correct dates.
-   [ ] Rain probability is shown as a percentage.
-   [ ] Missing values do not crash the app.

### Advanced features

-   [ ] UV index is shown only when available.
-   [ ] AQI scale is clearly identified.
-   [ ] Air-quality failure does not break weather data.
-   [ ] Weather notices are based on actual provider data.
-   [ ] No fake official alerts are shown.
-   [ ] Radar is omitted or honestly labelled unavailable if no
    permitted source exists.

### Interface

-   [ ] Mobile layout works at 360px width.
-   [ ] Tablet and desktop layouts work.
-   [ ] No horizontal page overflow.
-   [ ] Buttons and inputs are keyboard accessible.
-   [ ] Loading and error messages are understandable.
-   [ ] Text and icons have sufficient contrast.

------------------------------------------------------------------------

## 15. Definition of done

The first version is complete when:

1.  A user can search for a city and see its real current weather.
2.  A user can optionally use their current location.
3.  Celsius and Fahrenheit both work.
4.  Hourly and 7-day forecasts display real data.
5.  The requested basic weather details appear when provided by the API.
6.  Loading, missing-data, and error states work.
7.  The interface works on mobile and desktop.
8.  The project runs locally using the README instructions.
9.  No paid service or API key is required for the basic implementation.
10. Optional radar and official alerts are not falsely represented.

**Recommended final scope:** Complete Sections 1--5, 8--14 for the core
app. Treat radar and official severe-weather alerts as future upgrades.
A smaller reliable app is better than an unfinished app with every
feature listed.
