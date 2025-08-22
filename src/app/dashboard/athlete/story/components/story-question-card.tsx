'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { CheckCircle, Clock, Save, Eye, EyeOff, AlertCircle } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useStoryAutoSave } from '../hooks/use-story-autosave'
import { MINIMUM_ANSWER_LENGTH, MAXIMUM_ANSWER_LENGTH } from '../constants/story-questions'
import type { StoryQuestion } from '../constants/story-questions'
import type { AthleteStoryAnswer } from '@/db/schema'

interface StoryQuestionCardProps {
  question: StoryQuestion
  existingAnswer?: AthleteStoryAnswer
  onAnswerUpdate: (answer: AthleteStoryAnswer) => void
  onAnswerDelete: (questionId: string) => void
}

export function StoryQuestionCard({
  question,
  existingAnswer,
  onAnswerUpdate,
  onAnswerDelete
}: StoryQuestionCardProps) {
  const [answer, setAnswer] = useState(existingAnswer?.answer || '')
  const [showExample, setShowExample] = useState(false)
  const [isFocused, setIsFocused] = useState(false)

  const { saveStatus, saveAnswer } = useStoryAutoSave({
    questionId: question.id,
    categoryId: question.categoryId,
    onAnswerUpdate,
    onAnswerDelete,
    existingAnswer
  })

  useEffect(() => {
    if (existingAnswer) {
      setAnswer(existingAnswer.answer || '')
    }
  }, [existingAnswer])

  const handleAnswerChange = (newAnswer: string) => {
    if (newAnswer.length <= MAXIMUM_ANSWER_LENGTH) {
      setAnswer(newAnswer)
      saveAnswer(newAnswer)
    }
  }

  const charCount = answer.length
  const isValid = charCount >= MINIMUM_ANSWER_LENGTH
  const isComplete = isValid && charCount > 0

  const getCharCountBadge = () => {
    if (charCount < MINIMUM_ANSWER_LENGTH) return 'destructive'
    if (charCount < 150) return 'secondary'
    return 'default'
  }

  const getSaveStatusIcon = () => {
    switch (saveStatus) {
      case 'saving':
        return <Clock className="h-3 w-3 animate-spin" />
      case 'saved':
        return <CheckCircle className="h-3 w-3 text-green-500" />
      case 'deleting':
        return <Clock className="h-3 w-3 animate-spin text-red-500" />
      case 'deleted':
        return <CheckCircle className="h-3 w-3 text-red-500" />
      case 'error':
        return <AlertCircle className="h-3 w-3 text-red-500" />
      default:
        return null
    }
  }

  const getSaveStatusText = () => {
    switch (saveStatus) {
      case 'saving':
        return 'Se salvează...'
      case 'saved':
        return 'Salvat'
      case 'deleting':
        return 'Se șterge...'
      case 'deleted':
        return 'Răspuns șters'
      case 'error':
        return 'Eroare'
      default:
        return ''
    }
  }

  return (
    <Card
      className={cn('transition-all duration-200', {
        'ring-2 ring-blue-500': isFocused,
        'border-green-200 bg-green-50/50': isComplete,
        'border-red-200 bg-red-50/30': saveStatus === 'deleting' || saveStatus === 'deleted',
        'opacity-75': saveStatus === 'deleting'
      })}
    >
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between gap-4">
          <CardTitle className="text-base leading-relaxed">{question.questionText}</CardTitle>
          <div className="flex items-center gap-2">
            {isComplete && (
              <Badge variant="default" className="bg-green-100 text-green-800">
                <CheckCircle className="h-3 w-3 mr-1" />
                Complet
              </Badge>
            )}
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Textarea
            value={answer}
            onChange={(e) => handleAnswerChange(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={question.placeholder}
            className={cn('min-h-80 m:min-h-32 resize-none', {
              'border-red-300 focus:border-red-500': charCount > 0 && !isValid,
              'border-green-300 focus:border-green-500': isValid
            })}
            maxLength={MAXIMUM_ANSWER_LENGTH}
          />

          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <Badge variant={getCharCountBadge()}>
                <span className="text-white">
                  {charCount}/{MAXIMUM_ANSWER_LENGTH}
                </span>
              </Badge>
              {charCount > 0 && (
                <div className="flex items-center gap-1 text-muted-foreground">
                  {getSaveStatusIcon()}
                  <span className="text-xs">{getSaveStatusText()}</span>
                </div>
              )}
            </div>

            {question.exampleAnswer && (
              <Button variant="ghost" size="sm" onClick={() => setShowExample(!showExample)} className="h-auto p-1">
                {showExample ? (
                  <>
                    <EyeOff className="h-3 w-3 mr-1" />
                    Ascunde exemplul
                  </>
                ) : (
                  <>
                    <Eye className="h-3 w-3 mr-1" />
                    Vezi exemplu
                  </>
                )}
              </Button>
            )}
          </div>
        </div>

        {/* Character Count Guidance */}
        {charCount > 0 && charCount < MINIMUM_ANSWER_LENGTH && (
          <Alert className="border-yellow-200 bg-yellow-50">
            <AlertCircle className="h-4 w-4 text-yellow-600" />
            <AlertDescription className="text-yellow-800">
              Răspunsul trebuie să conțină cel puțin {MINIMUM_ANSWER_LENGTH} de caractere pentru a fi considerat
              complet. Încă {MINIMUM_ANSWER_LENGTH - charCount} caractere necesare.
            </AlertDescription>
          </Alert>
        )}

        {/* Deletion Warning */}
        {charCount === 0 && existingAnswer && (saveStatus === 'deleting' || saveStatus === 'deleted') && (
          <Alert className="border-red-200 bg-red-50">
            <AlertCircle className="h-4 w-4 text-red-600" />
            <AlertDescription className="text-red-800">
              {saveStatus === 'deleting'
                ? 'Răspunsul va fi șters din baza de date...'
                : 'Răspunsul a fost șters. Scrie din nou pentru a-l salva.'}
            </AlertDescription>
          </Alert>
        )}

        {/* Example Answer */}
        {showExample && question.exampleAnswer && (
          <Alert className="border-blue-200 bg-blue-50">
            <AlertDescription className="text-blue-800">
              <strong>Exemplu de răspuns:</strong>
              <br />
              {question.exampleAnswer}
            </AlertDescription>
          </Alert>
        )}
      </CardContent>
    </Card>
  )
}
