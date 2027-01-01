import { addColumns, euclid } from './algo'

/** The written addition after the first `done` columns. `last` also performs Step 5. */
export function AdditionGrid({ a, b, done = Infinity, last = true }: { a: number; b: number; done?: number; last?: boolean }) {
  const cols = addColumns(a, b)
  const n = cols.length
  const finalCarry = cols[n - 1].carryOut
  const cells = [...cols].reverse()
  const k = Math.min(done, n)
  const idx = (i: number) => n - 1 - i // column number from the right
  return (
    <table className="addgrid" aria-label={`Addition of ${a} and ${b}`}>
      <tbody>
        <tr className="carry">
          <td />
          <td>{k === n && finalCarry ? 1 : ''}</td>
          {cells.map((c, i) => (
            <td key={i}>{idx(i) > 0 && idx(i) <= k && c.carryIn ? 1 : ''}</td>
          ))}
        </tr>
        <tr>
          <td />
          <td />
          {cells.map((c, i) => (
            <td key={i} className={idx(i) === k - 1 && done !== Infinity ? 'cur' : ''}>
              {c.x ?? ''}
            </td>
          ))}
        </tr>
        <tr className="second">
          <td>+</td>
          <td />
          {cells.map((c, i) => (
            <td key={i} className={idx(i) === k - 1 && done !== Infinity ? 'cur' : ''}>
              {c.y ?? ''}
            </td>
          ))}
        </tr>
        <tr className="result">
          <td />
          <td>{last && k === n && finalCarry ? 1 : ''}</td>
          {cells.map((c, i) => (
            <td key={i}>{idx(i) < k ? c.digit : ''}</td>
          ))}
        </tr>
      </tbody>
    </table>
  )
}

/** Each division step of Āryabhaṭa's method, up to `shown` rows. */
export function DivisionTable({ m, n, shown = Infinity }: { m: number; n: number; shown?: number }) {
  const rows = euclid(m, n, 'divide').slice(0, -1)
  return (
    <table className="data">
      <thead>
        <tr>
          <th>Problem</th>
          <th>Division</th>
          <th>Remainder</th>
        </tr>
      </thead>
      <tbody>
        {rows.slice(0, shown).map(([a, b]) => (
          <tr key={a}>
            <td>
              gcd({a}, {b})
            </td>
            <td>
              {a} = {Math.floor(a / b)} × {b} + {a % b}
            </td>
            <td className={a % b === 0 ? 'hl' : ''}>{a % b}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

/** Fig. 11.1: m and n covered by blocks of length d. */
export function TileBars({ m, n, d }: { m: number; n: number; d: number }) {
  const W = 440
  const u = W / m
  const row = (from: number, len: number, y: number, color: string) => {
    const full = Math.floor(len / d)
    const rest = len - full * d
    return (
      <g>
        {Array.from({ length: full }, (_, i) => (
          <rect key={i} x={20 + (from + i * d) * u} y={y} width={d * u} height={30} fill={color} stroke="#fff" strokeWidth={Math.min(2, (d * u) / 4)} />
        ))}
        {rest > 0 && <rect x={20 + (from + full * d) * u} y={y} width={rest * u} height={30} fill="#fff" stroke="#dc2626" strokeWidth={1.5} strokeDasharray="4 3" />}
      </g>
    )
  }
  return (
    <svg viewBox="0 0 480 150" className="svgbox" role="img" aria-label={`Bars of length ${m}, ${n} and ${m - n} covered by blocks of length ${d}`} style={{ maxWidth: 640 }}>
      <g fontSize={14} fontWeight={700} fill="#1e2235" textAnchor="middle">
        <text x={240} y={18}>
          m = {m}
        </text>
        <text x={20 + (n * u) / 2} y={138}>
          n = {n}
        </text>
        <text x={20 + (n + (m - n) / 2) * u} y={138}>
          m − n = {m - n}
        </text>
      </g>
      {row(0, m, 28, '#257de0')}
      {row(0, n, 86, '#00b894')}
      {row(n, m - n, 86, '#6a4ce2')}
      <line x1={20 + n * u} x2={20 + n * u} y1={64} y2={120} stroke="#1e2235" strokeWidth={2} />
    </svg>
  )
}
