// scripts/seed.js
import bcrypt from "bcryptjs";
import { getDB } from "../lib/db.js";

(async () => {
  const db = getDB();

  const existing = db
    .prepare("SELECT id FROM users WHERE email = ?")
    .get("admin@crisvet.com");

  if (!existing) {
    const hash = await bcrypt.hash("admin123", 10);
    db.prepare(
      "INSERT INTO users(name,email,password) VALUES (?,?,?)"
    ).run("Administrador", "admin@crisvet.com", hash);

    // Datos de ejemplo
    db.prepare("INSERT INTO owners(name,phone,email) VALUES (?,?,?)")
      .run("Carlos Rojas", "8888-1111", "carlos@demo.com");
    db.prepare("INSERT INTO owners(name,phone,email) VALUES (?,?,?)")
      .run("María López", "8888-2222", "maria@demo.com");

    db.prepare("INSERT INTO vets(name,specialty,shift) VALUES (?,?,?)")
      .run("Dra. Gómez", "Medicina general", "Mañana");
    db.prepare("INSERT INTO vets(name,specialty,shift) VALUES (?,?,?)")
      .run("Dr. Salas", "Cirugía", "Tarde");

    db.prepare(
      "INSERT INTO patients(name,species,breed,age,status,ownerId) VALUES (?,?,?,?,?,?)"
    ).run("Luna", "Perro", "Labrador", 3, "Activo", 1);
    db.prepare(
      "INSERT INTO patients(name,species,breed,age,status,ownerId) VALUES (?,?,?,?,?,?)"
    ).run("Michi", "Gato", "Siames", 2, "Activo", 2);

    db.prepare(
      "INSERT INTO appointments(date,reason,status,vetId,patientId) VALUES (?,?,?,?,?)"
    ).run("2025-11-06 10:30", "Vacuna", "Pendiente", 1, 1);
    db.prepare(
      "INSERT INTO appointments(date,reason,status,vetId,patientId) VALUES (?,?,?,?,?)"
    ).run("2025-11-07 14:00", "Control", "Pendiente", 2, 2);
  }

  console.log("✅ Seed verificado (admin@crisvet.com / admin123)");
})();
