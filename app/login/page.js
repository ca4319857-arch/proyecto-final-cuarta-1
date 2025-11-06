"use client"
import { useState } from "react"

export default function LoginPage(){
  const [email,setEmail]=useState("admin@crisvet.com")
  const [password,setPassword]=useState("admin123")
  const [msg,setMsg]=useState("")

  const onSubmit = async(e)=>{
    e.preventDefault()
    setMsg("")
    const res = await fetch("/api/login",{ method:"POST", headers:{ "Content-Type": "application/json" }, body: JSON.stringify({ email, password }) })
    if(res.ok) window.location.href="/dashboard"
    else setMsg("Credenciales incorrectas o error de servidor.")
  }

  return (
    <main className="min-h-screen grid place-items-center bg-gradient-to-br from-emerald-400 via-teal-400 to-cyan-500 p-4">
      <div className="card max-w-sm w-full p-6 bg-white text-slate-900">
        <div className="w-12 h-12 grid place-items-center rounded-xl bg-teal-500 mx-auto mb-4 text-white text-2xl">🐾</div>
        <h1 className="text-center text-2xl font-bold">Iniciar Sesión</h1>
      
        <form onSubmit={onSubmit} className="space-y-3">
          <label className="label">Correo</label>
          <input className="input" value={email} onChange={e=>setEmail(e.target.value)} />
          <label className="label">Contraseña</label>
          <input type="password" className="input" value={password} onChange={e=>setPassword(e.target.value)} />
          {msg && <p className="text-red-600 text-sm">{msg}</p>}
          <button className="btn w-full mt-2">Entrar</button>
        </form>
      </div>
    </main>
  )
}