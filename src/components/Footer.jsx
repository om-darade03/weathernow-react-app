// ─── Footer Component ─────────────────────────────────────────────────────────

const Footer = () => (
  <footer className="footer">
    WeatherNow · Powered by OpenWeather API · {new Date().getFullYear()}
  </footer>
);

export default Footer;
