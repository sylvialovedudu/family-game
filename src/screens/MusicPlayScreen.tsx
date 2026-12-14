import { useState } from 'react'
import { Button } from '../components/Button'
import { Scoreboard } from '../components/Scoreboard'
import { useGameState } from '../state'

const DECADES = ['1970', '1980', '1990', '2000'] as const

export function MusicPlayScreen({ onHome, onFinish }: { onHome: () => void; onFinish: (scores: number[], total: number) => void }) {
  const { settings, adjustTotal } = useGameState()
  const names = settings.teamNames.slice(0, settings.teamCount)
  const [roundScores, setRoundScores] = useState(() => names.map(() => 0))
  const [confirmEnd, setConfirmEnd] = useState(false)

  function adjust(index: number, delta: number) {
    setRoundScores((current) => {
      const next = [...current]
      next[index] = Math.max(0, (next[index] ?? 0) + delta)
      return next
    })
    adjustTotal(index, delta)
  }

  return (
    <div className="page">
      <div className="choice-row page-actions">
        <Button variant="ghost" onClick={onHome}>
          返回主頁
        </Button>
      </div>
      <header className="hero">
        <h1>猜音樂</h1>
        <p className="lede">各隊選一個年代。主持人用 Spotify 播放歌單，再用 + − 記分。</p>
      </header>
      <div className="stack">
        <Scoreboard names={names} scores={roundScores} onAdjust={adjust} />
        <div className="decade-grid" role="group" aria-label="年代">
          {DECADES.map((decade) => (
            <div key={decade} className="btn ghost decade-choice">
              {decade} 年代
            </div>
          ))}
        </div>
        <div className="host-bar">
          {confirmEnd ? (
            <Button variant="danger" onClick={() => onFinish(roundScores, roundScores.reduce((sum, score) => sum + score, 0))}>
              確定結束並返回
            </Button>
          ) : (
            <Button variant="ghost" onClick={() => setConfirmEnd(true)}>
              結束本輪
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
