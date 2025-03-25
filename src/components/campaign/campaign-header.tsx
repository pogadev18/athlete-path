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
      <h3 className="text-lg s:text-xl l:text-2xl mb-2">
        {name} <span className="">| {age} ani</span>
      </h3>
      <p className="text-orange-700 mt-1 text-sm s:text-base">
        {sport}
        {specialty && <span> • {specialty}</span>}
      </p>
    </div>
  )
}
