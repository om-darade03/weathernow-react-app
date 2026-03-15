// ─── SearchBar Component ──────────────────────────────────────────────────────
import { useState } from "react";

const SearchIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="3" strokeLinecap="round">
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

const SearchBar = ({ onSearch, loading }) => {
  const [city, setCity] = useState("");

  const handleSearch = () => {
    const q = city.trim();
    if (q) onSearch(q);
  };

  return (
    <div className="search-box">
      <input
        className="search-input"
        type="text"
        placeholder="Search any city… e.g. Mumbai, London"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleSearch()}
      />
      <button
        className="search-btn"
        onClick={handleSearch}
        disabled={loading || !city.trim()}
      >
        {loading ? "…" : <><SearchIcon /> Search</>}
      </button>
    </div>
  );
};

export default SearchBar;
