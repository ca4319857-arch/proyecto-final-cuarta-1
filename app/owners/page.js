"use client";  // 🔹 PRIMERA LÍNEA, sin nada antes

import { useState, useEffect } from "react";

export default function OwnersPage() {
  const [owners, setOwners] = useState([]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");

  // 🔹 Cargar lista de propietarios
  async function loadOwners() {
    try {
      const res = await fetch("/api/owners", { cache: "no-store" });
      if (!res.ok) throw new Error("Error al cargar propietarios");
      const json = await res.json();
      if (json.ok) setOwners(json.data);
    } catch (err) {
      console.error("Error cargando propietarios:", err);
    }
  }

  // 🔹 Crear nuevo propietario
  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const res = await fetch("/api/owners", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, email }),
      });
      if (res.ok) {
        setName("");
        setPhone("");
        setEmail("");
        await loadOwners();
      }
    } catch (err) {
      console.error("Error agregando propietario:", err);
    }
  }

  useEffect(() => {
    loadOwners();
  }, []);

  return (
    <main className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Propietarios</h1>

      {/* Formulario */}
      <form onSubmit={handleSubmit} className="card p-4 mb-6">
        <label className="label">Nombre</label>
        <input
          className="input mb-2"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <label className="label">Teléfono</label>
        <input
          className="input mb-2"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <label className="label">Correo</label>
        <input
          className="input mb-4"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button className="btn" type="submit">
          Agregar propietario
        </button>
      </form>

      {/* Lista */}
      <div className="card p-4 mb-6">
        <h2 className="text-lg font-semibold mb-2">Lista de propietarios</h2>
        <ul className="space-y-2">
          {owners.map((o) => (
            <li key={o.id} className="border-b border-white/10 pb-2">
              <strong>{o.name}</strong> — {o.phone || "Sin teléfono"} —{" "}
              {o.email || "Sin correo"}
            </li>
          ))}
          {owners.length === 0 && (
            <li className="text-slate-400">Sin registros todavía.</li>
          )}
        </ul>
      </div>

      {/* 🔹 Botón para volver al menú principal */}
      <div className="mt-6 text-center">
        <a
          href="/dashboard"
          className="btn bg-teal-600 hover:bg-teal-700 text-white"
        >
          ← Volver al menú principal
        </a>
      </div>
    </main>
  );
}

