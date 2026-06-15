import type { GameState, SaveData } from '@/types/game'

const SAVE_KEY_PREFIX = 'midnight_radio_save_'
const SAVE_VERSION = 1
const MAX_SLOTS = 3

export function saveGame(state: GameState, slot: number): void {
  if (slot < 0 || slot >= MAX_SLOTS) return
  const saveData: SaveData = {
    version: SAVE_VERSION,
    slot,
    timestamp: Date.now(),
    state,
  }
  try {
    const key = `${SAVE_KEY_PREFIX}${slot}`
    localStorage.setItem(key, JSON.stringify(saveData))
  } catch {
    return
  }
}

export function loadGame(slot: number): GameState | null {
  if (slot < 0 || slot >= MAX_SLOTS) return null
  try {
    const key = `${SAVE_KEY_PREFIX}${slot}`
    const raw = localStorage.getItem(key)
    if (!raw) return null
    const data: SaveData = JSON.parse(raw)
    if (data.version !== SAVE_VERSION) return null
    return data.state
  } catch {
    return null
  }
}

export function deleteSave(slot: number): void {
  if (slot < 0 || slot >= MAX_SLOTS) return
  try {
    const key = `${SAVE_KEY_PREFIX}${slot}`
    localStorage.removeItem(key)
  } catch {
    return
  }
}

export function getSaveList(): (SaveData | null)[] {
  const saves: (SaveData | null)[] = []
  for (let i = 0; i < MAX_SLOTS; i++) {
    try {
      const key = `${SAVE_KEY_PREFIX}${i}`
      const raw = localStorage.getItem(key)
      if (raw) {
        const data: SaveData = JSON.parse(raw)
        saves.push(data)
      } else {
        saves.push(null)
      }
    } catch {
      saves.push(null)
    }
  }
  return saves
}

export function hasSaveData(slot: number): boolean {
  if (slot < 0 || slot >= MAX_SLOTS) return false
  try {
    const key = `${SAVE_KEY_PREFIX}${slot}`
    return localStorage.getItem(key) !== null
  } catch {
    return false
  }
}
