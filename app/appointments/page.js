"use client";

import { useEffect, useState } from "react";

export default function AppointmentsPage() {
  const [appointments, setAppointments] = useState([]);
  const [patients, setPatients] = useState([]);
  const [vets, setVets] = useState([]);
  const [form, setForm] = useState({
    date: "",
    reason: "",
    patientId: "",
    vetId: "",
  });

  async function loadAll() {
    const [a, p, v] = await Promise.all([
      fetch("/api/appointments", { cache: "no-store" }).then(r=>r.json()),
      fetch("/api/patients", { cache: "no-store" }).then(r=>r.json()),
      fetch("/api/vets", { cache: "no-store" }).then(r=>r.json()),
    ]);
    if (a.ok) setAppointments(a.data);
    if (p.ok) setPatients(p.data);
    if (v.ok) setVets(v.data);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const payload = {
      date: form.date,                 // ISO local (ej: "2025-11-05T14:00")
      reason: form.reason || "",
      status: "Pendiente",
      patientId: Number(form.patientId),
      vetId: form.vetId ? Number(form.vetId) : null,
    };
    const r = await fetch("/api/appointments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (r.ok) {
      setForm({ date: "", reason: "", patientId: "", vetId: "" });
      await loadAll();
    }
  }

  useEffect(() => { loadAll(); }, []);

  return (
    <main className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Citas</h1>

      <form onSubmit={handleSubmit} className="card p-4 mb-6 grid sm:grid-cols-2 gap-3">
        <div>
          <label className="label">Fecha y hora</label>
          <input
            className="input"
            type="datetime-local"
            value={form.date}
            onChange={e=>setForm(f=>({...f, date:e.target.value}))}
            required
          />
        </div>
        <div>
          <label className="label">Paciente</label>
          <select
            className="input"
            value={form.patientId}
            onChange={e=>setForm(f=>({...f, patientId:e.target.value}))}
            required
          >
            <option value="">Seleccione...</option>
            {patients.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select>
        </div>
        <div>
          <label className="label">Veterinario (opcional)</label>
          <select
            className="input"
            value={form.vetId}
            onChange={e=>setForm(f=>({...f, vetId:e.target.value}))}
          >
            <option value="">Sin asignar</option>
            {vets.map(v => <option key={v.id} value={v.id}>{v.name}</option>)}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className="label">Motivo</label>
          <input
            className="input"
            value={form.reason}
            onChange={e=>setForm(f=>({...f, reason:e.target.value}))}
          />
        </div>
        <div className="sm:col-span-2">
          <button className="btn" type="submit">Programar cita</button>
        </div>
      </form>

      <div className="card p-4">
        <h2 className="text-lg font-semibold mb-2">Lista de citas</h2>
        <ul className="space-y-2">
          {appointments.map(a => (
            <li key={a.id} className="border-b border-white/10 pb-2">
              <strong>{a.date}</strong> — {a.patientName} {a.vetName ? `— Vet: ${a.vetName}` : ""} — {a.status}
              {a.reason ? ` — Motivo: ${a.reason}` : ""}
            </li>
          ))}
          {appointments.length === 0 && <li className="text-slate-400">Sin registros todavía.</li>}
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
