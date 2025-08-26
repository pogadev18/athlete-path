import { authenticatedAction } from '@/lib/safe-action'
import { z } from 'zod'
import {
  getStoryAnswersByUserId,
  getStoryAnswersByUserIdAndCategory,
  getStoryAnswerByUserIdAndQuestionId,
  upsertStoryAnswer,
  deleteStoryAnswer,
  getStoryCompletionStats
} from '@/data-access/story'
import { STORY_CATEGORIES, MINIMUM_ANSWER_LENGTH, MAXIMUM_ANSWER_LENGTH } from '@/app/dashboard/athlete/story/constants/story-questions'

const saveStoryAnswerSchema = z.object({
  questionId: z.string().min(1),
  categoryId: z.string().min(1),
  answer: z.string().max(MAXIMUM_ANSWER_LENGTH)
})

const deleteStoryAnswerSchema = z.object({
  questionId: z.string().min(1)
})

const getStoryAnswersByCategorySchema = z.object({
  categoryId: z.string().min(1)
})

const batchSaveStoryAnswersSchema = z.object({
  answers: z.array(z.object({
    questionId: z.string().min(1),
    categoryId: z.string().min(1),
    answer: z.string().max(MAXIMUM_ANSWER_LENGTH)
  })).min(1).max(10) // Limit to 10 answers at once
})

/**
 * Save or update a story answer
 */
export const saveStoryAnswerUseCase = authenticatedAction
  .createServerAction()
  .input(saveStoryAnswerSchema)
  .handler(async ({ input: { questionId, categoryId, answer }, ctx }) => {
    const { user } = ctx
    // Validate that the question exists
    const allQuestions = STORY_CATEGORIES.flatMap(category => category.questions)
    const question = allQuestions.find(q => q.id === questionId)
    
    if (!question) {
      throw new Error('Question not found')
    }

    // Validate that the category matches
    if (question.categoryId !== categoryId) {
      throw new Error('Category mismatch')
    }

    // Calculate character count
    const charCount = answer.trim().length

    // Save the answer
    const savedAnswer = await upsertStoryAnswer({
      userId: user.id,
      questionId,
      categoryId,
      answer: answer.trim(),
      charCount
    })

    return {
      success: true,
      answer: savedAnswer
    }
  })

/**
 * Delete a story answer
 */
export const deleteStoryAnswerUseCase = authenticatedAction
  .createServerAction()
  .input(deleteStoryAnswerSchema)
  .handler(async ({ input: { questionId }, ctx }) => {
    const { user } = ctx
    await deleteStoryAnswer(user.id, questionId)
    
    return {
      success: true
    }
  })

/**
 * Get all story answers for the authenticated user
 */
export const getStoryAnswersUseCase = authenticatedAction
  .createServerAction()
  .handler(async ({ ctx }) => {
    const { user } = ctx
    const answers = await getStoryAnswersByUserId(user.id)
    
    return {
      success: true,
      answers
    }
  })

/**
 * Get story answers for a specific category
 */
export const getStoryAnswersByCategoryUseCase = authenticatedAction
  .createServerAction()
  .input(getStoryAnswersByCategorySchema)
  .handler(async ({ input: { categoryId }, ctx }) => {
    const { user } = ctx
    const answers = await getStoryAnswersByUserIdAndCategory(user.id, categoryId)
    
    return {
      success: true,
      answers
    }
  })

/**
 * Get story completion statistics
 */
export const getStoryCompletionUseCase = authenticatedAction
  .createServerAction()
  .handler(async ({ ctx }) => {
    const { user } = ctx
    const stats = await getStoryCompletionStats(user.id)
    
    return {
      success: true,
      stats
    }
  })

/**
 * Calculate story completion percentage for profile completion system
 */
export async function calculateStoryCompletionForProfile(userId: number): Promise<number> {
  const stats = await getStoryCompletionStats(userId)
  return stats.completionPercentage
}

/**
 * Get category-specific completion statistics
 */
export async function getCategoryCompletionStats(userId: number, categoryId: string): Promise<{
  answered: number
  total: number
  percentage: number
}> {
  const answers = await getStoryAnswersByUserIdAndCategory(userId, categoryId)
  const category = STORY_CATEGORIES.find(c => c.id === categoryId)
  
  if (!category) {
    throw new Error('Category not found')
  }

  const validAnswers = answers.filter(answer => (answer.charCount || 0) >= MINIMUM_ANSWER_LENGTH).length
  const totalQuestions = category.questions.length
  const percentage = Math.round((validAnswers / totalQuestions) * 100)

  return {
    answered: validAnswers,
    total: totalQuestions,
    percentage
  }
}

/**
 * Batch save multiple story answers
 */
export const batchSaveStoryAnswersUseCase = authenticatedAction
  .createServerAction()
  .input(batchSaveStoryAnswersSchema)
  .handler(async ({ input: { answers }, ctx }) => {
    const { user } = ctx
    
    // Validate all questions exist
    const allQuestions = STORY_CATEGORIES.flatMap(category => category.questions)
    
    const results = []
    const errors = []
    
    for (const answerData of answers) {
      try {
        const question = allQuestions.find(q => q.id === answerData.questionId)
        
        if (!question) {
          errors.push(`Question ${answerData.questionId} not found`)
          continue
        }

        // Validate that the category matches
        if (question.categoryId !== answerData.categoryId) {
          errors.push(`Category mismatch for question ${answerData.questionId}`)
          continue
        }

        // Calculate character count
        const charCount = answerData.answer.trim().length

        // Save the answer
        const savedAnswer = await upsertStoryAnswer({
          userId: user.id,
          questionId: answerData.questionId,
          categoryId: answerData.categoryId,
          answer: answerData.answer.trim(),
          charCount
        })

        results.push({
          success: true,
          answer: savedAnswer
        })
      } catch (error) {
        errors.push(`Error saving ${answerData.questionId}: ${error}`)
      }
    }

    return {
      success: results.length > 0,
      results,
      errors,
      savedCount: results.length,
      totalCount: answers.length
    }
  })

/**
 * Check if user has completed minimum required questions
 */
export async function hasCompletedMinimumQuestions(userId: number): Promise<boolean> {
  const stats = await getStoryCompletionStats(userId)
  return stats.completionPercentage >= 100
}