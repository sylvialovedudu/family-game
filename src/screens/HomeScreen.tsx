import { useState } from 'react'
import { Button } from '../components/Button'
import { Field, Scoreboard } from '../components/Scoreboard'
import { useGameState } from '../state'
import type { PictureKind, TeamCount } from '../types'

const GAMES: { kind: PictureKind | 'song'; title: string; copy: string; tone: string }[] = [
  { kind: 'tvb', title: '猜 TVB 劇集', copy: '看封面或場面，在時限內猜劇名。', tone: 'tone-tvb' },
  { kind: 'hongkong', title: '猜舊時香港', copy: '看舊相片，在時限內猜地方。', tone: 'tone-hk' },
  { kind: 'song', title: '猜歌曲', copy: '聽一段熱門歌，猜歌名和歌手。不限時。', tone: 'tone-song' },
]

export function HomeScreen({
  onPlay,
  onLibrary,
}: {
  onPlay: (kind: PictureKind | 'song') => void
  onLibrary: (kind: PictureKind | 'song') => void
}) {
  const { questions, settings, setTeamCount, setTeamName, resetTotals } = useGameState()
  const [confirmReset, setConfirmReset] = useState(false)
  const names = settings.teamNames.slice(0, settings.teamCount)
  const totals = settings.totals.slice(0, settings.teamCount)

  return (
    <div className="page">
      <header className="hero">
        <h1>今晚玩什麼？</h1>
        <p className="lede">主持人操作這一頁。家人看畫面、開口答。先分好隊伍，再選一個遊戲。</p>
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
          <Scoreboard names={names} scores={totals} />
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

      <div className="game-grid">
        {GAMES.map((game) => {
          const count = questions.filter((question) => question.kind === game.kind).length
          return (
            <article key={game.kind} className="game-card">
              <header>
                <div className={`tone ${game.tone}`} />
                <h2>{game.title}</h2>
                <p>{game.copy}</p>
                <p>題庫 {count} 題</p>
              </header>
              <div className="card-actions">
                <Button disabled={count === 0} onClick={() => onPlay(game.kind)}>
                  開始
                </Button>
                <Button variant="ghost" onClick={() => onLibrary(game.kind)}>
                  匯入題目
                </Button>
              </div>
            </article>
          )
        })}
      </div>
      <p className="quiet">相片和歌曲只存在這台電腦的瀏覽器，不會上傳。清除瀏覽器資料會一併刪除題庫。</p>
    </div>
  )
}
