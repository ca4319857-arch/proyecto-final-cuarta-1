import { NextResponse } from "next/server";
import { DB } from "@/lib/db";

export async function GET() {
  try {
    const data = DB.listOwners();
    return NextResponse.json({ ok: true, data });
  } catch (error) {
    console.error("Error GET /api/owners:", error);
    return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const body = await req.json();
    const owner = DB.createOwner(body);
    return NextResponse.json({ ok: true, data: owner });
  } catch (error) {
    console.error("Error POST /api/owners:", error);
    return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
  }
}

