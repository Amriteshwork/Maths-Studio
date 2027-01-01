import { useRef, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react'
import type { Pt } from '../lib/geo'

const R = 118
const C: Pt = [170, 155]

interface Props {
  /** Points that can slide along the circle, by their angle in degrees (anticlockwise from the right). */
  pts: Record<string, number>
  onMove: (name: string, deg: number) => void
  /** Things drawn below the handles. `at(deg, k)` is the point at k radii from the centre. */
  children: (at: (deg: number, k?: number) => Pt, centre: Pt, R: number) => ReactNode
  title: string
}

/** A circle with named points that can be dragged along it, or moved with the arrow keys. */
export function CircleBoard({ pts, onMove, children, title }: Props) {
  const ref = useRef<SVGSVGElement>(null)
  const at = (deg: number, k = 1): Pt => [C[0] + k * R * Math.cos((deg * Math.PI) / 180), C[1] - k * R * Math.sin((deg * Math.PI) / 180)]
  const drag = (name: string) => (e: PointerEvent<SVGGElement>) => {
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) return
    const box = ref.current!.getBoundingClientRect()
    const x = ((e.clientX - box.left) / box.width) * 340 - C[0]
    const y = ((e.clientY - box.top) / box.height) * 310 - C[1]
    onMove(name, (Math.round((Math.atan2(-y, x) * 180) / Math.PI) + 360) % 360)
  }
  const key = (name: string) => (e: KeyboardEvent) => {
    const d = { ArrowLeft: 1, ArrowUp: 1, ArrowRight: -1, ArrowDown: -1 }[e.key]
    if (!d) return
    e.preventDefault()
    onMove(name, (pts[name] + d + 360) % 360)
  }
  return (
    <svg ref={ref} viewBox="0 0 340 310" className="svgbox" role="group" aria-label={title} style={{ maxWidth: 440, background: '#fff', border: '1px solid var(--line)', borderRadius: 12 }}>
      <circle cx={C[0]} cy={C[1]} r={R} fill="none" stroke="#64748b" strokeWidth={2.5} />
      {children(at, C, R)}
      {Object.entries(pts).map(([name, deg]) => {
        const [x, y] = at(deg)
        return (
          <g key={name} className="handle" tabIndex={0} role="button" aria-label={`Point ${name}. Use the arrow keys to move it along the circle.`} onKeyDown={key(name)} onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)} onPointerMove={drag(name)}>
            <circle cx={x} cy={y} r={20} fill="transparent" />
            <circle cx={x} cy={y} r={11} fill="#1e2235" stroke="#fff" strokeWidth={2} />
            <text x={x} y={y + 4.5} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#fff">
              {name}
            </text>
          </g>
        )
      })}
    </svg>
  )
}
