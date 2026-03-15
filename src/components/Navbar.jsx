// ─── Navbar Component ─────────────────────────────────────────────────────────

const WeatherLogo = () => (
  <svg viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg"
    style={{ width: 44, height: 44, flexShrink: 0 }}>
    {/* Sun */}
    <circle cx="18" cy="16" r="7" fill="#FFD166" opacity="0.95" />
    {/* Sun rays */}
    {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
      <line key={i}
        x1={18 + Math.cos(angle * Math.PI / 180) * 9}
        y1={16 + Math.sin(angle * Math.PI / 180) * 9}
        x2={18 + Math.cos(angle * Math.PI / 180) * 11.5}
        y2={16 + Math.sin(angle * Math.PI / 180) * 11.5}
        stroke="#FFD166" strokeWidth="2" strokeLinecap="round" opacity="0.8"
      />
    ))}
    {/* Cloud */}
    <ellipse cx="26" cy="28" rx="12" ry="7" fill="#38e8ff" opacity="0.95" />
    <circle cx="19" cy="27" r="6" fill="#38e8ff" opacity="0.95" />
    <circle cx="27" cy="24" r="7" fill="#38e8ff" opacity="0.95" />
    <circle cx="33" cy="27" r="5" fill="#38e8ff" opacity="0.95" />
  </svg>
);

const Navbar = () => (
  <nav className="navbar">
    <div className="logo-group">
      <WeatherLogo />
      <div>
        <div className="logo-text-main">
          Weather<span>Now</span>
        </div>
        <div className="logo-sub">Live Weather Dashboard</div>
      </div>
    </div>
    <div className="nav-badge">⟡ Real-Time Data</div>
  </nav>
);

export default Navbar;
