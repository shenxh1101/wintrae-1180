import type { TimeSlot, Program, AdType, Host } from '@/types/game'

const SLOT_CONFIGS: { time: string; label: string }[] = [
  { time: '22:00', label: '夜幕初临' },
  { time: '23:00', label: '深夜序曲' },
  { time: '00:00', label: '零点时刻' },
  { time: '01:00', label: '午夜低语' },
  { time: '02:00', label: '凌晨幽声' },
  { time: '03:00', label: '黎明之前' },
]

export function createEmptySchedule(): TimeSlot[] {
  return SLOT_CONFIGS.map(config => ({
    time: config.time,
    label: config.label,
    program: null,
    ad: null,
  }))
}

export function assignProgramToSlot(
  schedule: TimeSlot[],
  slotIndex: number,
  program: Program
): TimeSlot[] {
  if (slotIndex < 0 || slotIndex >= schedule.length) return schedule
  const newSchedule = schedule.map((slot, i) =>
    i === slotIndex ? { ...slot, program } : slot
  )
  return newSchedule
}

export function assignAdToSlot(
  schedule: TimeSlot[],
  slotIndex: number,
  ad: AdType
): TimeSlot[] {
  if (slotIndex < 0 || slotIndex >= schedule.length) return schedule
  const newSchedule = schedule.map((slot, i) =>
    i === slotIndex ? { ...slot, ad } : slot
  )
  return newSchedule
}

export function calculateScheduleBonus(schedule: TimeSlot[], host: Host | null): number {
  let bonus = 0

  const filledSlots = schedule.filter(slot => slot.program !== null)
  if (filledSlots.length === schedule.length) {
    bonus += 5
  }

  if (host) {
    for (const slot of schedule) {
      if (slot.program && host.specialty.includes(slot.program.type)) {
        bonus += 2
      }
    }
  }

  const programTypes = schedule
    .filter(slot => slot.program !== null)
    .map(slot => slot.program!.type)
  const uniqueTypes = new Set(programTypes)
  if (uniqueTypes.size >= 3 && programTypes.length >= 4) {
    bonus += 3
  }

  if (schedule[2] && schedule[2].program && schedule[2].program.type === 'special') {
    bonus += 2
  }

  return bonus
}

export function isScheduleComplete(schedule: TimeSlot[]): boolean {
  return schedule.every(slot => slot.program !== null)
}
