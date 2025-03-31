import type { FC } from 'react'
import { Dot } from 'lucide-react'

type CampaignNeedProps = {
  needs: { title: string; amount: number }[]
}

export const CampaignNeeds: FC<CampaignNeedProps> = ({ needs }) => {
  return needs.map((need, index) => (
    <div key={index} className="text-[18px] flex text-left">
      <span className="text-primaryOrange">
        <Dot />
      </span>
      <p className="flex justify-between w-full">
        <span>{need.title}</span>
        <span>{need.amount}€</span>
      </p>
    </div>
  ))
}
