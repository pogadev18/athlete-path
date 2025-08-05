import { getProfileWithDetails } from '@/data-access/admin'
import { notFound } from 'next/navigation'
import { format } from 'date-fns'
import { ro } from 'date-fns/locale'
import Link from 'next/link'
import { env } from '@/env'
import Image from 'next/image'
import { AdminBreadcrumb } from '@/components/admin-breadcrumb'

import ProfileApprovalActions from './profile-approval-actions'
import { getPendingChanges } from '@/data-access/pending-changes'

interface ProfileReviewProps {
  userId: number
}

export default async function ProfileReview({ userId }: ProfileReviewProps) {
  const profileData = await getProfileWithDetails(userId)

  if (!profileData) {
    notFound()
  }

  const { user, achievements, media, storyAnswers } = profileData

  // Get pending changes if any
  const pendingChanges = await getPendingChanges(userId)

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

  const isMinor = user.dateOfBirth && new Date().getFullYear() - new Date(user.dateOfBirth).getFullYear() < 18

  // Helper function to get media URL with proper extension
  const getMediaUrl = (item: any) => {
    // Use the API route which handles authentication and proper user-specific paths
    const extension = item.originalFilename?.split('.').pop()?.toLowerCase() || 'jpg'
    return `/api/media/${item.mediaId}.${extension}`
  }

  // Helper function to get thumbnail URL for videos
  const getThumbnailUrl = (item: any) => {
    if (item.type === 'video' && item.thumbnailId) {
      return `/api/thumbnail/${item.thumbnailId}.jpg`
    }
    return null
  }

  return (
    <div className="s:px-4 2s:px-6 l:px-8">
      <AdminBreadcrumb currentPath={`profiles/review/${userId}`} />

      {/* Header Section */}
      <div className="2s:flex 2s:items-start 2s:justify-between">
        <div className="min-w-0 flex-1">
          <h2 className="font-bold text-gray-900 truncate">Revizuire profil: {user.fullName}</h2>
          <div className="mt-2 flex flex-col 2s:flex-row 2s:items-center 2s:space-x-6">
            <div className="flex items-center  text-gray-500">
              <svg className="mr-1.5 h-4 w-4 flex-shrink-0 text-gray-400" viewBox="0 0 20 20" fill="currentColor">
                <path
                  fillRule="evenodd"
                  d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z"
                  clipRule="evenodd"
                />
              </svg>
              ID: {user.id}
            </div>
            <div className="mt-2 2s:mt-0 flex items-center">{getStatusBadge(user.profileStatus)}</div>
          </div>
        </div>
        <div className="mt-4 2s:mt-0 2s:ml-4 flex-shrink-0 flex gap-2">
          <Link
            href={`/dashboard/${env.ADMIN_SECRET_PATH}/supporters/${user.id}`}
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm font-medium text-white bg-primaryOrange hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 transition-colors duration-200"
          >
            Vezi Susținători
          </Link>
          <Link
            href={`/dashboard/${env.ADMIN_SECRET_PATH}/profiles`}
            className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm  font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors duration-200"
          >
            ← Înapoi la listă
          </Link>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mt-8 bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Acțiuni</h3>
          <ProfileApprovalActions
            userId={user.id}
            currentStatus={user.profileStatus}
            hasPendingChanges={user.hasPendingChanges}
          />
        </div>
      </div>

      {/* Pending Changes Section */}
      {user.hasPendingChanges && pendingChanges && (
        <div className="mt-8 bg-white rounded-lg shadow-sm border border-yellow-200">
          <div className="p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center gap-2">
              <svg className="h-5 w-5 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              Modificări în așteptare
            </h3>
            {user.lastChangeDate && (
              <p className="text-sm text-gray-500 mb-4">
                Trimise pe: {format(new Date(user.lastChangeDate), 'dd MMMM yyyy, HH:mm', { locale: ro })}
              </p>
            )}
            <div className="space-y-4">
              <div className="grid gap-4 s:grid-cols-1 2s:grid-cols-2 l:grid-cols-3">
                {/* Personal Information Changes */}
                {(pendingChanges.firstName !== user.firstName || pendingChanges.lastName !== user.lastName) && (
                  <div className="border border-gray-200 rounded-lg p-4 bg-yellow-50">
                    <h4 className="font-medium text-gray-900 mb-3 flex items-center gap-2">
                      <svg className="h-4 w-4 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      Nume
                    </h4>
                    <div className="space-y-3">
                      <div className="bg-white rounded p-2 border border-gray-200">
                        <p className="text-xs text-gray-500 mb-1">Valoare curentă:</p>
                        <p className="text-sm text-gray-900">
                          {user.firstName} {user.lastName}
                        </p>
                      </div>
                      <div className="bg-green-50 rounded p-2 border border-green-200">
                        <p className="text-xs text-gray-500 mb-1">Valoare nouă:</p>
                        <p className="text-sm text-green-700 font-medium">
                          {pendingChanges.firstName} {pendingChanges.lastName}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {pendingChanges.phone !== user.phone && (
                  <div className="border border-gray-200 rounded-lg p-4 bg-yellow-50">
                    <h4 className="font-medium text-gray-900 mb-3 flex items-center gap-2">
                      <svg className="h-4 w-4 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      Telefon
                    </h4>
                    <div className="space-y-3">
                      <div className="bg-white rounded p-2 border border-gray-200">
                        <p className="text-xs text-gray-500 mb-1">Valoare curentă:</p>
                        <p className="text-sm text-gray-900">{user.phone || 'Nespecificat'}</p>
                      </div>
                      <div className="bg-green-50 rounded p-2 border border-green-200">
                        <p className="text-xs text-gray-500 mb-1">Valoare nouă:</p>
                        <p className="text-sm text-green-700 font-medium">{pendingChanges.phone || 'Nespecificat'}</p>
                      </div>
                    </div>
                  </div>
                )}

                {pendingChanges.sport !== user.sport && (
                  <div className="border border-gray-200 rounded-lg p-4 bg-yellow-50">
                    <h4 className="font-medium text-gray-900 mb-3 flex items-center gap-2">
                      <svg className="h-4 w-4 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      Sport
                    </h4>
                    <div className="space-y-3">
                      <div className="bg-white rounded p-2 border border-gray-200">
                        <p className="text-xs text-gray-500 mb-1">Valoare curentă:</p>
                        <p className="text-sm text-gray-900">{user.sport || 'Nespecificat'}</p>
                      </div>
                      <div className="bg-green-50 rounded p-2 border border-green-200">
                        <p className="text-xs text-gray-500 mb-1">Valoare nouă:</p>
                        <p className="text-sm text-green-700 font-medium">{pendingChanges.sport || 'Nespecificat'}</p>
                      </div>
                    </div>
                  </div>
                )}

                {pendingChanges.city !== user.city && (
                  <div className="border border-gray-200 rounded-lg p-4 bg-yellow-50">
                    <h4 className="font-medium text-gray-900 mb-3 flex items-center gap-2">
                      <svg className="h-4 w-4 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      Oraș
                    </h4>
                    <div className="space-y-3">
                      <div className="bg-white rounded p-2 border border-gray-200">
                        <p className="text-xs text-gray-500 mb-1">Valoare curentă:</p>
                        <p className="text-sm text-gray-900">{user.city || 'Nespecificat'}</p>
                      </div>
                      <div className="bg-green-50 rounded p-2 border border-green-200">
                        <p className="text-xs text-gray-500 mb-1">Valoare nouă:</p>
                        <p className="text-sm text-green-700 font-medium">{pendingChanges.city || 'Nespecificat'}</p>
                      </div>
                    </div>
                  </div>
                )}

                {pendingChanges.clubAffiliation !== user.clubAffiliation && (
                  <div className="border border-gray-200 rounded-lg p-4 bg-yellow-50">
                    <h4 className="font-medium text-gray-900 mb-3 flex items-center gap-2">
                      <svg className="h-4 w-4 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      Club
                    </h4>
                    <div className="space-y-3">
                      <div className="bg-white rounded p-2 border border-gray-200">
                        <p className="text-xs text-gray-500 mb-1">Valoare curentă:</p>
                        <p className="text-sm text-gray-900">{user.clubAffiliation || 'Nespecificat'}</p>
                      </div>
                      <div className="bg-green-50 rounded p-2 border border-green-200">
                        <p className="text-xs text-gray-500 mb-1">Valoare nouă:</p>
                        <p className="text-sm text-green-700 font-medium">
                          {pendingChanges.clubAffiliation || 'Nespecificat'}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {pendingChanges.dateOfBirth && pendingChanges.dateOfBirth !== user.dateOfBirth && (
                  <div className="border border-gray-200 rounded-lg p-4 bg-yellow-50">
                    <h4 className="font-medium text-gray-900 mb-3 flex items-center gap-2">
                      <svg className="h-4 w-4 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      Data nașterii
                    </h4>
                    <div className="space-y-3">
                      <div className="bg-white rounded p-2 border border-gray-200">
                        <p className="text-xs text-gray-500 mb-1">Valoare curentă:</p>
                        <p className="text-sm text-gray-900">
                          {user.dateOfBirth
                            ? format(new Date(user.dateOfBirth), 'dd MMMM yyyy', { locale: ro })
                            : 'Nespecificat'}
                        </p>
                      </div>
                      <div className="bg-green-50 rounded p-2 border border-green-200">
                        <p className="text-xs text-gray-500 mb-1">Valoare nouă:</p>
                        <p className="text-sm text-green-700 font-medium">
                          {pendingChanges.dateOfBirth
                            ? format(new Date(pendingChanges.dateOfBirth), 'dd MMMM yyyy', { locale: ro })
                            : 'Nespecificat'}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {pendingChanges.parentFirstName !== user.parentFirstName && (
                  <div className="border border-gray-200 rounded-lg p-4 bg-yellow-50">
                    <h4 className="font-medium text-gray-900 mb-3 flex items-center gap-2">
                      <svg className="h-4 w-4 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      Prenume părinte
                    </h4>
                    <div className="space-y-3">
                      <div className="bg-white rounded p-2 border border-gray-200">
                        <p className="text-xs text-gray-500 mb-1">Valoare curentă:</p>
                        <p className="text-sm text-gray-900">{user.parentFirstName || 'Nespecificat'}</p>
                      </div>
                      <div className="bg-green-50 rounded p-2 border border-green-200">
                        <p className="text-xs text-gray-500 mb-1">Valoare nouă:</p>
                        <p className="text-sm text-green-700 font-medium">
                          {pendingChanges.parentFirstName || 'Nespecificat'}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {pendingChanges.parentLastName !== user.parentLastName && (
                  <div className="border border-gray-200 rounded-lg p-4 bg-yellow-50">
                    <h4 className="font-medium text-gray-900 mb-3 flex items-center gap-2">
                      <svg className="h-4 w-4 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      Nume de familie părinte
                    </h4>
                    <div className="space-y-3">
                      <div className="bg-white rounded p-2 border border-gray-200">
                        <p className="text-xs text-gray-500 mb-1">Valoare curentă:</p>
                        <p className="text-sm text-gray-900">{user.parentLastName || 'Nespecificat'}</p>
                      </div>
                      <div className="bg-green-50 rounded p-2 border border-green-200">
                        <p className="text-xs text-gray-500 mb-1">Valoare nouă:</p>
                        <p className="text-sm text-green-700 font-medium">
                          {pendingChanges.parentLastName || 'Nespecificat'}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {pendingChanges.parentEmail !== user.parentEmail && (
                  <div className="border border-gray-200 rounded-lg p-4 bg-yellow-50">
                    <h4 className="font-medium text-gray-900 mb-3 flex items-center gap-2">
                      <svg className="h-4 w-4 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      Email părinte
                    </h4>
                    <div className="space-y-3">
                      <div className="bg-white rounded p-2 border border-gray-200">
                        <p className="text-xs text-gray-500 mb-1">Valoare curentă:</p>
                        <p className="text-sm text-gray-900">{user.parentEmail || 'Nespecificat'}</p>
                      </div>
                      <div className="bg-green-50 rounded p-2 border border-green-200">
                        <p className="text-xs text-gray-500 mb-1">Valoare nouă:</p>
                        <p className="text-sm text-green-700 font-medium">
                          {pendingChanges.parentEmail || 'Nespecificat'}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {pendingChanges.parentPhone !== user.parentPhone && (
                  <div className="border border-gray-200 rounded-lg p-4 bg-yellow-50">
                    <h4 className="font-medium text-gray-900 mb-3 flex items-center gap-2">
                      <svg className="h-4 w-4 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      Telefon părinte
                    </h4>
                    <div className="space-y-3">
                      <div className="bg-white rounded p-2 border border-gray-200">
                        <p className="text-xs text-gray-500 mb-1">Valoare curentă:</p>
                        <p className="text-sm text-gray-900">{user.parentPhone || 'Nespecificat'}</p>
                      </div>
                      <div className="bg-green-50 rounded p-2 border border-green-200">
                        <p className="text-xs text-gray-500 mb-1">Valoare nouă:</p>
                        <p className="text-sm text-green-700 font-medium">
                          {pendingChanges.parentPhone || 'Nespecificat'}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {pendingChanges.instagramHandle !== user.instagramHandle && (
                  <div className="border border-gray-200 rounded-lg p-4 bg-yellow-50">
                    <h4 className="font-medium text-gray-900 mb-3 flex items-center gap-2">
                      <svg className="h-4 w-4 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      Instagram Handle
                    </h4>
                    <div className="space-y-3">
                      <div className="bg-white rounded p-2 border border-gray-200">
                        <p className="text-xs text-gray-500 mb-1">Valoare curentă:</p>
                        <p className="text-sm text-gray-900">
                          {user.instagramHandle ? `@${user.instagramHandle}` : 'Nespecificat'}
                        </p>
                      </div>
                      <div className="bg-green-50 rounded p-2 border border-green-200">
                        <p className="text-xs text-gray-500 mb-1">Valoare nouă:</p>
                        <p className="text-sm text-green-700 font-medium">
                          {pendingChanges.instagramHandle ? `@${pendingChanges.instagramHandle}` : 'Nespecificat'}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Grid */}
      <div className="mt-8 grid grid-cols-1 gap-6 2s:grid-cols-2 l:grid-cols-3">
        {/* Personal Information */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Informații personale</h3>
            <div className="space-y-4">
              <div className="flex flex-col 2s:flex-row 2s:justify-between">
                <span className=" font-medium text-gray-500">Nume complet</span>
                <span className=" text-gray-900 2s:text-right">{user.fullName}</span>
              </div>
              <div className="flex flex-col 2s:flex-row 2s:justify-between">
                <span className=" font-medium text-gray-500">Email</span>
                <span className=" text-gray-900 2s:text-right truncate">{user.email}</span>
              </div>
              <div className="flex flex-col 2s:flex-row 2s:justify-between">
                <span className=" font-medium text-gray-500">Telefon</span>
                <span className=" text-gray-900 2s:text-right">{user.phone || 'Nespecificat'}</span>
              </div>
              <div className="flex flex-col 2s:flex-row 2s:justify-between">
                <span className=" font-medium text-gray-500">Data nașterii</span>
                <span className=" text-gray-900 2s:text-right">
                  {user.dateOfBirth
                    ? format(new Date(user.dateOfBirth), 'dd MMMM yyyy', { locale: ro })
                    : 'Nespecificat'}
                </span>
              </div>
              <div className="flex flex-col 2s:flex-row 2s:justify-between">
                <span className=" font-medium text-gray-500">Sport</span>
                <span className=" text-gray-900 2s:text-right">{user.sport || 'Nespecificat'}</span>
              </div>
              <div className="flex flex-col 2s:flex-row 2s:justify-between">
                <span className=" font-medium text-gray-500">Oraș</span>
                <span className=" text-gray-900 2s:text-right">{user.city || 'Nespecificat'}</span>
              </div>
              <div className="flex flex-col 2s:flex-row 2s:justify-between">
                <span className=" font-medium text-gray-500">Club</span>
                <span className=" text-gray-900 2s:text-right">{user.clubAffiliation || 'Nespecificat'}</span>
              </div>
              <div className="flex flex-col 2s:flex-row 2s:justify-between">
                <span className=" font-medium text-gray-500">Instagram Handle</span>
                <span className=" text-gray-900 2s:text-right">
                  {user.instagramHandle ? `@${user.instagramHandle}` : 'Nespecificat'}
                </span>
              </div>
              <div className="flex flex-col 2s:flex-row 2s:justify-between">
                <span className=" font-medium text-gray-500">Termeni și Condtiții acceptate</span>
                <span className=" text-gray-900 2s:text-right">{user.termsAccepted ? 'Da' : 'Nu'}</span>
              </div>
              {user.termsAcceptedAt && (
                <p>Acceptat pe: {format(new Date(user.termsAcceptedAt), 'd MMMM yyyy, HH:mm', { locale: ro })}</p>
              )}

              <div className="flex flex-col 2s:flex-row 2s:justify-between">
                <span className=" font-medium text-gray-500">Acord de intrare in comunitatea WhatsApp</span>
                <span className=" text-gray-900 2s:text-right">{user.communityAccepted ? 'Da' : 'Nu'}</span>
              </div>
              {user.communityAcceptedAt && (
                <p>Acceptat pe: {format(new Date(user.communityAcceptedAt), 'd MMMM yyyy, HH:mm', { locale: ro })}</p>
              )}

              <div className="flex flex-col 2s:flex-row 2s:justify-between">
                <span className=" font-medium text-gray-500">Formular de consimțământ acceptat</span>
                <span className=" text-gray-900 2s:text-right">{user.consentAccepted ? 'Da' : 'Nu'}</span>
              </div>
              {user.consentAcceptedAt && (
                <p>Acceptat pe: {format(new Date(user.consentAcceptedAt), 'd MMMM yyyy, HH:mm', { locale: ro })}</p>
              )}
              {user.consentSignedBy && (
                <p>Semnat de: {user.consentSignedBy}</p>
              )}
            </div>
          </div>
        </div>

        {/* Parent Contact (if minor) */}
        {isMinor && (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Contact părinte/tutor</h3>
              <div className="space-y-4">
                <div className="flex flex-col 2s:flex-row 2s:justify-between">
                  <span className=" font-medium text-gray-500">Nume părinte</span>
                  <span className=" text-gray-900 2s:text-right truncate">
                    {user.parentFirstName && user.parentLastName 
                      ? `${user.parentFirstName} ${user.parentLastName}` 
                      : 'Nespecificat'}
                  </span>
                </div>
                <div className="flex flex-col 2s:flex-row 2s:justify-between">
                  <span className=" font-medium text-gray-500">Email părinte</span>
                  <span className=" text-gray-900 2s:text-right truncate">{user.parentEmail || 'Nespecificat'}</span>
                </div>
                <div className="flex flex-col 2s:flex-row 2s:justify-between">
                  <span className=" font-medium text-gray-500">Telefon părinte</span>
                  <span className=" text-gray-900 2s:text-right">{user.parentPhone || 'Nespecificat'}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Achievements */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 2s:col-span-2 l:col-span-3">
          <div className="p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Realizări sportive</h3>
            {achievements.length > 0 ? (
              <div className="grid gap-4 s:grid-cols-1 2s:grid-cols-2 l:grid-cols-3">
                {achievements.map((achievement) => (
                  <div
                    key={achievement.id}
                    className="border border-gray-200 rounded-lg p-4 hover:shadow-sm transition-shadow"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <h4 className=" font-medium text-gray-900 truncate">{achievement.competitionName}</h4>
                      <span className=" text-gray-500 font-medium">{achievement.year}</span>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className=" text-gray-500">Categorie:</span>
                        <span className=" text-gray-900">{achievement.category || 'Nespecificat'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className=" text-gray-500">Loc:</span>
                        <span className=" text-gray-900 font-medium">{achievement.place || 'Nespecificat'}</span>
                      </div>
                      {achievement.additionalInfo && (
                        <div className="pt-2 border-t border-gray-100">
                          <p className=" text-gray-500 mb-1">Detalii:</p>
                          <p className=" text-gray-900">{achievement.additionalInfo}</p>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <p className=" text-gray-500">Nu au fost adăugate realizări sportive.</p>
              </div>
            )}
          </div>
        </div>

        {/* Media Gallery */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 2s:col-span-2 l:col-span-3">
          <div className="p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Media</h3>
            {media.length > 0 ? (
              <div className="grid gap-4 s:grid-cols-2 2s:grid-cols-3 l:grid-cols-4 xl:grid-cols-5">
                {media.map((item) => (
                  <div key={item.id} className="group relative">
                    <div className="aspect-square w-full overflow-hidden rounded-lg bg-gray-100 hover:shadow-md transition-shadow">
                      {item.type === 'photo' ? (
                        <Image
                          src={getMediaUrl(item)}
                          alt="Media"
                          fill
                          className="object-cover group-hover:opacity-75 transition-opacity"
                        />
                      ) : (
                        <div className="flex items-center justify-center h-full bg-gray-50 relative">
                          <video controls className="w-full h-full" src={getMediaUrl(item)}>
                            Browser-ul tău nu suportă redarea video.
                          </video>
                          {item.thumbnailId ? (
                            <Image src={getThumbnailUrl(item)!} alt="Video thumbnail" fill className="object-cover" />
                          ) : (
                            <svg
                              className="h-10 w-10 text-gray-400"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                              />
                            </svg>
                          )}
                        </div>
                      )}
                    </div>
                    <div className="mt-2">
                      <p className=" font-medium text-gray-900 truncate">
                        {item.type === 'photo' ? 'Fotografie' : 'Video'}
                      </p>
                      <p className=" text-gray-500 truncate">{item.originalFilename}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
                <p className="mt-2  text-gray-500">Nu au fost încărcate fișiere media.</p>
              </div>
            )}
          </div>
        </div>

        {/* Story Answers */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 2s:col-span-2 l:col-span-3">
          <div className="p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Răspunsuri la întrebări</h3>
            {storyAnswers.length > 0 ? (
              <div className="grid gap-4 s:grid-cols-1 2s:grid-cols-2 l:grid-cols-3">
                {storyAnswers.map((answer) => (
                  <div
                    key={answer.id}
                    className="border border-gray-200 rounded-lg p-4 hover:shadow-sm transition-shadow"
                  >
                    <h4 className=" font-medium text-gray-900 mb-2">Întrebarea {answer.questionId}</h4>
                    <p className=" text-gray-700 mb-3">{answer.answer}</p>
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span>{answer.charCount} caractere</span>
                      <span>{format(new Date(answer.lastUpdated), 'dd MMM yyyy HH:mm', { locale: ro })}</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                  />
                </svg>
                <p className="mt-2  text-gray-500">Nu au fost completate răspunsuri la întrebări.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
