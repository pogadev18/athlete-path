import Image from 'next/image'
import { env } from '@/env'

export const Overview = () => {
  return (
    <section className="mb-16">
      <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
        <h2 className="text-center mb-10">Bateria de evaluare integrează 3 instrumente complementare</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="flex justify-center">
              <Image
                src={`${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/svg/icons/team_sports.svg`}
                alt="Team Sports Icon"
                width={80}
                height={60}
              />
            </div>
            <h3 className="mb-1">Success Factor Team Sport</h3>
          </div>
          <div className="text-center">
            <div className="flex justify-center">
              <Image
                src={`${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/svg/icons/mental_health.svg`}
                alt="Mental Health Icon"
                width={80}
                height={60}
              />
            </div>
            <h3 className="mb-1">Screening Mental Health Tool</h3>
            <p></p>
          </div>
          <div className="text-center">
            <div className="flex justify-center">
              <Image
                src={`${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/svg/icons/stress_recovery.svg`}
                alt="Mental Health Icon"
                width={80}
                height={60}
              />
            </div>
            <h3 className="mb-1">Recovery-Stress Questionnaire</h3>
            <p></p>
          </div>
        </div>
        <p className="text-center mt-8">
          Testele oferă o imagine de ansamblu completă asupra potențialului mental al unui sportiv, riscurilor de
          sănătate mentală și capacității sale de reglare și recuperare psihologică. Această evaluare este special
          recomandată în contextele de monitorizare periodică și dezvoltare individualizată pentru sportivii de înaltă
          performanță.
        </p>
      </div>
    </section>
  )
}
