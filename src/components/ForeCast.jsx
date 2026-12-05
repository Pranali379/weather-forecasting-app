
import { getWeatherInfo } from "./WeatherCard";

export default function Forecast({ weather }) {
  if (!weather) return null;

  const { hourly, daily } = weather;

  const currentTime = weather.current.time.slice(0, 13);
  let startIndex = hourly.time.findIndex(
    (time) => time.slice(0, 13) === currentTime
  );

  if (startIndex < 0) startIndex = 0;

  const hourlyItems = hourly.time.slice(startIndex, startIndex + 8);

  const dailyItems = daily.time.map((date, index) => ({
    date,
    code: daily.weather_code[index],
    max: daily.temperature_2m_max[index],
    min: daily.temperature_2m_min[index],
  }));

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
      <section className="forecast-panel">
        <h3>Hourly Forecast</h3>
        <div className="hourly-list">
          {hourlyItems.map((time, index) => {
            const actualIndex = startIndex + index;
            const { Icon } = getWeatherInfo(hourly.weather_code[actualIndex]);

            return (
              <div className="hour-item" key={time}>
                <p>{index === 0 ? "Now" : formatTime(time)}</p>
                <Icon size={27} />
                <strong>
                  {Math.round(hourly.temperature_2m[actualIndex])}°
                </strong>
                <small>
                  {hourly.precipitation_probability[actualIndex] ?? 0}% rain
                </small>
              </div>
            );
          })}
        </div>
      </section>

      <section className="forecast-panel">
        <h3>5-Day Forecast</h3>
        <div className="daily-list">
          {dailyItems.map((day, index) => {
            const { Icon, label } = getWeatherInfo(day.code);

            return (
              <div className="daily-item" key={day.date}>
                <strong>{index === 0 ? "Today" : formatDay(day.date)}</strong>
                <div className="daily-condition">
                  <Icon size={24} />
                  <span>{label}</span>
                </div>
                <div className="daily-temperatures">
                  <strong>{Math.round(day.max)}°</strong>
                  <span>{Math.round(day.min)}°</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
