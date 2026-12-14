export type TeamCount = 2 | 3 | 4
export type PictureKind = 'tvb' | 'hongkong' | 'name'
export type GameKind = PictureKind
export const ROUND_SIZES = [5, 10, 20] as const
export type RoundSize = (typeof ROUND_SIZES)[number]
export const TIME_PRESETS = [60, 180, 300] as const
export type TimePreset = (typeof TIME_PRESETS)[number]

export type PictureQuestion = {
  id: string
  kind: PictureKind
  answer: string
  hints: string[]
  mediaId: string
  fileName: string
  publicPath?: string
}

export type Question = PictureQuestion

export type Settings = {
  teamCount: TeamCount
  teamNames: [string, string, string, string]
  seconds: TimePreset
  timed: boolean
  roundSize: RoundSize
  totals: [number, number, number, number]
}

export const DEFAULT_SETTINGS: Settings = {
  teamCount: 2,
  teamNames: ['紅隊', '藍隊', '綠隊', '橙隊'],
  seconds: 60,
  timed: true,
  roundSize: 10,
  totals: [0, 0, 0, 0],
}

export const GAME_TITLE: Record<PictureKind, string> = {
  tvb: '猜 TVB 劇集',
  hongkong: '猜舊時香港',
  name: '猜我的名字',
}

export function isRoundSize(value: unknown): value is RoundSize {
  return typeof value === 'number' && (ROUND_SIZES as readonly number[]).includes(value)
}

export function isTimePreset(value: unknown): value is TimePreset {
  return typeof value === 'number' && (TIME_PRESETS as readonly number[]).includes(value)
}

export function isQuestion(value: unknown): value is Question {
  if (!value || typeof value !== 'object') return false
  const item = value as Partial<Question>
  if (typeof item.id !== 'string' || typeof item.mediaId !== 'string') return false
  if (typeof item.fileName !== 'string' || !Array.isArray(item.hints)) return false
  if (!item.hints.every((hint) => typeof hint === 'string')) return false
  if (item.publicPath !== undefined && typeof item.publicPath !== 'string') return false
  if (item.kind === 'tvb' || item.kind === 'hongkong' || item.kind === 'name') {
    return typeof item.answer === 'string'
  }
  return false
}

export const MAX_HINTS_PER_QUESTION = 1

export function cleanHints(hints: string[]) {
  return hints.map((hint) => hint.trim()).filter(Boolean).slice(0, MAX_HINTS_PER_QUESTION)
}

export function formatDuration(totalSeconds: number) {
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  if (minutes === 0) return `${seconds} 秒`
  if (seconds === 0) return `${minutes} 分鐘`
  return `${minutes} 分 ${seconds} 秒`
}

export function formatClock(totalSeconds: number) {
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  return `${minutes}:${seconds.toString().padStart(2, '0')}`
}

export function shuffle<T>(items: T[]) {
  const copy = [...items]
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(Math.random() * (index + 1))
    const current = copy[index]
    copy[index] = copy[swap]
    copy[swap] = current
  }
  return copy
}

export function winnerText(names: string[], scores: number[]) {
  const best = Math.max(0, ...scores)
  if (best === 0) return '這一輪未有人得分'
  const winners = names.filter((_, index) => scores[index] === best)
  if (winners.length === 1) return `${winners[0]}勝出`
  return `${winners.join('、')}平手`
}