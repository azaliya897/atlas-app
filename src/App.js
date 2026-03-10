import { useState, useReducer } from "react";
import "./App.css";
import { INITIAL_VISITS, EMPTY_FORM, COUNTRIES } from "./data";
import Header from "./components/Header";
import StatsBar from "./components/StatsBar";
import MapView from "./components/MapView";
import ListView from "./components/ListView";
import AddForm from "./components/AddForm";
import DetailModal from "./components/DetailModal";

function visitsReducer(state, action) {
  switch (action.type) {
    case "ADD":    return [...state, { ...action.payload, id: Date.now() }];
    case "DELETE": return state.filter((v) => v.id !== action.id);
    case "UPDATE": return state.map((v) => v.id === action.id ? { ...v, ...action.payload } : v);
    default:       return state;
  }
}

function App() {
  const [visits, dispatch] = useReducer(visitsReducer, INITIAL_VISITS);
  const [view, setView] = useState("map");
  const [selected, setSelected] = useState(null);
  const [addForm, setAddForm] = useState(EMPTY_FORM);
  const [editId, setEditId] = useState(null);

  const getCountry = (code) => COUNTRIES.find((c) => c.code === code);

  const handleAdd = () => {
    if (!addForm.countryCode) return;
    if (editId) {
      dispatch({ type: "UPDATE", id: editId, payload: addForm });
      setEditId(null);
    } else {
      dispatch({ type: "ADD", payload: addForm });
    }
    setAddForm(EMPTY_FORM);
    setView("map");
  };

  const startEdit = (visit) => {
    setAddForm({ countryCode: visit.countryCode, year: visit.year, rating: visit.rating, note: visit.note, mood: visit.mood });
    setEditId(visit.id);
    setView("add");
  };

  const openAdd = () => { setEditId(null); setAddForm(EMPTY_FORM); setView("add"); };

  const stats = {
    total: visits.length,
    continents: new Set(visits.map((v) => getCountry(v.countryCode)?.continent)).size,
    avgRating: visits.length ? (visits.reduce((s, v) => s + v.rating, 0) / visits.length).toFixed(1) : 0,
    lastYear: visits.length ? Math.max(...visits.map((v) => v.year)) : "—",
  };

  const selectedVisit = selected ? visits.find((v) => v.id === selected) : null;
  const selectedCountry = selectedVisit ? getCountry(selectedVisit.countryCode) : null;

  return (
    <div className="app">
      <Header view={view} setView={setView} onAdd={openAdd} />
      <StatsBar stats={stats} />
      <main className="app__main">
        {view === "map"  && <MapView visits={visits} onSelect={setSelected} />}
        {view === "list" && <ListView visits={visits} getCountry={getCountry} onSelect={setSelected} />}
        {view === "add"  && <AddForm form={addForm} setForm={setAddForm} onSubmit={handleAdd} isEdit={!!editId} />}
      </main>
      {selectedVisit && selectedCountry && (
        <DetailModal
          visit={selectedVisit}
          country={selectedCountry}
          onClose={() => setSelected(null)}
          onEdit={() => { startEdit(selectedVisit); setSelected(null); }}
          onDelete={() => { dispatch({ type: "DELETE", id: selectedVisit.id }); setSelected(null); }}
        />
      )}
    </div>
  );
}

export default App;
