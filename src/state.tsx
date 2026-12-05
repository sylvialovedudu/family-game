import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { deleteMedia, saveMedia } from './storage'
import {
  DEFAULT_SETTINGS,
  isQuestion,
  type Question,
  type Settings,
  type TeamCount,
} from './types'

const QUESTIONS_KEY = 'family-game.questions'
const SETTINGS_KEY = 'family-game.settings'

type GameStateValue = {
  questions: Question[]
  settings: Settings
  setTeamCount: (count: TeamCount) => void
  setTeamName: (index: number, name: string) => void
  setSeconds: (seconds: number) => void
  addTotal: (index: number) => void
  resetTotals: () => void
  saveQuestion: (question: Question, file: File | null) => Promise<void>
  deleteQuestion: (id: string) => Promise<void>
}

const GameStateContext = createContext<GameStateValue | null>(null)

function loadQuestions(): Question[] {
  try {
    const raw = localStorage.getItem(QUESTIONS_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter(isQuestion)
  } catch {
    return []
  }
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
    const seconds = typeof parsed.seconds === 'number' ? parsed.seconds : DEFAULT_SETTINGS.seconds
    return {
      teamCount,
      teamNames: [names[0], names[1], names[2], names[3]],
      totals: [totals[0], totals[1], totals[2], totals[3]],
      seconds: clampSeconds(seconds),
    }
  } catch {
    return DEFAULT_SETTINGS
  }
}

export function clampSeconds(seconds: number) {
  return Math.min(600, Math.max(15, Math.round(seconds)))
}

export function GameStateProvider({ children }: { children: ReactNode }) {
  const [questions, setQuestions] = useState<Question[]>(loadQuestions)
  const [settings, setSettings] = useState<Settings>(loadSettings)

  useEffect(() => {
    localStorage.setItem(QUESTIONS_KEY, JSON.stringify(questions))
  }, [questions])

  useEffect(() => {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings))
  }, [settings])

  const value = useMemo<GameStateValue>(() => {
    return {
      questions,
      settings,
      setTeamCount: (teamCount) => setSettings((current) => ({ ...current, teamCount })),
      setTeamName: (index, name) =>
        setSettings((current) => {
          const teamNames = [...current.teamNames] as Settings['teamNames']
          teamNames[index] = name
          return { ...current, teamNames }
        }),
      setSeconds: (seconds) => setSettings((current) => ({ ...current, seconds: clampSeconds(seconds) })),
      addTotal: (index) =>
        setSettings((current) => {
          const totals = [...current.totals] as Settings['totals']
          totals[index] += 1
          return { ...current, totals }
        }),
      resetTotals: () => setSettings((current) => ({ ...current, totals: [0, 0, 0, 0] })),
      saveQuestion: async (question, file) => {
        if (file) await saveMedia(question.mediaId, file)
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
        if (existing) await deleteMedia(existing.mediaId)
        setQuestions((current) => current.filter((item) => item.id !== id))
      },
    }
  }, [questions, settings])

  return <GameStateContext.Provider value={value}>{children}</GameStateContext.Provider>
}

export function useGameState() {
  const value = useContext(GameStateContext)
  if (!value) throw new Error('useGameState 必須在 GameStateProvider 內使用')
  return value
}
