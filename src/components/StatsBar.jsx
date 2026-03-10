import "./StatsBar.css";

function StatsBar({ stats }) {
  const items = [
    { val: stats.total,     label: "Стран посещено" },
    { val: stats.continents, label: "Континентов" },
    { val: `⭐ ${stats.avgRating}`, label: "Средний рейтинг" },
    { val: stats.lastYear,  label: "Последняя поездка" },
  ];
  return (
    <div className="statsbar">
      {items.map((item, i) => (
        <div className="statsbar__item" key={i}>
          <div className="statsbar__val">{item.val}</div>
          <div className="statsbar__label">{item.label}</div>
        </div>
      ))}
    </div>
  );
}

export default StatsBar;