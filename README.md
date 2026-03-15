# 🌤️ WeatherNow — Live Weather Dashboard

A modern React weather application with real-time weather data, dynamic backgrounds, and a clean glassmorphic UI.

---

## 🚀 Setup in 3 Easy Steps

### Step 1 — Get Free API Key
1. Go to **[https://openweathermap.org/api](https://openweathermap.org/api)**
2. Sign up for a free account
3. After email verification → go to **"API Keys"** tab
4. Copy your default API key

### Step 2 — Add Your API Key
Open this file:
```
src/services/weatherApi.js
```
Find this line:
```js
export const API_KEY = "REPLACE_WITH_YOUR_OPENWEATHER_API_KEY";
```
Replace it with your key:
```js
export const API_KEY = "your_actual_key_here";
```

### Step 3 — Install & Run
Open terminal in this folder and run:
```bash
npm install
npm run dev
```
Then open **[http://localhost:5173](http://localhost:5173)** in your browser 🎉

---

## ✨ Features
- 🔍 Search any city worldwide
- 🌡️ Live temperature, humidity, wind speed, pressure, visibility
- 🌤️ Dynamic weather emoji icons
- 🎨 Background changes based on weather condition
- 🌅 Sunrise & sunset times
- ⏳ Loading spinner & error handling
- 📱 Fully responsive (mobile + tablet + desktop)

## 🛠️ Tech Stack
- React 18 + Vite
- CSS (no extra libraries needed)
- OpenWeather API

## 📁 Project Structure
```
src/
  components/
    Navbar.jsx       ← Logo + nav bar
    SearchBar.jsx    ← City search input
    WeatherCard.jsx  ← Weather data display
    Footer.jsx       ← Footer
  pages/
    Home.jsx         ← Main page logic
  services/
    weatherApi.js    ← API calls (ADD YOUR KEY HERE)
  App.jsx            ← Root component
  App.css            ← All styles
```
## 👨‍💻 Author

*Om Darade*
- GitHub: [@om-darade03](https://github.com/om-darade03)
