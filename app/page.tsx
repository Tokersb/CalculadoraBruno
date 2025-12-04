"use client"

import { useState } from "react"
import { Plus } from "lucide-react"
import DeviceForm from "@/components/device-form"
import DeviceList from "@/components/device-list"
import CostSummary from "@/components/cost-summary"

interface Device {
  id: string
  name: string
  watts: number
  quantity: number
  hoursPerDay: number
}

export default function Home() {
  const [devices, setDevices] = useState<Device[]>([])
  const [tariff, setTariff] = useState(5.5)
  const [showForm, setShowForm] = useState(false)

  const addDevice = (device: Omit<Device, "id">) => {
    setDevices([...devices, { ...device, id: Date.now().toString() }])
    setShowForm(false)
  }

  const deleteDevice = (id: string) => {
    setDevices(devices.filter((d) => d.id !== id))
  }

  const calculateKwh = (device: Device): number => {
    return (device.watts * device.hoursPerDay * 30 * device.quantity) / 1000
  }

  const totalKwh = devices.reduce((sum, device) => sum + calculateKwh(device), 0)

  const weeklyCost = (totalKwh / 4) * tariff
  const monthlyCost = totalKwh * tariff
  const yearlyCost = monthlyCost * 12

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-950 to-black p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold mb-2" style={{ color: "#8B3A3A" }}>
            Cálculo de Gasto de Energía
          </h1>
          <p className="text-xl text-gray-400">Bruno Contreras Leon</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Section - Form */}
          <div className="lg:col-span-1 space-y-6">
            {/* Tariff Section */}
            <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
              <label className="block text-sm font-semibold text-gray-300 mb-3">Tarifa ($/kWh)</label>
              <input
                type="number"
                value={tariff}
                onChange={(e) => setTariff(Number.parseFloat(e.target.value) || 0)}
                step="0.1"
                min="0"
                className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#8B3A3A]"
              />
            </div>

            {/* Add Device Button */}
            {!showForm && (
              <button
                onClick={() => setShowForm(true)}
                className="w-full bg-[#8B3A3A] hover:bg-[#A65555] text-white font-semibold py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition"
              >
                <Plus size={20} />
                Agregar Dispositivo
              </button>
            )}

            {/* Form */}
            {showForm && (
              <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
                <DeviceForm onAdd={addDevice} onCancel={() => setShowForm(false)} />
              </div>
            )}
          </div>

          {/* Right Section - Results */}
          <div className="lg:col-span-2 space-y-6">
            {/* Cost Summary */}
            <CostSummary
              weeklyCost={weeklyCost}
              monthlyCost={monthlyCost}
              yearlyCost={yearlyCost}
              totalKwh={totalKwh}
              tariff={tariff}
            />

            {/* Devices List */}
            <div className="bg-slate-800 rounded-lg border border-slate-700 overflow-hidden">
              <div className="bg-slate-900 px-6 py-4 border-b border-slate-700">
                <h2 className="text-lg font-semibold text-white">Dispositivos Registrados</h2>
              </div>

              {devices.length === 0 ? (
                <div className="p-8 text-center text-gray-400">
                  <p className="text-base">No hay dispositivos registrados</p>
                  <p className="text-sm mt-2">Agrega tu primer dispositivo para comenzar</p>
                </div>
              ) : (
                <DeviceList devices={devices} onDelete={deleteDevice} calculateKwh={calculateKwh} />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
