import { NextResponse } from "next/server";
import { DB } from "@/lib/db";

export async function GET() {
  try {
    const data = DB.listPatients();
    return NextResponse.json({ ok: true, data });
  } catch (error) {
    console.error("Error GET /api/patients:", error);
    return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const body = await req.json();
    const patient = DB.createPatient(body);
    return NextResponse.json({ ok: true, data: patient });
  } catch (error) {
    console.error("Error POST /api/patients:", error);
    return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
  }
}

