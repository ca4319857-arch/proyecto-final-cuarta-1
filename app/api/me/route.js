import { NextResponse } from "next/server"
import { readTokenFromRequest, verifyToken } from "@/lib/auth"

export async function GET(req){
  const raw = readTokenFromRequest(req)
  const payload = raw && verifyToken(raw)
  if(!payload) return NextResponse.json({ ok:false }, { status:401 })
  return NextResponse.json({ ok:true, user: payload })
}