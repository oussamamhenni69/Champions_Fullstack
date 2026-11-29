import { useState } from "react";

function ChampionForm({ initial, onSubmit, submitLabel }) {
  const [form, setForm] = useState(initial || { nom: "", image: "", qualif: "", age: "", actif: true });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} className="col-md-5 mx-auto">
      <input className="form-control mb-3" name="nom" placeholder="Nom" value={form.nom} onChange={handleChange} required />
      <input className="form-control mb-3" name="image" placeholder="Image (ex: OJ.png)" value={form.image} onChange={handleChange} />
      <input className="form-control mb-3" name="qualif" placeholder="Qualification" value={form.qualif} onChange={handleChange} required />
      <input className="form-control mb-3" type="number" name="age" placeholder="Age" value={form.age} onChange={handleChange} />
      <div className="form-check mb-3">
        <input className="form-check-input" type="checkbox" name="actif" checked={form.actif} onChange={handleChange} />
        <label className="form-check-label">Encore actif</label>
      </div>
      <button className="btn btn-primary">{submitLabel}</button>
    </form>
  );
}

export default ChampionForm;