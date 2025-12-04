"use client"

interface CostSummaryProps {
  weeklyCost: number
  monthlyCost: number
  yearlyCost: number
  totalKwh: number
  tariff: number
}

export default function CostSummary({ weeklyCost, monthlyCost, yearlyCost, totalKwh, tariff }: CostSummaryProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {/* Total kWh */}
      <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
        <p className="text-gray-400 text-sm font-medium mb-2">Consumo Total Mensual</p>
        <p className="text-4xl font-bold text-[#C85A5A]">
          {totalKwh.toFixed(2)} <span className="text-lg text-gray-400">kWh</span>
        </p>
        <p className="text-xs text-gray-500 mt-2">Tarifa: ${tariff.toFixed(2)}/kWh</p>
      </div>

      {/* Weekly Cost */}
      <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
        <p className="text-gray-400 text-sm font-medium mb-2">Costo Semanal</p>
        <p className="text-4xl font-bold text-white">${weeklyCost.toFixed(2)}</p>
      </div>

      {/* Monthly Cost */}
      <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg p-6 border border-[#8B3A3A] border-opacity-50">
        <p className="text-gray-400 text-sm font-medium mb-2">Costo Mensual</p>
        <p className="text-4xl font-bold text-[#C85A5A]">${monthlyCost.toFixed(2)}</p>
      </div>

      {/* Yearly Cost */}
      <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
        <p className="text-gray-400 text-sm font-medium mb-2">Costo Anual</p>
        <p className="text-4xl font-bold text-white">${yearlyCost.toFixed(2)}</p>
      </div>
    </div>
  )
}
