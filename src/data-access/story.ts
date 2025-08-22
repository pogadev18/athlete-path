import { and, eq } from 'drizzle-orm'
import { database } from '@/db'
import { athleteStoryAnswers, type AthleteStoryAnswer, type NewAthleteStoryAnswer } from '@/db/schema'

/**
 * Get all story answers for a specific user
 */
export async function getStoryAnswersByUserId(userId: number): Promise<AthleteStoryAnswer[]> {
  return database.select().from(athleteStoryAnswers).where(eq(athleteStoryAnswers.userId, userId))
}

/**
 * Get story answers for a specific user and category
 */
export async function getStoryAnswersByUserIdAndCategory(
  userId: number,
  categoryId: string
): Promise<AthleteStoryAnswer[]> {
  return database
    .select()
    .from(athleteStoryAnswers)
    .where(and(eq(athleteStoryAnswers.userId, userId), eq(athleteStoryAnswers.categoryId, categoryId)))
}

/**
 * Get a specific story answer by user and question ID
 */
export async function getStoryAnswerByUserIdAndQuestionId(
  userId: number,
  questionId: string
): Promise<AthleteStoryAnswer | null> {
  const result = await database
    .select()
    .from(athleteStoryAnswers)
    .where(and(eq(athleteStoryAnswers.userId, userId), eq(athleteStoryAnswers.questionId, questionId)))
    .limit(1)

  return result[0] || null
}

/**
 * Create or update a story answer
 */
export async function upsertStoryAnswer(data: {
  userId: number
  questionId: string
  categoryId: string
  answer: string
  charCount: number
}): Promise<AthleteStoryAnswer> {
  const existing = await getStoryAnswerByUserIdAndQuestionId(data.userId, data.questionId)

  if (existing) {
    // Update existing answer
    const updated = await database
      .update(athleteStoryAnswers)
      .set({
        answer: data.answer,
        charCount: data.charCount,
        lastUpdated: new Date()
      })
      .where(and(eq(athleteStoryAnswers.userId, data.userId), eq(athleteStoryAnswers.questionId, data.questionId)))
      .returning()

    return updated[0]
  } else {
    // Create new answer
    const created = await database
      .insert(athleteStoryAnswers)
      .values({
        userId: data.userId,
        questionId: data.questionId,
        categoryId: data.categoryId,
        answer: data.answer,
        charCount: data.charCount
      })
      .returning()

    return created[0]
  }
}

/**
 * Delete a story answer
 */
export async function deleteStoryAnswer(userId: number, questionId: string): Promise<void> {
  await database
    .delete(athleteStoryAnswers)
    .where(and(eq(athleteStoryAnswers.userId, userId), eq(athleteStoryAnswers.questionId, questionId)))
}

/**
 * Delete all story answers for a user
 */
export async function deleteAllStoryAnswersByUserId(userId: number): Promise<void> {
  await database.delete(athleteStoryAnswers).where(eq(athleteStoryAnswers.userId, userId))
}

/**
 * Count valid story answers for a user (answers with at least minimum character count)
 */
export async function countValidStoryAnswers(userId: number, minChars: number = 100): Promise<number> {
  const answers = await getStoryAnswersByUserId(userId)
  return answers.filter(answer => (answer.charCount || 0) >= minChars).length
}

/**
 * Get story completion statistics for a user
 */
export async function getStoryCompletionStats(userId: number): Promise<{
  totalAnswers: number
  validAnswers: number
  totalQuestions: number
  completionPercentage: number
}> {
  const answers = await getStoryAnswersByUserId(userId)
  const validAnswers = answers.filter(answer => (answer.charCount || 0) >= 100).length
  const totalQuestions = 18
  const minimumRequired = 9 // 50% of questions

  let completionPercentage = 0
  if (validAnswers >= minimumRequired) {
    completionPercentage = 100
  } else {
    completionPercentage = Math.round((validAnswers / minimumRequired) * 100)
  }

  return {
    totalAnswers: answers.length,
    validAnswers,
    totalQuestions,
    completionPercentage
  }
}