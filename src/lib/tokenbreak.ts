import { exercises, type Exercise, type Category, type Lang } from '../data/exercises'

export type TimeOption = 5 | 15 | 30
export type { Lang }

export function generateRoutine(minutes: TimeOption): Exercise[] {
  const totalSeconds = minutes * 60
  const pool = [...exercises]
  const routine: Exercise[] = []
  let accumulated = 0
  let lastCategory: Category | null = null

  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[pool[i], pool[j]] = [pool[j], pool[i]]
  }

  for (const exercise of pool) {
    if (accumulated >= totalSeconds) break
    if (exercise.category === lastCategory) continue
    routine.push(exercise)
    accumulated += exercise.duration
    lastCategory = exercise.category
  }

  return routine
}

export function formatDuration(seconds: number): string {
  if (seconds < 60) return `${seconds}s`
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return s > 0 ? `${m}m ${s}s` : `${m}m`
}

export function totalDuration(routine: Exercise[]): number {
  return routine.reduce((sum, ex) => sum + ex.duration, 0)
}
