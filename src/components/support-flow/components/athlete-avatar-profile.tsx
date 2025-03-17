import type { FC } from 'react'

import Image from 'next/image'

type AthleteAvatarProfileProps = {
  name: string
  sport: string
  imageSrc: string
  imageAlt: string
}

export const AthleteAvatarProfile: FC<AthleteAvatarProfileProps> = ({ name, sport, imageSrc, imageAlt }) => {
  return (
    <div className="mt-6 flex items-center gap-3">
      <div className="w-[50px] h-[40px] bg-gray-100 rounded-sm flex items-center justify-center">
        <Image width={120} height={120} className="rounded-md" src={imageSrc} alt={imageAlt} />
      </div>
      <div>
        <p className="font-medium">{name}</p>
        <p className="text-sm">{sport}</p>
      </div>
    </div>
  )
}
