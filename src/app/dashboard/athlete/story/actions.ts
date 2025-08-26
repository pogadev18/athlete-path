'use server'

import { 
  saveStoryAnswerUseCase, 
  deleteStoryAnswerUseCase, 
  getStoryAnswersUseCase,
  getStoryAnswersByCategoryUseCase,
  getStoryCompletionUseCase,
  batchSaveStoryAnswersUseCase 
} from '@/use-cases/story'
import { rateLimitByKey } from '@/lib/limiter'
import { getCurrentUser } from '@/lib/session'
import { revalidatePath } from 'next/cache'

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
  
  const result = await saveStoryAnswerUseCase(input)
  
  // Revalidate paths to clear cache
  revalidatePath('/dashboard/athlete/story')
  revalidatePath('/dashboard/athlete') // For dashboard completion percentage
  
  return result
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
  
  const result = await deleteStoryAnswerUseCase(input)
  
  // Revalidate paths to clear cache
  revalidatePath('/dashboard/athlete/story')
  revalidatePath('/dashboard/athlete') // For dashboard completion percentage
  
  return result
}

// Batch save action with rate limiting
export const batchSaveStoryAnswersAction = async (input: any) => {
  const user = await getCurrentUser()
  if (!user) throw new Error('Not authenticated')
  
  // Rate limiting - 10 batch saves per hour (more restrictive since it's batch)
  await rateLimitByKey({
    key: `batch-save-story-answers-${user.id}`,
    limit: 10,
    window: 60 * 60 * 1000 // 1 hour
  })
  
  const result = await batchSaveStoryAnswersUseCase(input)
  
  // Revalidate paths to clear cache
  revalidatePath('/dashboard/athlete/story')
  revalidatePath('/dashboard/athlete') // For dashboard completion percentage
  
  return result
}

// Read-only actions don't need additional rate limiting
export const getStoryAnswersAction = getStoryAnswersUseCase
export const getStoryAnswersByCategoryAction = getStoryAnswersByCategoryUseCase
export const getStoryCompletionAction = getStoryCompletionUseCase