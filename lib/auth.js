import jwt from "jsonwebtoken"
import { serialize, parse } from "cookie"

const SECRET = process.env.JWT_SECRET || "dev_crisvet_secret"

export function signToken(payload){
  return jwt.sign(payload, SECRET, { expiresIn: "7d" })
}
export function verifyToken(token){
  try { return jwt.verify(token, SECRET) } catch { return null }
}
export function setAuthCookie(res, token){
  const c = serialize("crisvet_auth", token, {
    httpOnly: true, sameSite: "lax", path: "/", maxAge: 60*60*24*7, secure: false
  })
  res.headers.set("Set-Cookie", c)
}
export function readTokenFromRequest(req){
  const header = req.headers.get("cookie") || ""
  const cookies = parse(header || "")
  return cookies["crisvet_auth"] || null
}