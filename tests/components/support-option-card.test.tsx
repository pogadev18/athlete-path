import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { SupportOptionCard } from '@/components/support-flow/components/support-option-card'
import { describe, vi, beforeEach, it, expect } from 'vitest'

describe('SupportOptionCard', () => {
  const mockOption = {
    title: 'Suporter',
    price: 10,
    priceId: 'price_suporter',
    benefits: ['Benefit 1', 'Benefit 2']
  }

  const mockSelect = vi.fn()

  beforeEach(() => {
    mockSelect.mockClear()
  })

  it('renders correctly', () => {
    render(<SupportOptionCard option={mockOption} isSelected={false} onSelect={mockSelect} />)

    expect(screen.getByText('Suporter')).toBeDefined()
    expect(screen.getByText('10€')).toBeDefined()
    expect(screen.getByText('Benefit 1')).toBeDefined()
    expect(screen.getByText('Benefit 2')).toBeDefined()
  })

  it('calls onSelect when clicked', async () => {
    render(<SupportOptionCard option={mockOption} isSelected={false} onSelect={mockSelect} />)

    await userEvent.click(screen.getByText('Suporter'))
    expect(mockSelect).toHaveBeenCalledWith(mockOption)
  })
})
