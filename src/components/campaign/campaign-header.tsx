import { FC } from 'react'
import { Star } from 'lucide-react'

type CampaignHeaderProps = {
  name: string
  age: string | number
  isBrandAmbassador?: boolean
  sport: string
  specialty?: string | null
}

export const CampaignHeader: FC<CampaignHeaderProps> = ({ age, name, sport, specialty, isBrandAmbassador }) => {
  return (
    <div>
      <h3 className="mb-2">
        {name} <span className="">| {age} ani</span>
      </h3>

      <p className="text-primaryOrange mt-1 text-sm s:text-base">
        {sport}
        {specialty && <span> • {specialty}</span>}
      </p>
      {isBrandAmbassador && (
        <p className="mt-2 text-orange-700 font-bold flex items-center justify-center gap-1">
          Ambasador Athlete Path{' '}
          <span>
            <Star className="w-5" />
          </span>
        </p>
      )}
    </div>
  )
}
