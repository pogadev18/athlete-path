'use client'

import Link from 'next/link'
import { Circle, CheckCircle, UserCheck, ImageIcon, FileText, Trophy, RefreshCw } from 'lucide-react'
import { cn } from '@/lib/utils'
import { SendForApprovalButton } from '@/app/dashboard/athlete/send-for-approval-button'
import { useState, useTransition } from 'react'
import { getProfileCompletionAction } from '@/app/dashboard/athlete/actions'
import { Button } from '@/components/ui/button'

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
  personalInfoCompleted: initialPersonalInfo,
  mediaCompleted: initialMedia,
  storyCompleted: initialStory,
  achievementsCompleted: initialAchievements,
  isReadyForApproval: initialIsReady,
  showApprovalButton
}: ProfileCompletionStepsProps) {
  const [isPending, startTransition] = useTransition()
  const [personalInfoCompleted, setPersonalInfoCompleted] = useState(initialPersonalInfo)
  const [mediaCompleted, setMediaCompleted] = useState(initialMedia)
  const [storyCompleted, setStoryCompleted] = useState(initialStory)
  const [achievementsCompleted, setAchievementsCompleted] = useState(initialAchievements)
  const [isReadyForApproval, setIsReadyForApproval] = useState(initialIsReady)

  const handleRefresh = () => {
    startTransition(async () => {
      const [data, error] = await getProfileCompletionAction()
      if (data && !error) {
        setPersonalInfoCompleted(data.personalInfo.completed)
        setMediaCompleted(data.media.completed)
        setStoryCompleted(data.story.completed)
        setAchievementsCompleted(data.achievements.completed)
        setIsReadyForApproval(data.isReadyForApproval)
      }
    })
  }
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
    <div className="bg-white rounded-md shadow-sm border p-4 m:p-6 mb-8">
      <div className="flex flex-col 2s:flex-row justify-between items-start 2s:items-center mb-6">
        <h3>Pași pentru completarea profilului</h3>
        <Button
          onClick={handleRefresh}
          variant="outline"
          size="sm"
          disabled={isPending}
          className="gap-2 mt-5 2s:mt-0 w-full 2s:w-auto"
        >
          <RefreshCw className={cn('h-4 w-4', isPending && 'animate-spin')} />
          Actualizează
        </Button>
      </div>

      <div className="space-y-4">
        {steps.map((step, index) => {
          const Icon = step.icon
          const StatusIcon = step.completed ? CheckCircle : Circle

          return (
            <div key={step.id} className="relative">
              <Link
                href={step.href}
                className={cn(
                  'flex flex-col 2s:flex-row 2s:items-start gap-3 2s:gap-4 p-3 m:p-4 rounded-lg transition-all hover:bg-gray-50',
                  !step.completed && 'hover:bg-orange-50'
                )}
              >
                {/* Mobile: Stack elements vertically, Desktop: Keep horizontal */}
                <div className="flex items-start gap-3 2s:gap-4">
                  <div className="flex-shrink-0 mt-0.5">
                    <StatusIcon
                      className={cn('h-5 w-5 2s:h-6 2s:w-6', step.completed ? 'text-green-600' : 'text-gray-400')}
                    />
                  </div>

                  <div className="flex-shrink-0">
                    <Icon className="h-5 w-5 text-gray-600" />
                  </div>

                  <div className="flex-1">
                    <div className="flex flex-col 2s:flex-row  2s:items-center 2s:gap-2">
                      <p className={cn('font-bold underline', step.completed ? 'text-gray-900' : 'text-gray-700')}>
                        {step.title}
                      </p>
                      {step.completed && (
                        <span className="text-xs text-green-600 font-medium mt-1 2s:mt-0">Completat</span>
                      )}
                    </div>
                    <p className="text-sm text-gray-600 mt-1">{step.description}</p>
                  </div>
                </div>
              </Link>

              {index < steps.length - 1 && (
                <div
                  className={cn(
                    'absolute left-6 2s:left-7 top-[4.5rem] 2s:top-16 w-0.5 h-8',
                    step.completed ? 'bg-green-600' : 'bg-gray-200'
                  )}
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
            <p className="font-bold mb-2">Felicitări! Profilul tău este complet!</p>
            <p className="mb-4">
              Toate secțiunile obligatorii au fost completate. Acum poți trimite profilul pentru aprobare. Profilul tău
              va fi vizibil public doar după ce va fi aprobat de echipa noastră. Acest proces durează de obicei 1-2 zile
              lucrătoare după primirea documentelor de consimțământ.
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
