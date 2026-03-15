// ─── WeatherNow — API Service ─────────────────────────────────────────────────
// Replace the API_KEY below with your free key from https://openweathermap.org/api

export const API_KEY = "670aa384a8f6b9f1695e33cd617972e7";

const BASE_URL = "https://api.openweathermap.org/data/2.5";

export const fetchWeatherByCity = async (city) => {
  const res = await fetch(
    `${BASE_URL}/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
  );

  if (!res.ok) {
    if (res.status === 404)
      throw new Error(`City "${city}" not found. Please check the spelling.`);
    if (res.status === 401)
      throw new Error("Invalid API key. Please add a valid OpenWeather API key in src/services/weatherApi.js");
    throw new Error("Something went wrong. Please try again.");
  }

  return res.json();
};
