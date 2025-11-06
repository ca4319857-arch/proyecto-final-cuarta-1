import { NextResponse } from "next/server";
import { DB } from "@/lib/db";

export async function GET() {
  try {
    const data = DB.listVets();
    return NextResponse.json({ ok: true, data });
  } catch (error) {
    console.error("Error GET /api/vets:", error);
    return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const body = await req.json();
    const vet = DB.createVet(body);
    return NextResponse.json({ ok: true, data: vet });
  } catch (error) {
    console.error("Error POST /api/vets:", error);
    return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
  }
}
