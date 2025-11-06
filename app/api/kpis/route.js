export const runtime = "nodejs";

import { NextResponse } from "next/server";
const { getDB } = require("../../../lib/db");

export async function GET() {
  try {
    const db = getDB();

    const owners = db.prepare("SELECT COUNT(*) AS count FROM owners").get().count;
    const patients = db.prepare("SELECT COUNT(*) AS count FROM patients").get().count;
    const appointments = db.prepare("SELECT COUNT(*) AS count FROM appointments").get().count;

    return NextResponse.json({
      ok: true,
      data: { owners, patients, appointments },
    });
  } catch (error) {
    console.error("Error en /api/kpis:", error);
    return NextResponse.json(
      { ok: false, message: "Error interno del servidor" },
      { status: 500 }
    );
  }
}
