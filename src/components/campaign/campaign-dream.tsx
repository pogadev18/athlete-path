import { FC } from 'react'

type CampaignDreamProps = {
  dream: string
}

export const CampaignDream: FC<CampaignDreamProps> = ({ dream }) => {
  return <blockquote className="mb-4 text-sm s:text-base">"{dream}"</blockquote>
}
