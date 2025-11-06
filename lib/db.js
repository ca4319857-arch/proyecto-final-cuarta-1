const Database = require("better-sqlite3");
const fs = require("fs");
const path = require("path");

const DB_DIR = path.join(process.cwd(), "data");
const DB_PATH = path.join(DB_DIR, "crisvet.sqlite");

function getDB() {
  if (!fs.existsSync(DB_DIR)) fs.mkdirSync(DB_DIR, { recursive: true });
  const db = new Database(DB_PATH);

  // Tablas base
  db.prepare(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    password TEXT NOT NULL,
    createdAt TEXT DEFAULT CURRENT_TIMESTAMP
  )`).run();

  db.prepare(`CREATE TABLE IF NOT EXISTS owners (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    phone TEXT,
    email TEXT,
    createdAt TEXT DEFAULT CURRENT_TIMESTAMP
  )`).run();

  db.prepare(`CREATE TABLE IF NOT EXISTS vets (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    specialty TEXT,
    shift TEXT,
    createdAt TEXT DEFAULT CURRENT_TIMESTAMP
  )`).run();

  db.prepare(`CREATE TABLE IF NOT EXISTS patients (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    species TEXT NOT NULL,
    breed TEXT,
    age INTEGER,
    status TEXT DEFAULT 'Activo',
    ownerId INTEGER NOT NULL,
    createdAt TEXT DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (ownerId) REFERENCES owners(id)
  )`).run();

  db.prepare(`CREATE TABLE IF NOT EXISTS appointments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    date TEXT NOT NULL,
    reason TEXT,
    status TEXT DEFAULT 'Pendiente',
    vetId INTEGER,
    patientId INTEGER NOT NULL,
    createdAt TEXT DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (vetId) REFERENCES vets(id),
    FOREIGN KEY (patientId) REFERENCES patients(id)
  )`).run();

  return db;
}

const db = getDB();

// ------------------------------------------------------
// Funciones CRUD
// ------------------------------------------------------

const DB = {
  // ---------- Usuarios ----------
  listUsers() {
    return db.prepare("SELECT id, name, email, createdAt FROM users ORDER BY id DESC").all();
  },

  findUserByEmail(email) {
    return db.prepare("SELECT * FROM users WHERE email = ?").get(email);
  },

  createUser({ name, email, password }) {
    db.prepare("INSERT INTO users (name, email, password) VALUES (?,?,?)").run(name, email, password);
    return db.prepare("SELECT id, name, email, createdAt FROM users ORDER BY id DESC LIMIT 1").get();
  },

  // ---------- Propietarios ----------
  listOwners() {
    return db.prepare("SELECT * FROM owners ORDER BY id DESC").all();
  },

  createOwner({ name, phone = "", email = "" }) {
    db.prepare("INSERT INTO owners (name, phone, email) VALUES (?,?,?)").run(name, phone, email);
    return db.prepare("SELECT * FROM owners ORDER BY id DESC LIMIT 1").get();
  },

  // ---------- Pacientes ----------
  listPatients() {
    return db
      .prepare(
        `SELECT p.*, o.name AS ownerName
         FROM patients p
         JOIN owners o ON o.id = p.ownerId
         ORDER BY p.id DESC`
      )
      .all();
  },

  createPatient({ name, species, breed = "", age = null, status = "Activo", ownerId }) {
    db.prepare(
      `INSERT INTO patients (name, species, breed, age, status, ownerId)
       VALUES (?,?,?,?,?,?)`
    ).run(name, species, breed, age, status, ownerId);
    return db
      .prepare(
        `SELECT p.*, o.name AS ownerName
         FROM patients p
         JOIN owners o ON o.id = p.ownerId
         ORDER BY p.id DESC LIMIT 1`
      )
      .get();
  },

  // ---------- Veterinarios ----------
  listVets() {
    return db.prepare("SELECT * FROM vets ORDER BY name ASC").all();
  },

  createVet({ name, specialty = "", shift = "" }) {
    db.prepare("INSERT INTO vets (name, specialty, shift) VALUES (?,?,?)").run(name, specialty, shift);
    return db.prepare("SELECT * FROM vets ORDER BY id DESC LIMIT 1").get();
  },

  // ---------- Citas ----------
  listAppointments() {
    return db
      .prepare(
        `SELECT a.*, p.name AS patientName, v.name AS vetName
         FROM appointments a
         JOIN patients p ON p.id = a.patientId
         LEFT JOIN vets v ON v.id = a.vetId
         ORDER BY a.id DESC`
      )
      .all();
  },

  createAppointment({ date, reason = "", status = "Pendiente", vetId = null, patientId }) {
    db.prepare(
      `INSERT INTO appointments (date, reason, status, vetId, patientId)
       VALUES (?,?,?,?,?)`
    ).run(date, reason, status, vetId, patientId);
    return db
      .prepare(
        `SELECT a.*, p.name AS patientName, v.name AS vetName
         FROM appointments a
         JOIN patients p ON p.id = a.patientId
         LEFT JOIN vets v ON v.id = a.vetId
         ORDER BY a.id DESC LIMIT 1`
      )
      .get();
  },

  // ---------- KPI ----------
  getKPIs() {
    const owners = db.prepare("SELECT COUNT(*) AS count FROM owners").get().count;
    const patients = db.prepare("SELECT COUNT(*) AS count FROM patients").get().count;
    const pendingAppointments = db.prepare("SELECT COUNT(*) AS count FROM appointments WHERE status = 'Pendiente'").get().count;
    return { owners, patients, pendingAppointments };
  },
};

module.exports = { getDB, DB };
