import type { ReactNode } from 'react'
import { Label, NumLine } from '../../components/NumLine'
import { SERIES } from '../../lib/palette'
import type { Row } from '../../lib/rational'

const [BLUE, ORANGE, GREEN, , PINK, DEEP, VIOLET, RED] = SERIES
const COLORS = [PINK, VIOLET, BLUE, GREEN, '#f2a600', ORANGE, RED]
const INK = '#1e2235'
const box = { background: '#fff', borderRadius: 12, border: '1px solid var(--line)', margin: '8px 0' }

/** The square root spiral with n triangles. The last one can be highlighted. */
export function Spiral({ n, labels = true, turned = false }: { n: number; labels?: boolean; turned?: boolean }) {
  const pts: [number, number][] = [[1, 0]]
  let ang = 0
  for (let k = 1; k <= n; k++) {
    ang += Math.atan(1 / Math.sqrt(k))
    const h = Math.sqrt(k + 1)
    pts.push([h * Math.cos(ang), h * Math.sin(ang)])
  }
  const all = [[0, 0], ...pts, ...(turned ? [[Math.sqrt(n + 1), 0]] : [])]
  const xs = all.map((p) => p[0])
  const ys = all.map((p) => p[1])
  const [x0, x1, y0, y1] = [Math.min(...xs) - 0.5, Math.max(...xs) + 0.5, Math.min(...ys) - 0.5, Math.max(...ys) + 0.5]
  const u = Math.min(78, 440 / (x1 - x0), 380 / (y1 - y0))
  const S = ([x, y]: number[]): [number, number] => [(x - x0) * u, (y1 - y) * u]
  const O = S([0, 0])
  const h = Math.sqrt(n + 1)
  const end = S(pts[n])
  const P = S([h, 0])
  return (
    <svg viewBox={`0 0 ${(x1 - x0) * u} ${(y1 - y0) * u}`} className="svgbox" role="img" aria-label={`Square root spiral with ${n} triangles`} style={{ ...box, maxWidth: Math.max(260, (x1 - x0) * u) }}>
      {pts.slice(1).map((p, i) => {
        const [a, b] = [S(pts[i]), S(p)]
        const mid = [(pts[i][0] + p[0]) / 2, (pts[i][1] + p[1]) / 2]
        const len = Math.hypot(mid[0], mid[1])
        const out = S([mid[0] * (1 + 0.22 / len), mid[1] * (1 + 0.22 / len)])
        const hl = S([p[0] * 0.66, p[1] * 0.66])
        return (
          <g key={i}>
            <polygon points={[O, a, b].map((q) => q.join()).join(' ')} fill={COLORS[i % COLORS.length]} fillOpacity={0.35} stroke={INK} strokeWidth={1.6} />
            <text x={out[0]} y={out[1] + 4} textAnchor="middle" fontSize={12} fontWeight={700} fill={INK}>1</text>
            {labels && <text x={hl[0]} y={hl[1] + 4} textAnchor="middle" fontSize={13} fontWeight={700} fill={INK} paintOrder="stroke" stroke="#fff" strokeWidth={4}>√{i + 2}</text>}
          </g>
        )
      })}
      <text x={S([0.5, 0])[0]} y={O[1] + 15} textAnchor="middle" fontSize={12} fontWeight={700} fill={INK}>1</text>
      {turned && (
        <g>
          <line x1={O[0]} y1={O[1]} x2={P[0]} y2={P[1]} stroke={RED} strokeWidth={3} />
          <path d={`M${end.join()} A${h * u},${h * u} 0 0 ${ang > Math.PI ? 0 : 1} ${P.join()}`} fill="none" stroke={RED} strokeWidth={2} strokeDasharray="6 5" />
          <circle cx={P[0]} cy={P[1]} r={5} fill={RED} />
          <text x={P[0]} y={P[1] + 20} textAnchor="middle" fontSize={14} fontWeight={700} fill={RED}>√{n + 1}</text>
        </g>
      )}
    </svg>
  )
}

/** A square on each side: 1 + 1 = 2. The square on the diagonal is made of the same four half squares. */
export function DiagonalSquare() {
  const u = 90
  const tri = (pts: number[][], c: string, o = 0.45) => <polygon points={pts.map(([x, y]) => `${20 + x * u},${20 + y * u}`).join(' ')} fill={c} fillOpacity={o} stroke={INK} strokeWidth={1.5} />
  return (
    <svg viewBox="0 0 220 245" className="svgbox" role="img" aria-label="A square with the area 2 inside a square with the area 4" style={{ ...box, maxWidth: 260 }}>
      {tri([[0, 0], [2, 0], [2, 2], [0, 2]], '#e3e6ef')}
      {tri([[1, 0], [2, 1], [1, 2], [0, 1]], BLUE)}
      {tri([[1, 0], [1, 1], [0, 1]], '#fde047', 1)}
      <line x1={20 + u} y1={20} x2={20 + u} y2={20 + 2 * u} stroke={INK} strokeDasharray="4 4" />
      <line x1={20} y1={20 + u} x2={20 + 2 * u} y2={20 + u} stroke={INK} strokeDasharray="4 4" />
      <Label x={20 + u / 2 - 8} y={20 + u / 2 - 12} t="√2" />
      <Label x={20 + u / 2} y={12} t="1" size={13} />
      <Label x={10} y={20 + u / 2} t="1" size={13} />
      <text x={110} y={225} textAnchor="middle" fontSize={13} fill={INK}>big square 4, blue square 2</text>
    </svg>
  )
}

/** The families of numbers, one inside the other. */
export function Families() {
  const t = (x: number, y: number, s: string, size = 14, bold = false): ReactNode => <text x={x} y={y} fontSize={size} fontWeight={bold ? 700 : 400} fill={INK}>{s}</text>
  return (
    <svg viewBox="0 0 620 300" className="svgbox" role="img" aria-label="Natural numbers lie inside the integers, the integers inside the rational numbers. Rational and irrational numbers together are the real numbers." style={{ ...box, maxWidth: 620 }}>
      <rect x={8} y={8} width={604} height={284} rx={14} fill="#eef0ff" stroke="#4f46e5" />
      {t(22, 32, 'Real numbers ℝ', 16, true)}
      <rect x={20} y={44} width={400} height={236} rx={12} fill="#e7f7fb" stroke="#0891b2" />
      {t(34, 66, 'Rational numbers ℚ', 15, true)}
      {t(300, 92, '3/4', 15)}{t(345, 130, '−7/8', 15)}{t(330, 180, '0.135', 15)}{t(325, 235, '0.333…', 15)}
      <rect x={34} y={78} width={250} height={190} rx={12} fill="#fff3e8" stroke="#d97706" />
      {t(48, 100, 'Integers ℤ', 15, true)}
      {t(222, 125, '0', 15)}{t(230, 165, '−1', 15)}{t(222, 215, '−26', 15)}
      <rect x={48} y={112} width={156} height={142} rx={12} fill="#e9f8ee" stroke="#16a34a" />
      {t(60, 134, 'Natural numbers ℕ', 13, true)}
      {t(72, 170, '1   2   3', 15)}{t(92, 210, '19   2026', 15)}
      <rect x={432} y={44} width={168} height={236} rx={12} fill="#f4effe" stroke="#7c3aed" />
      {t(446, 66, 'Irrational numbers', 15, true)}
      {t(466, 112, '√2', 16)}{t(540, 140, 'π', 17)}{t(470, 180, '√10', 16)}{t(450, 232, '1.01001000…', 15)}
    </svg>
  )
}

/** All rows of a long division. */
export function DivisionTable({ q, rows, loop, upto = rows.length }: { q: number; rows: Row[]; loop: number; upto?: number }) {
  return (
    <div style={{ overflowX: 'auto' }}>
      <table className="data">
        <thead>
          <tr><th>Remainder</th><th>times 10</th><th>divided by {q}</th><th>digit</th><th>new remainder</th></tr>
        </thead>
        <tbody>
          {rows.slice(0, upto).map((x, i) => (
            <tr key={i}>
              <td className={loop >= 0 && i === loop && upto === rows.length ? 'hl' : ''}>{x.from}</td>
              <td>{x.from * 10}</td>
              <td>{x.from * 10} = {q} × {x.digit} + {x.to}</td>
              <td><b>{x.digit}</b></td>
              <td className={loop >= 0 && i === rows.length - 1 ? 'hl' : ''}>{x.to}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export const Line34 = () => <NumLine lo={-2} hi={2} parts={12} title="The numbers −5/4, 2/3 and 1 1/2 on a number line" marks={[{ x: -1.25, t: '−5/4', c: RED, up: true }, { x: 2 / 3, t: '2/3', c: BLUE, up: true }, { x: 1.5, t: '3/2', c: DEEP, up: true }]} />
