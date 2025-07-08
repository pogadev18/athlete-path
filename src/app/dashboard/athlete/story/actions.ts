'use server'

import { 
  saveStoryAnswerUseCase, 
  deleteStoryAnswerUseCase, 
  getStoryAnswersUseCase,
  getStoryAnswersByCategoryUseCase,
  getStoryCompletionUseCase 
} from '@/use-cases/story'

export const saveStoryAnswerAction = saveStoryAnswerUseCase
export const deleteStoryAnswerAction = deleteStoryAnswerUseCase
export const getStoryAnswersAction = getStoryAnswersUseCase
export const getStoryAnswersByCategoryAction = getStoryAnswersByCategoryUseCase
export const getStoryCompletionAction = getStoryCompletionUseCase