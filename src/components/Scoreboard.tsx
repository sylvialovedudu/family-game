import type { ReactNode } from 'react'
import { MaterialIcon } from './TopBarIcons'

export function Scoreboard({
  names,
  scores,
  current,
  onAdjust,
}: {
  names: string[]
  scores: number[]
  current?: number | null
  onAdjust?: (index: number, delta: number) => void
}) {
  return (
    <ol className="scoreboard">
      {names.map((name, index) => {
        const className = `score-card${current === index ? ' current' : ''}`
        const score = scores[index] ?? 0
        return (
          <li key={`${name}-${index}`} className={className}>
            <span className="score-team">
              <span className={`team-swatch team-swatch-${index + 1}`} aria-hidden />
              {name}
            </span>
            {onAdjust ? (
              <div className="score-adjust">
                <button
                  type="button"
                  className="btn icon-btn ghost"
                  aria-label={`${name}減一分`}
                  disabled={score <= 0}
                  onClick={() => onAdjust(index, -1)}
                >
                  <MaterialIcon name="remove" />
                </button>
                <strong>{score}</strong>
                <button
                  type="button"
                  className="btn icon-btn ghost"
                  aria-label={`${name}加一分`}
                  onClick={() => onAdjust(index, 1)}
                >
                  <MaterialIcon name="add" />
                </button>
              </div>
            ) : (
              <strong>{score}</strong>
            )}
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
