"use client";

import { useEffect, useState } from "react";

export default function Dashboard() {
  const [k, setK] = useState({ owners: 0, patients: 0, appointments: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        // En cliente usa ruta relativa (no hardcodees localhost)
        const res = await fetch("/api/kpis", { cache: "no-store" });
        if (res.ok) {
          const { data } = await res.json();
          if (alive) setK(data);
        }
      } catch (err) {
        // opcional: log
        console.error("KPIs error:", err);
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => { alive = false; };
  }, []);

  const handleLogout = async () => {
    await fetch("/api/logout", { method: "POST" });
    location.href = "/login";
  };

  return (
    <main className="max-w-5xl mx-auto p-6">
      <header className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">CrisVet 🐕</h1>
        <button className="btn" onClick={handleLogout}>
          Cerrar sesión
        </button>
      </header>

      <section className="grid sm:grid-cols-3 gap-4 mb-6">
        <div className="card p-4">
          <div className="text-3xl font-bold">
            {loading ? "…" : k.owners}
          </div>
          <div className="text-sm text-slate-400">Propietarios</div>
        </div>
        <div className="card p-4">
          <div className="text-3xl font-bold">
            {loading ? "…" : k.patients}
          </div>
          <div className="text-sm text-slate-400">Pacientes activos</div>
        </div>
        <div className="card p-4">
          <div className="text-3xl font-bold">
            {loading ? "…" : k.appointments}
          </div>
          <div className="text-sm text-slate-400">Citas pendientes</div>
        </div>
      </section>

      <div className="card p-4 mt-4">
        <h2 className="font-semibold mb-2">Navegación rápida</h2>
        <div className="flex flex-wrap gap-3">
          <a href="/owners" className="btn">Propietarios</a>
          <a href="/patients" className="btn">Pacientes</a>
          <a href="/appointments" className="btn">Citas</a>
          <a href="/vets" className="btn">Veterinarios</a>
        </div>
      </div>

      <div className="card p-4 mt-4">
        <p className="text-sm text-slate-400">
          Desde aquí podrás navegar a módulos de Propietarios, Pacientes, Citas y Veterinarios. 
        </p>
      </div>
    </main>
  );
}
