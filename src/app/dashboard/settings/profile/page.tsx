import { ProfileImage } from '@/app/dashboard/settings/profile/profile-image'
import { ProfileName } from '@/app/dashboard/settings/profile/profile-name'
import { EditBioForm } from './edit-bio-form'
import { assertAuthenticated } from '@/lib/session'
import { cache } from 'react'
import { getUserProfileUseCase } from '@/use-cases/users'

export const getUserProfileLoader = cache(getUserProfileUseCase)

export default async function SettingsPage() {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        <ProfileImage />
        <ProfileName />
      </div>

      {/* <ConfigurationPanel title="Profile Bio">
        <Suspense fallback={<Skeleton className="w-full h-[400px] rounded" />}>
          <BioFormWrapper />
        </Suspense>
      </ConfigurationPanel> */}
    </div>
  )
}

export async function BioFormWrapper() {
  const user = await assertAuthenticated()
  console.log('user', user)
  const profile = await getUserProfileLoader(user.id)
  console.log('profile', profile)
  return <EditBioForm bio={profile.bio} />
}
