import type { GameState, EmergencyEvent, EventOption } from '@/types/game'

export function shouldTriggerEvent(state: GameState): boolean {
  const { day } = state
  const baseChance = 0.1 + day * 0.005
  const chance = Math.min(0.35, baseChance)
  return Math.random() < chance
}

export function selectEvent(events: EmergencyEvent[], day: number): EmergencyEvent | null {
  const eligible = events.filter(event => event.minDay <= day)
  if (eligible.length === 0) return null
  const index = Math.floor(Math.random() * eligible.length)
  return eligible[index]
}

export function processEventChoice(option: EventOption, state: GameState): Partial<GameState> {
  const { funds, reputation, nightRating } = state

  const newFunds = Math.max(0, funds + option.fundsChange)
  const newReputation = Math.max(0, reputation + option.reputationChange)
  const newRating = Math.max(0, Math.min(100, nightRating + option.ratingChange))

  return {
    funds: newFunds,
    reputation: newReputation,
    nightRating: newRating,
    activeEvent: null,
  }
}
