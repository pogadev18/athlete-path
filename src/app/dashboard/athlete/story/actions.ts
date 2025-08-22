'use server'

import { 
  saveStoryAnswerUseCase, 
  deleteStoryAnswerUseCase, 
  getStoryAnswersUseCase,
  getStoryAnswersByCategoryUseCase,
  getStoryCompletionUseCase 
} from '@/use-cases/story'
import { rateLimitByKey } from '@/lib/limiter'
import { getCurrentUser } from '@/lib/session'

// Wrap save action with additional rate limiting
export const saveStoryAnswerAction = async (input: any) => {
  const user = await getCurrentUser()
  if (!user) throw new Error('Not authenticated')
  
  // Rate limiting - 30 story saves per hour
  await rateLimitByKey({
    key: `save-story-answer-${user.id}`,
    limit: 30,
    window: 60 * 60 * 1000 // 1 hour
  })
  
  return saveStoryAnswerUseCase(input)
}

// Wrap delete action with additional rate limiting
export const deleteStoryAnswerAction = async (input: any) => {
  const user = await getCurrentUser()
  if (!user) throw new Error('Not authenticated')
  
  // Rate limiting - 10 story deletions per hour
  await rateLimitByKey({
    key: `delete-story-answer-${user.id}`,
    limit: 10,
    window: 60 * 60 * 1000 // 1 hour
  })
  
  return deleteStoryAnswerUseCase(input)
}

// Read-only actions don't need additional rate limiting
export const getStoryAnswersAction = getStoryAnswersUseCase
export const getStoryAnswersByCategoryAction = getStoryAnswersByCategoryUseCase
export const getStoryCompletionAction = getStoryCompletionUseCase