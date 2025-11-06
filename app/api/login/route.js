// Fuerza a usar Node.js runtime (necesario para better-sqlite3)
export const runtime = "nodejs";

import { NextResponse } from "next/server";
const bcrypt = require("bcryptjs");
const { getDB } = require("../../../lib/db");
const { signToken, setAuthCookie } = require("../../../lib/auth");

export async function POST(req) {
  try {
    const { email, password } = await req.json();

    // Validación de campos
    if (!email || !password) {
      return NextResponse.json(
        { ok: false, message: "Campos incompletos" },
        { status: 400 }
      );
    }

    // Conexión a la base de datos
    const db = getDB();

    // Buscar el usuario por correo
    const user = db.prepare("SELECT * FROM users WHERE email = ?").get(email);

    if (!user) {
      return NextResponse.json(
        { ok: false, message: "Credenciales incorrectas" },
        { status: 401 }
      );
    }

    // Verificar contraseña
    const ok = await bcrypt.compare(password, user.password);
    if (!ok) {
      return NextResponse.json(
        { ok: false, message: "Credenciales incorrectas" },
        { status: 401 }
      );
    }

    // Crear token JWT
    const token = signToken({
      id: user.id,
      name: user.name,
      email: user.email,
    });

    // Enviar cookie + token
    const res = NextResponse.json({ ok: true, token });
    setAuthCookie(res, token);
    return res;
  } catch (error) {
    console.error("Error en /api/login:", error);
    return NextResponse.json(
      { ok: false, message: "Error interno del servidor" },
      { status: 500 }
    );
  }
}


