import { SupportSelection } from '@/components/support-flow/steps/support-selection'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { CheckoutCampaignButton } from '@/components/stripe/campaign-button/checkout-campaign-button'
import { ReactNode } from 'react'
import { object } from 'zod'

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
    name: 'Paul și Mircea Popoacă',
    imageSrc: '/paul_mircea.png',
    imageAlt: 'Paul și Mircea',
    club: 'Dinamo',
    age: '16',
    sport: 'Tennis',
    dream: 'Ne dorim să jucăm la un turneu ITF, pe lună, în străinătate, pentru acumulare de experiență și puncte.',
    buttonText: 'Susține performanța lui Paul și Mircea',
    campaign: {
      id: 'paul-mircea',
      amountRaised: 0,
      isRunning: true,
      endDate: '2025-04-01', // YYYY-MM-DD
      objective: 'Participarea turnee ITF',
      needs: [
        { title: 'Deplasare la turneu', amount: 600 },
        { title: 'Cazare pentru turneu', amount: 1000 }
      ]
    }
  }

  const mockOnBack = vi.fn()
  const mockOnContinue = vi.fn()

  it('starts with disabled button', () => {
    render(<SupportSelection athlete={mockAthlete} onBack={mockOnBack} onContinue={mockOnContinue} />)

    const button = screen.getByTestId('checkout-button')
    expect(button).toHaveProperty('disabled', true)
  })

  it('enables button when a package is selected', async () => {
    render(<SupportSelection athlete={mockAthlete} onBack={mockOnBack} onContinue={mockOnContinue} />)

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
    render(<SupportSelection athlete={mockAthlete} onBack={mockOnBack} onContinue={mockOnContinue} />)

    // Find the custom amount input and enter a value
    const input = screen.getByPlaceholderText(/ex: "12€"/i)
    await userEvent.clear(input)
    await userEvent.type(input, '25')

    // Button should be enabled
    expect(screen.getByTestId('checkout-button')).not.toHaveProperty('disabled')
    expect(screen.getByTestId('checkout-button')).toContain('25€')
  })

  it('shows error for invalid amount', async () => {
    render(<SupportSelection athlete={mockAthlete} onBack={mockOnBack} onContinue={mockOnContinue} />)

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
