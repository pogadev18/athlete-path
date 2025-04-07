import React from 'react'
import { Dot } from 'lucide-react'

type CampaignCostsProps = {
  needs: { title: string; amount: number }[]
  objective: string
}

export const CampaignCostsContent: React.FC<CampaignCostsProps> = ({ needs, objective }) => {
  const totalAmount = needs.reduce((sum, need) => sum + need.amount, 0)

  return (
    <div className="mb-10">
      <div className="mb-6">
        <h3 className="mb-2">Costurile necesare pentru performanță</h3>
        <p className="mb-4 border rounded-md inline-block text-sm px-2 py-1 bg-orange-100">{objective}</p>
        <p>Pentru a atinge obiectivul propus, avem următoarelor costuri esențiale:</p>
      </div>

      <div className="p-4 mb-10">
        {needs.map((need, index) => (
          <div key={index} className="flex items-start py-2 border-b last:border-0 border-gray-200">
            <span className="text-primaryOrange">
              <Dot />
            </span>
            <div className="flex justify-between w-full">
              <span className="text-gray-800 font-medium">{need.title}</span>
              <span className="font-semibold text-gray-900">{need.amount.toLocaleString()}€</span>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-orange-50 rounded-lg p-4 flex justify-between items-center">
        <span className="font-semibold">Total costuri</span>
        <span className="font-bold text-lg">{totalAmount.toLocaleString()}€</span>
      </div>

      <div className="mt-4 text-sm ">
        <p>Fiecare contribuție ne ajută să ne apropiem de obiectivul nostru.</p>
      </div>
    </div>
  )
}
