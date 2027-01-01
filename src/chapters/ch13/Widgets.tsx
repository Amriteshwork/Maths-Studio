import { useState } from 'react'
import { DragBoard } from '../../components/DragBoard'
import { M } from '../../components/Tex'
import { Slider, Widget } from '../../components/ui'
import type { Pt } from '../../lib/geo'
import { etex, frac, ftex, ftext, solve, type Eq } from '../../lib/linear'
import { fmt } from '../../lib/math'
import { ShapePuzzle } from './figures'
import { Plot } from './Plot'
import { eliminate, substitute } from './steps'

const good = { color: 'var(--good)', fontWeight: 600 }

/* ---------------- 13.1 ---------------- */

export function FruitCart() {
  const [x, setX] = useState(1)
  const [y, setY] = useState(1)
  const cost = 60 * x + 50 * y
  const ok = Math.abs(cost - 280) < 1e-9
  return (
    <Widget title="What did Radha buy for ₹280?">
      <Slider label="🥭 Mangoes, ₹60 per kg" min={0} max={5} step={0.5} value={x} onChange={setX} display={`${x} kg`} />
      <Slider label="🍌 Bananas, ₹50 per kg" min={0} max={6} step={0.1} value={y} onChange={(v) => setY(Math.round(v * 10) / 10)} display={`${y} kg`} />
      <M block tex={`60 \\times ${x} + 50 \\times ${y} = ${fmt(60 * x)} + ${fmt(50 * y)} = ${fmt(cost)}`} />
      <p aria-live="polite" style={ok ? good : { fontWeight: 600 }}>
        {ok ? `₹280! So (${x}, ${y}) is a solution of 60x + 50y = 280. Can you find another one?` : cost < 280 ? `₹${fmt(280 - cost)} too little.` : `₹${fmt(cost - 280)} too much.`}
      </p>
    </Widget>
  )
}

/* ---------------- 13.2 ---------------- */

export function SolutionFinder() {
  const [x, setX] = useState(1)
  const [y, setY] = useState(2)
  const left = 3 * x + 2 * y
  const ok = Math.abs(left - 12) < 1e-9
  const [found, setFound] = useState<Pt[]>([])
  const move = (a: number, b: number) => {
    setX(a)
    setY(b)
    if (Math.abs(3 * a + 2 * b - 12) < 1e-9 && !found.some((p) => p[0] === a && p[1] === b)) setFound([...found, [a, b]])
  }
  return (
    <Widget title="Collect solutions of 3x + 2y = 12">
      <div className="grid2">
        <Plot eqs={found.length >= 3 ? [[3, 2, 12]] : []} legend={false} box={[-4, 8, -6, 10]} step={2} h={400} pts={[...found.map(([a, b]) => ({ x: a, y: b, color: '#008a17', label: '' })), { x, y, color: ok ? '#008a17' : '#e11d48', r: 7 }]} />
        <div>
          <Slider label="x" min={-4} max={8} step={0.5} value={x} onChange={(v) => move(v, y)} />
          <Slider label="y" min={-6} max={10} step={0.25} value={y} onChange={(v) => move(x, v)} />
          <M block tex={`3 \\times ${x < 0 ? `(${x})` : x} + 2 \\times ${y < 0 ? `(${y})` : y} = ${fmt(left)}`} />
          <p aria-live="polite" style={ok ? good : undefined}>
            {ok ? `(${x}, ${y}) is a solution.` : `This is not 12, so (${x}, ${y}) is not a solution.`}
          </p>
          <p>
            Found: {found.length ? found.map((p) => `(${p[0]}, ${p[1]})`).join(', ') : 'none yet'}.
          </p>
          <p className="muted small">{found.length >= 3 ? 'All the solutions lie on one straight line!' : 'Find three solutions. What do you notice about the green points?'}</p>
        </div>
      </div>
    </Widget>
  )
}

/* ---------------- 13.3 ---------------- */

export function SlopeLab() {
  const [pts, setPts] = useState<Record<string, Pt>>({ A: [3, 2], B: [7, 8] })
  const { A, B } = pts
  const O: Pt = [6, 5] // origin of the coordinate system on the board
  const [ax, ay, bx, by] = [A[0] - O[0], A[1] - O[1], B[0] - O[0], B[1] - O[1]]
  const run = bx - ax
  const rise = by - ay
  const m = run === 0 ? null : frac(rise, run)
  const d = m ? frac(ay * m.d - m.n * ax, m.d) : null
  const same = run === 0 && rise === 0
  let eq = ''
  if (same) eq = ''
  else if (!m || !d) eq = `x = ${ax}`
  else if (m.n === 0) eq = `y = ${ftex(d)}`
  else eq = `y = ${m.n === m.d ? '' : m.n === -m.d ? '-' : ftex(m)}x${d.n === 0 ? '' : ` ${d.n < 0 ? '-' : '+'} ${ftex(frac(Math.abs(d.n), d.d))}`}`
  return (
    <Widget title="Rise and run">
      <div className="grid2">
        <DragBoard title="Coordinate board with the points A and B" pts={pts} onMove={(n, p) => setPts({ ...pts, [n]: p })} cols={12} rows={10}>
          {(S) => {
            const p = (x: number, y: number) => S([x, y])
            const [a, b, c] = [S(A), S(B), S([B[0], A[1]])]
            const far = (t: number): Pt => [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t]
            return (
              <g>
                <clipPath id="slope13">
                  <rect x={0} y={0} width={480} height={400} />
                </clipPath>
                <line x1={p(0, O[1])[0]} y1={p(0, O[1])[1]} x2={p(12, O[1])[0]} y2={p(12, O[1])[1]} stroke="#475569" strokeWidth={2} />
                <line x1={p(O[0], 0)[0]} y1={p(O[0], 0)[1]} x2={p(O[0], 10)[0]} y2={p(O[0], 10)[1]} stroke="#475569" strokeWidth={2} />
                {!same && (
                  <g clipPath="url(#slope13)">
                    <line x1={S(far(-15))[0]} y1={S(far(-15))[1]} x2={S(far(15))[0]} y2={S(far(15))[1]} stroke="#257de0" strokeWidth={3} />
                  </g>
                )}
                <line x1={a[0]} y1={a[1]} x2={c[0]} y2={c[1]} stroke="#f47230" strokeWidth={4} strokeDasharray="7 5" />
                <line x1={c[0]} y1={c[1]} x2={b[0]} y2={b[1]} stroke="#008a17" strokeWidth={4} strokeDasharray="7 5" />
                {run !== 0 && (
                  <text x={(a[0] + c[0]) / 2} y={a[1] + (rise >= 0 ? 20 : -10)} textAnchor="middle" fontSize={15} fontWeight={700} fill="#1e2235" paintOrder="stroke" stroke="#fff" strokeWidth={4}>
                    run {run}
                  </text>
                )}
                {rise !== 0 && (
                  <text x={c[0] + (run >= 0 ? 10 : -10)} y={(b[1] + c[1]) / 2 + 5} textAnchor={run >= 0 ? 'start' : 'end'} fontSize={15} fontWeight={700} fill="#1e2235" paintOrder="stroke" stroke="#fff" strokeWidth={4}>
                    rise {rise}
                  </text>
                )}
              </g>
            )
          }}
        </DragBoard>
        <div aria-live="polite">
          <p style={{ marginTop: 0 }}>
            A ({ax}, {ay}) and B ({bx}, {by})
          </p>
          {same ? (
            <p>Move the points apart: one point does not fix a line.</p>
          ) : (
            <>
              <M block tex={m ? `\\text{slope} = \\frac{${rise}}{${run}} = ${ftex(m)}` : `\\text{slope} = \\frac{${rise}}{0} \\;\\text{: undefined}`} />
              <p>
                Equation of the line: <M tex={eq} />
              </p>
              <p style={{ fontWeight: 600 }}>{!m ? 'A vertical line: the slope is undefined.' : m.n > 0 ? 'Positive slope: the line goes up from left to right.' : m.n < 0 ? 'Negative slope: the line goes down from left to right.' : 'Slope 0: the line is horizontal.'}</p>
            </>
          )}
          <p className="muted small">Exchange A and B. Does the slope change?</p>
        </div>
      </div>
    </Widget>
  )
}

/* ---------------- 13.5 ---------------- */

export function ShapesGame() {
  const names = ['Triangle', 'Rectangle', 'Hexagon', 'Circle']
  const [v, setV] = useState([1, 1, 1, 1])
  const [T, R, H, C] = v
  const sums: [string, number, number][] = [
    ['Row 1', 2 * T + 2 * R, 28],
    ['Row 2', 2 * H + 2 * R, 30],
    ['Row 3', 3 * C + T, 18],
    ['Row 4', 3 * C + R, 20],
  ]
  const ok = sums.every((s) => s[1] === s[2])
  return (
    <Widget title="The shapes puzzle" tag="Puzzle">
      <div className="grid2">
        <ShapePuzzle first={ok ? String(T + H + 2 * C) : '?'} />
        <div>
          {names.map((n, i) => (
            <Slider key={n} label={n} min={1} max={12} value={v[i]} onChange={(x) => setV(v.map((o, k) => (k === i ? x : o)))} />
          ))}
          <p>
            {sums.map(([n, a, b]) => (
              <span key={n} style={{ marginRight: 12, color: a === b ? 'var(--good)' : undefined, fontWeight: a === b ? 600 : 400 }}>
                {n}: {a} {a === b ? '✓' : `(should be ${b})`}
              </span>
            ))}
          </p>
          {ok && <p style={good}>Solved! The missing sum is {T + H + 2 * C}.</p>}
        </div>
      </div>
      <p className="muted small">Hint: the first row gives T + R = 14. What does the last column tell you then?</p>
    </Widget>
  )
}

const PAIRS: [Eq, Eq][] = [
  [[1, 1, 25], [1, -1, 11]],
  [[7, -15, 2], [1, 2, 3]],
  [[9, -4, 2000], [7, -3, 2000]],
  [[9, 7, 107], [7, 9, 101]],
  [[1, -1, 10], [10, -10, 101]],
  [[10, -5, 20], [4, -2, 8]],
]

function EqInput({ n, e, onChange }: { n: number; e: Eq; onChange: (e: Eq) => void }) {
  const [raw, setRaw] = useState(e.map(String))
  const box = (i: number, label: string) => (
    <input
      className="textin"
      style={{ width: 82 }}
      aria-label={`Equation ${n}: ${label}`}
      value={raw[i]}
      onChange={(ev) => {
        const t = ev.target.value.replace(/[−–]/g, '-').replace(/[^\d-]/g, '').slice(0, 7)
        const next = raw.map((o, k) => (k === i ? t : o))
        setRaw(next)
        const nums = next.map((z) => (/^-?\d+$/.test(z) ? Number(z) : NaN))
        if (nums.every((z) => !isNaN(z)) && (nums[0] !== 0 || nums[1] !== 0)) onChange(nums as Eq)
      }}
    />
  )
  return (
    <div className="row" style={{ gap: 6, flexWrap: 'nowrap', margin: '6px 0' }}>
      {box(0, 'coefficient of x')} <M>x</M> + {box(1, 'coefficient of y')} <M>y</M> = {box(2, 'right side')}
    </div>
  )
}

export function LineSolver() {
  const [pair, setPair] = useState<[Eq, Eq]>(PAIRS[0])
  const [version, setVersion] = useState(0)
  const [method, setMethod] = useState<'e' | 's'>('e')
  const [k, setK] = useState(1)
  const steps = method === 'e' ? eliminate(...pair) : substitute(...pair)
  const shown = Math.min(k, steps.length)
  const o = solve(...pair)
  const set = (p: [Eq, Eq]) => { setPair(p); setK(1) }
  return (
    <Widget title="Solve any pair, step by step" tag="Solver">
      <div className="row">
        {PAIRS.map((p, i) => (
          <button key={i} className="btn small" onClick={() => { set(p); setVersion(version + 1) }}>
            Example {i + 1}
          </button>
        ))}
      </div>
      <EqInput key={`a${version}`} n={1} e={pair[0]} onChange={(e) => set([e, pair[1]])} />
      <EqInput key={`b${version}`} n={2} e={pair[1]} onChange={(e) => set([pair[0], e])} />
      <div className="row">
        <button className={`btn small ${method === 'e' ? 'on' : ''}`} onClick={() => { setMethod('e'); setK(1) }}>Elimination</button>
        <button className={`btn small ${method === 's' ? 'on' : ''}`} onClick={() => { setMethod('s'); setK(1) }}>Substitution</button>
      </div>
      <ol aria-live="polite">
        {steps.slice(0, shown).map((s, i) => (
          <li key={`${method}${i}`} className="fadein" style={{ margin: '8px 0' }}>
            {s.say}
            {s.tex.map((x, j) => (
              <div key={j} style={{ overflowX: 'auto', overflowY: 'hidden', padding: '3px 0' }}>
                <M tex={x} />
              </div>
            ))}
          </li>
        ))}
      </ol>
      {shown === steps.length && <p style={good}>{o.kind === 'one' ? `Solution: x = ${ftext(o.x)}, y = ${ftext(o.y)}` : o.kind === 'many' ? 'Infinitely many solutions' : 'No solution'}</p>}
      <div className="row">
        <button className="btn primary" disabled={shown === steps.length} onClick={() => setK(shown + 1)}>
          Next step
        </button>
        <button className="btn ghost" onClick={() => setK(steps.length)}>
          Show all steps
        </button>
        <button className="btn ghost" disabled={shown === 1} onClick={() => setK(1)}>
          Start again
        </button>
      </div>
    </Widget>
  )
}

/* ---------------- 13.6 ---------------- */

export function PairLab() {
  const [e, setE] = useState<Eq>([1, -1, 1])
  const base: Eq = [1, 2, 4]
  const valid = e[0] !== 0 || e[1] !== 0
  const o = valid ? solve(base, e) : null
  const D = base[0] * e[1] - base[1] * e[0]
  return (
    <Widget title="One, none, or infinitely many?">
      <div className="row">
        {([['Crossing', [1, -1, 1]], ['Parallel', [2, 4, 2]], ['Coincident', [2, 4, 8]]] as [string, Eq][]).map(([n, x]) => (
          <button key={n} className="btn small" onClick={() => setE(x)}>
            {n}
          </button>
        ))}
      </div>
      <div className="grid2">
        {valid ? <Plot eqs={[base, e]} box={[-6, 8, -6, 8]} pts={o?.kind === 'one' ? [{ x: o.x.n / o.x.d, y: o.y.n / o.y.d, color: '#e11d48' }] : []} /> : <p>a and b cannot both be 0.</p>}
        <div>
          <p>
            First line: <M tex={etex(base)} />. Change the second line <M>ax + by = c</M>:
          </p>
          <Slider label="a" min={-4} max={4} value={e[0]} onChange={(v) => setE([v, e[1], e[2]])} />
          <Slider label="b" min={-4} max={4} value={e[1]} onChange={(v) => setE([e[0], v, e[2]])} />
          <Slider label="c" min={-8} max={8} value={e[2]} onChange={(v) => setE([e[0], e[1], v])} />
          {o && (
            <div aria-live="polite">
              <M block tex={`a_1b_2 - a_2b_1 = ${base[0]} \\times ${e[1] < 0 ? `(${e[1]})` : e[1]} - ${e[0] < 0 ? `(${e[0]})` : e[0]} \\times ${base[1]} = ${D}`} />
              <p style={{ fontWeight: 600 }}>
                {o.kind === 'one' ? `Not 0, so the lines cross in one point: (${ftext(o.x)}, ${ftext(o.y)}).` : o.kind === 'many' ? '0, and the second equation is a multiple of the first. The lines coincide: infinitely many solutions.' : '0, but the second equation is not a multiple of the first. The lines are parallel: no solution.'}
              </p>
            </div>
          )}
        </div>
      </div>
    </Widget>
  )
}
