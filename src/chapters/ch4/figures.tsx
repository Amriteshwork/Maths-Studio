import type { ReactNode } from 'react'
import { SERIES } from '../../lib/palette'

const [BLUE, ORANGE, GREEN, YELLOW, PINK, , VIOLET, RED] = SERIES
export const INK = '#1e2235'
export const box = { background: '#fff', borderRadius: 12, border: '1px solid var(--line)', margin: '8px 0' }
export const C = { a2: YELLOW, ab: GREEN, b2: PINK, x: BLUE, one: RED, c2: VIOLET, bc: ORANGE }

/** Text in a figure; "^2" becomes a raised 2. */
export function T({ x, y, t, size = 15, c = INK, anchor = 'middle' }: { x: number; y: number; t: string; size?: number; c?: string; anchor?: 'start' | 'middle' | 'end' }) {
  return (
    <text x={x} y={y + size * 0.35} textAnchor={anchor} fontSize={size} fontWeight={700} fill={c} paintOrder="stroke" stroke="#fff" strokeWidth={3}>
      {t.replace(/\^2/g, '²').replace(/\^3/g, '³')}
    </text>
  )
}

/** A rectangle cut into columns and rows. Labels stand on top, on the left and in the cells. */
export function Grid({ cols, rows, top, left, cell, w = 300, title, dim }: {
  cols: number[]
  rows: number[]
  top: string[]
  left: string[]
  cell: (c: number, r: number) => { t?: string; c: string; o?: number; onClick?: () => void }
  w?: number
  title: string
  /** Label of the whole side. */
  dim?: string
}) {
  const sum = cols.reduce((a, b) => a + b, 0)
  const u = w / sum
  const H = rows.reduce((a, b) => a + b, 0) * u
  const pos = (a: number[], i: number) => a.slice(0, i).reduce((x, y) => x + y, 0) * u
  const L = 46
  const Tp = dim ? 50 : 30
  return (
    <svg viewBox={`0 0 ${w + L + 14} ${H + Tp + 14}`} className="svgbox" role="img" aria-label={title} style={{ ...box, maxWidth: w + L + 14 }}>
      {dim && <T x={L + w / 2} y={14} t={dim} c="#545a75" />}
      {cols.map((c, i) => c > 0 && top[i] && <T key={i} x={L + pos(cols, i) + (c * u) / 2} y={Tp - 14} t={top[i]} />)}
      {rows.map((r, i) => r > 0 && left[i] && <T key={i} x={L - 20} y={Tp + pos(rows, i) + (r * u) / 2} t={left[i]} size={left[i].length > 2 ? 12 : 15} />)}
      {rows.map((r, j) => cols.map((c, i) => {
        const k = cell(i, j)
        const [x, y, cw, ch] = [L + pos(cols, i), Tp + pos(rows, j), c * u, r * u]
        return (
          <g key={`${i}-${j}`} onClick={k.onClick} style={k.onClick ? { cursor: 'pointer' } : undefined}>
            <rect x={x} y={y} width={cw} height={ch} fill={k.c} fillOpacity={k.o ?? 0.5} stroke={INK} strokeWidth={1.4} />
            {k.t && cw > Math.max(13, k.t.length * 6) && ch > 13 && <T x={x + cw / 2} y={y + ch / 2} t={k.t} size={Math.min(17, Math.max(10, Math.min(cw / Math.max(1.4, k.t.length * 0.62), ch * 0.6)))} />}
          </g>
        )
      }))}
    </svg>
  )
}

export const SumSquare = ({ a = 3, b = 2, w = 250, na = 'a', nb = 'b' }: { a?: number; b?: number; w?: number; na?: string; nb?: string }) => (
  <Grid cols={[a, b]} rows={[a, b]} top={[na, nb]} left={[na, nb]} dim={`${na} + ${nb}`} w={w} title={`A square of side ${na} + ${nb}, cut into four parts`} cell={(i, j) => (i + j === 0 ? { t: 'a²', c: C.a2 } : i + j === 1 ? { t: 'ab', c: C.ab } : { t: 'b²', c: C.b2 })} />
)

export const ThreeSquare = ({ a = 3, b = 2, c = 1.4 }: { a?: number; b?: number; c?: number }) => {
  const n = ['a', 'b', 'c']
  const col = [C.a2, C.b2, C.c2]
  return <Grid cols={[a, b, c]} rows={[a, b, c]} top={n} left={n} dim="a + b + c" w={280} title="A square of side a + b + c, cut into nine parts" cell={(i, j) => (i === j ? { t: `${n[i]}²`, c: col[i] } : { t: [n[i], n[j]].sort().join(''), c: i + j === 1 ? C.ab : i + j === 2 ? C.x : C.bc })} />
}

/** Algebra tiles for (px + a)(qx + b): columns px + a, rows qx + b. */
/** w is the longer side of the rectangle in pixels. */
export function Tiles({ p = 1, a, q = 1, b, only, w = 300 }: { p?: number; a: number; q?: number; b: number; only?: number; w?: number }) {
  const X = 3.3
  const cols = [...Array<number>(p).fill(X), ...Array<number>(a).fill(1)]
  const rows = [...Array<number>(q).fill(X), ...Array<number>(b).fill(1)]
  const name = (i: number, n: number) => (i < n ? 'x' : '1')
  return (
    <Grid cols={cols} rows={rows} top={cols.map((_, i) => name(i, p))} left={rows.map((_, i) => name(i, q))} w={(w * (p * X + a)) / Math.max(p * X + a, q * X + b)} title={`Algebra tiles for the product of ${p === 1 ? '' : p}x + ${a} and ${q === 1 ? '' : q}x + ${b}`}
      cell={(i, j) => {
        const big = i < p && j < q
        const unit = i >= p && j >= q
        const n = (j - q) * a + (i - p)
        const there = !unit || only === undefined || n < only
        return big ? { t: 'x²', c: C.a2 } : unit ? { t: there ? '1' : '', c: there ? C.one : '#fff', o: there ? 0.5 : 1 } : { t: 'x', c: C.x }
      }} />
  )
}

/** The cube (a + b)³ cut into 8 parts. */
export function CubeParts({ a = 3, b = 2, gap = 0, show = 'all' }: { a?: number; b?: number; gap?: number; show?: 'all' | 'a³' | 'a²b' | 'ab²' | 'b³' }) {
  const kinds = ['a³', 'a²b', 'ab²', 'b³'] as const
  const col = [BLUE, YELLOW, GREEN, RED]
  const size = [a, b]
  const s = a + b + gap
  const u = 62 / Math.max(5, s) * 2.1
  const [cx, cy] = [200, 175]
  const P = (x: number, y: number, z: number): string => `${cx + (x - y) * 0.866 * u},${cy + ((x + y) * 0.5 - z + s / 2 - s / 2) * u}`
  const parts: ReactNode[] = []
  for (let k = 0; k < 2; k++) for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) {
    // a is at the back and at the bottom; nearer parts are drawn later
    const n = i + j + k
    const o = (t: number) => (t ? a + gap : 0)
    const [x, y, z] = [o(i), o(j), o(k)]
    const [dx, dy, dz] = [size[i], size[j], size[k]]
    const dim = show !== 'all' && show !== kinds[n]
    const face = (pts: string[], shade: number) => <polygon points={pts.join(' ')} fill={col[n]} fillOpacity={dim ? 0.06 : shade} stroke={INK} strokeOpacity={dim ? 0.2 : 1} strokeWidth={1.3} strokeLinejoin="round" />
    parts.push(
      <g key={`${i}${j}${k}`}>
        {!dim && <polygon points={[P(x, y, z + dz), P(x + dx, y, z + dz), P(x + dx, y, z), P(x + dx, y + dy, z), P(x, y + dy, z), P(x, y + dy, z + dz)].join(' ')} fill="#fff" />}
        {face([P(x, y, z + dz), P(x + dx, y, z + dz), P(x + dx, y + dy, z + dz), P(x, y + dy, z + dz)], 0.55)}
        {face([P(x + dx, y, z), P(x + dx, y + dy, z), P(x + dx, y + dy, z + dz), P(x + dx, y, z + dz)], 0.75)}
        {face([P(x, y + dy, z), P(x + dx, y + dy, z), P(x + dx, y + dy, z + dz), P(x, y + dy, z + dz)], 0.9)}
      </g>,
    )
  }
  return (
    <svg viewBox="0 0 400 340" className="svgbox" role="img" aria-label="A cube of edge a + b, cut into two cubes and six cuboids" style={{ ...box, maxWidth: 400 }}>
      {parts}
    </svg>
  )
}

/** Fig. 4.5: a² − b² becomes a rectangle. stage 0: a² with b², 1: cut, 2: moved. */
export function Gnomon({ a = 5, b = 2, stage }: { a?: number; b?: number; stage: number }) {
  const u = 250 / (a + b)
  const [X, Y] = [40, 34]
  const moved = stage >= 2
  return (
    <svg viewBox={`0 0 ${X + 250 + 20} ${Y + a * u + 22}`} className="svgbox" role="img" aria-label="A square of side a without a square of side b is cut and put together to a rectangle" style={{ ...box, maxWidth: 360 }}>
      <rect x={X} y={Y} width={a * u} height={a * u} fill="none" stroke={INK} strokeDasharray="5 4" />
      <rect x={X} y={Y} width={a * u} height={(a - b) * u} fill={C.ab} fillOpacity={0.5} stroke={INK} />
      <rect x={X + (a - b) * u} y={Y + (a - b) * u} width={b * u} height={b * u} fill={C.b2} fillOpacity={stage ? 0.25 : 0.6} stroke={INK} />
      <T x={X + (a - b / 2) * u} y={Y + (a - b / 2) * u} t="b²" />
      <g style={{ transition: 'transform .8s', transform: moved ? `translate(${X + a * u}px, ${Y}px)` : `translate(${X}px, ${Y + (a - b) * u}px)` }}>
        <rect width={(moved ? b : a - b) * u} height={(moved ? a - b : b) * u} fill={stage ? C.one : C.ab} fillOpacity={0.5} stroke={INK} strokeDasharray={stage === 0 ? '2 6' : undefined} />
      </g>
      <T x={X + (a * u) / 2} y={Y - 16} t="a" />
      {moved && <T x={X + (a + b / 2) * u} y={Y - 16} t="b" />}
      <T x={X - 18} y={Y + ((a - b) * u) / 2} t="a − b" size={12} />
      <T x={X - 18} y={Y + (a - b / 2) * u} t="b" />
    </svg>
  )
}

/** Fig. 4.3: (a − b)² inside a². */
export const DifferenceSquare = ({ a = 5, b = 2, stage = 3 }: { a?: number; b?: number; stage?: number }) => (
  <Grid cols={[a - b, b]} rows={[a - b, b]} top={['a − b', 'b']} left={['a − b', 'b']} dim="a" w={250} title="The square of a minus b inside the square of side a" cell={(i, j) => (i + j === 0 ? { t: '(a − b)²', c: C.a2 } : i === 1 ? { t: j === 0 ? 'b(a − b)' : 'b²', c: stage >= 1 ? '#cbd5e1' : C.ab, o: stage >= 1 ? 0.5 : 0.5 } : { t: 'b(a − b)', c: stage >= 2 ? '#cbd5e1' : C.x, o: 0.5 })} />
)
