import { COUNTRIES } from "../data";
import "./AddForm.css";

function AddForm({ form, setForm, onSubmit }) {
  const update = (field, value) => setForm((f) => ({ ...f, [field]: value }));

  return (
    <div className="addform">
      <h2 className="addform__title">✈️ Новая поездка</h2>

      <div className="addform__group">
        <label className="addform__label">Страна</label>
        <select className="addform__select" value={form.countryCode} onChange={(e) => update("countryCode", e.target.value)}>
          <option value="">— Выберите страну —</option>
          {COUNTRIES.map((c) => <option key={c.code} value={c.code}>{c.flag} {c.name}</option>)}
        </select>
      </div>

      <div className="addform__group">
        <label className="addform__label">Год поездки</label>
        <input className="addform__input" type="number" min="1900" max="2030" value={form.year} onChange={(e) => update("year", +e.target.value)} />
      </div>

      <div className="addform__group">
        <label className="addform__label">Рейтинг</label>
        <div className="addform__stars">
          {[1,2,3,4,5].map((n) => (
            <span key={n} className="addform__star" onClick={() => update("rating", n)}>
              {n <= form.rating ? "⭐" : "☆"}
            </span>
          ))}
        </div>
      </div>

      <div className="addform__group">
        <label className="addform__label">Заметка</label>
        <textarea className="addform__textarea" placeholder="Что запомнилось?" value={form.note} onChange={(e) => update("note", e.target.value)} />
      </div>

      <button className="addform__submit" onClick={onSubmit}>🌍 Добавить поездку</button>
    </div>
  );
}

export default AddForm;
