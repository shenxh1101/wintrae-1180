export interface MoodState {
  warmth: number
  suspense: number
  relaxation: number
  passion: number
}

export interface Host {
  id: string
  name: string
  voiceStyle: string
  specialty: string[]
  moodBias: Partial<MoodState>
  ability: string
  abilityDesc: string
  description: string
}

export interface Program {
  id: string
  name: string
  type: string
  moodEffect: Partial<MoodState>
  ratingBase: number
  description: string
  unlocked: boolean
}

export interface MusicPack {
  id: string
  name: string
  style: string
  moodEffect: Partial<MoodState>
  description: string
  unlocked: boolean
}

export interface AdType {
  id: string
  name: string
  revenue: number
  reputationCost: number
  description: string
}

export interface CallerInfo {
  name: string
  region: string
  emotion: string
  avatar: string
}

export interface DialogueOption {
  text: string
  nextNodeId: string
  moodEffect: Partial<MoodState>
  satisfactionChange: number
  endingFlag?: string
}

export interface DialogueNode {
  id: string
  text: string
  options: DialogueOption[]
  isEnd?: boolean
}

export interface CallEvent {
  id: string
  caller: CallerInfo
  topic: string
  dialogueTree: DialogueNode[]
  satisfactionReward: number
  reputationReward: number
  minDay: number
}

export interface EventOption {
  text: string
  consequence: string
  fundsChange: number
  ratingChange: number
  reputationChange: number
}

export interface EmergencyEvent {
  id: string
  title: string
  description: string
  options: EventOption[]
  timeLimit: number
  minDay: number
}

export interface Equipment {
  id: string
  name: string
  type: string
  cost: number
  ratingBonus: number
  effect: string
  effectDesc: string
  owned: boolean
  level: number
  maxLevel: number
  upgradeCost: number
}

export interface Task {
  id: string
  title: string
  description: string
  type: string
  target: number
  reward: string
  rewardDesc: string
  completed: boolean
}

export interface TimeSlot {
  time: string
  label: string
  program: Program | null
  ad: AdType | null
}

export interface ListenerGroup {
  id: string
  name: string
  region: string
  count: number
  satisfaction: number
  preferences: string[]
  unlocked: boolean
  unlockRequirement: number
}

export interface LiveStatus {
  isLive: boolean
  currentSlotIndex: number
  currentPhase: number
  rating: number
  phaseRating: number[]
}

export interface GameState {
  day: number
  funds: number
  reputation: number
  totalListeners: number
  listeners: ListenerGroup[]
  currentHost: Host | null
  schedule: TimeSlot[]
  mood: MoodState
  liveStatus: LiveStatus
  equipment: Equipment[]
  unlockedPrograms: string[]
  unlockedMusic: string[]
  completedTasks: string[]
  endingFlags: Record<string, boolean>
  gamePhase: 'menu' | 'schedule' | 'live' | 'calls' | 'settlement' | 'ending'
  activeCall: CallEvent | null
  activeEvent: EmergencyEvent | null
  currentDialogueNodeId: string | null
  callSatisfaction: number
  nightRating: number
  adRevenue: number
  highestRating: number
  totalCallsHandled: number
  perfectCalls: number
  consecutiveHighRating: number
}

export interface SaveData {
  version: number
  slot: number
  timestamp: number
  state: GameState
}
