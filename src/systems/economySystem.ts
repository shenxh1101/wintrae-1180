import type { GameState, Equipment } from '@/types/game'

export function calculateNightRevenue(nightRating: number, adRevenue: number, reputation: number): number {
  const ratingMultiplier = nightRating / 50
  const reputationMultiplier = 1 + reputation * 0.02
  const baseRevenue = 50 * ratingMultiplier * reputationMultiplier
  return Math.round(baseRevenue + adRevenue)
}

export function calculateEquipmentBonus(equipment: Equipment[]): number {
  return equipment
    .filter(e => e.owned)
    .reduce((total, e) => total + e.ratingBonus * e.level, 0)
}

export function canAfford(funds: number, cost: number): boolean {
  return funds >= cost
}

export function purchaseEquipment(state: GameState, equipmentId: string): Partial<GameState> | null {
  const equipment = state.equipment.find(e => e.id === equipmentId)
  if (!equipment || equipment.owned) return null
  if (!canAfford(state.funds, equipment.cost)) return null

  const newEquipment = state.equipment.map(e =>
    e.id === equipmentId ? { ...e, owned: true } : e
  )

  return {
    funds: state.funds - equipment.cost,
    equipment: newEquipment,
  }
}

export function upgradeEquipment(state: GameState, equipmentId: string): Partial<GameState> | null {
  const equipment = state.equipment.find(e => e.id === equipmentId)
  if (!equipment || !equipment.owned) return null
  if (equipment.level >= equipment.maxLevel) return null
  if (!canAfford(state.funds, equipment.upgradeCost)) return null

  const newEquipment = state.equipment.map(e =>
    e.id === equipmentId
      ? { ...e, level: e.level + 1, upgradeCost: Math.round(e.upgradeCost * 1.5) }
      : e
  )

  return {
    funds: state.funds - equipment.upgradeCost,
    equipment: newEquipment,
  }
}

export function unlockProgram(state: GameState, programId: string): Partial<GameState> | null {
  if (state.unlockedPrograms.includes(programId)) return null
  const cost = 200
  if (!canAfford(state.funds, cost)) return null

  return {
    funds: state.funds - cost,
    unlockedPrograms: [...state.unlockedPrograms, programId],
  }
}

export function unlockMusic(state: GameState, musicId: string): Partial<GameState> | null {
  if (state.unlockedMusic.includes(musicId)) return null
  const cost = 150
  if (!canAfford(state.funds, cost)) return null

  return {
    funds: state.funds - cost,
    unlockedMusic: [...state.unlockedMusic, musicId],
  }
}

export function calculateSettlement(state: GameState): {
  revenue: number
  ratingChange: number
  reputationChange: number
  listenerChange: number
} {
  const { nightRating, adRevenue, reputation, totalListeners } = state
  const revenue = calculateNightRevenue(nightRating, adRevenue, reputation)

  let ratingChange = 0
  if (nightRating >= 80) ratingChange = 3
  else if (nightRating >= 60) ratingChange = 1
  else if (nightRating < 40) ratingChange = -2
  else if (nightRating < 20) ratingChange = -5

  let reputationChange = 0
  if (nightRating >= 75) reputationChange = 2
  else if (nightRating >= 50) reputationChange = 1
  else if (nightRating < 30) reputationChange = -2

  const listenerMultiplier = nightRating >= 60 ? 1 + (nightRating - 60) * 0.005 : 1 - (60 - nightRating) * 0.003
  const listenerChange = Math.round(totalListeners * (listenerMultiplier - 1))

  return { revenue, ratingChange, reputationChange, listenerChange }
}
