import React from 'react'

export const CampaignObjective = ({ objective }: { objective: string }) => {
  return (
    <div className="mb-10">
      <p className="mb-1 border rounded-md inline-block text-sm px-2 py-1 bg-orange-100">Obiectiv</p>
      <p className="font-medium">{objective}</p>
    </div>
  )
}
