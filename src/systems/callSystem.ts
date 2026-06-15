import type { GameState, CallEvent, DialogueOption, DialogueNode } from '@/types/game'

export function shouldTriggerCall(state: GameState): boolean {
  const { day, mood } = state
  const avgMood = (mood.warmth + mood.suspense + mood.relaxation + mood.passion) / 4
  const baseChance = 0.3 + day * 0.02
  const moodBonus = (avgMood - 50) * 0.003
  const chance = Math.min(0.85, baseChance + moodBonus)
  return Math.random() < chance
}

export function selectCallEvent(calls: CallEvent[], day: number): CallEvent | null {
  const eligible = calls.filter(call => call.minDay <= day)
  if (eligible.length === 0) return null
  const index = Math.floor(Math.random() * eligible.length)
  return eligible[index]
}

export function processDialogueChoice(option: DialogueOption, state: GameState): Partial<GameState> {
  const { mood, callSatisfaction, endingFlags } = state
  const newMood = {
    warmth: Math.max(0, Math.min(100, mood.warmth + (option.moodEffect.warmth ?? 0))),
    suspense: Math.max(0, Math.min(100, mood.suspense + (option.moodEffect.suspense ?? 0))),
    relaxation: Math.max(0, Math.min(100, mood.relaxation + (option.moodEffect.relaxation ?? 0))),
    passion: Math.max(0, Math.min(100, mood.passion + (option.moodEffect.passion ?? 0))),
  }
  const newSatisfaction = Math.max(0, callSatisfaction + option.satisfactionChange)
  const newEndingFlags = option.endingFlag
    ? { ...endingFlags, [option.endingFlag]: true }
    : endingFlags

  return {
    mood: newMood,
    callSatisfaction: newSatisfaction,
    currentDialogueNodeId: option.nextNodeId,
    endingFlags: newEndingFlags,
  }
}

export function endCall(state: GameState): Partial<GameState> {
  const { activeCall, callSatisfaction, reputation, totalCallsHandled, perfectCalls } = state
  if (!activeCall) return {}

  const level = getCallSatisfactionLevel(callSatisfaction)
  let reputationGain = 0
  switch (level) {
    case 'perfect':
      reputationGain = activeCall.reputationReward * 2
      break
    case 'good':
      reputationGain = activeCall.reputationReward
      break
    case 'neutral':
      reputationGain = Math.floor(activeCall.reputationReward * 0.5)
      break
    case 'bad':
      reputationGain = -1
      break
  }

  const isPerfect = level === 'perfect'

  return {
    activeCall: null,
    currentDialogueNodeId: null,
    callSatisfaction: 0,
    reputation: Math.max(0, reputation + reputationGain),
    totalCallsHandled: totalCallsHandled + 1,
    perfectCalls: isPerfect ? perfectCalls + 1 : perfectCalls,
  }
}

export function getCallSatisfactionLevel(satisfaction: number): 'perfect' | 'good' | 'neutral' | 'bad' {
  if (satisfaction >= 90) return 'perfect'
  if (satisfaction >= 60) return 'good'
  if (satisfaction >= 30) return 'neutral'
  return 'bad'
}
