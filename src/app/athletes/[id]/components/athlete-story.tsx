'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { STORY_CATEGORIES } from '@/app/dashboard/athlete/story/constants/story-questions'
import type { AthleteStoryAnswer } from '@/db/schema'

interface AthleteStoryProps {
  storyAnswers: AthleteStoryAnswer[]
}

export function AthleteStory({ storyAnswers }: AthleteStoryProps) {
  const [expandedCategories, setExpandedCategories] = useState<string[]>([])

  const toggleCategory = (categoryId: string) => {
    setExpandedCategories(prev => 
      prev.includes(categoryId) 
        ? prev.filter(id => id !== categoryId)
        : [...prev, categoryId]
    )
  }

  // Group answers by category
  const answersByCategory = storyAnswers.reduce((acc, answer) => {
    if (!acc[answer.categoryId]) {
      acc[answer.categoryId] = []
    }
    acc[answer.categoryId].push(answer)
    return acc
  }, {} as Record<string, AthleteStoryAnswer[]>)

  // Filter categories that have answered questions
  const categoriesWithAnswers = STORY_CATEGORIES.filter(
    category => answersByCategory[category.id]?.length > 0
  )

  if (categoriesWithAnswers.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        <p>Atletul nu a completat încă povestea sa.</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold mb-2">Povestea atletului</h2>
        <p className="text-gray-600">
          Descoperă călătoria, sacrificiile și visurile din spatele performanței
        </p>
      </div>

      {categoriesWithAnswers.map((category) => {
        const categoryAnswers = answersByCategory[category.id] || []
        const isExpanded = expandedCategories.includes(category.id)

        return (
          <Card key={category.id} className="overflow-hidden">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{category.icon}</span>
                  <div>
                    <CardTitle className="text-lg">{category.title}</CardTitle>
                    <p className="text-sm text-gray-600 mt-1">{category.description}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="secondary" className="text-xs">
                    {categoryAnswers.length} răspuns{categoryAnswers.length !== 1 ? 'uri' : ''}
                  </Badge>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => toggleCategory(category.id)}
                    className="h-8 w-8 p-0"
                  >
                    {isExpanded ? (
                      <ChevronUp className="h-4 w-4" />
                    ) : (
                      <ChevronDown className="h-4 w-4" />
                    )}
                  </Button>
                </div>
              </div>
            </CardHeader>

            {isExpanded && (
              <CardContent className="pt-0">
                <div className="space-y-4">
                  {categoryAnswers.map((answer) => {
                    // Find the question text
                    const question = category.questions.find(q => q.id === answer.questionId)
                    
                    return (
                      <div key={answer.id} className="border-l-4 border-primaryOrange pl-4 py-2">
                        <h4 className="font-medium text-sm text-gray-700 mb-2">
                          {question?.questionText || 'Întrebare'}
                        </h4>
                        <p className="text-gray-900 leading-relaxed whitespace-pre-wrap">
                          {answer.answer}
                        </p>
                        <div className="mt-2 text-xs text-gray-500">
                          {answer.charCount} caractere
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            )}
          </Card>
        )
      })}

      <div className="text-center text-sm text-gray-500 mt-6">
        <p>
          Povestea a fost completată cu {storyAnswers.length} din 18 răspunsuri posibile
        </p>
      </div>
    </div>
  )
}