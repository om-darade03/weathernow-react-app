// ─── WeatherNow App ───────────────────────────────────────────────────────────
import { useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home   from "./pages/Home";

const DEFAULT_BG = "linear-gradient(135deg, #141e30 0%, #243b55 100%)";

export default function App() {
  const [background, setBackground] = useState(DEFAULT_BG);

  return (
    <div className="app" style={{ background, transition: "background 1.2s ease" }}>
      {/* Ambient glow orbs */}
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />

      <Navbar />
      <Home setBackground={setBackground} />
      <Footer />
    </div>
  );
}
