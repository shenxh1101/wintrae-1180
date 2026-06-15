import type { GameState, MoodState, TimeSlot, Host, LiveStatus } from '@/types/game'

const PHASES_PER_SLOT = 3

function clampMood(value: number): number {
  return Math.max(0, Math.min(100, Math.round(value)))
}

export function startLive(state: GameState): Partial<GameState> {
  const liveStatus: LiveStatus = {
    isLive: true,
    currentSlotIndex: 0,
    currentPhase: 0,
    rating: 0,
    phaseRating: [],
  }
  return {
    gamePhase: 'live',
    liveStatus,
  }
}

export function advancePhase(state: GameState): Partial<GameState> {
  const { liveStatus } = state
  if (!liveStatus.isLive) return {}

  const nextPhase = liveStatus.currentPhase + 1

  if (nextPhase >= PHASES_PER_SLOT) {
    const nextSlotIndex = liveStatus.currentSlotIndex + 1

    if (nextSlotIndex >= state.schedule.length) {
      const nightRating = calculateNightRating(liveStatus.phaseRating)
      return {
        liveStatus: {
          ...liveStatus,
          isLive: false,
          currentPhase: 0,
          currentSlotIndex: nextSlotIndex,
          rating: nightRating,
        },
        nightRating,
        gamePhase: 'calls',
      }
    }

    return {
      liveStatus: {
        ...liveStatus,
        currentSlotIndex: nextSlotIndex,
        currentPhase: 0,
      },
    }
  }

  return {
    liveStatus: {
      ...liveStatus,
      currentPhase: nextPhase,
    },
  }
}

export function calculatePhaseRating(
  schedule: TimeSlot[],
  slotIndex: number,
  host: Host | null,
  mood: MoodState,
  equipmentBonus: number
): number {
  const slot = schedule[slotIndex]
  if (!slot || !slot.program) return 20

  let rating = slot.program.ratingBase

  if (host) {
    const biasMatch = Object.entries(host.moodBias).reduce((acc, [key, bias]) => {
      const moodValue = mood[key as keyof MoodState] ?? 50
      return acc + (bias ?? 0) * (moodValue / 100)
    }, 0)
    rating += biasMatch

    if (host.specialty.includes(slot.program.type)) {
      rating += 8
    }
  }

  const moodValues = Object.values(mood)
  const avgMood = moodValues.reduce((a, b) => a + b, 0) / moodValues.length
  rating += (avgMood - 50) * 0.1

  rating += equipmentBonus

  if (slot.ad) {
    rating -= slot.ad.reputationCost * 0.5
  }

  return Math.max(0, Math.min(100, Math.round(rating)))
}

export function applyMoodEffect(currentMood: MoodState, effect: Partial<MoodState>): MoodState {
  return {
    warmth: clampMood(currentMood.warmth + (effect.warmth ?? 0)),
    suspense: clampMood(currentMood.suspense + (effect.suspense ?? 0)),
    relaxation: clampMood(currentMood.relaxation + (effect.relaxation ?? 0)),
    passion: clampMood(currentMood.passion + (effect.passion ?? 0)),
  }
}

export function calculateNightRating(phaseRatings: number[]): number {
  if (phaseRatings.length === 0) return 0
  const sum = phaseRatings.reduce((a, b) => a + b, 0)
  return Math.round(sum / phaseRatings.length)
}

export function isLiveComplete(state: GameState): boolean {
  const { liveStatus } = state
  if (!liveStatus.isLive && liveStatus.currentSlotIndex >= state.schedule.length) {
    return true
  }
  return false
}
