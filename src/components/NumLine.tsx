import type { ReactNode } from 'react'

export interface LineMark {
  x: number
  /** Label; "a/b" is drawn as a fraction. */
  t?: string
  c?: string
  /** Label above the line; otherwise below. */
  up?: boolean
  /** Extra distance from the line, to avoid overlapping labels. */
  lift?: number
}
export interface Jump {
  a: number
  b: number
  c?: string
  t?: string
  h?: number
}

const INK = '#1e2235'
const halo = { paintOrder: 'stroke', stroke: '#fff', strokeWidth: 4 } as const

/** A label in SVG; "−3/4" becomes a stacked fraction. */
export function Label({ x, y, t, c = INK, size = 15 }: { x: number; y: number; t: string; c?: string; size?: number }) {
  const m = t.match(/^(−?)(\d+)\/(\d+)$/)
  const common = { textAnchor: 'middle' as const, fontSize: size, fontWeight: 700, fill: c, ...halo }
  if (!m) return <text x={x} y={y + size * 0.35} {...common}>{t}</text>
  const w = Math.max(m[2].length, m[3].length) * size * 0.56 + 4
  return (
    <g>
      <text x={x} y={y - size * 0.2} {...common}>{m[2]}</text>
      <text x={x} y={y + size * 0.95} {...common}>{m[3]}</text>
      <line x1={x - w / 2} x2={x + w / 2} y1={y} y2={y} stroke={c} strokeWidth={1.6} />
      {m[1] && <text x={x - w / 2 - 6} y={y + size * 0.35} {...common}>−</text>}
    </g>
  )
}

/** A horizontal number line with equal parts, marked points and jumps. */
export function NumLine({ lo, hi, step = 1, parts = 1, marks = [], jumps = [], names, w = 640, title, children }: {
  lo: number
  hi: number
  /** Distance of the long ticks. */
  step?: number
  /** Number of equal parts between two long ticks. */
  parts?: number
  marks?: LineMark[]
  jumps?: Jump[]
  /** Label of a long tick; null for none. */
  names?: (v: number) => string | null
  w?: number
  title: string
  children?: (X: (v: number) => number, y: number) => ReactNode
}) {
  const pad = 34
  const X = (v: number) => pad + ((v - lo) / (hi - lo)) * (w - 2 * pad)
  const high = Math.max(0, ...jumps.map((j) => (j.h ?? 34) + 26), ...marks.filter((m) => m.up).map((m) => 44 + (m.lift ?? 0)))
  const low = Math.max(40, ...marks.filter((m) => !m.up && m.t).map((m) => 64 + (m.lift ?? 0)))
  const y = high + 14
  const n = Math.round(((hi - lo) / step) * parts)
  return (
    <svg viewBox={`0 0 ${w} ${y + low}`} className="svgbox" role="img" aria-label={title} style={{ maxWidth: w, background: '#fff', borderRadius: 12, border: '1px solid var(--line)', margin: '8px 0' }}>
      <line x1={10} x2={w - 10} y1={y} y2={y} stroke={INK} strokeWidth={2} />
      <path d={`M18,${y - 5} L8,${y} L18,${y + 5} M${w - 18},${y - 5} L${w - 8},${y} L${w - 18},${y + 5}`} fill="none" stroke={INK} strokeWidth={2} />
      {Array.from({ length: n + 1 }, (_, i) => {
        const v = lo + (i * step) / parts
        const big = i % parts === 0
        const name = big ? (names ? names(v) : String(Math.round(v * 1e6) / 1e6).replace('-', '−')) : null
        return (
          <g key={i}>
            <line x1={X(v)} x2={X(v)} y1={y - (big ? 9 : 5)} y2={y + (big ? 9 : 5)} stroke={big ? INK : '#8a90a8'} strokeWidth={big ? 2 : 1.3} />
            {name && <Label x={X(v)} y={y + 22} t={name} c="#545a75" size={14} />}
          </g>
        )
      })}
      {jumps.map((j, i) => {
        const [a, b] = [X(j.a), X(j.b)]
        const h = j.h ?? 34
        const d = b >= a ? 1 : -1
        return j.a === j.b ? null : (
          <g key={i}>
            <path d={`M${a},${y - 4} Q${(a + b) / 2},${y - 2 * h} ${b},${y - 6}`} fill="none" stroke={j.c ?? '#257de0'} strokeWidth={3} />
            <path d={`M${b - 9 * d},${y - 13} L${b},${y - 5} L${b - 1 * d},${y - 17}`} fill="none" stroke={j.c ?? '#257de0'} strokeWidth={3} />
            {j.t && <Label x={(a + b) / 2} y={y - h - 15} t={j.t} c={j.c ?? '#257de0'} />}
          </g>
        )
      })}
      {marks.map((m, i) => {
        const ly = m.up ? y - 30 - (m.lift ?? 0) : y + 44 + (m.lift ?? 0)
        return (
          <g key={i}>
            {m.t && !!m.lift && <line x1={X(m.x)} x2={X(m.x)} y1={y} y2={m.up ? ly + 16 : ly - 16} stroke={m.c ?? '#c81e1e'} strokeDasharray="3 3" />}
            <circle cx={X(m.x)} cy={y} r={5.5} fill={m.c ?? '#c81e1e'} stroke="#fff" strokeWidth={1.5} />
            {m.t && <Label x={X(m.x)} y={ly} t={m.t} c={m.c ?? '#c81e1e'} />}
          </g>
        )
      })}
      {children?.(X, y)}
    </svg>
  )
}
