import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { DEFAULT_HONGKONG_IDS, DEFAULT_HONGKONG_QUESTIONS } from './content/hongkong'
import { DEFAULT_NAME_IDS, DEFAULT_NAME_QUESTIONS } from './content/name'
import { DEFAULT_TVB_IDS, DEFAULT_TVB_QUESTIONS } from './content/tvb'
import { deleteMedia, saveMedia } from './storage'
import {
  cleanHints,
  DEFAULT_SETTINGS,
  isQuestion,
  isRoundSize,
  isTimePreset,
  type GameKind,
  type Question,
  type RoundSize,
  type Settings,
  type TeamCount,
  type TimePreset,
} from './types'

const LEGACY_QUESTIONS_KEY = 'family-game.questions'
const USER_QUESTIONS_KEY = 'family-game.user-questions'
const SETTINGS_KEY = 'family-game.settings'
const REMOVED_KEY = 'family-game.removed-ids'
const SEEN_KEY = 'family-game.seen-picture'

type SeenByKind = Record<GameKind, string[]>

type GameStateValue = {
  questions: Question[]
  settings: Settings
  seenByKind: SeenByKind
  setTeamCount: (count: TeamCount) => void
  setTeamName: (index: number, name: string) => void
  setSeconds: (seconds: TimePreset) => void
  setTimed: (timed: boolean) => void
  setRoundSize: (roundSize: RoundSize) => void
  addTotal: (index: number) => void
  adjustTotal: (index: number, delta: number) => void
  resetTotals: () => void
  markSeen: (kind: GameKind, ids: string[]) => void
  resetSeen: (kind: GameKind) => void
  restoreBundledDefaults: (kind: GameKind) => void
  saveQuestion: (question: Question, file: File | null) => Promise<void>
  deleteQuestion: (id: string) => Promise<void>
}

const GameStateContext = createContext<GameStateValue | null>(null)

const DEFAULT_BUNDLED_QUESTIONS = [...DEFAULT_TVB_QUESTIONS, ...DEFAULT_HONGKONG_QUESTIONS, ...DEFAULT_NAME_QUESTIONS]
const DEFAULT_BUNDLED_IDS = new Set([...DEFAULT_TVB_IDS, ...DEFAULT_HONGKONG_IDS, ...DEFAULT_NAME_IDS])
const DEFAULT_BY_ID = new Map(DEFAULT_BUNDLED_QUESTIONS.map((question) => [question.id, question]))
const BUNDLED_BY_KIND: Record<GameKind, Question[]> = {
  tvb: DEFAULT_TVB_QUESTIONS,
  hongkong: DEFAULT_HONGKONG_QUESTIONS,
  name: DEFAULT_NAME_QUESTIONS,
}

function normalizeQuestion(question: Question): Question {
  return { ...question, hints: cleanHints(question.hints) }
}

function isBundledOverride(question: Question) {
  if (!DEFAULT_BUNDLED_IDS.has(question.id)) return false
  const def = DEFAULT_BY_ID.get(question.id)
  if (!def) return true
  return JSON.stringify(normalizeQuestion(question)) !== JSON.stringify(normalizeQuestion(def))
}

function toUserQuestions(questions: Question[]) {
  return questions.filter((question) => !DEFAULT_BUNDLED_IDS.has(question.id) || isBundledOverride(question))
}

function loadRemovedIds(): Set<string> {
  try {
    const raw = localStorage.getItem(REMOVED_KEY)
    if (!raw) return new Set()
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return new Set()
    return new Set(parsed.filter((id): id is string => typeof id === 'string'))
  } catch {
    return new Set()
  }
}

function persistRemovedIds(ids: Set<string>) {
  localStorage.setItem(REMOVED_KEY, JSON.stringify([...ids]))
}

function loadUserQuestionsRaw(): Question[] {
  try {
    const raw = localStorage.getItem(USER_QUESTIONS_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter(isQuestion).map(normalizeQuestion)
  } catch {
    return []
  }
}

function migrateLegacyUserQuestions(): Question[] {
  if (localStorage.getItem(USER_QUESTIONS_KEY) !== null) {
    return loadUserQuestionsRaw()
  }
  const legacy = localStorage.getItem(LEGACY_QUESTIONS_KEY)
  if (!legacy) {
    localStorage.setItem(USER_QUESTIONS_KEY, '[]')
    return []
  }
  try {
    const parsed: unknown = JSON.parse(legacy)
    if (!Array.isArray(parsed)) {
      localStorage.setItem(USER_QUESTIONS_KEY, '[]')
      localStorage.removeItem(LEGACY_QUESTIONS_KEY)
      return []
    }
    const valid = parsed.filter(isQuestion).map(normalizeQuestion)
    const user = toUserQuestions(valid)
    localStorage.setItem(USER_QUESTIONS_KEY, JSON.stringify(user))
    localStorage.removeItem(LEGACY_QUESTIONS_KEY)
    return user
  } catch {
    localStorage.setItem(USER_QUESTIONS_KEY, '[]')
    localStorage.removeItem(LEGACY_QUESTIONS_KEY)
    return []
  }
}

function loadUserQuestions(): Question[] {
  return migrateLegacyUserQuestions()
}

function healEmptyBundledPacks(merged: Question[], allowHeal: boolean): Question[] {
  if (!allowHeal) return merged
  const removed = loadRemovedIds()
  let changed = false
  for (const kind of ['tvb', 'hongkong', 'name'] as const) {
    const defaults = BUNDLED_BY_KIND[kind]
    if (defaults.length === 0) continue
    if (merged.some((question) => question.kind === kind)) continue
    if (!defaults.every((question) => removed.has(question.id))) continue
    for (const question of defaults) removed.delete(question.id)
    changed = true
  }
  if (!changed) return merged
  persistRemovedIds(removed)
  return mergeQuestions(loadUserQuestions(), false)
}

function mergeQuestions(userQuestions: Question[], allowHeal: boolean): Question[] {
  const removed = loadRemovedIds()
  const userById = new Map(userQuestions.map((question) => [question.id, question]))
  const merged: Question[] = []

  for (const def of DEFAULT_BUNDLED_QUESTIONS) {
    if (removed.has(def.id)) continue
    merged.push(userById.get(def.id) ?? normalizeQuestion(def))
  }

  for (const question of userQuestions) {
    if (!DEFAULT_BUNDLED_IDS.has(question.id)) merged.push(question)
  }

  return healEmptyBundledPacks(merged, allowHeal)
}

function loadQuestions(): Question[] {
  return mergeQuestions(loadUserQuestions(), true)
}

function persistUserQuestions(questions: Question[]) {
  localStorage.setItem(USER_QUESTIONS_KEY, JSON.stringify(toUserQuestions(questions)))
}

function loadSettings(): Settings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY)
    if (!raw) return DEFAULT_SETTINGS
    const parsed = JSON.parse(raw) as Partial<Settings>
    const teamCount = parsed.teamCount
    const names = parsed.teamNames
    const totals = parsed.totals
    if (teamCount !== 2 && teamCount !== 3 && teamCount !== 4) return DEFAULT_SETTINGS
    if (!Array.isArray(names) || names.length !== 4 || names.some((name) => typeof name !== 'string')) {
      return DEFAULT_SETTINGS
    }
    if (!Array.isArray(totals) || totals.length !== 4 || totals.some((score) => typeof score !== 'number')) {
      return DEFAULT_SETTINGS
    }
    const seconds = isTimePreset(parsed.seconds) ? parsed.seconds : DEFAULT_SETTINGS.seconds
    const roundSize = isRoundSize(parsed.roundSize) ? parsed.roundSize : DEFAULT_SETTINGS.roundSize
    return {
      teamCount,
      teamNames: [names[0], names[1], names[2], names[3]],
      totals: [totals[0], totals[1], totals[2], totals[3]],
      seconds,
      timed: parsed.timed !== false,
      roundSize,
    }
  } catch {
    return DEFAULT_SETTINGS
  }
}

function loadSeen(): SeenByKind {
  try {
    const raw = localStorage.getItem(SEEN_KEY)
    if (!raw) return { tvb: [], hongkong: [], name: [] }
    const parsed = JSON.parse(raw) as Partial<SeenByKind> & { song?: string[] }
    const legacySong = Array.isArray(parsed.song) ? parsed.song.filter((id) => typeof id === 'string') : []
    return {
      tvb: Array.isArray(parsed.tvb) ? parsed.tvb.filter((id) => typeof id === 'string') : [],
      hongkong: Array.isArray(parsed.hongkong) ? parsed.hongkong.filter((id) => typeof id === 'string') : [],
      name: Array.isArray(parsed.name)
        ? parsed.name.filter((id) => typeof id === 'string')
        : legacySong,
    }
  } catch {
    return { tvb: [], hongkong: [], name: [] }
  }
}

export function GameStateProvider({ children }: { children: ReactNode }) {
  const [questions, setQuestions] = useState<Question[]>(loadQuestions)
  const [settings, setSettings] = useState<Settings>(loadSettings)
  const [seenByKind, setSeenByKind] = useState<SeenByKind>(loadSeen)

  useEffect(() => {
    persistUserQuestions(questions)
  }, [questions])

  useEffect(() => {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings))
  }, [settings])

  useEffect(() => {
    localStorage.setItem(SEEN_KEY, JSON.stringify(seenByKind))
  }, [seenByKind])

  const value = useMemo<GameStateValue>(() => {
    return {
      questions,
      settings,
      seenByKind,
      setTeamCount: (teamCount) => setSettings((current) => ({ ...current, teamCount })),
      setTeamName: (index, name) =>
        setSettings((current) => {
          const teamNames = [...current.teamNames] as Settings['teamNames']
          teamNames[index] = name
          return { ...current, teamNames }
        }),
      setSeconds: (seconds) => setSettings((current) => ({ ...current, seconds })),
      setTimed: (timed) => setSettings((current) => ({ ...current, timed })),
      setRoundSize: (roundSize) => setSettings((current) => ({ ...current, roundSize })),
      markSeen: (kind, ids) =>
        setSeenByKind((current) => {
          const next = new Set(current[kind] ?? [])
          for (const id of ids) next.add(id)
          if (next.size === (current[kind] ?? []).length) return current
          return { ...current, [kind]: [...next] }
        }),
      resetSeen: (kind) => setSeenByKind((current) => ({ ...current, [kind]: [] })),
      restoreBundledDefaults: (kind) => {
        const removed = loadRemovedIds()
        for (const question of BUNDLED_BY_KIND[kind]) removed.delete(question.id)
        persistRemovedIds(removed)
        setQuestions(mergeQuestions(loadUserQuestions(), false))
      },
      addTotal: (index) =>
        setSettings((current) => {
          const totals = [...current.totals] as Settings['totals']
          totals[index] += 1
          return { ...current, totals }
        }),
      adjustTotal: (index, delta) =>
        setSettings((current) => {
          const totals = [...current.totals] as Settings['totals']
          totals[index] = Math.max(0, totals[index] + delta)
          return { ...current, totals }
        }),
      resetTotals: () => setSettings((current) => ({ ...current, totals: [0, 0, 0, 0] })),
      saveQuestion: async (question, file) => {
        if (file) await saveMedia(question.mediaId, file)
        if (DEFAULT_BUNDLED_IDS.has(question.id)) {
          const removed = loadRemovedIds()
          if (removed.delete(question.id)) persistRemovedIds(removed)
        }
        setQuestions((current) => {
          const index = current.findIndex((item) => item.id === question.id)
          if (index === -1) return [...current, question]
          const next = [...current]
          next[index] = question
          return next
        })
      },
      deleteQuestion: async (id) => {
        const existing = questions.find((item) => item.id === id)
        if (existing && !existing.publicPath) {
          await deleteMedia(existing.mediaId)
        }
        if (DEFAULT_BUNDLED_IDS.has(id)) {
          const removed = loadRemovedIds()
          removed.add(id)
          persistRemovedIds(removed)
        }
        setQuestions((current) => current.filter((item) => item.id !== id))
      },
    }
  }, [questions, settings, seenByKind])

  return <GameStateContext.Provider value={value}>{children}</GameStateContext.Provider>
}

export function useGameState() {
  const value = useContext(GameStateContext)
  if (!value) throw new Error('useGameState 必須在 GameStateProvider 內使用')
  return value
}