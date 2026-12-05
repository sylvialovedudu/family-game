import { useRef, useState } from 'react'
import { Button } from '../components/Button'
import { Hints, HostAnswer } from '../components/PlayBits'
import { QuestionPicker } from '../components/QuestionPicker'
import { Scoreboard } from '../components/Scoreboard'
import { useGameState } from '../state'
import { useMediaUrl } from '../useMediaUrl'
import { DECADE_LABEL, DECADES, shuffle, type Decade, type SongQuestion } from '../types'

type DecadeFilter = Decade | 'all'

export function SongPlayScreen({
  onFinish,
  onHome,
}: {
  onFinish: (scores: number[], total: number) => void
  onHome: () => void
}) {
  const { questions, settings, addTotal } = useGameState()
  const bank = questions.filter((question): question is SongQuestion => question.kind === 'song')
  const [decade, setDecade] = useState<DecadeFilter>('all')
  const pool = bank.filter((question) => decade === 'all' || question.decade === decade)
  const [selected, setSelected] = useState<Set<string>>(() => new Set(bank.map((question) => question.id)))
  const [deck, setDeck] = useState<SongQuestion[] | null>(null)

  if (!deck) {
    return (
      <div className="page">
        <div className="choice-row">
          <Button variant="ghost" onClick={onHome}>
            返回主頁
          </Button>
        </div>
        <header className="hero">
          <h1>猜歌曲</h1>
          <p className="lede">先選年代，再選這一輪要播的歌。最快搶答的一隊要同時講出歌名和歌手。錯了就輪到下一隊。不限時。</p>
        </header>
        <div className="intro-grid">
          <section className="panel stack">
            <h2 className="section-title">年代</h2>
            <div className="choice-row">
              <Button variant={decade === 'all' ? 'secondary' : 'ghost'} onClick={() => setDecade('all')}>
                全部 · {bank.length}
              </Button>
              {DECADES.map((item) => {
                const count = bank.filter((question) => question.decade === item).length
                return (
                  <Button key={item} variant={decade === item ? 'secondary' : 'ghost'} onClick={() => setDecade(item)}>
                    {DECADE_LABEL[item]} · {count}
                  </Button>
                )
              })}
            </div>
            <Button
              disabled={pool.filter((question) => selected.has(question.id)).length === 0}
              onClick={() => setDeck(shuffle(pool.filter((question) => selected.has(question.id))))}
            >
              開始 {pool.filter((question) => selected.has(question.id)).length} 首
            </Button>
          </section>
          <section className="panel">
            <h2 className="section-title">選擇歌曲</h2>
            <QuestionPicker
              items={pool.map((question) => ({
                id: question.id,
                label: `${question.title} · ${question.artist}`,
                note: question.fileName,
              }))}
              selected={selected}
              onToggle={(id) =>
                setSelected((current) => {
                  const next = new Set(current)
                  if (next.has(id)) next.delete(id)
                  else next.add(id)
                  return next
                })
              }
              onAll={() => setSelected(new Set(pool.map((question) => question.id)))}
              onNone={() => setSelected(new Set())}
            />
          </section>
        </div>
      </div>
    )
  }

  return (
    <SongRound
      deck={deck}
      names={settings.teamNames.slice(0, settings.teamCount)}
      onScore={addTotal}
      onFinish={onFinish}
      onHome={onHome}
    />
  )
}

function SongRound({
  deck,
  names,
  onScore,
  onFinish,
  onHome,
}: {
  deck: SongQuestion[]
  names: string[]
  onScore: (index: number) => void
  onFinish: (scores: number[], total: number) => void
  onHome: () => void
}) {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [index, setIndex] = useState(0)
  const [activeTeam, setActiveTeam] = useState<number | null>(null)
  const [missed, setMissed] = useState<number[]>([])
  const [shownHints, setShownHints] = useState(0)
  const [answerOpen, setAnswerOpen] = useState(false)
  const [revealed, setRevealed] = useState(false)
  const [roundScores, setRoundScores] = useState(() => names.map(() => 0))
  const [confirmHome, setConfirmHome] = useState(false)
  const question = deck[index]
  const { url, missing } = useMediaUrl(question.mediaId)

  function resetTrack() {
    const audio = audioRef.current
    if (!audio) return
    audio.pause()
    audio.currentTime = 0
  }

  function goNext(scores: number[]) {
    resetTrack()
    if (index + 1 >= deck.length) {
      onFinish(scores, deck.length)
      return
    }
    setIndex((current) => current + 1)
    setActiveTeam(null)
    setMissed([])
    setShownHints(0)
    setAnswerOpen(false)
    setRevealed(false)
  }

  function award(teamIndex: number) {
    const scores = roundScores.map((score, scoreIndex) => (scoreIndex === teamIndex ? score + 1 : score))
    setRoundScores(scores)
    onScore(teamIndex)
    goNext(scores)
  }

  function miss(teamIndex: number) {
    const nextMissed = missed.includes(teamIndex) ? missed : [...missed, teamIndex]
    setMissed(nextMissed)
    if (nextMissed.length >= names.length) {
      setActiveTeam(null)
      setRevealed(true)
      setAnswerOpen(true)
      return
    }
    for (let step = 1; step <= names.length; step += 1) {
      const candidate = (teamIndex + step) % names.length
      if (!nextMissed.includes(candidate)) {
        setActiveTeam(candidate)
        return
      }
    }
  }

  return (
    <div className="page play-page play-layout">
      <div className="play-head">
        <div>
          <p className="eyebrow">
            猜歌曲 · 第 {index + 1} / {deck.length} 首 · {DECADE_LABEL[question.decade]} · 不限時
          </p>
          <h1 className="section-title" style={{ marginBottom: 0 }}>
            {activeTeam === null ? '哪一隊最快？' : `輪到${names[activeTeam]}`}
          </h1>
        </div>
      </div>
      <Scoreboard names={names} scores={roundScores} current={activeTeam} />
      <div className="stage">
        <div className="stage-copy">
          {revealed ? (
            <>
              <p className="eyebrow">答案</p>
              <h2>
                {question.title}
                <br />
                {question.artist}
              </h2>
            </>
          ) : (
            <>
              <p className="eyebrow">同時猜中歌名和歌手</p>
              <h2>聽一段，再搶答</h2>
            </>
          )}
          {url ? <audio ref={audioRef} src={url} preload="auto" /> : <p>{missing ? '找不到這首歌。' : '歌曲讀取中'}</p>}
        </div>
      </div>
      <div className="action-row">
        <Button
          onClick={() => {
            void audioRef.current?.play()
          }}
          disabled={!url}
        >
          播放
        </Button>
        <Button
          variant="ghost"
          onClick={() => {
            const audio = audioRef.current
            if (!audio) return
            audio.currentTime = 0
            void audio.play()
          }}
          disabled={!url}
        >
          重頭播放
        </Button>
        <Button variant="ghost" onClick={() => audioRef.current?.pause()} disabled={!url}>
          暫停
        </Button>
      </div>
      <Hints hints={question.hints} shown={shownHints} onReveal={() => setShownHints((count) => count + 1)} />
      <HostAnswer open={answerOpen} onToggle={() => setAnswerOpen((open) => !open)}>
        <span className="eyebrow">歌名</span>
        <strong>{question.title}</strong>
        <span className="eyebrow">歌手</span>
        <strong>{question.artist}</strong>
      </HostAnswer>
      {revealed ? (
        <Button onClick={() => goNext(roundScores)}>下一首</Button>
      ) : activeTeam === null ? (
        <div className="action-row">
          {names.map((name, teamIndex) => (
            <Button
              key={name}
              variant="team"
              team={(teamIndex + 1) as 1 | 2 | 3 | 4}
              disabled={missed.includes(teamIndex)}
              onClick={() => setActiveTeam(teamIndex)}
            >
              {name}搶到
            </Button>
          ))}
        </div>
      ) : (
        <div className="action-row">
          <Button variant="team" team={(activeTeam + 1) as 1 | 2 | 3 | 4} onClick={() => award(activeTeam)}>
            {names[activeTeam]}：歌名和歌手都中
          </Button>
          <Button variant="secondary" onClick={() => miss(activeTeam)}>
            答錯，下一隊
          </Button>
        </div>
      )}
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
