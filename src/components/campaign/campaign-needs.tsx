import type { FC } from 'react'
import { Dot } from 'lucide-react'

type CampaignNeedProps = {
  needs: { title: string; amount: number }[]
}

export const CampaignNeeds: FC<CampaignNeedProps> = ({ needs }) => {
  // Store the original needs length
  const totalNeeds = needs.length

  // Create a new array with the first 2 needs
  const visibleNeeds = needs.slice(0, 2)

  // Calculate remaining needs
  const remainingNeeds = totalNeeds - 2

  return (
    <>
      {visibleNeeds.map((need, index) => (
        <div key={index} className="text-[18px] flex text-left">
          <span className="text-primaryOrange">
            <Dot />
          </span>
          <p className="flex justify-between w-full">
            <span>{need.title}</span>
            <span>{need.amount}€</span>
          </p>
        </div>
      ))}

      {remainingNeeds > 0 && (
        <div className="flex text-left  font-bold">
          <p className="flex justify-between w-full mt-3">
            <span>
              Plus încă {remainingNeeds} {remainingNeeds === 1 ? 'cost' : 'costuri'} pentru performanță pe pagina
              campaniei
            </span>
            <span></span>
          </p>
        </div>
      )}
    </>
  )
}
