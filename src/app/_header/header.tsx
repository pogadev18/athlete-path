import Link from 'next/link'
import Image from 'next/image'
import { HeaderLinks } from '@/app/_header/header-links'
import { Suspense } from 'react'
import { getCurrentUser } from '@/lib/session'
import { Button } from '@/components/ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Settings2Icon } from 'lucide-react'
// import { HeaderActionsFallback } from '@/app/_header/header-actions-fallback'
import { applicationName } from '@/app-config'
import { SignOutItem } from '@/app/_header/sign-out-item'
import { getUnreadNotificationsForUserUseCase, getUserProfileUseCase } from '@/use-cases/users'
import { getProfileImageFullUrl } from '@/app/dashboard/settings/profile/profile-image'
import { Notifications } from './notifications'
import { MenuButton } from './menu-button'
import { MobileMvpNavigation } from './mobile-mvp-navigation'

export async function Header() {
  const user = await getCurrentUser()

  return (
    <header
      id="top"
      className="z-40 sticky top-0 left-0 right-0 bg-gradient-to-r from-slate-50 to-slate-200  py-4 transition-all duration-500 shadow-md"
    >
      <div className="desktop-header container py-2">
        <div className="flex w-full justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Image src="/logo_black.svg" alt="Group Finder Logo" width={40} height={40} className="rounded-full" />
            <span className="font-bold">{applicationName}</span>
          </Link>

          {/* Desktop menu - TODO: change component name */}
          <HeaderLinks isAuthenticated={!!user} />
          {/* visible below 767px */}
          <MobileMvpNavigation />
        </div>

        {/* <div className="flex items-center justify-between gap-5">
          <Suspense fallback={<HeaderActionsFallback />}>
            <HeaderActions />
          </Suspense>
        </div> */}
      </div>
    </header>
  )
}

async function ProfileAvatar({ userId }: { userId: number }) {
  const profile = await getUserProfileUseCase(userId)

  return (
    <Avatar>
      <AvatarImage src={getProfileImageFullUrl(profile)} />
      <AvatarFallback>{profile.displayName?.substring(0, 2).toUpperCase() ?? 'AA'}</AvatarFallback>
    </Avatar>
  )
}

async function HeaderActions() {
  const user = await getCurrentUser()
  const isSignedIn = !!user

  return (
    <>
      {isSignedIn ? (
        <>
          <Suspense>
            <NotificationsWrapper />
          </Suspense>

          <DropdownMenu>
            <DropdownMenuTrigger>
              <Suspense
                fallback={
                  <div className="bg-gray-800 rounded-full h-10 w-10 shrink-0 flex items-center justify-center">..</div>
                }
              >
                <ProfileAvatar userId={user.id} />
              </Suspense>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="space-y-2">
              <DropdownMenuItem asChild>
                <Link href="/dashboard/settings" className="flex gap-2 items-center cursor-pointer">
                  <Settings2Icon className="w-4 h-4" /> Settings
                </Link>
              </DropdownMenuItem>
              <SignOutItem />
            </DropdownMenuContent>
          </DropdownMenu>

          <div className="md:hidden">
            <MenuButton />
          </div>
        </>
      ) : (
        <>
          <Button asChild variant="secondary">
            <Link href="/sign-in">Sign In</Link>
          </Button>
        </>
      )}
    </>
  )
}

export async function NotificationsWrapper() {
  const user = await getCurrentUser()

  if (!user) {
    return null
  }

  const notifications = await getUnreadNotificationsForUserUseCase(user.id)

  return <Notifications notifications={notifications} />
}
