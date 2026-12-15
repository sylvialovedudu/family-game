import { useEffect, useRef } from 'react'

const MAX_SHIFT = 4.5

export function LobbyMark() {
  const svgRef = useRef<SVGSVGElement>(null)
  const eyesRef = useRef<SVGGElement>(null)

  useEffect(() => {
    const svgNode = svgRef.current
    const eyesNode = eyesRef.current
    if (!svgNode || !eyesNode) return
    const svg: SVGSVGElement = svgNode
    const eyes: SVGGElement = eyesNode
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const target = { x: 0, y: 0 }
    const current = { x: 0, y: 0 }
    let frame = 0

    function onMove(event: PointerEvent) {
      const box = svg.getBoundingClientRect()
      const originX = box.left + box.width * (73 / 146)
      const originY = box.top + box.height * (65 / 176)
      const dx = event.clientX - originX
      const dy = event.clientY - originY
      const dist = Math.hypot(dx, dy) || 1
      const amount = Math.min(MAX_SHIFT, dist / 36)
      target.x = (dx / dist) * amount
      target.y = (dy / dist) * amount
    }

    function tick() {
      current.x += (target.x - current.x) * 0.22
      current.y += (target.y - current.y) * 0.22
      eyes.setAttribute('transform', `translate(${current.x.toFixed(2)} ${current.y.toFixed(2)})`)
      frame = requestAnimationFrame(tick)
    }

    window.addEventListener('pointermove', onMove)
    frame = requestAnimationFrame(tick)
    return () => {
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <svg ref={svgRef} className="lobby-mark" viewBox="0 0 146 176" fill="none" aria-hidden="true">
      <circle cx="73" cy="73" r="68" fill="var(--md-ref-color-yellow-76)" strokeWidth="10" stroke="#745249" />
      <path
        d="M65.5089 164.277L64.0245 164.802C53.3173 168.589 41.3869 165.887 33.3562 157.856C31.133 155.633 29.2799 153.069 27.8671 150.26L27.3566 149.245C24.7949 144.152 23.4606 138.531 23.4606 132.83L23.4606 122.532L18.7499 113.754C16.7895 110.1 18.1582 105.55 21.8086 103.584C25.3744 101.664 29.8202 102.915 31.8614 106.413L39.1219 118.854C39.6837 119.817 40.8676 120.221 41.9007 119.802L87.637 101.265C91.6284 99.6468 96.127 101.942 97.1603 106.123C97.8137 108.766 96.8914 111.55 94.7888 113.281L81.3958 124.304C80.3617 125.155 79.9116 126.527 80.2403 127.825L81.7751 133.888C85.0185 146.699 77.9679 159.871 65.5089 164.277Z"
        fill="var(--md-ref-color-yellow-76)"
        strokeWidth="10"
        stroke="#745249"
      />
      <path d="M69 133.813L77.9187 133.686" strokeWidth="10" strokeLinecap="round" stroke="#745249" />
      <path d="M69 148.9L77.9044 148.378" strokeWidth="10" strokeLinecap="round" stroke="#745249" />
      <g ref={eyesRef}>
        <rect x="38" y="53" width="17" height="25" rx="8.5" fill="#745249" />
        <rect x="91" y="53" width="17" height="25" rx="8.5" fill="#745249" />
      </g>
      <line x1="62.7036" y1="90.8361" x2="75.1736" y2="94.5863" strokeWidth="10" strokeLinecap="round" stroke="#745249" />
    </svg>
  )
}
