import type { Metadata } from 'next'

import { applicationName } from '@/app-config'
import { getApprovedAthletesWithBasicInfo } from '@/data-access/athletes'
import { MiniAthleteCard } from '@/components/mini-athlete-card'

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: `${applicationName} | Atleți`
  }
}

export default async function AthletesPage() {
  // Fetch approved athletes from database
  const athletes = await getApprovedAthletesWithBasicInfo()

  return (
    <div className="container py-10 m:max-w-[1000px] m-auto">
      <section className="mb-12">
        <h1 className="mb-6">Atleți</h1>
        <p className="mb-2">
          Această pagină este dedicată atleților Athlete Path. Aici poți găsi informații despre carierele lor,
          recordurile personale și realizările lor în sport.
        </p>
      </section>
      <section>
        {athletes.length === 0 ? (
          <p className="text-center text-gray-500 py-8">Nu există atleți aprobați momentan.</p>
        ) : (
          <div className="grid grid-cols-1 2s:grid-cols-2 m:grid-cols-3 gap-4">
            {athletes.map((athlete) => (
              <MiniAthleteCard
                key={athlete.id}
                id={athlete.id.toString()}
                name={athlete.fullName || 'Atlet'}
                sport={athlete.sport || 'Sport'}
                city={athlete.city || ''}
                profileImageId={athlete.profileImageId}
                profileImageExtension={athlete.profileImageExtension}
                userId={athlete.userId}
                buttonText="Vezi detalii"
              />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
