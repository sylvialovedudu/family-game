import { useEffect, useRef, useState } from 'react'
import { beep } from '../beep'
import { Button } from '../components/Button'
import { Hints, HostAnswer, TimerDisplay } from '../components/PlayBits'
import { QuestionPicker } from '../components/QuestionPicker'
import { Scoreboard } from '../components/Scoreboard'
import { useGameState, clampSeconds } from '../state'
import { useMediaUrl } from '../useMediaUrl'
import { formatDuration, shuffle, type PictureKind, type PictureQuestion } from '../types'

const COPY: Record<PictureKind, { title: string; rule: string; answer: string }> = {
  tvb: {
    title: '猜 TVB 劇集',
    rule: '看封面或場面，在時限內猜劇名。猜中最多的一隊勝出。',
    answer: '劇名',
  },
  hongkong: {
    title: '猜舊時香港',
    rule: '看舊時香港的相片，在時限內猜地方。猜中最多的一隊勝出。',
    answer: '地名',
  },
}

export function PicturePlayScreen({
  kind,
  onFinish,
  onHome,
}: {
  kind: PictureKind
  onFinish: (scores: number[], total: number) => void
  onHome: () => void
}) {
  const { questions, settings, setSeconds, addTotal } = useGameState()
  const bank = questions.filter((question): question is PictureQuestion => question.kind === kind)
  const [selected, setSelected] = useState<Set<string>>(() => new Set(bank.map((question) => question.id)))
  const [deck, setDeck] = useState<PictureQuestion[] | null>(null)

  if (!deck) {
    return (
      <Intro
        kind={kind}
        bank={bank}
        seconds={settings.seconds}
        selected={selected}
        onSeconds={(seconds) => setSeconds(clampSeconds(seconds))}
        onToggle={(id) =>
          setSelected((current) => {
            const next = new Set(current)
            if (next.has(id)) next.delete(id)
            else next.add(id)
            return next
          })
        }
        onAll={() => setSelected(new Set(bank.map((question) => question.id)))}
        onNone={() => setSelected(new Set())}
        onStart={() => setDeck(shuffle(bank.filter((question) => selected.has(question.id))))}
        onHome={onHome}
      />
    )
  }

  return (
    <Round
      kind={kind}
      deck={deck}
      seconds={settings.seconds}
      names={settings.teamNames.slice(0, settings.teamCount)}
      onScore={(index) => addTotal(index)}
      onFinish={onFinish}
      onHome={onHome}
    />
  )
}

function Intro({
  kind,
  bank,
  seconds,
  selected,
  onSeconds,
  onToggle,
  onAll,
  onNone,
  onStart,
  onHome,
}: {
  kind: PictureKind
  bank: PictureQuestion[]
  seconds: number
  selected: Set<string>
  onSeconds: (seconds: number) => void
  onToggle: (id: string) => void
  onAll: () => void
  onNone: () => void
  onStart: () => void
  onHome: () => void
}) {
  const copy = COPY[kind]
  return (
    <div className="page">
      <div className="choice-row">
        <Button variant="ghost" onClick={onHome}>
          返回主頁
        </Button>
      </div>
      <header className="hero">
        <h1>{copy.title}</h1>
        <p className="lede">{copy.rule}</p>
      </header>
      <div className="intro-grid">
        <section className="panel stack">
          <h2 className="section-title">每題時間</h2>
          <p className="timer-value" style={{ fontSize: '4rem' }}>
            {formatDuration(seconds)}
          </p>
          <div className="choice-row">
            {[30, 60, 90, 120, 180].map((preset) => (
              <Button key={preset} variant={seconds === preset ? 'secondary' : 'ghost'} onClick={() => onSeconds(preset)}>
                {formatDuration(preset)}
              </Button>
            ))}
          </div>
          <div className="choice-row">
            <Button variant="ghost" onClick={() => onSeconds(seconds - 15)}>
              減 15 秒
            </Button>
            <Button variant="ghost" onClick={() => onSeconds(seconds + 15)}>
              加 15 秒
            </Button>
          </div>
          <Button disabled={selected.size === 0} onClick={onStart}>
            開始 {selected.size} 題
          </Button>
        </section>
        <section className="panel">
          <h2 className="section-title">這一輪出哪些題</h2>
          <QuestionPicker
            items={bank.map((question) => ({ id: question.id, label: question.answer, note: question.fileName }))}
            selected={selected}
            onToggle={onToggle}
            onAll={onAll}
            onNone={onNone}
          />
        </section>
      </div>
    </div>
  )
}

function Round({
  kind,
  deck,
  seconds,
  names,
  onScore,
  onFinish,
  onHome,
}: {
  kind: PictureKind
  deck: PictureQuestion[]
  seconds: number
  names: string[]
  onScore: (index: number) => void
  onFinish: (scores: number[], total: number) => void
  onHome: () => void
}) {
  const [index, setIndex] = useState(0)
  const [timeLeft, setTimeLeft] = useState(seconds)
  const [paused, setPaused] = useState(false)
  const [shownHints, setShownHints] = useState(0)
  const [answerOpen, setAnswerOpen] = useState(false)
  const [roundScores, setRoundScores] = useState(() => names.map(() => 0))
  const [confirmHome, setConfirmHome] = useState(false)
  const question = deck[index]
  const { url, missing } = useMediaUrl(question.mediaId)
  const copy = COPY[kind]

  const beeped = useRef(false)

  useEffect(() => {
    beeped.current = false
  }, [index])

  useEffect(() => {
    if (paused || timeLeft <= 0) return
    const timer = window.setTimeout(() => {
      setTimeLeft((current) => Math.max(0, current - 1))
    }, 1000)
    return () => window.clearTimeout(timer)
  }, [paused, timeLeft, index])

  useEffect(() => {
    if (timeLeft === 0 && !beeped.current) {
      beeped.current = true
      beep()
    }
  }, [timeLeft])

  function finishQuestion(teamIndex: number | null) {
    const scores =
      teamIndex === null
        ? roundScores
        : roundScores.map((score, scoreIndex) => (scoreIndex === teamIndex ? score + 1 : score))
    if (teamIndex !== null) {
      onScore(teamIndex)
      setRoundScores(scores)
    }
    if (index + 1 >= deck.length) {
      onFinish(scores, deck.length)
      return
    }
    setIndex((current) => current + 1)
    setTimeLeft(seconds)
    setPaused(false)
    setShownHints(0)
    setAnswerOpen(false)
  }

  return (
    <div className="page play-page play-layout">
      <div className="play-head">
        <div>
          <p className="eyebrow">
            {copy.title} · 第 {index + 1} / {deck.length} 題
          </p>
          <h1 className="section-title" style={{ marginBottom: 0 }}>
            猜{copy.answer}
          </h1>
        </div>
        <TimerDisplay seconds={Math.max(timeLeft, 0)} paused={paused} />
      </div>
      <Scoreboard names={names} scores={roundScores} />
      {timeLeft <= 0 ? <div className="banner">時間到。如果有人剛好猜中，仍可記分。</div> : null}
      <div className="stage">
        {url ? <img src={url} alt="題目畫面" /> : <div className="stage-copy">{missing ? '找不到這張相片。' : '相片讀取中'}</div>}
      </div>
      <Hints hints={question.hints} shown={shownHints} onReveal={() => setShownHints((count) => count + 1)} />
      <HostAnswer open={answerOpen} onToggle={() => setAnswerOpen((open) => !open)}>
        <span className="eyebrow">{copy.answer}</span>
        <strong>{question.answer}</strong>
      </HostAnswer>
      <div className="action-row">
        <Button variant="ghost" onClick={() => setPaused((value) => !value)} disabled={timeLeft <= 0}>
          {paused ? '繼續計時' : '暫停'}
        </Button>
        {names.map((name, teamIndex) => (
          <Button key={name} variant="team" team={(teamIndex + 1) as 1 | 2 | 3 | 4} onClick={() => finishQuestion(teamIndex)}>
            {name}猜中
          </Button>
        ))}
        <Button variant="secondary" onClick={() => finishQuestion(null)}>
          無人猜中
        </Button>
      </div>
      <div className="host-bar">
        {confirmHome ? (
          <Button variant="danger" onClick={onHome}>
            確定結束並返回
          </Button>
        ) : (
          <Button variant="ghost" onClick={() => setConfirmHome(true)}>
            結束本輪
          </Button>
        )}
      </div>
    </div>
  )
}
