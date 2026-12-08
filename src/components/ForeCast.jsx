
import { useState } from "react";
import { getWeatherInfo } from "./WeatherCard";

// Convert Celsius to Fahrenheit
function convertTemperature(value, unit) {
  if (unit === "fahrenheit") {
    return Math.round((value * 9) / 5 + 32);
  }

  return Math.round(value);
}

export default function Forecast({
  weather,
  unit = "celsius",
  filter = "all",
}) {
  const [activeTab, setActiveTab] = useState("hourly");

  if (!weather) return null;

  const { hourly, daily } = weather;

  const temperatureUnit = unit === "fahrenheit" ? "F" : "C";

  const currentTime = weather.current.time.slice(0, 13);

  let startIndex = hourly.time.findIndex(
    (time) => time.slice(0, 13) === currentTime
  );

  if (startIndex < 0) startIndex = 0;

  const hourlyItems = hourly.time.slice(startIndex, startIndex + 8);

  const rainyCodes = [
    51, 53, 55, 56, 57,
    61, 63, 65, 66, 67,
    80, 81, 82,
    95, 96, 99,
  ];

  const dailyItems = daily.time
    .map((date, index) => ({
      date,
      code: daily.weather_code[index],
      max: daily.temperature_2m_max[index],
      min: daily.temperature_2m_min[index],
    }))
    .filter((day) => {
      if (filter === "all") return true;
      return rainyCodes.includes(day.code);
    });

  const formatTime = (time) =>
    new Date(time).toLocaleTimeString("en-US", {
      hour: "numeric",
      hour12: true,
    });

  const formatDay = (date) =>
    new Date(date + "T12:00:00").toLocaleDateString("en-US", {
      weekday: "short",
    });

  // Keyboard navigation for forecast tabs
  function handleTabKeyDown(event) {
    const tabs = ["hourly", "daily"];
    const currentIndex = tabs.indexOf(activeTab);

    let nextIndex = currentIndex;

    if (event.key === "ArrowRight") {
      nextIndex = (currentIndex + 1) % tabs.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = tabs.length - 1;
    } else {
      return;
    }

    event.preventDefault();

    setActiveTab(tabs[nextIndex]);

    document.getElementById(`${tabs[nextIndex]}-tab`)?.focus();
  }

  return (
    <div className="forecast-section">

      {/* Accessible Forecast Tabs */}
      <div
        className="forecast-tabs"
        role="tablist"
        aria-label="Weather forecast views"
        onKeyDown={handleTabKeyDown}
      >
        <button
          id="hourly-tab"
          type="button"
          role="tab"
          aria-selected={activeTab === "hourly"}
          aria-controls="hourly-panel"
          tabIndex={activeTab === "hourly" ? 0 : -1}
          className={activeTab === "hourly" ? "active" : ""}
          onClick={() => setActiveTab("hourly")}
        >
          Hourly Forecast
        </button>

        <button
          id="daily-tab"
          type="button"
          role="tab"
          aria-selected={activeTab === "daily"}
          aria-controls="daily-panel"
          tabIndex={activeTab === "daily" ? 0 : -1}
          className={activeTab === "daily" ? "active" : ""}
          onClick={() => setActiveTab("daily")}
        >
          5-Day Forecast
        </button>
      </div>

      {/* Hourly Forecast Panel */}
      <section
        id="hourly-panel"
        className="forecast-panel"
        role="tabpanel"
        aria-labelledby="hourly-tab"
        tabIndex={0}
        hidden={activeTab !== "hourly"}
      >
        <h3>Hourly Forecast</h3>

        <div className="hourly-list">
          {hourlyItems.map((time, index) => {
            const actualIndex = startIndex + index;

            const { Icon } = getWeatherInfo(
              hourly.weather_code[actualIndex]
            );

            const temperature = convertTemperature(
              hourly.temperature_2m[actualIndex],
              unit
            );

            return (
              <div className="hour-item" key={time}>
                <p>
                  {index === 0 ? "Now" : formatTime(time)}
                </p>

                <Icon size={27} aria-hidden="true" />

                <strong>
                  {temperature}°{temperatureUnit}
                </strong>

                <small>
                  {hourly.precipitation_probability[actualIndex] ?? 0}% rain
                </small>
              </div>
            );
          })}
        </div>
      </section>

      {/* Five Day Forecast Panel */}
      <section
        id="daily-panel"
        className="forecast-panel"
        role="tabpanel"
        aria-labelledby="daily-tab"
        tabIndex={0}
        hidden={activeTab !== "daily"}
      >
        <h3>5-Day Forecast</h3>

        {dailyItems.length === 0 ? (
          <p>No rainy days in this forecast.</p>
        ) : (
          <div className="daily-list">
            {dailyItems.map((day, index) => {
              const { Icon, label } = getWeatherInfo(day.code);

              const maxTemperature = convertTemperature(day.max, unit);
              const minTemperature = convertTemperature(day.min, unit);

              return (
                <div className="daily-item" key={day.date}>
                  <strong>
                    {index === 0 ? "Today" : formatDay(day.date)}
                  </strong>

                  <div className="daily-condition">
                    <Icon size={24} aria-hidden="true" />
                    <span>{label}</span>
                  </div>

                  <div className="daily-temperatures">
                    <strong>
                      {maxTemperature}°{temperatureUnit}
                    </strong>

                    <span>
                      {minTemperature}°{temperatureUnit}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

    </div>
  );
}
