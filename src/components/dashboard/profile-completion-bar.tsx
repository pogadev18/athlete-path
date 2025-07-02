import { Progress } from '@/components/ui/progress'
import { cn } from '@/lib/utils'

interface ProfileCompletionBarProps {
  percentage: number
  className?: string
}

export function ProfileCompletionBar({ percentage, className }: ProfileCompletionBarProps) {
  const getStatusColor = () => {
    if (percentage < 25) return 'text-red-600'
    if (percentage < 50) return 'text-orange-600'
    if (percentage < 75) return 'text-yellow-600'
    if (percentage < 100) return 'text-blue-600'
    return 'text-green-600'
  }

  const getStatusText = () => {
    if (percentage === 0) return 'Profil nou'
    if (percentage < 25) return 'Abia început'
    if (percentage < 50) return 'În progres'
    if (percentage < 75) return 'Aproape complet'
    if (percentage < 100) return 'Aproape gata'
    return 'Complet - Gata pentru aprobare'
  }

  return (
    <div className={cn('w-full', className)}>
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium">Completare profil</span>
        <span className={cn('text-sm font-bold', getStatusColor())}>
          {percentage}%
        </span>
      </div>
      <Progress value={percentage} className="h-3" />
      <p className={cn('text-xs mt-1', getStatusColor())}>
        {getStatusText()}
      </p>
    </div>
  )
}