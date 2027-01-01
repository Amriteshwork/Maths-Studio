import type { KeyboardEvent, PointerEvent, ReactNode } from 'react'
import type { Pt } from '../lib/geo'
import { co } from '../lib/points'
import { Graph, type Scale } from './Graph'

export type Dir = 'n' | 'ne' | 'e' | 'se' | 's' | 'sw' | 'w' | 'nw'
export interface Mark {
  at: Pt
  t?: string
  c?: string
  /** On which side of the point the label stands. */
  d?: Dir
}
export interface Seg {
  a: Pt
  b: Pt
  c?: string
  dash?: boolean
  w?: number
  t?: string
}
export interface Area {
  p: Pt[]
  c: string
  o?: number
  t?: string
  /** Where the label stands; the middle of the area if left out. */
  at?: Pt
  line?: string
}

interface Props {
  /** xMin, xMax, yMin, yMax. Both axes always use the same unit. */
  box: [number, number, number, number]
  /** Pixels per unit. */
  u?: number
  step?: number
  areas?: Area[]
  segs?: Seg[]
  marks?: Mark[]
  /** Points that can be dragged, or moved with the arrow keys. */
  drag?: Record<string, Pt>
  onMove?: (name: string, p: Pt) => void
  snap?: number
  title: string
  children?: (s: Scale) => ReactNode
}

const PAD = 30
const OFF: Record<Dir, [number, number, 'start' | 'middle' | 'end']> = {
  n: [0, -11, 'middle'],
  ne: [8, -8, 'start'],
  e: [11, 4, 'start'],
  se: [8, 17, 'start'],
  s: [0, 20, 'middle'],
  sw: [-8, 17, 'end'],
  w: [-11, 4, 'end'],
  nw: [-8, -8, 'end'],
}
const INK = '#1e2235'
const halo = { paintOrder: 'stroke', stroke: '#fff', strokeWidth: 4, fontWeight: 700 } as const

/** A coordinate plane with equal units on both axes. */
export function Plane({ box, u = 24, step, areas = [], segs = [], marks = [], drag = {}, onMove, snap = 1, title, children }: Props) {
  const [x0, x1, y0, y1] = box
  const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, Math.round(v / snap) * snap))
  const move = (name: string, p: Pt) => onMove?.(name, [clamp(p[0], x0, x1), clamp(p[1], y0, y1)])
  const pull = (name: string, s: Scale) => (e: PointerEvent<SVGGElement>) => {
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) return
    const r = e.currentTarget.ownerSVGElement!.getBoundingClientRect()
    move(name, [s.invX(((e.clientX - r.left) / r.width) * s.width), s.invY(((e.clientY - r.top) / r.height) * s.height)])
  }
  const key = (name: string) => (e: KeyboardEvent) => {
    const d = ({ ArrowLeft: [-snap, 0], ArrowRight: [snap, 0], ArrowUp: [0, snap], ArrowDown: [0, -snap] } as Record<string, Pt>)[e.key]
    if (!d) return
    e.preventDefault()
    move(name, [drag[name][0] + d[0], drag[name][1] + d[1]])
  }
  const grid = step ?? (u >= 20 ? 1 : undefined)
  return (
    <Graph xMin={x0} xMax={x1} yMin={y0} yMax={y1} width={(x1 - x0) * u + 2 * PAD} height={(y1 - y0) * u + 2 * PAD} pad={PAD} xStep={grid} yStep={grid} ariaLabel={title} interactive={Object.keys(drag).length > 0}>
      {(s) => {
        const at = (p: Pt): Pt => [s.X(p[0]), s.Y(p[1])]
        return (
          <>
            {areas.map((a, i) => {
              const q = a.p.map(at)
              return (
                <g key={'a' + i}>
                  <polygon points={q.map((p) => p.join()).join(' ')} fill={a.c} fillOpacity={a.o ?? 0.2} stroke={a.line ?? a.c} strokeWidth={1.8} strokeLinejoin="round" />
                  {a.t && (
                    <text x={a.at ? s.X(a.at[0]) : (Math.min(...q.map((p) => p[0])) + Math.max(...q.map((p) => p[0]))) / 2} y={(a.at ? s.Y(a.at[1]) : (Math.min(...q.map((p) => p[1])) + Math.max(...q.map((p) => p[1]))) / 2) + 4} textAnchor="middle" fontSize={12} fill={INK} {...halo}>
                      {a.t}
                    </text>
                  )}
                </g>
              )
            })}
            {segs.map((g, i) => {
              const [p, q] = [at(g.a), at(g.b)]
              const len = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1
              // the label stands beside the segment, on its upper side
              let n: Pt = [(q[1] - p[1]) / len, (p[0] - q[0]) / len]
              if (n[1] > 0 || (n[1] === 0 && n[0] < 0)) n = [-n[0], -n[1]]
              return (
                <g key={'s' + i}>
                  <line x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} stroke={g.c ?? INK} strokeWidth={g.w ?? 2.6} strokeDasharray={g.dash ? '6 5' : undefined} strokeLinecap="round" />
                  {g.t && (
                    <text x={(p[0] + q[0]) / 2 + n[0] * 15} y={(p[1] + q[1]) / 2 + n[1] * 15 + 4} textAnchor="middle" fontSize={12.5} fill={g.c ?? INK} {...halo}>
                      {g.t}
                    </text>
                  )}
                </g>
              )
            })}
            {children?.(s)}
            {marks.map((m, i) => {
              const [x, y] = at(m.at)
              const [dx, dy, anchor] = OFF[m.d ?? 'ne']
              return (
                <g key={'m' + i}>
                  <circle cx={x} cy={y} r={4.5} fill={m.c ?? INK} stroke="#fff" strokeWidth={1.5} />
                  {m.t && (
                    <text x={x + dx} y={y + dy} textAnchor={anchor} fontSize={12.5} fill={m.c ?? INK} {...halo}>
                      {m.t}
                    </text>
                  )}
                </g>
              )
            })}
            {Object.entries(drag).map(([name, p]) => {
              const [x, y] = at(p)
              return (
                <g key={name} className="handle" tabIndex={0} role="button" aria-label={`Point ${name} at ${co(p)}. Use the arrow keys to move it.`} onKeyDown={key(name)} onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)} onPointerMove={pull(name, s)}>
                  <circle cx={x} cy={y} r={20} fill="transparent" />
                  <circle cx={x} cy={y} r={11} fill={INK} stroke="#fff" strokeWidth={2} />
                  <text x={x} y={y + 4.5} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#fff">
                    {name}
                  </text>
                </g>
              )
            })}
          </>
        )
      }}
    </Graph>
  )
}
