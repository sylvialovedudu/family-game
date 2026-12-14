import { Button } from '../components/Button'
import { Scoreboard } from '../components/Scoreboard'
import { winnerText } from '../types'

export function ResultScreen({
  title,
  names,
  scores,
  total,
  exhausted = false,
  onAgain,
  onHome,
}: {
  title: string
  names: string[]
  scores: number[]
  total: number
  exhausted?: boolean
  onAgain: () => void
  onHome: () => void
}) {
  const correct = scores.reduce((sum, score) => sum + score, 0)
  return (
    <div className="page">
      <article className="result-card">
        <p className="eyebrow">{title}</p>
        <h1>{winnerText(names, scores)}</h1>
        <p className="lede" style={{ marginBottom: exhausted ? '1rem' : '1.5rem' }}>
          這一輪 {total} 題，猜中 {correct} 題。
        </p>
        {exhausted ? <p className="banner">你已玩完所有題目！</p> : null}
        <Scoreboard names={names} scores={scores} />
        <div className="choice-row" style={{ justifyContent: 'center', marginTop: '2rem' }}>
          <Button onClick={onAgain}>{exhausted ? '重新開始全部題目' : '再玩一次'}</Button>
          <Button variant="ghost" onClick={onHome}>
            回主頁
          </Button>
        </div>
      </article>
    </div>
  )
}
