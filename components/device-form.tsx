"use client"

import type React from "react"

import { useState } from "react"
import { X } from "lucide-react"

interface DeviceFormProps {
  onAdd: (device: {
    name: string
    watts: number
    quantity: number
    hoursPerDay: number
  }) => void
  onCancel: () => void
}

export default function DeviceForm({ onAdd, onCancel }: DeviceFormProps) {
  const [name, setName] = useState("")
  const [watts, setWatts] = useState("")
  const [quantity, setQuantity] = useState("1")
  const [hoursPerDay, setHoursPerDay] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!name || !watts || !hoursPerDay) {
      alert("Por favor completa todos los campos")
      return
    }

    onAdd({
      name,
      watts: Number.parseFloat(watts),
      quantity: Number.parseInt(quantity),
      hoursPerDay: Number.parseFloat(hoursPerDay),
    })

    setName("")
    setWatts("")
    setQuantity("1")
    setHoursPerDay("")
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">Nombre del Dispositivo</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Ej: Aire Acondicionado"
          className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#8B3A3A]"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">Potencia (W)</label>
        <input
          type="number"
          value={watts}
          onChange={(e) => setWatts(e.target.value)}
          placeholder="Ej: 3000"
          className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#8B3A3A]"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">Cantidad</label>
        <input
          type="number"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          min="1"
          className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded text-white focus:outline-none focus:ring-2 focus:ring-[#8B3A3A]"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">Horas de Uso por Día</label>
        <input
          type="number"
          value={hoursPerDay}
          onChange={(e) => setHoursPerDay(e.target.value)}
          placeholder="Ej: 8"
          step="0.5"
          min="0"
          className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#8B3A3A]"
        />
      </div>

      <div className="flex gap-2 pt-4">
        <button
          type="submit"
          className="flex-1 bg-[#8B3A3A] hover:bg-[#A65555] text-white font-medium py-2 rounded transition"
        >
          Agregar
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 bg-slate-700 hover:bg-slate-600 text-white font-medium py-2 rounded transition flex items-center justify-center gap-2"
        >
          <X size={16} />
          Cancelar
        </button>
      </div>
    </form>
  )
}
