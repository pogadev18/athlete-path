import { SupportSelection } from '@/components/support-flow/steps/support-selection'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { ReactNode } from 'react'

// Mock the CheckoutCampaignButton component
vi.mock('@/components/stripe/upgrade-button/checkout-campaign-button', () => ({
  CheckoutCampaignButton: ({ children, isDisabled }: { children: ReactNode; isDisabled: boolean }) => (
    <button disabled={isDisabled} data-testid="checkout-button">
      {children}
    </button>
  )
}))

describe('SupportSelection', () => {
  const mockAthlete = {
    id: 'paul-mircea',
    amountRaised: 0,
    isRunning: true,
    createdAt: '2025-01-01',
    endDate: '2025-05-18',
    objective: 'Participare turneu Republica Moldova J30 (19 Mai - 23 Mai 2025)',
    title: 'Test title',
    needs: [
      { title: 'Cazare', amount: 300 },
      { title: 'Transport', amount: 160 },
      { title: 'Masă', amount: 220 },
      { title: 'Racordaj rachete', amount: 60 },
      { title: 'Taxă înscriere turneu', amount: 130 }
    ],
    tournaments: ['Republica Moldova J30', 'Turneu Internațional'],
    athleteName: 'Paul și Mircea Popoacă',
    athleteId: 'paul-mircea-popoaca',
    athleteSport: 'Tennis',
    athleteClub: 'Dinamo',
    athleteAge: '16',
    athleteImageSrc: 'https://assets.athletepath.pro/images/athletes/paul_mircea/6.jpeg',
    athleteImageAlt: 'Paul și Mircea',
    dream:
      'Ne dorim să devenim „dublul de aur al României”, să participăm la un turneu Grand Slam și să ne reprezentăm țara la competiții internaționale.'
  }

  const mockOnBack = vi.fn()
  const mockOnContinue = vi.fn()

  it('starts with disabled button', () => {
    render(<SupportSelection campaign={mockAthlete} onBack={mockOnBack} onContinue={mockOnContinue} />)

    const button = screen.getByTestId('checkout-button')
    expect(button).toHaveProperty('disabled', true)
  })

  it('enables button when a package is selected', async () => {
    render(<SupportSelection campaign={mockAthlete} onBack={mockOnBack} onContinue={mockOnContinue} />)

    // Initially disabled
    expect(screen.getByTestId('checkout-button')).toHaveProperty('disabled', true)

    // Select a package
    await userEvent.click(screen.getByText('Suporter'))

    // Now button should be enabled
    expect(screen.getByTestId('checkout-button')).not.toHaveProperty('disabled')

    // Check that the button shows the right amount
    expect(screen.getByTestId('checkout-button')).toContain('10€')
  })

  it('enables button with valid custom amount', async () => {
    render(<SupportSelection campaign={mockAthlete} onBack={mockOnBack} onContinue={mockOnContinue} />)

    // Find the custom amount input and enter a value
    const input = screen.getByPlaceholderText(/ex: "12€"/i)
    await userEvent.clear(input)
    await userEvent.type(input, '25')

    // Button should be enabled
    expect(screen.getByTestId('checkout-button')).not.toHaveProperty('disabled')
    expect(screen.getByTestId('checkout-button')).toContain('25€')
  })

  it('shows error for invalid amount', async () => {
    render(<SupportSelection campaign={mockAthlete} onBack={mockOnBack} onContinue={mockOnContinue} />)

    // Enter invalid amount
    const input = screen.getByPlaceholderText(/ex: "12€"/i)
    await userEvent.clear(input)
    await userEvent.type(input, '3')

    // Should show error message
    expect(screen.getByText(/Suma minimă este de 5€/i)).toBeDefined()

    // Button should remain disabled
    expect(screen.getByTestId('checkout-button')).toHaveProperty('disabled', true)
  })
})
