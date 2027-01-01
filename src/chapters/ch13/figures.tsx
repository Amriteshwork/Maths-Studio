import type { ReactNode } from 'react'

export function Table({ head, rows }: { head: ReactNode[]; rows: ReactNode[][] }) {
  return (
    <table className="data">
      <thead>
        <tr>
          {head.map((h, i) => (
            <th key={i}>{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={i}>
            {r.map((c, k) => (
              <td key={k}>{c}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

/** Three hills drawn to the same scale. */
export function Hills() {
  const hills = [
    ['A', 70, 60],
    ['B', 110, 60],
    ['C', 100, 80],
  ] as const
  let x = 20
  return (
    <svg viewBox="0 0 520 150" className="svgbox" role="img" aria-label="Hill A: run 70 m, rise 60 m. Hill B: run 110 m, rise 60 m. Hill C: run 100 m, rise 80 m." style={{ maxWidth: 560 }}>
      {hills.map(([n, run, rise]) => {
        const x0 = x
        x += run * 1.15 + 54
        const [w, h] = [run * 1.15, rise * 1.15]
        return (
          <g key={n} fontSize={13} fontWeight={700} fill="#1e2235">
            <polygon points={`${x0},118 ${x0 + w},118 ${x0 + w},${118 - h}`} fill="#9dc8f7" stroke="#257de0" strokeWidth={2} />
            <text x={x0 + 4} y={30}>
              {n}
            </text>
            <text x={x0 + w / 2} y={136} textAnchor="middle">
              {run} m
            </text>
            <text x={x0 + w + 5} y={118 - h / 2}>
              {rise} m
            </text>
          </g>
        )
      })}
    </svg>
  )
}

const SHAPE = {
  T: <polygon points="20,7 34,33 6,33" fill="#008a17" />,
  R: <rect x={6} y={10} width={28} height={20} fill="#f47230" />,
  H: <polygon points="12,8 28,8 36,20 28,32 12,32 4,20" fill="#e11d48" />,
  C: <circle cx={20} cy={20} r={13} fill="#f2a600" />,
}

/** The shapes puzzle of page 106. */
export function ShapePuzzle({ first = '?' }: { first?: string }) {
  const rows = ['TRRT', 'HRHR', 'CTCC', 'CRCC']
  const right = [28, 30, 18, 20]
  const below = [first, '30', '23', '22']
  return (
    <svg viewBox="0 0 250 230" className="svgbox" role="img" aria-label="Puzzle grid. Row 1: triangle, rectangle, rectangle, triangle, 28. Row 2: hexagon, rectangle, hexagon, rectangle, 30. Row 3: circle, triangle, circle, circle, 18. Row 4: circle, rectangle, circle, circle, 20. Column sums: unknown, 30, 23, 22." style={{ maxWidth: 300 }}>
      {rows.map((r, i) => (
        <g key={i}>
          {[...r].map((c, j) => (
            <g key={j} transform={`translate(${10 + j * 46},${8 + i * 46})`}>
              <rect width={42} height={42} rx={6} fill="#f4effe" stroke="#d6d9fb" />
              <g transform="translate(1,1)">{SHAPE[c as keyof typeof SHAPE]}</g>
            </g>
          ))}
          <text x={202} y={35 + i * 46} fontSize={17} fontWeight={700} fill="#1e2235">
            {right[i]}
          </text>
        </g>
      ))}
      {below.map((b, j) => (
        <text key={j} x={31 + j * 46} y={212} textAnchor="middle" fontSize={17} fontWeight={700} fill={j === 0 ? '#e11d48' : '#1e2235'}>
          {b}
        </text>
      ))}
    </svg>
  )
}

/** The cat and the stool of Exercise Set 13.5, Question 9. */
export function Stool() {
  const stool = (x: number) => (
    <g stroke="#b45309" strokeWidth={5} strokeLinecap="round">
      <line x1={x} x2={x + 50} y1={75} y2={75} strokeWidth={9} />
      <line x1={x + 10} x2={x + 2} y1={78} y2={180} />
      <line x1={x + 40} x2={x + 48} y1={78} y2={180} />
    </g>
  )
  const cat = (x: number, y: number) => (
    <g fill="#f2a600">
      <ellipse cx={x} cy={y - 18} rx={14} ry={19} />
      <circle cx={x} cy={y - 45} r={11} />
      <path d={`M${x - 10} ${y - 50} l2 -11 l7 6 z M${x + 10} ${y - 50} l-2 -11 l-7 6 z`} />
    </g>
  )
  const mark = (x: number, a: number, b: number, t: string) => (
    <g stroke="#1e2235" strokeWidth={1.5}>
      <path d={`M${x - 5} ${a} H${x + 5} M${x} ${a} V${b} M${x - 5} ${b} H${x + 5}`} fill="none" />
      <text x={x + 9} y={(a + b) / 2 + 5} fontSize={14} fontWeight={700} fill="#1e2235" stroke="none">
        {t}
      </text>
    </g>
  )
  return (
    <svg viewBox="0 0 420 195" className="svgbox" role="img" aria-label="A cat on a stool reaches 85 cm. Beside the stool, the cat is 25 cm lower than the stool." style={{ maxWidth: 480 }}>
      <line x1={10} x2={410} y1={183} y2={183} stroke="#94a3b8" strokeWidth={2} />
      {stool(40)}
      {cat(65, 72)}
      {mark(120, 12, 183, '85 cm')}
      {stool(230)}
      {cat(312, 181)}
      {mark(345, 72, 120, '25 cm')}
    </svg>
  )
}

/** Staircase paths of the two robots (End-of-chapter Question 11). */
export function Robots({ part }: { part: 1 | 2 }) {
  const one = part === 1
  const box = one ? { x: 36, y0: 0, y1: 44 } : { x: 20, y0: -8, y1: 12 }
  const u = one ? 7.2 : 13
  const X = (x: number) => 34 + x * u * (one ? 1.35 : 1.5)
  const Y = (y: number) => 14 + (box.y1 - y) * u
  const H = Y(box.y0) + 24
  const path = (x: number, y: number, dx: number, dy: number, n: number) => {
    let d = `M${X(x)},${Y(y)}`
    for (let i = 0; i < n; i++) {
      x += dx
      d += `L${X(x)},${Y(y)}`
      y += dy
      d += `L${X(x)},${Y(y)}`
    }
    return d
  }
  const dot = (x: number, y: number, t: string, dx = 8, dy = 14) => (
    <g key={t}>
      <circle cx={X(x)} cy={Y(y)} r={5} fill="#1e2235" stroke="#fff" strokeWidth={1.5} />
      <text x={X(x) + dx} y={Y(y) + dy} fontSize={13} fontWeight={700} fill="#1e2235" paintOrder="stroke" stroke="#fff" strokeWidth={4}>
        {t}
      </text>
    </g>
  )
  const ticks = one ? [0, 10, 20, 30] : [0, 5, 10, 15, 20]
  return (
    <svg viewBox={`0 0 ${X(box.x) + 20} ${H}`} className="svgbox" role="img" aria-label={`Paths of the two robots, part ${part}`} style={{ maxWidth: 480, background: '#fff', border: '1px solid var(--line)', borderRadius: 12, margin: '8px 0' }}>
      <line x1={X(0)} x2={X(box.x)} y1={Y(0)} y2={Y(0)} stroke="#475569" strokeWidth={1.5} />
      <line x1={X(0)} x2={X(0)} y1={Y(box.y0)} y2={Y(box.y1)} stroke="#475569" strokeWidth={1.5} />
      {ticks.map((t) => (
        <text key={t} x={X(t)} y={Y(0) + 15} fontSize={11} textAnchor="middle" fill="#545a75">
          {t}
        </text>
      ))}
      {(one ? [10, 20, 30, 40] : [-5, 5, 10]).map((t) => (
        <text key={t} x={X(0) - 6} y={Y(t) + 4} fontSize={11} textAnchor="end" fill="#545a75">
          {t}
        </text>
      ))}
      {one ? (
        <>
          <path d={path(0, 0, 3, 4, 11)} fill="none" stroke="#257de0" strokeWidth={3} />
          <path d={path(10, 0, 1, 2, 22)} fill="none" stroke="#f47230" strokeWidth={2} />
          {dot(24, 28, '(24, 28)')}
          {dot(30, 40, '(30, 40)')}
        </>
      ) : (
        <>
          <path d={path(3, 0, 5, 5, 2)} fill="none" stroke="#257de0" strokeWidth={5} />
          <path d={path(7, 0, 5, -3, 2)} fill="none" stroke="#f47230" strokeWidth={2.5} />
          {dot(7, 0, '(7, 0)', -14, -10)}
          {dot(8, 0, '(8, 0)', 8, -10)}
        </>
      )}
    </svg>
  )
}
