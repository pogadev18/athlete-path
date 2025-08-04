'use client'

import Link from 'next/link'
import { Circle, CheckCircle, UserCheck, ImageIcon, FileText, Trophy } from 'lucide-react'
import { cn } from '@/lib/utils'
import { SendForApprovalButton } from '@/app/dashboard/athlete/send-for-approval-button'

interface CompletionStep {
  id: string
  title: string
  description: string
  href: string
  icon: React.ElementType
  completed: boolean
}

interface ProfileCompletionStepsProps {
  personalInfoCompleted: boolean
  mediaCompleted: boolean
  storyCompleted: boolean
  achievementsCompleted: boolean
  isReadyForApproval: boolean
  showApprovalButton: boolean
}

export function ProfileCompletionSteps({
  personalInfoCompleted,
  mediaCompleted,
  storyCompleted,
  achievementsCompleted,
  isReadyForApproval,
  showApprovalButton
}: ProfileCompletionStepsProps) {
  const steps: CompletionStep[] = [
    {
      id: 'personal-info',
      title: 'Informații personale',
      description: 'Date personale, sportive și de contact',
      href: '/dashboard/athlete/personal-info',
      icon: UserCheck,
      completed: personalInfoCompleted
    },
    {
      id: 'media',
      title: 'Media',
      description: 'Fotografii și video din parcursul tău',
      href: '/dashboard/athlete/media',
      icon: ImageIcon,
      completed: mediaCompleted
    },
    {
      id: 'story',
      title: 'Povestea mea',
      description: 'Povestea ta sportivă',
      href: '/dashboard/athlete/story',
      icon: FileText,
      completed: storyCompleted
    },
    {
      id: 'achievements',
      title: 'Realizările mele',
      description: 'Performanțe și realizări sportive',
      href: '/dashboard/athlete/achievements',
      icon: Trophy,
      completed: achievementsCompleted
    }
  ]

  return (
    <div className="bg-white rounded-md shadow-sm border p-6 mb-8">
      <h3 className="mb-6">Pași pentru completarea profilului</h3>

      <div className="space-y-4">
        {steps.map((step, index) => {
          const Icon = step.icon
          const StatusIcon = step.completed ? CheckCircle : Circle

          return (
            <div key={step.id} className="relative">
              <Link
                href={step.href}
                className={cn(
                  'flex items-start gap-4 p-4 rounded-lg transition-all hover:bg-gray-50',
                  !step.completed && 'hover:bg-orange-50'
                )}
              >
                <div className="flex-shrink-0 mt-0.5">
                  <StatusIcon className={cn('h-6 w-6', step.completed ? 'text-green-600' : 'text-gray-400')} />
                </div>

                <div className="flex-shrink-0">
                  <Icon className="h-5 w-5 text-gray-600" />
                </div>

                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h4 className={cn('font-medium', step.completed ? 'text-gray-900' : 'text-gray-700')}>
                      {step.title}
                    </h4>
                    {step.completed && <span className="text-xs text-green-600 font-medium">Completat</span>}
                  </div>
                  <p className="text-sm text-gray-600 mt-0.5">{step.description}</p>
                </div>

                <div className="flex-shrink-0">
                  <span className="text-primaryOrange text-sm font-medium hover:underline">
                    {step.completed ? 'Verifică' : 'Completează →'}
                  </span>
                </div>
              </Link>

              {index < steps.length - 1 && (
                <div
                  className={cn('absolute left-7 top-16 w-0.5 h-8', step.completed ? 'bg-green-600' : 'bg-gray-200')}
                />
              )}
            </div>
          )
        })}
      </div>

      {isReadyForApproval && showApprovalButton && (
        <div className="mt-8 pt-6 border-t">
          <div className="flex flex-col items-center text-center">
            <CheckCircle className="h-12 w-12 text-green-600 mb-3" />
            <h4 className="font-semibold text-lg mb-2">Felicitări! Profilul tău este complet!</h4>
            <p className="text-gray-600 mb-4">
              Toate secțiunile obligatorii au fost completate. Acum poți trimite profilul pentru aprobare.
            </p>
            <SendForApprovalButton isDisabled={false} />
          </div>
        </div>
      )}

      {!isReadyForApproval && (
        <div className="mt-6 p-4 bg-orange-50 rounded-lg">
          <p className="text-sm font-medium text-gray-900">
            Completează toate secțiunile obligatorii pentru a putea trimite profilul spre aprobare.
          </p>
        </div>
      )}
    </div>
  )
}
