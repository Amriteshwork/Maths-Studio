import type { Pt } from '../lib/geo'

interface Seg {
  from: string
  to: string
  color?: string
  width?: number
  dash?: boolean
  label?: string
}

export interface FigCircle {
  c: Pt
  r: number
  /** Coloured parts of the circle, anticlockwise from one angle to the other, in degrees. */
  arcs?: { from: number; to: number; color: string }[]
}
export interface FigNote {
  at: Pt
  t: string
  color?: string
}

interface Props {
  pts: Record<string, Pt>
  segs: Seg[]
  /** Angle arcs at vertex `at`, between the rays to p and q. */
  arcs?: { at: string; p: string; q: string; color?: string; r?: number; big?: boolean }[]
  /** Right-angle squares. */
  rights?: { at: string; p: string; q: string }[]
  fill?: string[]
  /** More coloured areas. */
  polys?: { at: string[]; color: string }[]
  /** Points that are drawn without a name. */
  hide?: string[]
  circles?: FigCircle[]
  /** Short texts inside the figure. */
  notes?: FigNote[]
  w?: number
  h?: number
  title: string
}

/** A geometry figure in ordinary x-y coordinates, scaled to fit its box. */
export function Fig({ pts, segs, arcs = [], rights = [], fill, polys = [], hide = [], circles = [], notes = [], w = 320, h = 240, title }: Props) {
  const all = [...Object.values(pts), ...circles.flatMap(({ c, r }): Pt[] => [[c[0] - r, c[1] - r], [c[0] + r, c[1] + r]])]
  const xs = all.map((p) => p[0])
  const ys = all.map((p) => p[1])
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)]
  const pad = segs.some((g) => (g.label?.length ?? 0) > 2) ? 42 : 30
  const k = Math.min((w - 2 * pad) / Math.max(x1 - x0, 1e-6), (h - 2 * pad) / Math.max(y1 - y0, 1e-6))
  const at = (p: Pt): Pt => [w / 2 + (p[0] - (x0 + x1) / 2) * k, h / 2 - (p[1] - (y0 + y1) / 2) * k]
  const S = (name: string): Pt => at(pts[name])
  const names = Object.keys(pts)
  // names stand outside: away from the centre of the circle, or from the middle of all points
  const cx = circles.length ? at(circles[0].c)[0] : names.reduce((t, n) => t + S(n)[0], 0) / names.length
  const cy = circles.length ? at(circles[0].c)[1] : names.reduce((t, n) => t + S(n)[1], 0) / names.length
  const unit = (a: Pt, b: Pt): Pt => {
    const d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1
    return [(b[0] - a[0]) / d, (b[1] - a[1]) / d]
  }
  const halo = { paintOrder: 'stroke', stroke: '#fff', strokeWidth: 4 } as const
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="svgbox" role="img" aria-label={title} style={{ maxWidth: w, background: '#fff', borderRadius: 12, border: '1px solid var(--line)', margin: '8px 0' }}>
      {circles.map(({ c, r, arcs: cs = [] }, i) => {
        const [x, y] = at(c)
        const on = (deg: number) => at([c[0] + r * Math.cos((deg * Math.PI) / 180), c[1] + r * Math.sin((deg * Math.PI) / 180)]).join(',')
        return (
          <g key={i} fill="none">
            <circle cx={x} cy={y} r={r * k} stroke="#64748b" strokeWidth={2} />
            {cs.map((s, j) => (
              <path key={j} d={`M${on(s.from)} A${r * k},${r * k} 0 ${s.to - s.from > 180 ? 1 : 0} 0 ${on(s.to)}`} stroke={s.color} strokeWidth={5} strokeLinecap="round" />
            ))}
          </g>
        )
      })}
      {fill && <polygon points={fill.map((n) => S(n).join(',')).join(' ')} fill="var(--brand-soft)" />}
      {polys.map((p, i) => (
        <polygon key={i} points={p.at.map((n) => S(n).join(',')).join(' ')} fill={p.color} opacity={0.35} />
      ))}
      {arcs.map((a, i) => {
        const v = S(a.at)
        const u = unit(v, S(a.p))
        const t = unit(v, S(a.q))
        const r = a.r ?? 24
        const sweep = u[0] * t[1] - u[1] * t[0] > 0 !== !!a.big ? 1 : 0
        return <path key={i} d={`M${v[0] + r * u[0]},${v[1] + r * u[1]} A${r},${r} 0 ${a.big ? 1 : 0} ${sweep} ${v[0] + r * t[0]},${v[1] + r * t[1]}`} fill="none" stroke={a.color ?? 'var(--c2)'} strokeWidth={3} />
      })}
      {rights.map((a, i) => {
        const v = S(a.at)
        const u = unit(v, S(a.p))
        const t = unit(v, S(a.q))
        const r = 13
        return <path key={i} d={`M${v[0] + r * u[0]},${v[1] + r * u[1]} L${v[0] + r * (u[0] + t[0])},${v[1] + r * (u[1] + t[1])} L${v[0] + r * t[0]},${v[1] + r * t[1]}`} fill="none" stroke="#475569" strokeWidth={2} />
      })}
      {segs.map((s, i) => {
        const a = S(s.from)
        const b = S(s.to)
        const mid: Pt = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
        // put the label on the side of the segment facing away from the centre
        let n: Pt = [-(b[1] - a[1]), b[0] - a[0]]
        const len = Math.hypot(...n) || 1
        n = [n[0] / len, n[1] / len]
        const away = 15 + Math.abs(n[0]) * 3.5 * ((s.label?.length ?? 1) - 1) // long labels beside steep lines need more room
        if (n[0] * (mid[0] - cx) + n[1] * (mid[1] - cy) < 0) n = [-n[0], -n[1]]
        return (
          <g key={i}>
            <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={s.color ?? '#334155'} strokeWidth={s.width ?? 2.5} strokeLinecap="round" strokeDasharray={s.dash ? '6 6' : undefined} />
            {s.label && (
              <text x={mid[0] + n[0] * away} y={mid[1] + n[1] * away + 5} textAnchor="middle" fontSize={14} fontWeight={700} fill={s.color ?? '#334155'} {...halo}>
                {s.label}
              </text>
            )}
          </g>
        )
      })}
      {names.map((n) => {
        const p = S(n)
        const o: Pt = circles.length && Math.hypot(p[0] - cx, p[1] - cy) < 1 ? [0.75, 0.75] : unit([cx, cy], p)
        return (
          <g key={n}>
            <circle cx={p[0]} cy={p[1]} r={3.5} fill="#334155" />
            {!hide.includes(n) && (
              <text x={p[0] + o[0] * 16} y={p[1] + o[1] * 16 + 5} textAnchor="middle" fontSize={15} fontWeight={700} fill="#1e2235" {...halo}>
                {n}
              </text>
            )}
          </g>
        )
      })}
      {notes.map((n, i) => (
        <text key={i} x={at(n.at)[0]} y={at(n.at)[1] + 5} textAnchor="middle" fontSize={14} fontWeight={700} fill={n.color ?? '#334155'} {...halo}>
          {n.t}
        </text>
      ))}
    </svg>
  )
}
