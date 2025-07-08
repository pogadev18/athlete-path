'use client'

import { useState, useEffect } from 'react'
import { STORY_CATEGORIES, MINIMUM_QUESTIONS_FOR_COMPLETION } from '../constants/story-questions'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { CheckCircle, Clock, Target } from 'lucide-react'
import { StoryQuestionCard } from './story-question-card'
import { StoryProgressBar } from './story-progress-bar'
import type { AthleteStoryAnswer } from '@/db/schema'

interface StoryBuilderProps {
  initialAnswers: AthleteStoryAnswer[]
  completionStats: {
    totalAnswers: number
    validAnswers: number
    totalQuestions: number
    completionPercentage: number
  }
}

export function StoryBuilder({ initialAnswers, completionStats }: StoryBuilderProps) {
  const [answers, setAnswers] = useState<AthleteStoryAnswer[]>(initialAnswers)
  const [currentStats, setCurrentStats] = useState(completionStats)
  const [selectedCategory, setSelectedCategory] = useState(STORY_CATEGORIES[0].id)

  // Update stats when answers change
  useEffect(() => {
    const validAnswers = answers.filter((answer) => (answer.charCount || 0) >= 100).length
    const minimumRequired = MINIMUM_QUESTIONS_FOR_COMPLETION

    let completionPercentage = 0
    if (validAnswers >= minimumRequired) {
      completionPercentage = 100
    } else {
      completionPercentage = Math.round((validAnswers / minimumRequired) * 100)
    }

    setCurrentStats({
      totalAnswers: answers.length,
      validAnswers,
      totalQuestions: 18,
      completionPercentage
    })
  }, [answers])

  const handleAnswerUpdate = (updatedAnswer: AthleteStoryAnswer) => {
    setAnswers((prev) => {
      const existingIndex = prev.findIndex((a) => a.questionId === updatedAnswer.questionId)
      if (existingIndex >= 0) {
        const updated = [...prev]
        updated[existingIndex] = updatedAnswer
        return updated
      } else {
        return [...prev, updatedAnswer]
      }
    })
  }

  const handleAnswerDelete = (questionId: string) => {
    setAnswers((prev) => prev.filter((a) => a.questionId !== questionId))
  }

  const getAnswerForQuestion = (questionId: string) => {
    return answers.find((answer) => answer.questionId === questionId)
  }

  const getCategoryStats = (categoryId: string) => {
    const category = STORY_CATEGORIES.find((c) => c.id === categoryId)
    if (!category) return { answered: 0, total: 0, percentage: 0 }

    const categoryAnswers = answers.filter((a) => a.categoryId === categoryId && (a.charCount || 0) >= 100)
    const answered = categoryAnswers.length
    const total = category.questions.length
    const percentage = Math.round((answered / total) * 100)

    return { answered, total, percentage }
  }

  const isCompleted = currentStats.completionPercentage >= 100

  return (
    <div className="space-y-6">
      {/* Overall Progress Section */}
      <div className="bg-white rounded-lg border p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-semibold">Progresul general</h2>
            <p className="text-sm text-muted-foreground">
              Minimum {MINIMUM_QUESTIONS_FOR_COMPLETION} întrebări completate pentru aprobare
            </p>
          </div>
          <div className="flex items-center gap-2">
            {isCompleted ? (
              <Badge variant="default" className="bg-green-100 text-green-800">
                <CheckCircle className="h-3 w-3 mr-1" />
                Complet
              </Badge>
            ) : (
              <Badge variant="secondary">
                <Clock className="h-3 w-3 mr-1" />
                În progres
              </Badge>
            )}
          </div>
        </div>

        <StoryProgressBar
          percentage={currentStats.completionPercentage}
          validAnswers={currentStats.validAnswers}
          totalQuestions={currentStats.totalQuestions}
        />
      </div>

      {/* Completion Alert */}
      {isCompleted && (
        <Alert className="border-green-200 bg-green-50">
          <Target className="h-4 w-4 text-green-600" />
          <AlertDescription className="text-green-800">
            <strong>Felicitări!</strong> Ai completat minimum {MINIMUM_QUESTIONS_FOR_COMPLETION} întrebări. Poți
            continua să adaugi mai multe răspunsuri pentru o poveste mai bogată.
          </AlertDescription>
        </Alert>
      )}

      {/* Category Tabs */}
      <Tabs value={selectedCategory} onValueChange={setSelectedCategory}>
        <TabsList className="grid w-full grid-cols-5 mb-6">
          {STORY_CATEGORIES.map((category) => {
            const stats = getCategoryStats(category.id)
            return (
              <TabsTrigger
                key={category.id}
                value={category.id}
                className="flex flex-col items-center gap-1 h-auto py-3 px-2"
              >
                <div className="flex items-center gap-1">
                  <span className="text-lg">{category.icon}</span>
                  <span className="text-xs font-medium hidden s:inline">{category.title}</span>
                </div>
                <span className="text-xs text-muted-foreground">
                  {stats.answered}/{stats.total}
                </span>
              </TabsTrigger>
            )
          })}
        </TabsList>

        {STORY_CATEGORIES.map((category) => (
          <TabsContent key={category.id} value={category.id} className="space-y-6">
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-1">{category.title}</h3>
              <p className="text-sm text-muted-foreground mb-4">{category.description}</p>

              <div className="flex items-center gap-2">
                <Progress value={getCategoryStats(category.id).percentage} className="flex-1" />
                <span className="text-sm text-muted-foreground">{getCategoryStats(category.id).percentage}%</span>
              </div>
            </div>

            <div className="grid gap-6">
              {category.questions.map((question) => (
                <StoryQuestionCard
                  key={question.id}
                  question={question}
                  existingAnswer={getAnswerForQuestion(question.id)}
                  onAnswerUpdate={handleAnswerUpdate}
                  onAnswerDelete={handleAnswerDelete}
                />
              ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  )
}
