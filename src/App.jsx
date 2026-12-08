
import { useEffect, useState } from "react";
import { getData, saveData } from "./utils/storage";

import {
  Search,
  CloudSun,
  MapPin,
  LoaderCircle,
  Star,
  X,
} from "lucide-react";

import WeatherCard from "./components/WeatherCard";
import Forecast from "./components/ForeCast.jsx";
import { validateCity } from "@/utils/validateCity";
import "./App.css";

function App() {
  // Restore last searched city
  const [city, setCity] = useState(
    () => getData("lastCity", "")
  );

  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Restore favourite cities
  const [favorites, setFavorites] = useState(() => {
    const saved = getData("skycast-favorites", []);
    return Array.isArray(saved) ? saved : [];
  });

  // Restore temperature preference
  const [unit, setUnit] = useState(
    () => getData("temperatureUnit", "celsius")
  );

  // Restore saved forecast filter
  const [forecastFilter, setForecastFilter] = useState(
    () => getData("forecastFilter", "all")
  );

  // Popular Indian cities
  const popularCities = [
    "Mumbai",
    "Pune",
    "Navi Mumbai",
    "Thane",
    "Nashik",
    "Nagpur",
    "Delhi",
    "Bengaluru",
    "Hyderabad",
    "Chennai",
    "Kolkata",
    "Jaipur",
  ];

  // Fetch weather information
  async function fetchWeather(cityName) {
    if (!validateCity(cityName)) {
      setError("Please enter a valid city name.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const geoResponse = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
          cityName.trim()
        )}&count=1&language=en&format=json`
      );

      if (!geoResponse.ok) {
        throw new Error("Unable to search for city.");
      }

      const geoData = await geoResponse.json();

      if (!geoData.results || geoData.results.length === 0) {
        throw new Error("City not found. Please try another city.");
      }

      const place = geoData.results[0];

      const params = new URLSearchParams({
        latitude: place.latitude,
        longitude: place.longitude,

        current:
          "temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m,pressure_msl,visibility",

        hourly:
          "temperature_2m,precipitation_probability,weather_code",

        daily:
          "weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset",

        timezone: "auto",
        forecast_days: "5",
      });

      const weatherResponse = await fetch(
        `https://api.open-meteo.com/v1/forecast?${params}`
      );

      if (!weatherResponse.ok) {
        throw new Error("Unable to fetch weather data.");
      }

      const weatherData = await weatherResponse.json();

      setWeather({
        current: weatherData.current,
        hourly: weatherData.hourly,
        daily: weatherData.daily,
        location: place,
      });

      setCity(place.name);

      // Save successfully searched city
      saveData("lastCity", place.name);

    } catch (err) {
      setError(
        err.message || "Something went wrong. Please try again."
      );
      setWeather(null);

    } finally {
      setLoading(false);
    }
  }

  // Restore last searched city on startup
  useEffect(() => {
    const savedCity = getData("lastCity", "Mumbai");

    fetchWeather(
      typeof savedCity === "string" && savedCity.trim()
        ? savedCity
        : "Mumbai"
    );
  }, []);

  // Search form
  function handleSubmit(e) {
    e.preventDefault();
    fetchWeather(city);
  }

  // Select popular or favourite city
  function handleCityClick(cityName) {
    setCity(cityName);
    fetchWeather(cityName);
  }

  // Add or remove favourite cities
  function toggleFavorite(cityName) {
    const updated = favorites.includes(cityName)
      ? favorites.filter((item) => item !== cityName)
      : [...favorites, cityName];

    setFavorites(updated);

    const saved = saveData("skycast-favorites", updated);

    if (!saved) {
      setError("Unable to save favourites in this browser.");
    }
  }

  // Change and save temperature preference
  function handleUnitChange(newUnit) {
    setUnit(newUnit);
    saveData("temperatureUnit", newUnit);
  }

  // Save selected forecast filter
  function handleFilterChange(value) {
    setForecastFilter(value);
    saveData("forecastFilter", value);
  }

  // Check favourite status
  function isFavorite(cityName) {
    return favorites.includes(cityName);
  }

  return (
    <main className="app-container">

      {/* Navigation */}
      <header className="navbar">
        <div className="brand">
          <div className="brand-icon">
            <CloudSun size={27} aria-hidden="true" />
          </div>

          <h1>
            SkyCast<span>.</span>
          </h1>
        </div>

        <p className="nav-tagline">
          Your weather, beautifully forecasted.
        </p>
      </header>

      {/* Hero Section */}
      <section
        className="hero-section"
        aria-labelledby="hero-heading"
      >
        <p className="hero-label">
          WEATHER AT A GLANCE
        </p>

        <h2 id="hero-heading">
          Discover the weather
          <br />
          wherever you are.
        </h2>

        <p className="hero-subtitle">
          Real-time conditions and forecasts, all in one place.
        </p>

        {/* Search Bar */}
        <form
          className="search-form"
          onSubmit={handleSubmit}
          aria-label="Search weather by city"
        >
          <MapPin size={20} aria-hidden="true" />

          <input
            id="city-search"
            type="text"
            placeholder="Search any city..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
            aria-label="Enter city name"
            aria-describedby={
              error ? "weather-error" : undefined
            }
          />

          <button
            type="submit"
            disabled={loading || !city.trim()}
            aria-label="Search weather"
          >
            {loading ? (
              <LoaderCircle
                className="spin"
                size={20}
                aria-hidden="true"
              />
            ) : (
              <>
                <Search size={18} aria-hidden="true" />
                Search
              </>
            )}
          </button>
        </form>
      </section>

      {/* Popular Cities */}
      <section
        className="popular-section"
        aria-labelledby="popular-heading"
      >
        <div className="popular-heading">
          <h3 id="popular-heading">
            Explore Popular Cities
          </h3>
          <p>Quickly check weather around India</p>
        </div>

        <div className="city-list">
          {popularCities.map((cityName) => (
            <button
              key={cityName}
              type="button"
              disabled={loading}
              className={`city-chip ${
                weather?.location.name.toLowerCase() ===
                cityName.toLowerCase()
                  ? "active"
                  : ""
              }`}
              onClick={() => handleCityClick(cityName)}
              aria-pressed={
                weather?.location.name.toLowerCase() ===
                cityName.toLowerCase()
              }
              aria-label={`Check weather for ${cityName}`}
            >
              {cityName}
            </button>
          ))}
        </div>
      </section>

      {/* Favourite Cities */}
      {favorites.length > 0 && (
        <section
          className="popular-section favorites-section"
          aria-labelledby="favorites-heading"
        >
          <div className="popular-heading">
            <h3 id="favorites-heading">
              <Star size={19} aria-hidden="true" />
              Your Favourite Cities
            </h3>

            <p>Your saved weather destinations</p>
          </div>

          <div className="city-list">
            {favorites.map((cityName) => (
              <div className="favorite-chip" key={cityName}>
                <button
                  type="button"
                  className="favorite-city-name"
                  disabled={loading}
                  onClick={() => handleCityClick(cityName)}
                  aria-label={`Check weather for favourite city ${cityName}`}
                >
                  {cityName}
                </button>

                <button
                  type="button"
                  className="remove-favorite"
                  disabled={loading}
                  onClick={() => toggleFavorite(cityName)}
                  aria-label={`Remove ${cityName} from favorites`}
                >
                  <X size={15} aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Error Message */}
      {error && (
        <div
          id="weather-error"
          className="error-message"
          role="alert"
          aria-live="assertive"
        >
          {error}
        </div>
      )}

      {/* Loading Message */}
      {loading && !weather && (
        <div
          className="loading-message"
          role="status"
          aria-live="polite"
        >
          <LoaderCircle
            className="spin"
            size={30}
            aria-hidden="true"
          />
          <p>Getting the latest weather...</p>
        </div>
      )}

      {/* Weather Dashboard */}
      {weather && (
        <section
          className="weather-content"
          aria-label={`Weather dashboard for ${weather.location.name}`}
        >

          {/* Temperature Unit Selector */}
          <div
            className="temperature-selector"
            role="group"
            aria-label="Temperature unit selection"
          >
            <button
              type="button"
              className={unit === "celsius" ? "active" : ""}
              onClick={() => handleUnitChange("celsius")}
              aria-label="Show temperature in Celsius"
              aria-pressed={unit === "celsius"}
            >
              °C
            </button>

            <button
              type="button"
              className={unit === "fahrenheit" ? "active" : ""}
              onClick={() => handleUnitChange("fahrenheit")}
              aria-label="Show temperature in Fahrenheit"
              aria-pressed={unit === "fahrenheit"}
            >
              °F
            </button>
          </div>

          {/* Forecast Filter */}
          <div className="forecast-filter">
            <label htmlFor="forecastFilter">
              Forecast Filter:
            </label>

            <select
              id="forecastFilter"
              value={forecastFilter}
              onChange={(e) =>
                handleFilterChange(e.target.value)
              }
              aria-label="Filter weather forecast"
            >
              <option value="all">All Days</option>
              <option value="rainy">Rainy Days Only</option>
            </select>
          </div>

          {/* Favourite Button */}
          <div className="favorite-action">
            <button
              type="button"
              className={`favorite-button ${
                isFavorite(weather.location.name) ? "saved" : ""
              }`}
              onClick={() =>
                toggleFavorite(weather.location.name)
              }
              aria-pressed={isFavorite(weather.location.name)}
              aria-label={
                isFavorite(weather.location.name)
                  ? `Remove ${weather.location.name} from favorites`
                  : `Add ${weather.location.name} to favorites`
              }
            >
              <Star
                size={18}
                aria-hidden="true"
                fill={
                  isFavorite(weather.location.name)
                    ? "currentColor"
                    : "none"
                }
              />

              {isFavorite(weather.location.name)
                ? "Remove from Favorites"
                : "Add to Favorites"}
            </button>
          </div>

          <WeatherCard
            weather={weather}
            unit={unit}
          />

          <Forecast
            weather={weather}
            unit={unit}
            filter={forecastFilter}
          />

          <p className="update-note">
            Weather data provided by Open-Meteo · Timezone:{" "}
            {weather.location.timezone || "Local"}
          </p>
        </section>
      )}

      {/* Footer */}
      <footer>
        <p>
          © 2026 SkyCast. Made with ☁️ and React.
        </p>
      </footer>

    </main>
  );
}

export default App;
