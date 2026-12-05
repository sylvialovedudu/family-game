import { Button } from '../components/Button'
import { Scoreboard } from '../components/Scoreboard'
import { winnerText } from '../types'

export function ResultScreen({
  title,
  names,
  scores,
  total,
  onAgain,
  onHome,
}: {
  title: string
  names: string[]
  scores: number[]
  total: number
  onAgain: () => void
  onHome: () => void
}) {
  const correct = scores.reduce((sum, score) => sum + score, 0)
  return (
    <div className="page">
      <article className="result-card">
        <p className="eyebrow">{title}</p>
        <h1>{winnerText(names, scores)}</h1>
        <p className="lede" style={{ marginBottom: '1.5rem' }}>
          這一輪 {total} 題，猜中 {correct} 題。
        </p>
        <Scoreboard names={names} scores={scores} />
        <div className="choice-row" style={{ justifyContent: 'center', marginTop: '2rem' }}>
          <Button onClick={onAgain}>再玩一次</Button>
          <Button variant="ghost" onClick={onHome}>
            回主頁
          </Button>
        </div>
      </article>
    </div>
  )
}
