"use client";

import { useEffect, useState } from "react";

export default function PatientsPage() {
  const [patients, setPatients] = useState([]);
  const [owners, setOwners] = useState([]);
  const [form, setForm] = useState({
    name: "",
    species: "",
    breed: "",
    age: "",
    ownerId: "",
  });

  async function loadOwners() {
    const r = await fetch("/api/owners", { cache: "no-store" });
    const j = await r.json();
    if (j.ok) setOwners(j.data);
  }

  async function loadPatients() {
    const r = await fetch("/api/patients", { cache: "no-store" });
    const j = await r.json();
    if (j.ok) setPatients(j.data);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const payload = {
      name: form.name,
      species: form.species,
      breed: form.breed || "",
      age: form.age ? Number(form.age) : null,
      ownerId: Number(form.ownerId),
    };
    const r = await fetch("/api/patients", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (r.ok) {
      setForm({ name: "", species: "", breed: "", age: "", ownerId: "" });
      await loadPatients();
    }
  }

  useEffect(() => { loadOwners(); loadPatients(); }, []);

  return (
    <main className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Pacientes</h1>

      <form onSubmit={handleSubmit} className="card p-4 mb-6 grid sm:grid-cols-2 gap-3">
        <div>
          <label className="label">Nombre</label>
          <input className="input" value={form.name} onChange={e=>setForm(f=>({...f, name:e.target.value}))} required />
        </div>
        <div>
          <label className="label">Especie</label>
          <input className="input" value={form.species} onChange={e=>setForm(f=>({...f, species:e.target.value}))} required />
        </div>
        <div>
          <label className="label">Raza</label>
          <input className="input" value={form.breed} onChange={e=>setForm(f=>({...f, breed:e.target.value}))} />
        </div>
        <div>
          <label className="label">Edad (años)</label>
          <input className="input" type="number" min="0" value={form.age} onChange={e=>setForm(f=>({...f, age:e.target.value}))} />
        </div>
        <div className="sm:col-span-2">
          <label className="label">Propietario</label>
          <select className="input" value={form.ownerId} onChange={e=>setForm(f=>({...f, ownerId:e.target.value}))} required>
            <option value="">Seleccione...</option>
            {owners.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}
          </select>
        </div>
        <div className="sm:col-span-2">
          <button className="btn" type="submit">Agregar paciente</button>
        </div>
      </form>

      <div className="card p-4">
        <h2 className="text-lg font-semibold mb-2">Lista de pacientes</h2>
        <ul className="space-y-2">
          {patients.map(p => (
            <li key={p.id} className="border-b border-white/10 pb-2">
              <strong>{p.name}</strong> ({p.species}{p.breed ? ` ${p.breed}` : ""}) — Dueño: {p.ownerName}
            </li>
          ))}
          {patients.length === 0 && <li className="text-slate-400">Sin registros todavía.</li>}
        </ul>
      </div>
      <div className="mt-6">
  <a href="/dashboard" className="btn bg-teal-600 hover:bg-teal-700 text-white">
    ← Volver al menú principal
  </a>
</div>

    </main>
  );
}

