import { getProfilesByStatus } from '@/data-access/admin'
import Link from 'next/link'
import { env } from '@/env'
import { format } from 'date-fns'
import { ro } from 'date-fns/locale'
import { AdminBreadcrumb } from '@/components/admin-breadcrumb'

interface ProfilesListProps {
  status: string
}

export default async function ProfilesList({ status }: ProfilesListProps) {
  const profiles = await getProfilesByStatus(status)

  const getStatusBadge = (profileStatus: string | null) => {
    switch (profileStatus) {
      case 'pending_approval':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
            În așteptare
          </span>
        )
      case 'approved':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
            Aprobat
          </span>
        )
      case 'rejected':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
            Respins
          </span>
        )
      case 'incomplete':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
            Incomplet
          </span>
        )
      default:
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
            Necunoscut
          </span>
        )
    }
  }

  return (
    <div className="s:px-4 2s:px-6 l:px-8">
      <AdminBreadcrumb currentPath={status === 'all' ? 'profiles/all' : 'profiles'} />
      
      {/* Header Section */}
      <div>
        <div className="s:flex-auto">
          <h1 className="">{status === 'all' ? 'Toate profilurile' : 'Profiluri în așteptare'}</h1>
          <h3 className="mt-3">
            {status === 'all'
              ? 'O listă cu toți sportivii înregistrați pe platformă.'
              : 'Profiluri care așteaptă aprobarea pentru a fi publicate.'}
          </h3>
        </div>
        <div className="mt-4">
          <Link
            href={`/dashboard/${env.ADMIN_SECRET_PATH}/profiles${status === 'all' ? '' : '/all'}`}
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors duration-200"
          >
            {status === 'all' ? 'Doar în așteptare' : 'Toate profilurile'}
          </Link>
        </div>
      </div>

      {/* Profiles Grid */}
      <div className="mt-8">
        {profiles.length === 0 ? (
          <div className="text-center py-12">
            <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
            <h3 className="mt-2 text-gray-900">Nu există profiluri</h3>
            <p className="mt-1">
              {status === 'all'
                ? 'Nu au fost găsite profiluri de sportivi.'
                : 'Nu există profiluri în așteptarea aprobării.'}
            </p>
          </div>
        ) : (
          <div className="grid gap-4 s:gap-6 s:grid-cols-1 2s:grid-cols-2 l:grid-cols-3 xl:grid-cols-4">
            {profiles.map((profile) => (
              <div
                key={profile.id}
                className="bg-white rounded-md shadow-sm border border-primaryOrange hover:shadow-md transition-shadow duration-200"
              >
                <div className="p-4 2s:p-6">
                  {/* Profile Header */}
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <h3 className="truncate">{profile.fullName || 'Nume nespecificat'}</h3>
                      <p className="mt-1 truncate">{profile.email}</p>
                    </div>
                    <div className="flex-shrink-0 ml-2 space-y-2">
                      <div>{getStatusBadge(profile.profileStatus)}</div>
                      {profile.hasPendingChanges && (
                        <div className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                          <svg className="mr-1 -ml-0.5 h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          Modificări noi
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Profile Details */}
                  <div className="mt-4 space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <p className="font-bold">Sport:</p>
                      <p>{profile.sport || 'Nespecificat'}</p>
                    </div>

                    <div className="flex items-center justify-between text-sm">
                      <p className="font-bold">Oraș:</p>
                      <p>{profile.city || 'Nespecificat'}</p>
                    </div>

                    <div className="flex items-center justify-between text-sm">
                      <p className="font-bold">Data nașterii:</p>
                      <p>
                        {profile.dateOfBirth
                          ? format(new Date(profile.dateOfBirth), 'dd MMM yyyy', { locale: ro })
                          : 'Nespecificat'}
                      </p>
                    </div>
                  </div>

                  {/* Action Button */}
                  <div className="mt-6">
                    <Link
                      href={`/dashboard/${env.ADMIN_SECRET_PATH}/profiles/review/${profile.id}`}
                      className="w-full inline-flex justify-center items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-primaryOrange hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 transition-colors duration-200"
                    >
                      Revizuiește profilul
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
