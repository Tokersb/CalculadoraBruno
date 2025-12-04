"use client"

import { Trash2 } from "lucide-react"

interface Device {
  id: string
  name: string
  watts: number
  quantity: number
  hoursPerDay: number
}

interface DeviceListProps {
  devices: Device[]
  onDelete: (id: string) => void
  calculateKwh: (device: Device) => number
}

export default function DeviceList({ devices, onDelete, calculateKwh }: DeviceListProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-slate-700 bg-slate-900">
            <th className="px-6 py-3 text-left font-semibold text-gray-300">Dispositivo</th>
            <th className="px-6 py-3 text-right font-semibold text-gray-300">Potencia (W)</th>
            <th className="px-6 py-3 text-right font-semibold text-gray-300">Cantidad</th>
            <th className="px-6 py-3 text-right font-semibold text-gray-300">Horas/Día</th>
            <th className="px-6 py-3 text-right font-semibold text-gray-300">kWh/Mes</th>
            <th className="px-6 py-3 text-center font-semibold text-gray-300">Acción</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-700">
          {devices.map((device) => (
            <tr key={device.id} className="hover:bg-slate-700/50 transition">
              <td className="px-6 py-4 text-white font-medium">{device.name}</td>
              <td className="px-6 py-4 text-right text-gray-300">{device.watts.toLocaleString()}</td>
              <td className="px-6 py-4 text-right text-gray-300">{device.quantity}</td>
              <td className="px-6 py-4 text-right text-gray-300">{device.hoursPerDay.toFixed(1)}</td>
              <td className="px-6 py-4 text-right font-semibold text-[#C85A5A]">{calculateKwh(device).toFixed(2)}</td>
              <td className="px-6 py-4 text-center">
                <button
                  onClick={() => onDelete(device.id)}
                  className="inline-flex items-center justify-center p-2 text-red-400 hover:bg-red-500/10 rounded transition"
                  title="Eliminar dispositivo"
                >
                  <Trash2 size={18} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
