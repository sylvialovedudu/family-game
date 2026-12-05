import { formatClock } from '../types'

export function TimerDisplay({ seconds, paused }: { seconds: number; paused: boolean }) {
  return (
    <div className={`timer${seconds <= 10 ? ' danger' : ''}`} role="timer" aria-live="polite">
      <span className="timer-value">{formatClock(seconds)}</span>
      <span className="eyebrow">{paused ? '已暫停' : seconds === 0 ? '時間到' : '剩餘時間'}</span>
    </div>
  )
}

export function Hints({
  hints,
  shown,
  onReveal,
}: {
  hints: string[]
  shown: number
  onReveal: () => void
}) {
  const available = hints.map((hint) => hint.trim()).filter(Boolean)
  if (available.length === 0) return null
  return (
    <div className="hint-row">
      {available.slice(0, shown).map((hint, index) => (
        <p key={`${hint}-${index}`} className="hint">
          提示 {index + 1}：{hint}
        </p>
      ))}
      {shown < available.length ? (
        <button type="button" className="btn ghost" onClick={onReveal}>
          顯示提示 {shown + 1}
        </button>
      ) : null}
    </div>
  )
}

export function HostAnswer({
  children,
  open,
  onToggle,
}: {
  children: React.ReactNode
  open: boolean
  onToggle: () => void
}) {
  return (
    <section className="host-answer">
      <button type="button" className="btn ghost" onClick={onToggle}>
        {open ? '收起答案' : '主持人對答案'}
      </button>
      {open ? <div className="host-answer-body">{children}</div> : null}
    </section>
  )
}
