'use client'

import { useState } from 'react'
import {
  approveProfileAction,
  rejectProfileAction,
  approvePendingChangesAction,
  rejectPendingChangesAction
} from './actions'
import { useRouter } from 'next/navigation'

interface ProfileApprovalActionsProps {
  userId: number
  currentStatus: string | null
  hasPendingChanges?: boolean | null
}

export default function ProfileApprovalActions({
  userId,
  currentStatus,
  hasPendingChanges
}: ProfileApprovalActionsProps) {
  const [isApproving, setIsApproving] = useState(false)
  const [isRejecting, setIsRejecting] = useState(false)
  const [showRejectModal, setShowRejectModal] = useState(false)
  const [rejectReason, setRejectReason] = useState('')
  const router = useRouter()

  const handleApprove = async () => {
    if (isApproving) return

    setIsApproving(true)
    try {
      await approveProfileAction({ userId })
      router.refresh()
    } catch (error) {
      console.error('Error approving profile:', error)
    } finally {
      setIsApproving(false)
    }
  }

  const handleReject = async () => {
    if (isRejecting || rejectReason.trim().length < 10) return

    setIsRejecting(true)
    try {
      await rejectProfileAction({ userId, reason: rejectReason })
      setShowRejectModal(false)
      setRejectReason('')
      router.refresh()
    } catch (error) {
      console.error('Error rejecting profile:', error)
    } finally {
      setIsRejecting(false)
    }
  }

  const handleApprovePendingChanges = async () => {
    if (isApproving) return

    setIsApproving(true)
    try {
      await approvePendingChangesAction({ userId })
      router.refresh()
    } catch (error) {
      console.error('Error approving pending changes:', error)
    } finally {
      setIsApproving(false)
    }
  }

  const handleRejectPendingChanges = async () => {
    if (isRejecting || rejectReason.trim().length < 10) return

    setIsRejecting(true)
    try {
      await rejectPendingChangesAction({ userId, reason: rejectReason })
      setShowRejectModal(false)
      setRejectReason('')
      router.refresh()
    } catch (error) {
      console.error('Error rejecting pending changes:', error)
    } finally {
      setIsRejecting(false)
    }
  }

  if (currentStatus === 'approved') {
    return (
      <div className="space-y-4">
        <div className="rounded-md bg-green-50 p-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-green-400" viewBox="0 0 20 20" fill="currentColor">
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-green-800">Acest profil a fost aprobat.</p>
            </div>
          </div>
        </div>

        {hasPendingChanges && (
          <div className="mt-4">
            <div className="rounded-md bg-yellow-50 p-4 mb-4">
              <div className="flex">
                <div className="flex-shrink-0">
                  <svg className="h-5 w-5 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium text-yellow-800">
                    Acest profil are modificări în așteptare care necesită aprobare.
                  </p>
                </div>
              </div>
            </div>
            <div className="flex space-x-3">
              <button
                type="button"
                onClick={handleApprovePendingChanges}
                disabled={isApproving}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50"
              >
                <svg className="mr-2 -ml-1 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                {isApproving ? 'Se aprobă...' : 'Aprobă modificările'}
              </button>

              <button
                type="button"
                onClick={() => setShowRejectModal(true)}
                className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md shadow-sm text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
              >
                <svg className="mr-2 -ml-1 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
                Respinge modificările
              </button>
            </div>
          </div>
        )}

        {/* Reject Modal for Pending Changes */}
        {showRejectModal && (
          <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
            <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
              <div className="mt-3 text-center">
                <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100">
                  <svg className="h-6 w-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16c-.77.833.192 2.5 1.732 2.5z"
                    />
                  </svg>
                </div>
                <h3 className="text-lg leading-6 font-medium text-gray-900 mt-2">Respingere modificări</h3>
                <div className="mt-4 px-7 py-3">
                  <p className="text-sm text-gray-500 mb-4">
                    Specifică motivul pentru care respingi aceste modificări. Sportivul va primi un email cu explicația.
                  </p>
                  <textarea
                    value={rejectReason}
                    onChange={(e) => setRejectReason(e.target.value)}
                    rows={4}
                    className="block w-full rounded-md border-gray-300 shadow-sm focus:border-red-500 focus:ring-red-500 s:text-sm min-h-80 m:min-h-32 resize-none"
                    placeholder="Motivul respingerii..."
                  />
                  <p className="mt-2 text-xs text-gray-500">Minimum 10 caractere ({rejectReason.length}/10)</p>
                </div>
                <div className="flex space-x-3 px-4 py-3">
                  <button
                    onClick={() => {
                      setShowRejectModal(false)
                      setRejectReason('')
                    }}
                    className="flex-1 px-4 py-2 bg-gray-200 text-gray-800 text-sm font-medium rounded-md hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-300"
                  >
                    Anulează
                  </button>
                  <button
                    onClick={handleRejectPendingChanges}
                    disabled={isRejecting || rejectReason.trim().length < 10}
                    className="flex-1 px-4 py-2 bg-red-600 text-white text-sm font-medium rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 disabled:opacity-50"
                  >
                    {isRejecting ? 'Se respinge...' : 'Respinge'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    )
  }

  if (currentStatus === 'rejected') {
    return (
      <div className="rounded-md bg-red-50 p-4">
        <div className="flex">
          <div className="flex-shrink-0">
            <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          <div className="ml-3">
            <p className="text-sm font-medium text-red-800">Acest profil a fost respins.</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex space-x-3">
        <button
          type="button"
          onClick={handleApprove}
          disabled={isApproving}
          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50"
        >
          {isApproving ? 'Se aprobă...' : 'Aprobă profilul'}
        </button>

        <button
          type="button"
          onClick={() => setShowRejectModal(true)}
          className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md shadow-sm text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
        >
          Respinge profilul
        </button>
      </div>

      {/* Reject Modal */}
      {showRejectModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <div className="mt-3 text-center">
              <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100">
                <svg className="h-6 w-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16c-.77.833.192 2.5 1.732 2.5z"
                  />
                </svg>
              </div>
              <h3 className="text-lg leading-6 font-medium text-gray-900 mt-2">
                {hasPendingChanges && currentStatus === 'approved' ? 'Respingere modificări' : 'Respingere profil'}
              </h3>
              <div className="mt-4 px-7 py-3">
                <p className="text-sm text-gray-500 mb-4">
                  {hasPendingChanges && currentStatus === 'approved'
                    ? 'Specifică motivul pentru care respingi aceste modificări. Sportivul va primi un email cu explicația.'
                    : 'Specifică motivul pentru care respingi acest profil. Sportivul va primi un email cu explicația.'}
                </p>
                <textarea
                  value={rejectReason}
                  onChange={(e) => setRejectReason(e.target.value)}
                  rows={4}
                  className="block w-full rounded-md border-gray-300 shadow-sm focus:border-red-500 focus:ring-red-500 s:text-sm min-h-80 m:min-h-32 resize-none"
                  placeholder="Motivul respingerii..."
                />
                <p className="mt-2 text-xs text-gray-500">Minimum 10 caractere ({rejectReason.length}/10)</p>
              </div>
              <div className="flex space-x-3 px-4 py-3">
                <button
                  onClick={() => {
                    setShowRejectModal(false)
                    setRejectReason('')
                  }}
                  className="flex-1 px-4 py-2 bg-gray-200 text-gray-800 text-sm font-medium rounded-md hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-300"
                >
                  Anulează
                </button>
                <button
                  onClick={
                    hasPendingChanges && currentStatus === 'approved' ? handleRejectPendingChanges : handleReject
                  }
                  disabled={isRejecting || rejectReason.trim().length < 10}
                  className="flex-1 px-4 py-2 bg-red-600 text-white text-sm font-medium rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 disabled:opacity-50"
                >
                  {isRejecting ? 'Se respinge...' : 'Respinge'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
