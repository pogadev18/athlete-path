# Specialist & Partner Recommendations for Campaigns

## Overview

This document outlines the implementation of a feature that allows AthletePath to recommend specialists, medical clinics, nutrition partners, and other service providers to athletes during campaign creation. Athletes can easily add these recommended costs to their campaigns with a single checkbox click.

## Business Logic

### Purpose
1. **Simplify Campaign Creation**: Athletes can quickly add professional services without manually entering details
2. **Quality Partnerships**: Promote vetted specialists and partners who can help athletes
3. **Revenue Opportunity**: Potential for partnership agreements with service providers
4. **Athlete Support**: Connect athletes with essential services for their development

### User Experience

#### During Campaign Creation
1. In the budget step, athletes see a "Recomandări de la Athlete Path" section
2. Partner cards display:
   - Profile image
   - Name and specialization
   - Service cost
   - Checkbox to add/remove
   - Info button for details
3. Checking a box instantly adds the service to campaign costs
4. Unchecking removes it from the list
5. Total campaign cost updates automatically

#### During Campaign Editing
1. Same interface as creation
2. If a campaign already includes a partner service, the checkbox appears pre-checked
3. Athletes can add/remove partner services during edit (if campaign allows editing)

### Partner Types
- **Specialists**: Sports psychologists, mental coaches
- **Medical Clinics**: Sports medicine, physiotherapy, recovery
- **Nutrition**: Meal plans, supplements, nutritionists
- **Equipment**: Specialized sports equipment providers
- **Training**: Coaches, training camps, facilities

## Technical Implementation

### Data Structure

```typescript
// Partner recommendation interface
interface PartnerRecommendation {
  id: string                    // Unique identifier
  name: string                  // Partner's full name/business name
  displayName: string           // Display name with title (e.g., "Mihaela Vornicu - Psiholog sportiv")
  category: PartnerCategory     // Type of partner
  costTitle: string            // Title that appears in campaign needs
  description: string          // Detailed description for info modal
  imageUrl: string            // Full URL to partner's image
  amountCents: number         // Cost in cents (e.g., 6000 = 60 EUR)
  isActive: boolean           // Enable/disable partner visibility
  order: number               // Display order in the list
}

type PartnerCategory = 
  | 'specialist' 
  | 'clinic' 
  | 'nutrition' 
  | 'equipment' 
  | 'training'
  | 'other'
```

### Database Storage

**No schema changes required!** Partner costs are stored in the existing `ap_campaign_needs` table:

```sql
-- Example entry when Mihaela's service is selected:
INSERT INTO ap_campaign_needs (campaign_id, title, amount_cents, order_index)
VALUES (
  123, 
  'Consultație psihologie sportivă - Mihaela Vornicu',
  6000,
  1
);
```

### File Structure

```
src/
├── lib/
│   └── specialists.ts          # Partner data and utilities
├── components/
│   └── campaign/
│       ├── specialist-recommendations.tsx  # Main component
│       └── specialist-info-dialog.tsx      # Info modal
└── app/dashboard/athlete/campaigns/
    ├── new/components/
    │   └── campaign-budget-step.tsx       # Integration point
    └── [campaignId]/edit/components/
        └── campaign-edit-form.tsx         # Integration point
```

### Implementation Steps

#### 1. Create Partner Data Store (`src/lib/specialists.ts`)

```typescript
import { env } from '@/env'

export const PARTNER_RECOMMENDATIONS: PartnerRecommendation[] = [
  {
    id: 'mihaela-vornicu',
    name: 'Mihaela Vornicu',
    displayName: 'Mihaela Vornicu - Psiholog sportiv',
    category: 'specialist',
    costTitle: 'Consultație psihologie sportivă - Mihaela Vornicu',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit...',
    imageUrl: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/team/mihaela_vornicu.jpeg`,
    amountCents: 6000, // 60 EUR
    isActive: true,
    order: 1
  }
  // Future partners can be added here
]

export function getActivePartners(): PartnerRecommendation[] {
  return PARTNER_RECOMMENDATIONS
    .filter(partner => partner.isActive)
    .sort((a, b) => a.order - b.order)
}
```

#### 2. Create Recommendation Component (`src/components/campaign/specialist-recommendations.tsx`)

```typescript
interface SpecialistRecommendationsProps {
  selectedPartners: string[]  // Array of partner IDs
  onTogglePartner: (partner: PartnerRecommendation, isSelected: boolean) => void
}
```

Component features:
- Display partner cards in a grid
- Handle checkbox state
- Show partner details in modal
- Mobile-responsive design

#### 3. Integration with Campaign Forms

**Budget Step Integration:**
- Add component between budget items list and "Add costs" button
- When checkbox is checked: Add to needs array
- When unchecked: Remove from needs array by matching title

**Edit Form Integration:**
- On mount: Check existing needs for partner titles
- Pre-select checkboxes for found partners
- Handle state synchronization

### State Management

```typescript
// In campaign-budget-step.tsx
const [selectedPartners, setSelectedPartners] = useState<string[]>([])

// On component mount, check existing needs
useEffect(() => {
  const partnerIds = data.needs
    .map(need => {
      const partner = PARTNER_RECOMMENDATIONS.find(p => p.costTitle === need.title)
      return partner?.id
    })
    .filter(Boolean) as string[]
  
  setSelectedPartners(partnerIds)
}, [data.needs])

// Handle partner toggle
const handleTogglePartner = (partner: PartnerRecommendation, isSelected: boolean) => {
  if (isSelected) {
    // Add to needs
    updateData({
      needs: [...data.needs, {
        title: partner.costTitle,
        amountCents: partner.amountCents
      }]
    })
    setSelectedPartners([...selectedPartners, partner.id])
  } else {
    // Remove from needs
    updateData({
      needs: data.needs.filter(need => need.title !== partner.costTitle)
    })
    setSelectedPartners(selectedPartners.filter(id => id !== partner.id))
  }
}
```

### UI/UX Considerations

1. **Partner Card Design**:
   - Clean, professional appearance
   - Clear pricing display
   - Accessible checkbox with proper labels
   - Smooth hover effects

2. **Info Dialog**:
   - Partner image and credentials
   - Service description
   - Contact information (if applicable)
   - Clear pricing information

3. **Mobile Optimization**:
   - Stack cards vertically on small screens
   - Touch-friendly checkbox areas
   - Responsive image sizing

### Future Enhancements

1. **Partner Portal**: Allow partners to update their information
2. **Analytics**: Track which partners are most selected
3. **Dynamic Pricing**: Support variable pricing based on services
4. **Booking Integration**: Direct booking links for selected partners
5. **Reviews**: Show athlete reviews of partners
6. **Categories**: Filter partners by type
7. **Regional Partners**: Show partners based on athlete location

### Security Considerations

1. **Data Validation**: Ensure partner costs are within allowed ranges
2. **Image Security**: Validate and sanitize image URLs
3. **XSS Prevention**: Sanitize all partner descriptions
4. **Access Control**: Only active campaigns can add partner costs

### Testing Strategy

1. **Unit Tests**:
   - Partner data utilities
   - Component state management
   - Cost calculations

2. **Integration Tests**:
   - Campaign creation with partners
   - Campaign editing with existing partner costs
   - Total cost calculations

3. **E2E Tests**:
   - Full campaign creation flow
   - Partner selection/deselection
   - Form submission

### Monitoring

Track:
- Partner selection rates
- Most/least popular partners
- Conversion impact
- User feedback

This implementation provides a scalable, maintainable solution that enhances the campaign creation experience while opening opportunities for strategic partnerships.