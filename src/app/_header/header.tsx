import Link from 'next/link'
import Image from 'next/image'
import { HeaderLinks } from '@/app/_header/header-links'
import { Suspense } from 'react'
import { getCurrentUser } from '@/lib/session'
import { Button } from '@/components/ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Settings2Icon } from 'lucide-react'
import { SignOutItem } from '@/app/_header/sign-out-item'
import { getUnreadNotificationsForUserUseCase, getUserProfileUseCase } from '@/use-cases/users'
import { getProfileImageFullUrl } from '@/app/dashboard/settings/profile/profile-image'
import { Notifications } from './notifications'
import { MenuButton } from './menu-button'
import { MobileMvpNavigation } from './mobile-mvp-navigation'
import { HeaderActionsFallback } from './header-actions-fallback'

export async function Header() {
  const user = await getCurrentUser()

  return (
    <header id="top" className="z-40 sticky top-0 left-0 right-0 bg-white  py-4 transition-all duration-500 shadow-md">
      <div className="desktop-header container py-2">
        <div className="flex w-full gap-5 items-center relative">
          <div>
            {/* Desktop menu - TODO: change component name */}
            <HeaderLinks isAuthenticated={!!user} />
            {/* visible below 767px */}
            <MobileMvpNavigation />
          </div>
          <Link href="/" className="flex flex-1 items-center gap-2">
            <Image src="/logo_black.svg" alt="Athlete Path Logo" width={160} height={40} />
          </Link>
          <div className="flex items-center justify-between gap-5">
            <Suspense fallback={<HeaderActionsFallback />}>
              <HeaderActions />
            </Suspense>
          </div>
        </div>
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
  return null

  // return (
  //   <>
  //     {isSignedIn ? (
  //       <>
  //         <Suspense>
  //           <NotificationsWrapper />
  //         </Suspense>

  //         <DropdownMenu>
  //           <DropdownMenuTrigger>
  //             <Suspense
  //               fallback={
  //                 <div className="bg-gray-800 rounded-full h-10 w-10 shrink-0 flex items-center justify-center">..</div>
  //               }
  //             >
  //               <ProfileAvatar userId={user.id} />
  //             </Suspense>
  //           </DropdownMenuTrigger>
  //           <DropdownMenuContent className="space-y-2">
  //             <DropdownMenuItem asChild>
  //               <Link href="/dashboard/settings" className="flex gap-2 items-center cursor-pointer">
  //                 <Settings2Icon className="w-4 h-4" /> Setări
  //               </Link>
  //             </DropdownMenuItem>
  //             <SignOutItem />
  //           </DropdownMenuContent>
  //         </DropdownMenu>

  //         <div className="md:hidden">
  //           <MenuButton />
  //         </div>
  //       </>
  //     ) : (
  //       <>
  //         <Button asChild variant="secondary">
  //           <Link href="/sign-in">Conectează-te</Link>
  //         </Button>
  //       </>
  //     )}
  //   </>
  // )
}

export async function NotificationsWrapper() {
  const user = await getCurrentUser()

  if (!user) {
    return null
  }

  const notifications = await getUnreadNotificationsForUserUseCase(user.id)

  return <Notifications notifications={notifications} />
}
