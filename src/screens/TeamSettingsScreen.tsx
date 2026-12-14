import { useState } from 'react'
import { Button } from '../components/Button'
import { Field, Scoreboard } from '../components/Scoreboard'
import { useGameState } from '../state'
import type { TeamCount } from '../types'

export function TeamSettingsScreen({ onBack }: { onBack: () => void }) {
  const { settings, setTeamCount, setTeamName, adjustTotal, resetTotals } = useGameState()
  const [confirmReset, setConfirmReset] = useState(false)
  const names = settings.teamNames.slice(0, settings.teamCount)
  const totals = settings.totals.slice(0, settings.teamCount)

  return (
    <div className="page">
      <div className="choice-row page-actions">
        <Button variant="ghost" onClick={onBack}>
          返回主頁
        </Button>
      </div>
      <header className="hero">
        <h1>隊伍設定</h1>
      </header>
      <section className="panel">
        <h2 className="section-title">隊伍</h2>
        <div className="team-count" role="group" aria-label="隊伍數目">
          {([2, 3, 4] as TeamCount[]).map((count) => (
            <Button
              key={count}
              variant={settings.teamCount === count ? 'secondary' : 'ghost'}
              onClick={() => setTeamCount(count)}
              aria-pressed={settings.teamCount === count}
            >
              {count} 隊
            </Button>
          ))}
        </div>
        <div className="team-editor">
          {names.map((name, index) => (
            <Field key={index} label={`第 ${index + 1} 隊`}>
              <input
                value={name}
                maxLength={12}
                onChange={(event) => setTeamName(index, event.target.value)}
              />
            </Field>
          ))}
        </div>
        <div className="totals">
          <p className="eyebrow">今晚累計</p>
          <Scoreboard names={names} scores={totals} onAdjust={adjustTotal} />
          <div className="choice-row" style={{ marginTop: '1rem' }}>
            {confirmReset ? (
              <>
                <Button variant="danger" onClick={() => { resetTotals(); setConfirmReset(false) }}>
                  確定清零
                </Button>
                <Button variant="ghost" onClick={() => setConfirmReset(false)}>
                  取消
                </Button>
              </>
            ) : (
              <Button variant="ghost" onClick={() => setConfirmReset(true)}>
                累計分數清零
              </Button>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}