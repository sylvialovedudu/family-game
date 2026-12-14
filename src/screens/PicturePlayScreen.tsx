import { useEffect, useRef, useState } from 'react'
import { beep } from '../beep'
import { Button } from '../components/Button'
import { Hints, HostAnswer, TimerDisplay } from '../components/PlayBits'
import { Scoreboard } from '../components/Scoreboard'
import { useGameState } from '../state'
import { useMediaUrl } from '../useMediaUrl'
import {
  formatDuration,
  shuffle,
  TIME_PRESETS,
  type PictureKind,
  type PictureQuestion,
  type RoundSize,
  type TimePreset,
} from '../types'

const COPY: Record<PictureKind, { title: string; rule: string; answer: string }> = {
  tvb: {
    title: '猜 TVB 劇集',
    rule: '看封面或場面，在時限內猜劇名。猜中最多的一隊勝出。已出過的題下一輪不會再出，直至全部出完。',
    answer: '劇名',
  },
  hongkong: {
    title: '猜舊時香港',
    rule: '看舊時香港的相片，在時限內猜地方。猜中最多的一隊勝出。已出過的題下一輪不會再出，直至全部出完。',
    answer: '地名',
  },
  name: {
    title: '猜我的名字',
    rule: '看物品或食物的相片，在時限內猜名字。沒有提示。猜中最多的一隊勝出。已出過的題下一輪不會再出，直至全部出完。',
    answer: '名字',
  },
}

export function PicturePlayScreen({
  kind,
  onFinish,
  onHome,
  onLibrary,
}: {
  kind: PictureKind
  onFinish: (scores: number[], total: number, exhausted: boolean) => void
  onHome: () => void
  onLibrary?: () => void
}) {
  const { questions, settings, seenByKind, setSeconds, setTimed, setRoundSize, markSeen, resetSeen, addTotal } = useGameState()
  const bank = questions.filter((question): question is PictureQuestion => question.kind === kind)
  const seen = new Set(seenByKind[kind])
  const unused = bank.filter((question) => !seen.has(question.id))
  const [deck, setDeck] = useState<PictureQuestion[] | null>(null)

  function startRound() {
    if (unused.length === 0) return
    const count = Math.min(settings.roundSize, unused.length)
    const nextDeck = shuffle(unused).slice(0, count)
    markSeen(kind, nextDeck.map((question) => question.id))
    setDeck(nextDeck)
  }

  if (!deck) {
    return (
      <Intro
        kind={kind}
        bankCount={bank.length}
        unusedCount={unused.length}
        roundSize={settings.roundSize}
        seconds={settings.seconds}
        timed={settings.timed}
        onRoundSize={setRoundSize}
        onSeconds={setSeconds}
        onTimed={setTimed}
        onStart={startRound}
        onReset={() => resetSeen(kind)}
        onHome={onHome}
        onLibrary={onLibrary}
      />
    )
  }

  return (
    <Round
      kind={kind}
      deck={deck}
      seconds={settings.seconds}
      timed={settings.timed}
      names={settings.teamNames.slice(0, settings.teamCount)}
      onScore={(index) => addTotal(index)}
      onFinish={(scores, total) => onFinish(scores, total, unused.length === 0)}
      onEndRound={() => setDeck(null)}
    />
  )
}

function Intro({
  kind,
  bankCount,
  unusedCount,
  roundSize,
  seconds,
  timed,
  onRoundSize,
  onSeconds,
  onTimed,
  onStart,
  onReset,
  onHome,
  onLibrary,
}: {
  kind: PictureKind
  bankCount: number
  unusedCount: number
  roundSize: RoundSize
  seconds: TimePreset
  timed: boolean
  onRoundSize: (size: RoundSize) => void
  onSeconds: (seconds: TimePreset) => void
  onTimed: (timed: boolean) => void
  onStart: () => void
  onReset: () => void
  onHome: () => void
  onLibrary?: () => void
}) {
  const copy = COPY[kind]
  const thisRound = Math.min(roundSize, unusedCount)
  const finished = bankCount > 0 && unusedCount === 0

  return (
    <div className="page">
      <div className="choice-row page-actions">
        <Button variant="ghost" onClick={onHome}>
          返回主頁
        </Button>
      </div>
      <header className={`hero${onLibrary ? ' hero-play' : ''}`}>
        {onLibrary ? (
          <div className="hero-play-top">
            <h1>{copy.title}</h1>
            <Button variant="ghost" onClick={onLibrary}>
              設定題目
            </Button>
          </div>
        ) : (
          <h1>{copy.title}</h1>
        )}
        <p className="lede">{copy.rule}</p>
      </header>
      {bankCount === 0 ? (
        <section className="panel stack">
          <h2 className="section-title">題庫還沒有題目</h2>
          <p className="lede" style={{ marginBottom: 0 }}>
            請加入物品或食物的相片，並填寫要猜的名字。
          </p>
          {onLibrary ? (
            <Button onClick={onLibrary}>設定題目</Button>
          ) : (
            <p className="meta">請從主頁進入題庫加入題目。</p>
          )}
        </section>
      ) : finished ? (
        <section className="panel stack">
          <h2 className="section-title">你已玩完所有題目！</h2>
          <p className="lede" style={{ marginBottom: 0 }}>
            這一輪題庫共 {bankCount} 題，全部都已出過。
          </p>
          <div className="choice-row">
            <Button onClick={onReset}>重新開始全部題目</Button>
            <Button variant="ghost" onClick={onHome}>
              回主頁
            </Button>
          </div>
        </section>
      ) : (
        <div className="intro-grid intro-setup">
          <section className="panel stack">
            <h2 className="section-title">出幾題</h2>
            <div className="choice-row">
              {([5, 10, 20] as const).map((size) => (
                <Button key={size} variant={roundSize === size ? 'secondary' : 'ghost'} onClick={() => onRoundSize(size)}>
                  {size} 題
                </Button>
              ))}
            </div>
            <div className="setting-row">
              <h2 className="section-title">是否計時</h2>
              <button
                type="button"
                className="switch"
                role="switch"
                aria-checked={timed}
                aria-label="是否計時"
                onClick={() => onTimed(!timed)}
              >
                <span className="switch-thumb" />
              </button>
            </div>
            {timed ? (
              <>
                <p className="timer-value" style={{ fontSize: '4rem' }}>
                  {formatDuration(seconds)}
                </p>
                <div className="choice-row">
                  {TIME_PRESETS.map((preset) => (
                    <Button key={preset} variant={seconds === preset ? 'secondary' : 'ghost'} onClick={() => onSeconds(preset)}>
                      {formatDuration(preset)}
                    </Button>
                  ))}
                </div>
              </>
            ) : (
              <p className="meta">這一輪不計時。</p>
            )}
            <p className="meta">
              尚餘 {unusedCount} / {bankCount} 題未出過
              {thisRound > 0 ? ` · 這一輪會出 ${thisRound} 題` : ''}
            </p>
            <Button disabled={thisRound === 0} onClick={onStart}>
              開始 {thisRound} 題
            </Button>
          </section>
        </div>
      )}
    </div>
  )
}

function Round({
  kind,
  deck,
  seconds,
  timed,
  names,
  onScore,
  onFinish,
  onEndRound,
}: {
  kind: PictureKind
  deck: PictureQuestion[]
  seconds: number
  timed: boolean
  names: string[]
  onScore: (index: number) => void
  onFinish: (scores: number[], total: number) => void
  onEndRound: () => void
}) {
  const [index, setIndex] = useState(0)
  const [timeLeft, setTimeLeft] = useState(seconds)
  const [paused, setPaused] = useState(false)
  const [shownHints, setShownHints] = useState(0)
  const [answerOpen, setAnswerOpen] = useState(false)
  const [roundScores, setRoundScores] = useState(() => names.map(() => 0))
  const [confirmHome, setConfirmHome] = useState(false)
  const question = deck[index]
  const { url, missing } = useMediaUrl(question.mediaId, question.publicPath)
  const copy = COPY[kind]

  const beeped = useRef(false)

  useEffect(() => {
    beeped.current = false
  }, [index])

  useEffect(() => {
    if (!timed || paused || timeLeft <= 0) return
    const timer = window.setTimeout(() => {
      setTimeLeft((current) => Math.max(0, current - 1))
    }, 1000)
    return () => window.clearTimeout(timer)
  }, [timed, paused, timeLeft, index])

  useEffect(() => {
    if (!timed || timeLeft !== 0 || beeped.current) return
    beeped.current = true
    beep()
  }, [timed, timeLeft])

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
        {timed ? <TimerDisplay seconds={Math.max(timeLeft, 0)} paused={paused} /> : null}
      </div>
      <Scoreboard names={names} scores={roundScores} />
      {timed && timeLeft <= 0 ? <div className="banner">時間到。如果有人剛好猜中，仍可記分。</div> : null}
      <div className="stage">
        {url ? <img src={url} alt="題目畫面" /> : <div className="stage-copy">{missing ? '找不到這張相片。' : '相片讀取中'}</div>}
      </div>
      {kind !== 'name' ? (
        <Hints hints={question.hints} shown={shownHints} onReveal={() => setShownHints((count) => count + 1)} />
      ) : null}
      <HostAnswer open={answerOpen} onToggle={() => setAnswerOpen((open) => !open)}>
        <span className="eyebrow">{copy.answer}</span>
        <strong>{question.answer}</strong>
      </HostAnswer>
      <div className="action-row">
        {timed ? (
          <Button variant="ghost" onClick={() => setPaused((value) => !value)} disabled={timeLeft <= 0}>
            {paused ? '繼續計時' : '暫停'}
          </Button>
        ) : null}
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
          <Button variant="danger" onClick={onEndRound}>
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
