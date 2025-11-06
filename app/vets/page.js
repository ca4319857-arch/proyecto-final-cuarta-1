"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function VetsPage() {
  const [vets, setVets] = useState([]);
  const [name, setName] = useState("");
  const [specialty, setSpecialty] = useState("");
  const [shift, setShift] = useState("");
  const router = useRouter(); // para navegación programática

  async function loadVets() {
    try {
      const res = await fetch("/api/vets", { cache: "no-store" });
      if (!res.ok) throw new Error("Error al cargar veterinarios");
      const json = await res.json();
      if (json.ok) setVets(json.data);
    } catch (err) {
      console.error("Error cargando vets:", err);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const res = await fetch("/api/vets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, specialty, shift }),
      });
      if (res.ok) {
        setName("");
        setSpecialty("");
        setShift("");
        await loadVets();
      }
    } catch (err) {
      console.error("Error agregando vet:", err);
    }
  }

  useEffect(() => {
    loadVets();
  }, []);

  return (
    <main className="max-w-5xl mx-auto p-6">
      {/* Encabezado con botón de regreso */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Veterinarios</h1>
        <button
          onClick={() => router.push("/dashboard")}
          className="btn"
        >
          ← Volver al Dashboard
        </button>
      </div>

      {/* Formulario */}
      <form
        onSubmit={handleSubmit}
        className="card p-4 mb-6 grid sm:grid-cols-3 gap-4"
      >
        <div>
          <label className="label">Nombre *</label>
          <input
            className="input"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div>
          <label className="label">Especialidad</label>
          <input
            className="input"
            value={specialty}
            onChange={(e) => setSpecialty(e.target.value)}
          />
        </div>

        <div>
          <label className="label">Turno</label>
          <input
            className="input"
            value={shift}
            onChange={(e) => setShift(e.target.value)}
          />
        </div>

        <div className="sm:col-span-3">
          <button className="btn" type="submit">
            Guardar
          </button>
        </div>
      </form>

      {/* Listado */}
      <div className="card p-4">
        <h2 className="font-semibold mb-2">Listado</h2>
        <ul className="space-y-2">
          {vets.map((v) => (
            <li key={v.id} className="border-b border-white/10 pb-2">
              <strong>{v.name}</strong> — {v.specialty || "Sin especialidad"} —{" "}
              {v.shift || "Sin turno"}
            </li>
          ))}
          {vets.length === 0 && (
            <li className="text-slate-400">Sin registros todavía.</li>
          )}
        </ul>
      </div>
    </main>
  );
}
