import { AthleteCard } from '@/components/athlete-card'

import { ACTIVE_ATHLETES } from '@/util/constants'


export const AthletesGrid = () => {
  return (
    <>
      <h2 className="mt-10 leading-snug">Campanii active</h2>

      <div className="flex flex-col my-10">
        {ACTIVE_ATHLETES.map((athlete, index) => (
          <AthleteCard key={index} {...athlete} />
        ))}
      </div>
      {/* <hr /> */}
      {/* <h2 className="text-4xl mt-10 leading-snug">Campanii viitoare</h2>
      <div className="flex flex-col my-10">
        {COMING_SOON_ATHLETES.map((athlete, index) => (
          <AthleteCard
            key={index}
            {...athlete}
            className={cn('', {
              'select-none opacity-30 cursor-not-allowed pointer-events-none': !athlete.campaign.isRunning
            })}
          />
        ))}
      </div> */}
    </>
  )
}
