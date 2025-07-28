import Link from 'next/link'
import { env } from '@/env'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator
} from '@/components/ui/breadcrumb'

interface AdminBreadcrumbProps {
  /** Current admin path without the secret path prefix (e.g., "profiles/review/123") */
  currentPath?: string
  /** Optional custom breadcrumb items to append */
  customBreadcrumbs?: Array<{
    label: string
    href?: string
    isCurrentPage?: boolean
  }>
}

interface BreadcrumbItem {
  label: string
  href?: string
  isCurrentPage?: boolean
}

export function AdminBreadcrumb({ currentPath = '', customBreadcrumbs = [] }: AdminBreadcrumbProps) {
  const breadcrumbs: BreadcrumbItem[] = [
    {
      label: 'Admin Dashboard',
      href: `/dashboard/${env.ADMIN_SECRET_PATH}`
    }
  ]

  // Parse the current path and build breadcrumbs
  if (currentPath) {
    const pathSegments = currentPath.split('/').filter(Boolean)
    
    // Handle different admin routes
    if (pathSegments[0] === 'profiles') {
      if (pathSegments.length === 1 || pathSegments[1] === 'all') {
        breadcrumbs.push({
          label: 'Profile',
          href: `/dashboard/${env.ADMIN_SECRET_PATH}/profiles/all`
        })
      } else if (pathSegments[1] === 'review' && pathSegments[2]) {
        breadcrumbs.push({
          label: 'Profile',
          href: `/dashboard/${env.ADMIN_SECRET_PATH}/profiles/all`
        })
        breadcrumbs.push({
          label: `Profil Sportiv #${pathSegments[2]}`,
          isCurrentPage: true
        })
      }
    } else if (pathSegments[0] === 'campaigns') {
      breadcrumbs.push({
        label: 'Campanii',
        isCurrentPage: pathSegments.length === 1
      })
    } else if (pathSegments[0] === 'supporters' && pathSegments[1]) {
      breadcrumbs.push({
        label: 'Profile',
        href: `/dashboard/${env.ADMIN_SECRET_PATH}/profiles/all`
      })
      // Custom breadcrumb for supporters will be added via customBreadcrumbs prop
    }
  }

  // Add any custom breadcrumbs
  breadcrumbs.push(...customBreadcrumbs)

  return (
    <Breadcrumb className="mb-6">
      <BreadcrumbList>
        {breadcrumbs.map((crumb, index) => (
          <div key={index} className="flex items-center">
            {index > 0 && <BreadcrumbSeparator />}
            <BreadcrumbItem>
              {crumb.isCurrentPage || !crumb.href ? (
                <BreadcrumbPage>{crumb.label}</BreadcrumbPage>
              ) : (
                <BreadcrumbLink asChild>
                  <Link href={crumb.href}>{crumb.label}</Link>
                </BreadcrumbLink>
              )}
            </BreadcrumbItem>
          </div>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  )
}