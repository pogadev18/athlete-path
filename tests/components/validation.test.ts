import { describe, it, expect } from 'vitest'

type ValidationError = {
  message: string
  type: 'error' | 'warning'
}

const validateAmount = (value: string): ValidationError | null => {
  if (!value) return null

  const numValue = Number(value)

  if (isNaN(numValue)) {
    return { message: 'Te rugăm să introduci un număr valid', type: 'error' }
  }

  if (numValue <= 0) {
    return { message: 'Suma trebuie să fie mai mare decât 0', type: 'error' }
  }

  if (numValue < 5) {
    return { message: 'Suma minimă este de 5€', type: 'error' }
  }

  if (numValue > 10000) {
    return {
      message: 'În prezent, acceptăm donații de maxim 10,000€',
      type: 'error'
    }
  }

  if (numValue < 10) {
    return {
      message: 'Îți sugerăm să alegi una dintre opțiunile predefinite pentru beneficii extra',
      type: 'warning'
    }
  }

  return null
}

describe('Amount validation', () => {
  it('returns null for valid amounts', () => {
    expect(validateAmount('10')).toBeNull()
    expect(validateAmount('30')).toBeNull()
    expect(validateAmount('50')).toBeNull()
    expect(validateAmount('25')).toBeNull()
  })

  it('returns error for invalid number', () => {
    const result = validateAmount('abc')
    expect(result?.type).toBe('error')
    expect(result?.message).toContain('Te rugăm să introduci un număr valid')
  })

  it('returns error for negative amount', () => {
    const result = validateAmount('-10')
    expect(result?.type).toBe('error')
    expect(result?.message).toContain('Suma trebuie să fie mai mare decât 0')
  })

  it('returns error for too small amount', () => {
    const result = validateAmount('3')
    expect(result?.type).toBe('error')
    expect(result?.message).toContain('Suma minimă este de 5€')
  })

  it('returns error for too large amount', () => {
    const result = validateAmount('20000')
    expect(result?.type).toBe('error')
    expect(result?.message).toContain('acceptăm donații de maxim 10,000€')
  })

  it('returns warning for amount below suggested packages', () => {
    const result = validateAmount('7')
    expect(result?.type).toBe('warning')
    expect(result?.message).toContain('Îți sugerăm să alegi una dintre opțiunile predefinite')
  })
})
