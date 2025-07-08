'use client'

import { useState, useCallback, useRef } from 'react'
import { saveStoryAnswerAction, deleteStoryAnswerAction } from '../actions'
import type { AthleteStoryAnswer } from '@/db/schema'

interface UseStoryAutoSaveProps {
  questionId: string
  categoryId: string
  onAnswerUpdate: (answer: AthleteStoryAnswer) => void
  onAnswerDelete: (questionId: string) => void
  existingAnswer?: AthleteStoryAnswer
}

type SaveStatus = 'idle' | 'saving' | 'saved' | 'error' | 'deleting' | 'deleted'

export function useStoryAutoSave({ questionId, categoryId, onAnswerUpdate, onAnswerDelete, existingAnswer }: UseStoryAutoSaveProps) {
  const [saveStatus, setSaveStatus] = useState<SaveStatus>('idle')
  const timeoutRef = useRef<NodeJS.Timeout>()
  const lastSavedRef = useRef<string>(existingAnswer?.answer || '')

  const saveAnswer = useCallback(async (answer: string) => {
    // Clear existing timeout
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }

    // Don't process if answer hasn't changed
    if (answer === lastSavedRef.current) {
      return
    }

    // Set up debounced action
    timeoutRef.current = setTimeout(async () => {
      try {
        const trimmedAnswer = answer.trim()
        
        // If answer is empty, delete it
        if (trimmedAnswer === '') {
          // Only delete if we previously had a saved answer
          if (lastSavedRef.current !== '') {
            setSaveStatus('deleting')
            
            const result = await deleteStoryAnswerAction({
              questionId
            })

            if (result?.[0]?.success) {
              setSaveStatus('deleted')
              lastSavedRef.current = ''
              onAnswerDelete(questionId)
              
              // Reset status after 2 seconds
              setTimeout(() => {
                setSaveStatus('idle')
              }, 2000)
            } else {
              setSaveStatus('error')
              setTimeout(() => {
                setSaveStatus('idle')
              }, 3000)
            }
          }
          return
        }

        // Save the answer
        setSaveStatus('saving')
        
        const result = await saveStoryAnswerAction({
          questionId,
          categoryId,
          answer: trimmedAnswer
        })

        if (result?.[0]?.success && result[0].answer) {
          setSaveStatus('saved')
          lastSavedRef.current = trimmedAnswer
          onAnswerUpdate(result[0].answer)
          
          // Reset status after 2 seconds
          setTimeout(() => {
            setSaveStatus('idle')
          }, 2000)
        } else {
          setSaveStatus('error')
          setTimeout(() => {
            setSaveStatus('idle')
          }, 3000)
        }
      } catch (error) {
        console.error('Error saving/deleting answer:', error)
        setSaveStatus('error')
        setTimeout(() => {
          setSaveStatus('idle')
        }, 3000)
      }
    }, 2000) // 2 second debounce
  }, [questionId, categoryId, onAnswerUpdate, onAnswerDelete])

  return {
    saveStatus,
    saveAnswer
  }
}