'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { CheckCircle, Clock, Save, Eye, EyeOff, AlertCircle, Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { saveStoryAnswerAction, deleteStoryAnswerAction } from '../actions'
import { MINIMUM_ANSWER_LENGTH, MAXIMUM_ANSWER_LENGTH } from '../constants/story-questions'
import type { StoryQuestion } from '../constants/story-questions'
import type { AthleteStoryAnswer } from '@/db/schema'

interface StoryQuestionCardProps {
  question: StoryQuestion
  existingAnswer?: AthleteStoryAnswer
  onAnswerUpdate: (answer: AthleteStoryAnswer) => void
  onAnswerDelete: (questionId: string) => void
  onUnsavedChange: (questionId: string, hasUnsaved: boolean) => void
}

type SaveStatus = 'idle' | 'saving' | 'saved' | 'error'

export function StoryQuestionCard({
  question,
  existingAnswer,
  onAnswerUpdate,
  onAnswerDelete,
  onUnsavedChange
}: StoryQuestionCardProps) {
  const [answer, setAnswer] = useState(existingAnswer?.answer || '')
  const [showExample, setShowExample] = useState(false)
  const [isFocused, setIsFocused] = useState(false)
  const [saveStatus, setSaveStatus] = useState<SaveStatus>('idle')
  const [savedAnswer, setSavedAnswer] = useState(existingAnswer?.answer || '')

  useEffect(() => {
    if (existingAnswer) {
      setAnswer(existingAnswer.answer || '')
      setSavedAnswer(existingAnswer.answer || '')
    }
  }, [existingAnswer])

  // Track unsaved changes
  useEffect(() => {
    const hasUnsavedChanges = answer !== savedAnswer
    onUnsavedChange(question.id, hasUnsavedChanges)
  }, [answer, savedAnswer, question.id]) // Removed onUnsavedChange from deps

  const handleAnswerChange = (newAnswer: string) => {
    if (newAnswer.length <= MAXIMUM_ANSWER_LENGTH) {
      setAnswer(newAnswer)
    }
  }

  const handleSaveAnswer = async () => {
    if (answer === savedAnswer || saveStatus === 'saving') {
      return
    }

    const trimmedAnswer = answer.trim()

    try {
      setSaveStatus('saving')

      if (trimmedAnswer === '') {
        // Delete answer if empty
        if (existingAnswer) {
          const result = await deleteStoryAnswerAction({
            questionId: question.id
          })

          if (result?.[0]?.success) {
            onAnswerDelete(question.id)
            setSavedAnswer('')
            setSaveStatus('saved')

            // Reset status after showing success
            setTimeout(() => {
              setSaveStatus('idle')
            }, 2000)
          } else {
            setSaveStatus('error')
          }
        } else {
          // No existing answer to delete, just reset
          setSavedAnswer('')
          setSaveStatus('idle')
        }
      } else {
        // Save answer
        const result = await saveStoryAnswerAction({
          questionId: question.id,
          categoryId: question.categoryId,
          answer: trimmedAnswer
        })

        if (result?.[0]?.success && result[0].answer) {
          onAnswerUpdate(result[0].answer)
          setSavedAnswer(trimmedAnswer)
          setSaveStatus('saved')

          // Reset status after showing success
          setTimeout(() => {
            setSaveStatus('idle')
          }, 2000)
        } else {
          setSaveStatus('error')
        }
      }
    } catch (error) {
      console.error('Error saving answer:', error)
      setSaveStatus('error')
    }
  }

  const charCount = answer.length
  const isValid = charCount >= MINIMUM_ANSWER_LENGTH
  const isComplete = isValid && charCount > 0 && answer === savedAnswer
  const hasUnsavedChanges = answer !== savedAnswer
  const canSave = hasUnsavedChanges && (charCount === 0 || isValid)

  const getCharCountBadge = () => {
    if (charCount < MINIMUM_ANSWER_LENGTH) return 'destructive'
    if (charCount < 150) return 'default'
    return 'default'
  }

  const getSaveButtonText = () => {
    switch (saveStatus) {
      case 'saving':
        return 'Se salvează...'
      case 'saved':
        return 'Salvat ✓'
      case 'error':
        return 'Eroare - Încearcă din nou'
      default:
        // If there's existing answer and current text is empty, show delete
        if (existingAnswer && answer.trim() === '') {
          return 'Șterge răspuns'
        }
        // Otherwise, always show save
        return 'Salvează răspuns'
    }
  }

  const getSaveButtonVariant = () => {
    switch (saveStatus) {
      case 'saved':
        return 'default'
      case 'error':
        return 'destructive'
      default:
        // If there's existing answer and current text is empty, show outline for delete
        if (existingAnswer && answer.trim() === '') {
          return 'outline'
        }
        // Otherwise, show default variant
        return 'default'
    }
  }

  return (
    <Card
      className={cn('transition-all duration-200', {
        'ring-2 ring-blue-500': isFocused,
        'border-green-200 bg-green-50/50': isComplete,
        'border-yellow-200 bg-yellow-50/30': hasUnsavedChanges,
        'border-red-200 bg-red-50/30': saveStatus === 'error'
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
              {hasUnsavedChanges && (
                <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
                  Nesalvat
                </Badge>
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

        {/* Save Button */}
        <div className="flex justify-end">
          <Button
            onClick={handleSaveAnswer}
            disabled={!canSave || saveStatus === 'saving'}
            variant={getSaveButtonVariant()}
            size="sm"
            className="mt-2"
          >
            {saveStatus === 'saving' && <Loader2 className="h-3 w-3 mr-2 animate-spin" />}
            {saveStatus === 'saved' && <CheckCircle className="h-3 w-3 mr-2" />}
            {saveStatus === 'error' && <AlertCircle className="h-3 w-3 mr-2" />}
            {getSaveButtonText()}
          </Button>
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

        {/* Save Status Messages */}
        {saveStatus === 'error' && (
          <Alert className="border-red-200 bg-red-50">
            <AlertCircle className="h-4 w-4 text-red-600" />
            <AlertDescription className="text-red-800">
              A apărut o eroare la salvare. Te rog să încerci din nou.
            </AlertDescription>
          </Alert>
        )}

        {
          hasUnsavedChanges && saveStatus === 'idle' && (
            <Alert className="border-yellow-200 bg-yellow-50">
              <AlertCircle className="h-4 w-4 text-yellow-600" />
              <AlertDescription className="text-yellow-800">
                Ai modificări nesalvate. Apasă "Salvează răspuns" pentru a salva progresul.
              </AlertDescription>
            </Alert>
          )

          /* Example Answer */
        }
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
