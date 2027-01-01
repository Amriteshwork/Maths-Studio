import { useId, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { render, view, type Ball, type Face, type V3 } from '../lib/solid'

export interface Line3 {
  a: V3
  b: V3
  color?: string
  dash?: boolean
}

interface Props {
  faces?: Face[]
  balls?: Ball[]
  lines?: Line3[]
  labels?: { at: V3; t: string; color?: string }[]
  /** Point in the middle of the picture, and the distance from it that must still fit. Found automatically if left out. */
  centre?: V3
  reach?: number
  /** Starting direction in degrees. */
  yaw?: number
  pitch?: number
  /** Students can turn it. */
  turn?: boolean
  w?: number
  h?: number
  title: string
}

const RAD = Math.PI / 180

/** A 3D picture of solids. With `turn` it can be dragged, or turned with the arrow keys. */
export function Scene({ faces = [], balls = [], lines = [], labels = [], centre, reach, yaw = 28, pitch = 22, turn, w = 320, h = 240, title }: Props) {
  const [dir, setDir] = useState({ yaw, pitch })
  const id = useId().replace(/\W/g, '')
  const all: V3[] = [...faces.flatMap((f) => f.p), ...balls.flatMap((b): V3[] => [b.at.map((v) => v - b.r) as V3, b.at.map((v) => v + b.r) as V3]), ...lines.flatMap((l) => [l.a, l.b])]
  const mid = centre ?? ([0, 1, 2].map((i) => (Math.min(...all.map((p) => p[i])) + Math.max(...all.map((p) => p[i]))) / 2) as V3)
  const far = reach ?? Math.max(...all.map((p) => Math.hypot(p[0] - mid[0], p[1] - mid[1], p[2] - mid[2])))
  const k = (Math.min(w, h) / 2 - 12) / far
  const [a, b] = [dir.yaw * RAD, dir.pitch * RAD]
  const m = view(mid, a, b)
  const P = (p: [number, number] | V3) => [w / 2 + (p[0] - m[0]) * k, h / 2 - (p[1] - m[1]) * k]
  const S = (p: V3) => P(view(p, a, b))
  const move = (dx: number, dy: number) => setDir((d) => ({ yaw: d.yaw + dx, pitch: Math.min(89, Math.max(-20, d.pitch + dy)) }))
  const drag = (e: PointerEvent<SVGSVGElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) move(e.movementX * 0.5, e.movementY * 0.4)
  }
  const key = (e: KeyboardEvent) => {
    const d = { ArrowLeft: [-10, 0], ArrowRight: [10, 0], ArrowUp: [0, -8], ArrowDown: [0, 8] }[e.key]
    if (!d) return
    e.preventDefault()
    move(d[0], d[1])
  }
  const colors = [...new Set(balls.map((x) => x.color))]
  const live = turn ? { tabIndex: 0, onPointerDown: (e: PointerEvent<SVGSVGElement>) => e.currentTarget.setPointerCapture(e.pointerId), onPointerMove: drag, onKeyDown: key } : {}
  return (
    <figure style={{ margin: '8px 0', maxWidth: w }}>
      <svg viewBox={`0 0 ${w} ${h}`} className="svgbox" role="img" aria-label={title} {...live} style={{ maxWidth: w, background: '#fff', borderRadius: 12, border: '1px solid var(--line)', touchAction: turn ? 'pan-y' : 'auto', cursor: turn ? 'grab' : undefined }}>
        <defs>
          {colors.map((c, i) => (
            <radialGradient key={c} id={`${id}${i}`} cx="35%" cy="30%" r="75%">
              <stop offset="0%" stopColor="#fff" />
              <stop offset="35%" stopColor={c} />
              <stop offset="100%" stopColor={c} />
            </radialGradient>
          ))}
        </defs>
        {render(faces, balls, a, b).map((d, i) => {
          if (d.kind === 'ball') {
            const [x, y] = P([d.x, d.y])
            return <circle key={i} cx={x} cy={y} r={d.r * k} fill={`url(#${id}${colors.indexOf(d.color)})`} stroke="#1e2235" strokeOpacity={0.35} strokeWidth={0.8} />
          }
          return <polygon key={i} points={d.pts.map((p) => P(p).map((v) => v.toFixed(2)).join(',')).join(' ')} fill={d.fill} fillOpacity={d.opacity} stroke={d.edge ?? (d.opacity === undefined ? d.fill : 'none')} strokeWidth={d.edge ? 1 : 0.7} strokeLinejoin="round" />
        })}
        {lines.map((l, i) => {
          const [p, q] = [S(l.a), S(l.b)]
          return <line key={i} x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} stroke={l.color ?? '#1e2235'} strokeWidth={2} strokeDasharray={l.dash ? '5 4' : undefined} strokeLinecap="round" />
        })}
        {labels.map((l, i) => {
          const [x, y] = S(l.at)
          return (
            <text key={i} x={x} y={y + 5} textAnchor="middle" fontSize={14} fontWeight={700} fill={l.color ?? '#1e2235'} paintOrder="stroke" stroke="#fff" strokeWidth={4}>
              {l.t}
            </text>
          )
        })}
      </svg>
      {turn && <figcaption className="small muted">↔ Drag the picture to turn it, or use the arrow keys.</figcaption>}
    </figure>
  )
}
