import { NextResponse } from "next/server";
import { DB } from "@/lib/db";

export async function GET() {
  try {
    const data = DB.listAppointments();
    return NextResponse.json({ ok: true, data });
  } catch (error) {
    console.error("Error GET /api/appointments:", error);
    return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const body = await req.json();
    const appointment = DB.createAppointment(body);
    return NextResponse.json({ ok: true, data: appointment });
  } catch (error) {
    console.error("Error POST /api/appointments:", error);
    return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
  }
}

