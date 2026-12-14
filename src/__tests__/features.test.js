import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { formatCountdown } from '../features.js'

describe('formatCountdown', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-12-14T10:00:00Z'))
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('formats 2 hours and 5 minutes remaining', () => {
    const endsAt = Date.now() + (2 * 60 + 5) * 60 * 1000
    expect(formatCountdown(endsAt)).toBe('02:05:00')
  })

  it('formats under 1 minute remaining', () => {
    const endsAt = Date.now() + 45 * 1000
    expect(formatCountdown(endsAt)).toBe('00:00:45')
  })

  it('returns Ended when the special has already ended', () => {
    const past = Date.now() - 10 * 1000
    expect(formatCountdown(past)).toBe('Ended')
    expect(formatCountdown(Date.now())).toBe('Ended')
  })
})
