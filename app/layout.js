import "../styles/globals.css"

export const metadata = { title: "CrisVet", description: "Sistema Veterinario" }

export default function RootLayout({ children }){
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}