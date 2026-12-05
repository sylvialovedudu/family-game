export const DECADES = ['1960', '1970', '1980', '1990', '2000', '2010'] as const

export type Decade = (typeof DECADES)[number]
export type TeamCount = 2 | 3 | 4
export type PictureKind = 'tvb' | 'hongkong'

export type PictureQuestion = {
  id: string
  kind: PictureKind
  answer: string
  hints: string[]
  mediaId: string
  fileName: string
}

export type SongQuestion = {
  id: string
  kind: 'song'
  decade: Decade
  title: string
  artist: string
  hints: string[]
  mediaId: string
  fileName: string
}

export type Question = PictureQuestion | SongQuestion

export type Settings = {
  teamCount: TeamCount
  teamNames: [string, string, string, string]
  seconds: number
  totals: [number, number, number, number]
}

export const DEFAULT_SETTINGS: Settings = {
  teamCount: 2,
  teamNames: ['紅隊', '藍隊', '綠隊', '橙隊'],
  seconds: 60,
  totals: [0, 0, 0, 0],
}

export const DECADE_LABEL: Record<Decade, string> = {
  '1960': '1960 年代',
  '1970': '1970 年代',
  '1980': '1980 年代',
  '1990': '1990 年代',
  '2000': '2000 年代',
  '2010': '2010 年代',
}

export function isDecade(value: unknown): value is Decade {
  return typeof value === 'string' && (DECADES as readonly string[]).includes(value)
}

export function isQuestion(value: unknown): value is Question {
  if (!value || typeof value !== 'object') return false
  const item = value as Partial<Question>
  if (typeof item.id !== 'string' || typeof item.mediaId !== 'string') return false
  if (typeof item.fileName !== 'string' || !Array.isArray(item.hints)) return false
  if (!item.hints.every((hint) => typeof hint === 'string')) return false
  if (item.kind === 'tvb' || item.kind === 'hongkong') {
    return typeof item.answer === 'string'
  }
  if (item.kind === 'song') {
    return typeof item.title === 'string' && typeof item.artist === 'string' && isDecade(item.decade)
  }
  return false
}

export function cleanHints(hints: string[]) {
  return hints.map((hint) => hint.trim()).filter(Boolean).slice(0, 3)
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
