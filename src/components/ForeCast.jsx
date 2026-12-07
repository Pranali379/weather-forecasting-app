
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

  return (
    <div className="forecast-section">

      {/* Hourly Forecast */}
      <section className="forecast-panel">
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
                <p>{index === 0 ? "Now" : formatTime(time)}</p>

                <Icon size={27} />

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

      {/* Five Day Forecast */}
      <section className="forecast-panel">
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
                    <Icon size={24} />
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
