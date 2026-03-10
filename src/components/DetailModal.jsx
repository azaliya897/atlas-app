import "./DetailModal.css";

function DetailModal({ visit, country, onClose, onDelete }) {
  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal__close" onClick={onClose}>✕</button>
        <div className="modal__flag">{country.flag}</div>
        <div className="modal__name">{country.name}</div>
        <div className="modal__meta">{visit.year} · {"⭐".repeat(visit.rating)}</div>
        {visit.note && <div className="modal__note">«{visit.note}»</div>}
        <button className="modal__delete" onClick={onDelete}>🗑 Удалить поездку</button>
      </div>
    </div>
  );
}

export default DetailModal;
