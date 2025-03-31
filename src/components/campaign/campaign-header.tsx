import { FC } from 'react'

type CampaignHeaderProps = {
  name: string
  age: string | number
  sport: string
  specialty?: string | null
}

export const CampaignHeader: FC<CampaignHeaderProps> = ({ age, name, sport, specialty }) => {
  return (
    <div>
      <h3 className="mb-2">
        {name} <span className="">| {age} ani</span>
      </h3>
      <p className="text-primaryOrange mt-1 text-sm s:text-base">
        {sport}
        {specialty && <span> • {specialty}</span>}
      </p>
    </div>
  )
}
