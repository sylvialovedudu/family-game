import { useEffect, useRef, useState, type ReactNode, type TransitionEvent } from 'react'

type Phase = 'enter' | 'settle' | 'exit'

type Layer<T> = {
  id: number
  key: string
  phase: Phase
  value: T
}

export function ScreenStage<T>({
  screenKey,
  value,
  children,
}: {
  screenKey: string
  value: T
  children: (value: T) => ReactNode
}) {
  const seq = useRef(0)
  const [layers, setLayers] = useState<Layer<T>[]>(() => [{ id: 0, key: screenKey, phase: 'settle', value }])

  useEffect(() => {
    setLayers((current) => {
      const showing = current.find((layer) => layer.key === screenKey && layer.phase !== 'exit')
      if (showing && showing.value === value) return current

      const revived = current.find((layer) => layer.key === screenKey && layer.phase === 'exit')
      const next = current.map((layer) => {
        if (revived && layer.id === revived.id) return { ...layer, phase: 'settle' as const, value }
        if (layer.phase !== 'exit') return { ...layer, phase: 'exit' as const }
        return layer
      })
      if (revived) return next
      seq.current += 1
      return [...next, { id: seq.current, key: screenKey, phase: 'enter' as const, value }]
    })
  }, [screenKey, value])

  useEffect(() => {
    if (!layers.some((layer) => layer.phase === 'exit')) return
    const timer = window.setTimeout(() => {
      setLayers((current) => current.filter((layer) => layer.phase !== 'exit'))
    }, 420)
    return () => window.clearTimeout(timer)
  }, [layers])

  function onTransitionEnd(event: TransitionEvent<HTMLDivElement>, id: number) {
    if (event.propertyName !== 'opacity' || event.target !== event.currentTarget) return
    setLayers((current) => current.filter((layer) => layer.id !== id || layer.phase !== 'exit'))
  }

  return (
    <div className="screen-stage">
      {layers.map((layer) => (
        <div
          key={layer.id}
          className="screen-layer"
          data-phase={layer.phase}
          aria-hidden={layer.phase === 'exit' ? true : undefined}
          onTransitionEnd={(event) => onTransitionEnd(event, layer.id)}
        >
          {children(layer.value)}
        </div>
      ))}
    </div>
  )
}
