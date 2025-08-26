'use client'

import { useState, useEffect, useCallback } from 'react'
import { STORY_CATEGORIES, MINIMUM_QUESTIONS_FOR_COMPLETION } from '../constants/story-questions'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { CheckCircle, Clock } from 'lucide-react'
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
  const [unsavedChanges, setUnsavedChanges] = useState<Record<string, boolean>>({})

  // Track questions that need saving
  const questionsWithUnsavedChanges = Object.keys(unsavedChanges).filter((questionId) => unsavedChanges[questionId])
  const hasUnsavedChanges = questionsWithUnsavedChanges.length > 0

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
    // Remove from unsaved changes since it's now deleted
    setUnsavedChanges((prev) => {
      const updated = { ...prev }
      delete updated[questionId]
      return updated
    })
  }

  const handleUnsavedChange = useCallback((questionId: string, hasUnsaved: boolean) => {
    setUnsavedChanges((prev) => ({
      ...prev,
      [questionId]: hasUnsaved
    }))
  }, [])

  // Warning before page unload if there are unsaved changes
  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (hasUnsavedChanges) {
        e.preventDefault()
        e.returnValue = 'Ai modificări nesalvate. Ești sigur că vrei să părăsești pagina?'
        return e.returnValue
      }
    }

    window.addEventListener('beforeunload', handleBeforeUnload)
    return () => window.removeEventListener('beforeunload', handleBeforeUnload)
  }, [hasUnsavedChanges])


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
        <div className="flex flex-col  items-start  justify-between mb-4">
          <div className="mb-5">
            <h3 className="mb-2">Progresul general</h3>
            <p>
              Minimum {MINIMUM_QUESTIONS_FOR_COMPLETION} întrebări completate pentru aprobare.{' '}
              <span className="font-bold">Folosește butonul "Salvează răspuns" pentru a salva progresul.</span>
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

      {/* Unsaved Changes Alert */}
      {hasUnsavedChanges && (
        <Alert className="border-yellow-200 bg-yellow-50">
          <Clock className="h-4 w-4 text-yellow-600" />
          <AlertDescription className="text-yellow-800">
            <div className="space-y-3">
              <p>
                Ai <strong>{questionsWithUnsavedChanges.length}</strong> răspuns
                {questionsWithUnsavedChanges.length > 1 ? 'uri' : ''} nesalvat
                {questionsWithUnsavedChanges.length > 1 ? 'e' : ''}. Folosește butoanele de salvare pentru a salva
                progresul.
              </p>
              {/* <div className="flex items-center gap-3">
                <p className="text-sm">Sau salvează toate răspunsurile:</p>
                <Button
                  onClick={handleSaveAll}
                  disabled={isSavingAll}
                  size="sm"
                  variant="default"
                >
                  {isSavingAll && <Loader2 className="h-3 w-3 mr-2 animate-spin" />}
                  <Save className="h-3 w-3 mr-2" />
                  Salvează toate ({questionsWithUnsavedChanges.length})
                </Button>
              </div> */}
            </div>
          </AlertDescription>
        </Alert>
      )}

      {/* Completion Alert */}
      {isCompleted && (
        <Alert className="border-green-200 bg-green-50">
          <p className="">
            <strong>Felicitări!</strong> Ai completat minimum {MINIMUM_QUESTIONS_FOR_COMPLETION} întrebări. Poți
            continua să adaugi mai multe răspunsuri pentru o poveste mai bogată. Chiar îți recomandăm să faci asta.
          </p>
        </Alert>
      )}

      {/* Category Tabs */}
      <Tabs value={selectedCategory} onValueChange={setSelectedCategory}>
        <div className="mb-6">
          {/* Desktop: Horizontal scrolling tabs */}
          <div className="hidden l:block">
            <TabsList className="inline-flex w-auto min-w-full bg-transparent border-b border-gray-200 rounded-none p-0 h-auto overflow-x-auto">
              {STORY_CATEGORIES.map((category) => {
                const stats = getCategoryStats(category.id)
                const isActive = selectedCategory === category.id

                return (
                  <TabsTrigger
                    key={category.id}
                    value={category.id}
                    className={`
                      relative px-4 py-3 text-sm font-medium whitespace-nowrap bg-transparent 
                      border-b-2 border-transparent transition-colors duration-200
                      data-[state=active]:border-primaryOrange data-[state=active]:text-primaryOrange
                      hover:text-gray-700 text-gray-500 rounded-none
                      data-[state=active]:bg-transparent hover:bg-transparent
                      flex items-center gap-2
                    `}
                  >
                    <span>{category.title}</span>
                    <span className="text-xs text-gray-400">
                      ({stats.answered}/{stats.total})
                    </span>
                  </TabsTrigger>
                )
              })}
            </TabsList>
          </div>

          {/* Mobile: Vertical tabs */}
          <div className="block l:hidden space-y-2">
            {STORY_CATEGORIES.map((category) => {
              const stats = getCategoryStats(category.id)
              const isActive = selectedCategory === category.id

              return (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`
                    w-full text-left px-4 py-3 rounded-lg border transition-colors duration-200
                    ${
                      isActive
                        ? 'bg-primary/5 border-primaryOrange text-primaryOrange'
                        : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
                    }
                  `}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium">{category.title}</span>
                    <span className="text-xs text-gray-400">
                      ({stats.answered}/{stats.total})
                    </span>
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        {STORY_CATEGORIES.map((category) => (
          <TabsContent key={category.id} value={category.id} className="space-y-6">
            <div className="mb-6">
              <h3 className="font-semibold mb-1">{category.title}</h3>
              <p className="mb-4">{category.description}</p>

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
                  onUnsavedChange={handleUnsavedChange}
                />
              ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  )
}
