import { useState } from 'react'
import { Graph } from '../../../components/Graph'
import { M } from '../../../components/Tex'
import { linTex } from '../../../lib/math'

export const PALETTE = ['#4f46e5', '#e11d48', '#059669', '#d97706', '#0891b2', '#9333ea']

/** A static-ish graph of a few lines, with a legend. Used inside worked solutions. */
export function LineSetGraph({
  lines,
  point,
  extraPoints = [],
  xLabel = 'x',
  yLabel = 'y',
  wide,
}: {
  lines: { a: number; b: number }[]
  point?: { x: number; y: number }
  extraPoints?: { x: number; y: number }[]
  xLabel?: string
  yLabel?: string
  wide?: boolean
}) {
  const pts = [...extraPoints, ...(point ? [point] : [])]
  const xMin = Math.min(-6, ...pts.map((p) => Math.floor(p.x) - 1))
  const xMax = Math.max(6, ...pts.map((p) => Math.ceil(p.x) + 1))
  const yMin = Math.min(-6, ...pts.map((p) => Math.floor(p.y) - 1), ...lines.map((l) => Math.floor(l.b) - 1))
  const yMax = Math.max(6, ...pts.map((p) => Math.ceil(p.y) + 1), ...lines.map((l) => Math.ceil(l.b) + 1))
  return (
    <div style={{ margin: '8px 0' }}>
      <div className="row small" style={{ marginBottom: 6 }}>
        {lines.map((l, i) => (
          <span key={i} style={{ color: PALETTE[i % PALETTE.length], fontWeight: 700 }}>
            ━ <M tex={`y = ${linTex(l.a, l.b)}`} />
          </span>
        ))}
      </div>
      <Graph
        xMin={xMin}
        xMax={xMax}
        yMin={yMin}
        yMax={yMax}
        width={wide ? 560 : 420}
        height={wide ? 460 : 360}
        xLabel={xLabel}
        yLabel={yLabel}
        lines={lines.map((l, i) => ({ ...l, color: PALETTE[i % PALETTE.length] }))}
        points={[
          ...extraPoints.map((p) => ({ ...p, color: '#334155', r: 5, label: `(${+p.x.toFixed(2)}, ${+p.y.toFixed(2)})` })),
          ...(point ? [{ ...point, color: '#e11d48', guides: true, label: `(${+point.x.toFixed(2)}, ${+point.y.toFixed(2)})` }] : []),
        ]}
      />
    </div>
  )
}

/** Matchstick hexagon pattern (End-of-chapter Q12). */
export function HexagonPattern() {
  const [n, setN] = useState(3)
  const r = 26
  const w = Math.sqrt(3) * r
  const cy = 50
  const edges: { x1: number; y1: number; x2: number; y2: number; fresh: boolean }[] = []
  for (let k = 0; k < n; k++) {
    const cx = 30 + w / 2 + k * w
    const v = [-90, -30, 30, 90, 150, 210].map((d) => [cx + r * Math.cos((d * Math.PI) / 180), cy + r * Math.sin((d * Math.PI) / 180)])
    for (let e = 0; e < 6; e++) {
      // edge 4 (150°→210°) is the left vertical side: shared with the previous hexagon
      if (k > 0 && e === 4) continue
      const [x1, y1] = v[e]
      const [x2, y2] = v[(e + 1) % 6]
      edges.push({ x1, y1, x2, y2, fresh: k === n - 1 && n > 1 })
    }
  }
  const total = 5 * n + 1
  return (
    <div className="card" style={{ margin: 0 }}>
      <div className="row">
        <b>Stage {n}</b>
        <button className="btn small" disabled={n <= 1} onClick={() => setN(n - 1)}>
          −
        </button>
        <button className="btn small" disabled={n >= 8} onClick={() => setN(n + 1)}>
          + Next stage
        </button>
        <span className="pill">{total} matchsticks</span>
        {n > 1 && <span className="small muted">orange = 5 new sticks added this stage</span>}
      </div>
      <svg viewBox={`0 0 ${60 + 8 * w} 100`} className="svgbox" style={{ maxWidth: 640 }}>
        {edges.map((e, i) => (
          <g key={i}>
            <line x1={e.x1} y1={e.y1} x2={e.x2} y2={e.y2} stroke={e.fresh ? '#f97316' : '#b45309'} strokeWidth={5} strokeLinecap="round" className={e.fresh ? 'pop' : ''} />
            <circle cx={e.x2} cy={e.y2} r={3.5} fill="#dc2626" />
          </g>
        ))}
      </svg>
    </div>
  )
}
