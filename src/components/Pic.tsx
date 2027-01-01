import type { Pt } from '../lib/geo'

export type Area = [pts: Pt[], color: string, opacity?: number]
export type Line = [pts: Pt[], color?: string, dash?: boolean, width?: number]
export type Label = [x: number, y: number, text: string, color?: string]

interface Props {
  title: string
  areas?: Area[]
  lines?: Line[]
  dots?: Pt[]
  texts?: Label[]
  w?: number
  h?: number
  pad?: number
}

/** A picture made of polygons, paths and texts in ordinary x-y coordinates, scaled to fit. Curves are lists of points, see `arc`. */
export function Pic({ title, areas = [], lines = [], dots = [], texts = [], w = 280, h = 210, pad = 24 }: Props) {
  const all: Pt[] = [...areas.flatMap((a) => a[0]), ...lines.flatMap((l) => l[0]), ...dots]
  const xs = all.map((p) => p[0])
  const ys = all.map((p) => p[1])
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)]
  const at = (p: Pt, k: number): Pt => [w / 2 + (p[0] - (x0 + x1) / 2) * k, h / 2 - (p[1] - (y0 + y1) / 2) * k]
  // Labels must stay inside the frame: move the picture a little, and make it smaller if that is not enough.
  const fit = (k: number) => {
    const t = texts.map(([x, y, s]) => ({ p: at([x, y], k), r: s.length * 4.4 + 3 }))
    const [l, r] = [Math.min(4, ...t.map((e) => e.p[0] - e.r)), Math.max(w - 4, ...t.map((e) => e.p[0] + e.r))]
    const [u, d] = [Math.min(4, ...t.map((e) => e.p[1] - 11)), Math.max(h - 4, ...t.map((e) => e.p[1] + 11))]
    const [a, b] = [at([x0, y1], k), at([x1, y0], k)]
    const dx = 4 - l + (w - 4 - r)
    const dy = 4 - u + (h - 4 - d)
    const ok = (l >= 4 || r <= w - 4) && (u >= 4 || d <= h - 4) && a[0] + dx >= 5 && b[0] + dx <= w - 5 && a[1] + dy >= 5 && b[1] + dy <= h - 5
    return { dx, dy, ok }
  }
  let k = Math.min((w - 2 * pad) / Math.max(x1 - x0, 1e-6), (h - 2 * pad) / Math.max(y1 - y0, 1e-6))
  let move = fit(k)
  for (let i = 0; i < 20 && !move.ok; i++) { k *= 0.96; move = fit(k) }
  const S = (p: Pt) => { const q = at(p, k); return `${(q[0] + move.dx).toFixed(2)},${(q[1] + move.dy).toFixed(2)}` }
  const P = (pts: Pt[]) => pts.map(S).join(' ')
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="svgbox" role="img" aria-label={title} style={{ maxWidth: w, background: '#fff', borderRadius: 12, border: '1px solid var(--line)', margin: '8px 0' }}>
      {areas.map(([pts, c, o = 0.3], i) => <polygon key={'a' + i} points={P(pts)} fill={c} fillOpacity={o} fillRule="evenodd" />)}
      {lines.map(([pts, c = '#334155', dash, lw = 2.3], i) => <polyline key={'l' + i} points={P(pts)} fill="none" stroke={c} strokeWidth={dash ? 1.7 : lw} strokeDasharray={dash ? '5 5' : undefined} strokeLinejoin="round" strokeLinecap="round" />)}
      {dots.map((p, i) => { const [x, y] = S(p).split(','); return <circle key={'d' + i} cx={x} cy={y} r={3.5} fill="#334155" /> })}
      {texts.map(([x, y, t, c = '#1e2235'], i) => { const [a, b] = S([x, y]).split(','); return <text key={'t' + i} x={a} y={Number(b) + 5} textAnchor="middle" fontSize={14} fontWeight={700} fill={c} paintOrder="stroke" stroke="#fff" strokeWidth={4}>{t}</text> })}
    </svg>
  )
}
