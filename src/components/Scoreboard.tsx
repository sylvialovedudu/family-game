import type { ReactNode } from 'react'

export function Scoreboard({
  names,
  scores,
  current,
}: {
  names: string[]
  scores: number[]
  current?: number | null
}) {
  const best = Math.max(0, ...scores)
  return (
    <ol className="scoreboard">
      {names.map((name, index) => {
        const leader = best > 0 && scores[index] === best
        const className = `score-card team-ink-${index + 1}${current === index ? ' current' : ''}${leader ? ' leader' : ''}`
        return (
          <li key={`${name}-${index}`} className={className}>
            <span>{name}</span>
            <strong>{scores[index] ?? 0}</strong>
          </li>
        )
      })}
    </ol>
  )
}

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="field">
      <span>{label}</span>
      {children}
    </label>
  )
}
