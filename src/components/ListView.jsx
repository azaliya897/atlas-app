import "./ListView.css";

function ListView({ visits, getCountry, onSelect }) {
  if (visits.length === 0) {
    return (
      <div className="listview__empty">
        <div style={{ fontSize: 52 }}>✈️</div>
        <p>Нет поездок. Нажми «+ Добавить»!</p>
      </div>
    );
  }
  return (
    <div className="listview">
      {[...visits].sort((a, b) => b.year - a.year).map((visit) => {
        const country = getCountry(visit.countryCode);
        if (!country) return null;
        return (
          <div className="list-item" key={visit.id} onClick={() => onSelect(visit.id)}>
            <div className="list-item__flag">{country.flag}</div>
            <div className="list-item__info">
              <div className="list-item__name">{country.name}</div>
              <div className="list-item__note">{visit.note || "Без заметки"}</div>
            </div>
            <div className="list-item__right">
              <div className="list-item__year">{visit.year}</div>
              <div className="list-item__stars">{"⭐".repeat(visit.rating)}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default ListView;
