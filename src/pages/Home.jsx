// ─── Home Page ────────────────────────────────────────────────────────────────
import { useState } from "react";
import SearchBar from "../components/SearchBar";
import WeatherCard from "../components/WeatherCard";
import { fetchWeatherByCity } from "../services/weatherApi";

// Weather condition → background gradient mapping
const bgMap = {
  Clear:        "linear-gradient(135deg, #0f2027 0%, #203a43 40%, #2c5364 100%)",
  Clouds:       "linear-gradient(135deg, #4b6cb7 0%, #182848 100%)",
  Rain:         "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
  Drizzle:      "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
  Thunderstorm: "linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)",
  Snow:         "linear-gradient(135deg, #d0e8f0 0%, #a8cfe0 100%)",
  Mist:         "linear-gradient(135deg, #606c88 0%, #3f4c6b 100%)",
  Fog:          "linear-gradient(135deg, #606c88 0%, #3f4c6b 100%)",
  Haze:         "linear-gradient(135deg, #606c88 0%, #3f4c6b 100%)",
};
const DEFAULT_BG = "linear-gradient(135deg, #141e30 0%, #243b55 100%)";

const Home = ({ setBackground }) => {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState("");

  const handleSearch = async (city) => {
    setLoading(true);
    setError("");
    setWeather(null);
    try {
      const data = await fetchWeatherByCity(city);
      setWeather(data);
      const bg = bgMap[data.weather[0]?.main] || DEFAULT_BG;
      setBackground(bg);
    } catch (err) {
      setError(err.message);
      setBackground(DEFAULT_BG);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="main">
      {/* Hero */}
      <div className="headline">
        <h1>
          Real-time <em>Weather</em>
          <br />
          at your fingertips.
        </h1>
        <p>// Search any city worldwide for live conditions</p>
      </div>

      {/* Search */}
      <div className="search-wrap">
        <SearchBar onSearch={handleSearch} loading={loading} />
        {error && <div className="error-msg">⚠ {error}</div>}
      </div>

      {/* Loading */}
      {loading && (
        <div className="loader">
          <div className="spinner" />
          <span>Fetching weather data…</span>
        </div>
      )}

      {/* Result */}
      {!loading && weather && <WeatherCard data={weather} />}

      {/* Hint */}
      {!loading && !weather && !error && (
        <p className="hint-text">Enter a city name to get started ↑</p>
      )}
    </main>
  );
};

export default Home;
