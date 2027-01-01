import { useRef, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react'
import type { Pt } from '../lib/geo'

interface Props {
  /** Points that can be moved. */
  pts: Record<string, Pt>
  onMove: (name: string, p: Pt) => void
  /** Size of the board in units. The origin is the lower left corner. */
  cols: number
  rows: number
  snap?: number
  grid?: boolean
  /** Things drawn below the handles. S turns units into pixels. */
  children: (S: (p: Pt) => Pt, unit: number) => ReactNode
  title: string
  maxWidth?: number
}

/** A board with labelled points that can be dragged, or moved with the arrow keys. */
export function DragBoard({ pts, onMove, cols, rows, snap = 1, grid = true, children, title, maxWidth = 560 }: Props) {
  const ref = useRef<SVGSVGElement>(null)
  const u = 480 / cols
  const H = rows * u
  const S = (p: Pt): Pt => [p[0] * u, H - p[1] * u]
  const clamp = (x: number, hi: number) => Math.min(hi, Math.max(0, Math.round(x / snap) * snap))
  const drag = (name: string) => (e: PointerEvent<SVGGElement>) => {
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) return
    const box = ref.current!.getBoundingClientRect()
    onMove(name, [clamp(((e.clientX - box.left) / box.width) * cols, cols), clamp((1 - (e.clientY - box.top) / box.height) * rows, rows)])
  }
  const key = (name: string) => (e: KeyboardEvent) => {
    const d: Record<string, Pt> = { ArrowLeft: [-snap, 0], ArrowRight: [snap, 0], ArrowUp: [0, snap], ArrowDown: [0, -snap] }
    const v = d[e.key]
    if (!v) return
    e.preventDefault()
    onMove(name, [clamp(pts[name][0] + v[0], cols), clamp(pts[name][1] + v[1], rows)])
  }
  return (
    <svg ref={ref} viewBox={`-14 -14 508 ${H + 28}`} className="svgbox" role="group" aria-label={title} style={{ maxWidth, touchAction: 'auto', background: '#fff', border: '1px solid var(--line)', borderRadius: 12 }}>
      {grid && (
        <g stroke="#eef0f6">
          {Array.from({ length: cols + 1 }, (_, i) => (
            <line key={'x' + i} x1={i * u} x2={i * u} y1={0} y2={H} />
          ))}
          {Array.from({ length: rows + 1 }, (_, i) => (
            <line key={'y' + i} y1={i * u} y2={i * u} x1={0} x2={480} />
          ))}
        </g>
      )}
      {children(S, u)}
      {Object.entries(pts).map(([name, p]) => {
        const [x, y] = S(p)
        return (
          <g key={name} className="handle" tabIndex={0} role="button" aria-label={`Point ${name}. Use the arrow keys to move it.`} onKeyDown={key(name)} onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)} onPointerMove={drag(name)}>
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
