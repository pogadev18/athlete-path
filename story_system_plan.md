# Story Building System Implementation Plan - Phase 5

## Overview
The Story Building System allows athletes to create compelling narratives about their sports journey through guided questions. This feature is crucial for connecting with supporters on an emotional level and is required for profile completion (minimum 50% of questions answered).

## Story Question Categories and Structure

Based on the provided screenshots, the system includes 18 questions across 5 categories:

### 1. Despre începuturi - Cum a început totul? (3 questions)
- Când ai realizat prima dată că sportul nu e doar o joacă, ci un vis pe care vrei să-l urmezi?
- Cine a fost prima persoană care a crezut în tine și te-a susținut?
- Dacă te-ai putea întoarce în timp și ai vorbi cu tine, copilul care abia începea acest drum, ce i-ai spune?

### 2. Sacrificii și obstacole - Momentele care te-au definit (4 questions)
- A fost vreun moment în cariera ta când ai simțit că totul se prăbușește? Cum ai reușit să te ridici?
- Care a fost cea mai grea decizie pe care a trebuit să o iei în cariera ta sportivă?
- Ce ai fost nevoit să sacrifici pentru a continua acest drum?
- Cum reușești să îți păstrezi concentrarea și motivația în momentele în care simți că ești la limită?

### 3. Visuri și motivație - De ce merită să lupți? (3 questions)
- Ce îți place cel mai mult la sportul pe care îl practici? Ce sentiment ai atunci când ești în competiție?
- Cum îți imaginezi ziua în care vei spune „Am reușit!"? Cine e lângă tine? Ce simți?
- Dacă ai putea primi un sfat de la sportivul pe care îl admiri cel mai mult, ce ai vrea să știi?

### 4. Sprijin și fani - Legătura cu susținătorii (4 questions)
- Cum ar fi fost cariera ta dacă ai fi avut o comunitate de fani care te susțin la fiecare pas?
- Dacă ai putea să le arăți fanilor un moment unic din viața ta, care ar fi acela și de ce?
- Dacă fanii ar putea trăi o zi din viața ta de atlet, ce ai vrea să le arăți?
- Cum ai vrea să îi implici pe susținătorii tăi în călătoria ta?

### 5. Mesaj pentru generația următoare - Inspiră-i pe cei care vin din urmă (4 questions)
- Dacă un copil talentat, dar descurajat, ar citi acest interviu, ce i-ai spune ca să-l faci să creadă din nou în visul lui?
- Care este cea mai frumoasă lecție pe care sportul ți-a oferit-o?
- Ce le-ai spune celor care cred că nu au șanse din cauza obstacolelor?
- Ce îți dorești cel mai mult să lași în urmă în sport, dincolo de propriile tale reușite?

## Technical Implementation Plan

### 1. Database Schema

```sql
-- Story answers table
CREATE TABLE ap_athlete_story_answers (
  id SERIAL PRIMARY KEY,
  userId INTEGER NOT NULL REFERENCES ap_user(id) ON DELETE CASCADE,
  questionId VARCHAR(50) NOT NULL,
  categoryId VARCHAR(50) NOT NULL,
  answer TEXT,
  charCount INTEGER DEFAULT 0,
  lastUpdated TIMESTAMP DEFAULT NOW(),
  createdAt TIMESTAMP DEFAULT NOW(),
  UNIQUE(userId, questionId)
);

-- Indexes for performance
CREATE INDEX story_answers_user_id_idx ON ap_athlete_story_answers(userId);
CREATE INDEX story_answers_category_idx ON ap_athlete_story_answers(userId, categoryId);
```

### 2. File Structure

```
/src/app/dashboard/athlete/story/
├── page.tsx                          # Main story page with category tabs
├── actions.ts                        # Server actions for saving/retrieving answers
├── components/
│   ├── story-categories.tsx         # Category navigation component
│   ├── story-question-card.tsx      # Individual question card component
│   ├── story-progress-bar.tsx       # Progress tracking component
│   ├── story-auto-save.tsx          # Auto-save functionality
│   └── story-completion-modal.tsx   # Completion celebration modal
├── hooks/
│   └── use-story-autosave.ts       # Auto-save hook with debouncing
└── constants/
    └── story-questions.ts           # Question definitions and metadata

/src/data-access/
└── story.ts                         # Database queries for story answers

/src/use-cases/
└── story.ts                         # Business logic for story management

/src/lib/
└── story-helpers.ts                 # Helper functions for progress calculation
```

### 3. Data Model

```typescript
// Question structure
interface StoryQuestion {
  id: string;
  categoryId: string;
  questionText: string;
  placeholder?: string;
  minChars: number; // 100
  maxChars: number; // 500
  exampleAnswer?: string;
}

// Category structure
interface StoryCategory {
  id: string;
  title: string;
  description: string;
  icon: string;
  questions: StoryQuestion[];
  requiredQuestions: number; // For completion tracking
}

// Answer structure
interface StoryAnswer {
  userId: number;
  questionId: string;
  categoryId: string;
  answer: string;
  charCount: number;
  lastUpdated: Date;
}
```

### 4. UI/UX Design

#### Main Story Page Layout
- **Header Section**: 
  - Title: "Povestea ta - Construiește-ți narațiunea"
  - Overall progress bar showing completion percentage
  - Minimum requirement notice (50% pentru aprobare)

- **Category Navigation**:
  - Tab-based navigation with icons
  - Each tab shows category completion (e.g., "2/3 completate")
  - Visual indicators for completed categories

- **Question Display**:
  - One question per card within each category
  - Character counter (live update)
  - Quality indicators:
    - Red: < 100 characters
    - Yellow: 100-150 characters
    - Green: 150+ characters
  - Save status indicator (Saving... / Saved / Error)

- **Interactive Features**:
  - Auto-save after 2 seconds of inactivity
  - "Vezi exemplu" (See example) button per question
  - Smooth transitions between categories
  - Toast notifications for save status

### 5. Completion Tracking Logic

```typescript
// Calculate story completion percentage
function calculateStoryCompletion(answers: StoryAnswer[]): number {
  const totalQuestions = 18;
  const minimumRequired = 9; // 50% of questions
  
  // Count questions with valid answers (>= 100 chars)
  const validAnswers = answers.filter(a => a.charCount >= 100).length;
  
  // Calculate percentage based on minimum requirement
  if (validAnswers >= minimumRequired) {
    return 100; // Section is complete
  }
  
  return Math.round((validAnswers / minimumRequired) * 100);
}

// Calculate category-specific completion
function calculateCategoryCompletion(categoryId: string, answers: StoryAnswer[]): {
  answered: number;
  total: number;
  percentage: number;
} {
  const categoryAnswers = answers.filter(a => a.categoryId === categoryId);
  const categoryQuestions = getQuestionsByCategory(categoryId);
  const validAnswers = categoryAnswers.filter(a => a.charCount >= 100).length;
  
  return {
    answered: validAnswers,
    total: categoryQuestions.length,
    percentage: Math.round((validAnswers / categoryQuestions.length) * 100)
  };
}
```

### 6. Implementation Steps

#### Week 1: Foundation
1. **Database Setup**:
   - Create migration for `ap_athlete_story_answers` table
   - Add indexes for performance
   - Test cascade delete functionality

2. **Backend Infrastructure**:
   - Create data access layer functions
   - Implement use cases for CRUD operations
   - Create server actions with validation

3. **Question Configuration**:
   - Define all 18 questions in constants file
   - Add metadata (category, requirements)
   - Prepare example answers

#### Week 2: UI Implementation
1. **Main Page Components**:
   - Build category navigation system
   - Create question card component
   - Implement progress tracking UI

2. **Interactivity**:
   - Add auto-save functionality with debouncing
   - Implement character counting
   - Create quality indicators

3. **Integration**:
   - Connect to profile completion tracking
   - Update dashboard to reflect story progress
   - Test with existing athlete flow

### 7. User Experience Flow

1. **First Visit**:
   - Welcome message explaining the story feature
   - Category overview with question counts
   - Start with first category automatically

2. **Question Interaction**:
   - Click on category tab to view questions
   - Type answer with live character count
   - See quality indicator change colors
   - Auto-save triggers after pause

3. **Progress Tracking**:
   - Category tabs show completion status
   - Overall progress bar updates in real-time
   - Dashboard card reflects completion

4. **Completion Celebration**:
   - Modal appears when 50% threshold reached
   - Encourage completing remaining questions
   - Option to review all answers

### 8. Technical Considerations

#### Performance Optimization
- Debounced auto-save (2-second delay)
- Optimistic UI updates
- Lazy load categories not in view
- Cache answers in session storage

#### Error Handling
- Network failure recovery
- Conflict resolution for concurrent edits
- Validation on both client and server
- Graceful degradation

#### Security
- Server-side validation for all inputs
- XSS prevention with proper sanitization
- Rate limiting on save actions
- User can only edit own stories

### 9. Integration Points

#### Profile Completion System
```typescript
// Update profile completion calculation
async function getStoryCompletion(userId: number): Promise<number> {
  const answers = await getStoryAnswers(userId);
  return calculateStoryCompletion(answers);
}
```

#### Dashboard Integration
- Update dashboard to show story completion
- Enable "Send for Approval" when all sections complete
- Show story preview in athlete public profile

### 10. Testing Strategy

1. **Unit Tests**:
   - Progress calculation logic
   - Character counting
   - Auto-save debouncing

2. **Integration Tests**:
   - Save/retrieve flow
   - Category navigation
   - Completion tracking

3. **E2E Tests**:
   - Complete story flow
   - Mobile responsiveness
   - Error scenarios

### 11. Success Metrics

- **Engagement Rate**: % of athletes who start story section
- **Completion Rate**: % who reach 50% threshold
- **Average Answers**: Number of questions answered per athlete
- **Quality Score**: Average character count per answer
- **Time to Complete**: Average time to reach 50%

### 12. Future Enhancements

1. **AI Writing Assistant**: Help athletes overcome writer's block
2. **Story Templates**: Pre-written examples by sport type
3. **Media Integration**: Attach photos to specific stories
4. **Public Story Page**: Beautiful display of athlete stories
5. **Story Sharing**: Social media integration

## Conclusion

The Story Building System is designed to help athletes create authentic, emotional connections with their supporters. By guiding them through thoughtful questions and providing a smooth user experience, we enable athletes to share their journey in a compelling way that drives supporter engagement and donations.