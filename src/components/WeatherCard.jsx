
import { useEffect, useState } from "react";

import {
  Cloud,
  CloudRain,
  CloudSnow,
  Sun,
  CloudSun,
  CloudLightning,
  Droplets,
  Wind,
  Eye,
  Gauge,
  Thermometer,
} from "lucide-react";

// Convert Celsius to Fahrenheit
function convertTemperature(value, unit) {
  if (unit === "fahrenheit") {
    return Math.round((value * 9) / 5 + 32);
  }

  return Math.round(value);
}

// Weather condition information
export function getWeatherInfo(code) {
  if (code === 0) return { label: "Clear Sky", Icon: Sun };
  if ([1, 2].includes(code)) return { label: "Partly Cloudy", Icon: CloudSun };
  if (code === 3) return { label: "Overcast", Icon: Cloud };
  if ([45, 48].includes(code)) return { label: "Foggy", Icon: Cloud };
  if ([51, 53, 55, 56, 57].includes(code)) return { label: "Drizzle", Icon: CloudRain };
  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return { label: "Rainy", Icon: CloudRain };
  if ([71, 73, 75, 77, 85, 86].includes(code)) return { label: "Snowy", Icon: CloudSnow };
  if ([95, 96, 99].includes(code)) return { label: "Thunderstorm", Icon: CloudLightning };

  return { label: "Unknown", Icon: Cloud };
}

// Format sunrise and sunset
function formatClock(time) {
  if (!time) return "--:--";

  return new Date(time).toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
}

export default function WeatherCard({ weather, unit = "celsius" }) {
  const [cityTime, setCityTime] = useState("");

  useEffect(() => {
    if (!weather?.location) return;

    const updateClock = () => {
      setCityTime(
        new Intl.DateTimeFormat("en-IN", {
          dateStyle: "full",
          timeStyle: "short",
          timeZone: weather.location.timezone || "UTC",
        }).format(new Date())
      );
    };

    updateClock();

    const timer = setInterval(updateClock, 60000);

    return () => clearInterval(timer);
  }, [weather?.location?.timezone]);

  if (!weather) return null;

  const { current, location, daily } = weather;

  const { label, Icon } = getWeatherInfo(current.weather_code);

  const temperatureUnit = unit === "fahrenheit" ? "F" : "C";

  const temperature = convertTemperature(
    current.temperature_2m,
    unit
  );

  const feelsLike = convertTemperature(
    current.apparent_temperature,
    unit
  );

  const details = [
    {
      label: "Feels Like",
      value: `${feelsLike}°${temperatureUnit}`,
      Icon: Thermometer,
    },
    {
      label: "Humidity",
      value: `${current.relative_humidity_2m}%`,
      Icon: Droplets,
    },
    {
      label: "Wind Speed",
      value: `${current.wind_speed_10m} km/h`,
      Icon: Wind,
    },
    {
      label: "Visibility",
      value: `${(current.visibility / 1000).toFixed(1)} km`,
      Icon: Eye,
    },
    {
      label: "Pressure",
      value: `${Math.round(current.pressure_msl)} hPa`,
      Icon: Gauge,
    },
    {
      label: "Sunrise",
      value: formatClock(daily.sunrise?.[0]),
      Icon: Sun,
    },
    {
      label: "Sunset",
      value: formatClock(daily.sunset?.[0]),
      Icon: CloudSun,
    },
  ];

  return (
    <section className="weather-card">
      <div className="weather-main">
        <div>
          <p className="eyebrow">CURRENT WEATHER</p>

          <h2>{location.name}</h2>

          <p className="location-country">
            {location.admin1 ? `${location.admin1}, ` : ""}
            {location.country}
          </p>

          <p className="weather-date">{cityTime}</p>

          <div className="temperature">
            {temperature}°
            <span>{temperatureUnit}</span>
          </div>

          <p className="weather-description">{label}</p>
        </div>

        <div className="weather-icon">
          <Icon size={112} strokeWidth={1.4} />
        </div>
      </div>

      <div className="weather-details">
        {details.map(({ label, value, Icon }) => (
          <div className="detail-item" key={label}>
            <Icon size={21} />

            <div>
              <p>{label}</p>
              <strong>{value}</strong>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
