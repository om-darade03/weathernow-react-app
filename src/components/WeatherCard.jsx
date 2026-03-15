// ─── WeatherCard Component ────────────────────────────────────────────────────

const conditionMap = {
  Clear:        { emoji: "☀️",  label: "Clear Sky" },
  Clouds:       { emoji: "☁️",  label: "Cloudy" },
  Rain:         { emoji: "🌧️", label: "Rainy" },
  Drizzle:      { emoji: "🌦️", label: "Drizzle" },
  Thunderstorm: { emoji: "⛈️", label: "Thunderstorm" },
  Snow:         { emoji: "❄️",  label: "Snowy" },
  Mist:         { emoji: "🌫️", label: "Misty" },
  Fog:          { emoji: "🌫️", label: "Foggy" },
  Haze:         { emoji: "🌁",  label: "Hazy" },
  Smoke:        { emoji: "💨",  label: "Smoke" },
  Dust:         { emoji: "🌪️", label: "Dusty" },
  Tornado:      { emoji: "🌪️", label: "Tornado" },
};

const getCondition = (main = "") =>
  conditionMap[main] || { emoji: "🌡️", label: main || "Weather" };

const formatDate = () =>
  new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

const formatTime = (unix) =>
  new Date(unix * 1000).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

const WeatherCard = ({ data }) => {
  const cond = getCondition(data.weather[0]?.main);
  const description =
    data.weather[0]?.description?.charAt(0).toUpperCase() +
    data.weather[0]?.description?.slice(1);

  return (
    <div className="weather-card">
      {/* Header */}
      <div className="card-header">
        <div>
          <div className="city-name">{data.name}</div>
          <div className="country-date">
            {data.sys?.country} · {formatDate()}
          </div>
        </div>
        <div className="weather-icon-wrap">
          <div className="weather-emoji">{cond.emoji}</div>
          <div className="condition-label">{cond.label}</div>
        </div>
      </div>

      {/* Temperature */}
      <div className="card-temp">
        <div className="temp-main">
          {Math.round(data.main.temp)}
          <span className="temp-unit">°C</span>
        </div>
        <div className="temp-feels">
          Feels like {Math.round(data.main.feels_like)}°C
          <br />
          {description}
        </div>
      </div>

      {/* Stats */}
      <div className="stats-grid">
        <div className="stat-item">
          <div className="stat-icon">💧</div>
          <div className="stat-value">{data.main.humidity}%</div>
          <div className="stat-label">Humidity</div>
        </div>
        <div className="stat-item">
          <div className="stat-icon">💨</div>
          <div className="stat-value">
            {Math.round((data.wind?.speed || 0) * 3.6)} km/h
          </div>
          <div className="stat-label">Wind Speed</div>
        </div>
        <div className="stat-item">
          <div className="stat-icon">🌡️</div>
          <div className="stat-value">{data.main.pressure} hPa</div>
          <div className="stat-label">Pressure</div>
        </div>
        <div className="stat-item">
          <div className="stat-icon">👁️</div>
          <div className="stat-value">
            {data.visibility
              ? (data.visibility / 1000).toFixed(1) + " km"
              : "N/A"}
          </div>
          <div className="stat-label">Visibility</div>
        </div>
        <div className="stat-item">
          <div className="stat-icon">🌅</div>
          <div className="stat-value">{formatTime(data.sys?.sunrise)}</div>
          <div className="stat-label">Sunrise</div>
        </div>
        <div className="stat-item">
          <div className="stat-icon">🌇</div>
          <div className="stat-value">{formatTime(data.sys?.sunset)}</div>
          <div className="stat-label">Sunset</div>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;
