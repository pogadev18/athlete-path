import React from 'react'
import { Dot } from 'lucide-react'
import clsx from 'clsx'
import { Need } from '@/util/campaign/campaign-utils'

type CampaignCostsProps = {
  needs: Need[]
  objective: string
}

export const CampaignCostsContent: React.FC<CampaignCostsProps> = ({ needs }) => {
  const totalAmount = needs.reduce((sum, need) => sum + need.amount, 0)
  const platformFee = totalAmount * 0.2

  return (
    <div className="mb-10">
      <div className="mb-2">
        <h3 className="mb-2">Costurile necesare pentru performanță</h3>
        <p>Pentru a atinge obiectivul propus, următoarelor costuri sunt esențiale:</p>
      </div>

      <div className="p-4 mb-10">
        {needs.map((need, index) => (
          <div key={index} className="flex items-start py-2 border-b last:border-0 border-gray-200">
            <span className="text-primaryOrange">
              <Dot />
            </span>
            <div className="flex justify-between w-full">
              <span
                className={clsx('text-gray-800 font-medium pr-2', {
                  'text-red-700': need.type === 'urgent'
                })}
              >
                {need.title} {need.type === 'urgent' && '- Prioritar'}
              </span>
              <span className="font-semibold text-gray-900">{need.amount.toLocaleString()}€</span>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-orange-50 rounded-lg p-4 flex justify-between items-center">
        <span className="font-semibold">Total costuri pentru sportiv</span>
        <span className="font-bold text-lg">{totalAmount.toLocaleString()}€</span>
      </div>
      <div className="bg-orange-50 rounded-lg p-4 flex justify-between items-center">
        <span className="font-semibold">Taxa platformei (20%)</span>
        <span className="font-bold text-lg">{platformFee.toLocaleString()}€</span>
      </div>

      <div className="mt-4 text-sm ">
        <p>Fiecare contribuție ajută să îndeplinim obiectivul.</p>
      </div>
    </div>
  )
}
