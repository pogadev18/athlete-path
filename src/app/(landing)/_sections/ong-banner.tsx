import { Heart, Sparkles, Dot } from 'lucide-react'

const REASONS = [
  'Susții direct dezvoltarea sportivilor',
  'Contribui la programe educaționale',
  'Ajuți la crearea unui ecosistem sportiv durabil'
]

export const NGOBanner = () => {
  return (
    <div className="w-full mt-12 text-center">
      <h3 className="text-2xl">Organizație Non-Profit pentru dezvoltarea sportului românesc</h3>

      <div className="space-y-3">
        <p className="mt-2">
          "Athlete Path" este un ONG dedicat dezvoltării sportului românesc funcționând exclusiv prin donații și
          sprijinul comunității.
        </p>
      </div>

      <div className=" p-4 l:w-[400px] bg-orange-100 mx-auto rounded-md mt-5">
        <p className="font-bold mb-2">Impactul donației tale</p>
        <ul className="space-y-2">
          {REASONS.map((reason, i) => (
            <li key={i} className="flex l:items-center justify-center">
              <Dot className="flex-shrink-0 w-6 h-6 text-primary" />
              <span>{reason}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
