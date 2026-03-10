import { useState } from "react";
import { COUNTRIES } from "../data";
import "./MapView.css";

function MapView({ visits, onSelect }) {
  const [search, setSearch] = useState("");
  const getVisit = (code) => visits.find((v) => v.countryCode === code);

  const filtered = COUNTRIES.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="mapview__top">
        <h2 className="mapview__title">🌍 Все страны</h2>
        <input
          className="mapview__search"
          placeholder="Найти страну..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="mapview__grid">
        {filtered.map((country) => {
          const visit = getVisit(country.code);
          return (
            <div
              key={country.code}
              className={`card ${visit ? "card--visited" : ""}`}
              onClick={() => visit && onSelect(visit.id)}
            >
              <img
                className="card__flag"
                src={country.flag}
                alt={country.name}
              />
              <div className="card__name">{country.name}</div>
              {visit ? (
                <>
                  <div className="card__stars">{"⭐".repeat(visit.rating)}</div>
                  <div className="card__badge">Был</div>
                </>
              ) : (
                <div className="card__wish">+ хочу</div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default MapView;

