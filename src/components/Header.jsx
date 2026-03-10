import "./Header.css";

function Header({ view, setView, onAdd, visited }) {
  return (
    <header className="header">
      <div className="header__left">
        <div className="header__logo">🌍 ATLAS</div>
        <div className="header__count">{visited} стран в коллекции</div>
      </div>
      <nav className="header__nav">
        <button className={`nav-btn ${view === "map"  ? "active" : ""}`} onClick={() => setView("map")}>🗺 Карта</button>
        <button className={`nav-btn ${view === "list" ? "active" : ""}`} onClick={() => setView("list")}>📋 Список</button>
        <button className="nav-btn nav-btn--add" onClick={onAdd}>+ Добавить</button>
      </nav>
    </header>
  );
}

export default Header;
