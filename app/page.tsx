"use client"

import { useState } from "react"

export default function Home() {
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState("")

  const handleSubmit = async (e: any) => {
    e.preventDefault()
    setLoading(true)
    setMessage("")

    try {
      const res = await fetch("https://cataratas-voice-backend-staging.onrender.com/twilio/call-me", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name,
          phone,
          clinic_slug: "demo"
        })
      })

      if (res.ok) {
        setMessage("📞 Te estamos llamando ahora mismo...")
        setName("")
        setPhone("")
      } else {
        setMessage("❌ Ocurrió un error. Intenta nuevamente.")
      }
    } catch (error) {
      setMessage("❌ No se pudo conectar con el servidor.")
    }

    setLoading(false)
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex flex-col items-center justify-center px-6">
      <h1 className="text-4xl font-bold text-blue-900 mb-4 text-center">
        SIADVOICE
      </h1>

      <p className="text-lg text-gray-600 mb-8 text-center max-w-xl">
        Asistente de voz inteligente para clínicas y consultorios.
        Agenda citas automáticamente y reduce llamadas perdidas.
      </p>

      <form onSubmit={handleSubmit} className="bg-white shadow-lg rounded-xl p-6 w-full max-w-md space-y-4">
        <input
          type="text"
          placeholder="Tu nombre"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="w-full border rounded-lg p-3"
        />

        <input
          type="tel"
          placeholder="+593999999999"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
          className="w-full border rounded-lg p-3"
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
        >
          {loading ? "Llamando..." : "📞 Te llamamos ahora"}
        </button>

        {message && (
          <p className="text-center text-sm mt-2">{message}</p>
        )}
      </form>

      <div className="mt-10 text-center text-gray-500 text-sm">
        © 2026 SIADVOICE · Sistema Inteligente de Atención por Voz
      </div>
    </main>
  )
}
