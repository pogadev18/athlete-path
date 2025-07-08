'use client'

import { Progress } from '@/components/ui/progress'
import { MINIMUM_QUESTIONS_FOR_COMPLETION } from '../constants/story-questions'

interface StoryProgressBarProps {
  percentage: number
  validAnswers: number
  totalQuestions: number
}

export function StoryProgressBar({ percentage, validAnswers, totalQuestions }: StoryProgressBarProps) {
  const getProgressColor = (percentage: number) => {
    if (percentage >= 100) return 'bg-green-500'
    if (percentage >= 75) return 'bg-yellow-500'
    return 'bg-blue-500'
  }

  const getProgressText = () => {
    if (percentage >= 100) {
      return 'Complet - Poți trimite pentru aprobare'
    }
    const needed = MINIMUM_QUESTIONS_FOR_COMPLETION - validAnswers
    return `Încă ${needed} întrebări pentru aprobare`
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium">
          {validAnswers} din {MINIMUM_QUESTIONS_FOR_COMPLETION} întrebări completate
        </span>
        <span className="text-sm text-muted-foreground">
          {percentage}%
        </span>
      </div>
      
      <Progress 
        value={percentage} 
        className="h-2" 
        style={{
          background: `linear-gradient(to right, ${getProgressColor(percentage)} 0%, ${getProgressColor(percentage)} ${percentage}%, #e5e7eb ${percentage}%)`
        }}
      />
      
      <p className="text-xs text-muted-foreground">
        {getProgressText()}
      </p>
    </div>
  )
}