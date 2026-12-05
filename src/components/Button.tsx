import type { ButtonHTMLAttributes } from 'react'

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'team'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant
  team?: 1 | 2 | 3 | 4
}

export function Button({ variant = 'primary', team, className = '', type, ...props }: ButtonProps) {
  const teamClass = variant === 'team' && team ? ` team-${team}` : ''
  return <button type={type ?? 'button'} className={`btn ${variant}${teamClass} ${className}`.trim()} {...props} />
}
