import { useEffect, useState, type ReactNode } from 'react'
import { Slider, Widget } from '../../components/ui'
import { addColumns, divisors, euclid, gcd, reductions } from './algo'
import { Algo } from './Algo'
import { AdditionGrid, DivisionTable, TileBars } from './figures'
import * as T from './texts'

/** Step counter with Next, Back, Play and Start again. */
function useRunner(last: number, ms: number) {
  const [k, setK] = useState(0)
  const [play, setPlay] = useState(false)
  const at = Math.min(k, last)
  const running = play && at < last
  useEffect(() => {
    if (!running) return
    const id = setTimeout(() => setK(at + 1), ms)
    return () => clearTimeout(id)
  }, [running, at, ms])
  const reset = () => { setK(0); setPlay(false) }
  const controls = (
    <div className="row">
      <button className="btn primary" disabled={at >= last} onClick={() => { setPlay(false); setK(at + 1) }}>
        Next step
      </button>
      <button className="btn" disabled={at >= last} onClick={() => setPlay(!running)}>
        {running ? '⏸ Pause' : '▶ Play'}
      </button>
      <button className="btn" disabled={at === 0} onClick={() => { setPlay(false); setK(at - 1) }}>
        Back
      </button>
      <button className="btn ghost" disabled={at === 0} onClick={reset}>
        Start again
      </button>
    </div>
  )
  return { k: at, reset, controls }
}

function NumberBox({ label, value, max, min = 1, onChange }: { label: string; value: number; max: number; min?: number; onChange: (n: number) => void }) {
  return (
    <label className="row" style={{ gap: 6, fontWeight: 600 }}>
      {label}
      <input className="textin" style={{ width: 120 }} inputMode="numeric" value={value === 0 ? '' : value} onChange={(e) => onChange(Math.min(max, Number(e.target.value.replace(/\D/g, '')) || 0))} onBlur={() => value < min && onChange(min)} />
    </label>
  )
}

const Chips = ({ xs, mark = [] }: { xs: number[]; mark?: number[] }) => (
  <span className="chips">
    [
    {xs.map((x, i) => (
      <span key={x}>
        <span className={mark.includes(x) ? 'mark' : ''}>{x}</span>
        {i < xs.length - 1 ? ', ' : ''}
      </span>
    ))}
    ]
  </span>
)

/* ---------------- Addition ---------------- */

export function AdditionRunner() {
  const [a, setA] = useState(473)
  const [b, setB] = useState(695)
  const [five, setFive] = useState(true)
  const [x, y] = [a || 1, b || 1]
  const cols = addColumns(x, y)
  const n = cols.length
  const { k, reset, controls } = useRunner(n + 1, 1500)
  const c = cols[k - 1]
  const last = cols[n - 1].carryOut
  let say: ReactNode = 'The numbers are written one below the other, aligned from the right.'
  let active = [0]
  if (k > 0 && k <= n) {
    const first = k === 1
    active = [first ? 1 : 4, (first ? 2 : 5) + (c.sum >= 10 ? 1 : 0)]
    const missing = c.x === null || c.y === null
    say = `${c.x ?? 0} + ${c.y ?? 0}${first ? '' : ` + carry ${c.carryIn}`} = ${c.sum}. Write ${c.digit}, and set carry to ${c.carryOut}.${missing ? ' (One number has no digit here, so we use 0.)' : ''}`
  } else if (k > n) {
    active = five ? [7, 8] : [7]
    say = !five ? (last ? `Without Step 5 the last carry is lost. The result is wrong: it should be ${x + y}.` : 'The last carry is 0, so the result is correct even without Step 5.') : last ? 'Carry is 1, so write 1 on the left.' : 'Carry is 0, so there is nothing more to write.'
  }
  return (
    <Widget title="Execute the addition algorithm" tag="Run it">
      <div className="row">
        <NumberBox label="First number" value={a} max={999999} onChange={(v) => { setA(v); reset() }} />
        <NumberBox label="Second number" value={b} max={999999} onChange={(v) => { setB(v); reset() }} />
        <label className="row small" style={{ cursor: 'pointer' }}>
          <input type="checkbox" checked={five} onChange={(e) => setFive(e.target.checked)} /> Include Step 5
        </label>
      </div>
      <div className="grid2" style={{ margin: '14px 0' }}>
        <div>
          <AdditionGrid a={x} b={y} done={k} last={k > n && five} />
          <p aria-live="polite" style={{ fontWeight: 600, minHeight: '3.2em' }}>
            {say}
          </p>
        </div>
        <Algo algo={T.ADD} active={active} />
      </div>
      {controls}
    </Widget>
  )
}

const time = (s: number) => {
  if (s < 90) return `${s} seconds`
  if (s < 5400) return `${Math.round(s / 60)} minutes`
  if (s < 172800) return `${(s / 3600).toFixed(1)} hours`
  if (s < 31536000 * 2) return `${Math.round(s / 86400)} days`
  return `${Math.round(s / 31536000).toLocaleString('en-IN')} years`
}

export function DotsOrDigits() {
  const [d, setD] = useState(3)
  const a = Number('3347291852'.slice(0, d))
  const b = Number('2729461730'.slice(0, d))
  return (
    <Widget title="Counting dots, or adding digits?">
      <Slider label="Number of digits" min={1} max={10} value={d} onChange={setD} />
      <p>
        {a.toLocaleString('en-IN')} + {b.toLocaleString('en-IN')}
      </p>
      <div className="grid2">
        <div className="card" style={{ margin: 0 }}>
          Counting dots, 1 per second
          <div className="big-number">{time(a + b)}</div>
        </div>
        <div className="card" style={{ margin: 0 }}>
          Adding digits, 15 seconds per column
          <div className="big-number">{time(15 * d)}</div>
        </div>
      </div>
    </Widget>
  )
}

/* ---------------- Lists ---------------- */

export function DivisorRunner() {
  const [n, setN] = useState(18)
  const { k, reset, controls } = useRunner(n, 450)
  const found = divisors(n).filter((d) => d <= k)
  const hit = k > 0 && n % k === 0
  return (
    <Widget title="Execute divisors(n)" tag="Run it">
      <Slider label="n" min={2} max={60} value={n} onChange={(v) => { setN(v); reset() }} />
      <div className="grid2" style={{ margin: '12px 0' }}>
        <div>
          <div className="strip">
            {Array.from({ length: n }, (_, i) => i + 1).map((j) => (
              <span key={j} className={j > k ? '' : n % j === 0 ? 'yes' : 'no'} style={j === k ? { outline: '2px solid var(--ink)' } : undefined}>
                {j}
              </span>
            ))}
          </div>
          <p aria-live="polite">
            {k === 0 ? 'The list is empty.' : `j = ${k}: ${k} ${hit ? `divides ${n}. Add it to the list.` : `does not divide ${n}. The list does not change.`}`}
          </p>
          <p>
            <b>list-of-divisors</b> = <Chips xs={found} mark={hit ? [k] : []} />
          </p>
          {k === n && <p style={{ fontWeight: 600, color: 'var(--good)' }}>Finished after {n} checks.</p>}
        </div>
        <Algo algo={T.DIVISORS} active={k === 0 ? [0] : hit ? [1, 2] : [1]} />
      </div>
      {controls}
    </Widget>
  )
}

const LIST_PAIRS: [number, number][] = [[375, 825], [18, 24], [36, 60], [35, 48]]

export function CommonDivisorRunner() {
  const [[m, n], setPair] = useState(LIST_PAIRS[0])
  const A = divisors(m)
  const B = divisors(n)
  const { k, reset, controls } = useRunner(A.length + 1, 1100)
  const seen = A.slice(0, k)
  const common = seen.filter((x) => n % x === 0)
  const x = A[k - 1]
  const inB = x !== undefined && n % x === 0
  const done = k > A.length
  return (
    <Widget title="Compare the two lists" tag="Run it">
      <div className="row">
        {LIST_PAIRS.map((p) => (
          <button key={p.join()} className={`btn small ${p[0] === m ? 'on' : ''}`} onClick={() => { setPair(p); reset() }}>
            gcd({p.join(', ')})
          </button>
        ))}
      </div>
      <div className="grid2" style={{ margin: '12px 0' }}>
        <div>
          <p>
            divisors-of-m = <Chips xs={A} mark={x && !done ? [x] : []} />
          </p>
          <p>
            divisors-of-n = <Chips xs={B} mark={inB && !done ? [x] : []} />
          </p>
          <p>
            <b>common-divisors</b> = <Chips xs={common} mark={done ? [common[common.length - 1]] : []} />
          </p>
          <p aria-live="polite" style={{ minHeight: '3.2em', fontWeight: 600 }}>
            {k === 0 ? 'common-divisors is empty.' : done ? `The rightmost element is ${gcd(m, n)}. So gcd(${m}, ${n}) = ${gcd(m, n)}.` : inB ? `x = ${x} is also in the second list. Add it.` : `x = ${x} is not in the second list. Skip it.`}
          </p>
        </div>
        <Algo algo={T.GCD_LISTS} active={k === 0 ? [0, 1, 2] : done ? [5] : inB ? [3, 4] : [3]} />
      </div>
      {controls}
    </Widget>
  )
}

/* ---------------- Scans ---------------- */

export function ScanRunner() {
  const [back, setBack] = useState(false)
  const [m, setM] = useState(12)
  const [n, setN] = useState(18)
  const lo = Math.min(m, n)
  const g = gcd(m, n)
  const order = back ? Array.from({ length: lo - g + 1 }, (_, i) => lo - i) : Array.from({ length: lo - 1 }, (_, i) => i + 2)
  const { k, reset, controls } = useRunner(order.length, 700)
  const cur = order[k - 1]
  const hit = cur !== undefined && m % cur === 0 && n % cur === 0
  const recent = Math.max(1, ...order.slice(0, k).filter((x) => m % x === 0 && n % x === 0))
  const done = k === order.length
  const set = (f: (v: number) => void) => (v: number) => { f(v); reset() }
  return (
    <Widget title="One scan, no lists" tag="Run it">
      <div className="row">
        <button className={`btn small ${back ? '' : 'on'}`} onClick={() => { setBack(false); reset() }}>Scan forwards</button>
        <button className={`btn small ${back ? 'on' : ''}`} onClick={() => { setBack(true); reset() }}>Scan backwards</button>
      </div>
      <Slider label="m" min={2} max={40} value={m} onChange={set(setM)} />
      <Slider label="n" min={2} max={40} value={n} onChange={set(setN)} />
      <div className="grid2" style={{ margin: '12px 0' }}>
        <div>
          <div className="strip">
            {Array.from({ length: lo }, (_, i) => i + 1).map((j) => {
              const checked = order.slice(0, k).includes(j)
              return (
                <span key={j} className={!checked ? '' : m % j === 0 && n % j === 0 ? 'yes' : 'no'} style={j === cur ? { outline: '2px solid var(--ink)' } : undefined}>
                  {j}
                </span>
              )
            })}
          </div>
          {!back && (
            <p>
              most-recent-common-divisor = <b className="c1">{recent}</b>
            </p>
          )}
          <p aria-live="polite">{k === 0 ? 'Press Next step.' : `k = ${cur} ${hit ? `divides both ${m} and ${n}.` : `does not divide both ${m} and ${n}.`}`}</p>
          {done && (
            <p style={{ fontWeight: 600, color: 'var(--good)' }}>
              gcd({m}, {n}) = {g}, after {order.length} {order.length === 1 ? 'check' : 'checks'}.
            </p>
          )}
        </div>
        <Algo algo={back ? T.GCD_BACK : T.GCD_SCAN} active={back ? (hit ? [0, 1] : [0]) : k === 0 ? [0] : hit ? [1, 2] : [1]} />
      </div>
      {controls}
    </Widget>
  )
}

/* ---------------- Euclid ---------------- */

export function TileLab() {
  const [d, setD] = useState(4)
  const [m, n] = [30, 18]
  const ok = (x: number) => x % d === 0
  const all = ok(m) && ok(n)
  return (
    <Widget title="Which blocks fit?">
      <TileBars m={m} n={n} d={d} />
      <Slider label="Length d of a block" min={1} max={18} value={d} onChange={setD} />
      <p style={{ fontWeight: 600, color: all ? 'var(--good)' : 'var(--bad)' }}>
        {all ? `Blocks of length ${d} cover m and n exactly. Look: they also cover m − n.` : `Blocks of length ${d} do not cover ${!ok(m) ? 'm' : ''}${!ok(m) && !ok(n) ? ' and ' : ''}${!ok(n) ? 'n' : ''} exactly.`}
      </p>
      <p className="muted small">What is the longest block that fits? It is gcd(30, 18).</p>
    </Widget>
  )
}

export function SquareCutter() {
  const [m, setM] = useState(30)
  const [n, setN] = useState(18)
  const pairs = euclid(m, n, 'subtract')
  const { k, reset, controls } = useRunner(pairs.length - 1, 900)
  const u = 440 / 40
  let x = 0
  let y = 0
  let w = Math.max(m, n)
  let h = Math.min(m, n)
  const squares: { x: number; y: number; s: number }[] = []
  for (let i = 0; i < k; i++) {
    const s = Math.min(w, h)
    squares.push({ x, y, s })
    if (w >= h) {
      x += s
      w -= s
    } else {
      y += s
      h -= s
    }
  }
  const sizes = [...new Set(squares.map((q) => q.s))]
  const colors = ['#257de0', '#f47230', '#00b894', '#f2a600', '#ee7fac', '#008a17', '#6a4ce2', '#ec4647']
  const [a, b] = pairs[k]
  const H = Math.min(m, n) * u
  return (
    <Widget title="Euclid’s subtraction as cutting squares" tag="Run it">
      <svg viewBox={`0 0 460 ${H + 20}`} className="svgbox" role="img" aria-label={`Rectangle ${Math.max(m, n)} by ${Math.min(m, n)} with ${k} squares cut off`} style={{ maxWidth: 560 }}>
        <rect x={10} y={10} width={Math.max(m, n) * u} height={H} fill="#eef0f6" stroke="#1e2235" strokeWidth={1.5} />
        {squares.map((q, i) => (
          <g key={i} className={i === k - 1 ? 'fadein' : ''}>
            <rect x={10 + q.x * u} y={10 + q.y * u} width={q.s * u} height={q.s * u} fill={colors[sizes.indexOf(q.s) % 8]} stroke="#fff" strokeWidth={2} />
            {q.s >= 2 && (
              <text x={10 + (q.x + q.s / 2) * u} y={15 + (q.y + q.s / 2) * u} textAnchor="middle" fontSize={14} fontWeight={700} fill={sizes.indexOf(q.s) === 3 ? '#0b0b0b' : '#fff'}>
                {q.s}
              </text>
            )}
          </g>
        ))}
      </svg>
      <div className="grid2">
        <Slider label="Length" min={2} max={40} value={m} onChange={(v) => { setM(v); reset() }} />
        <Slider label="Width" min={2} max={40} value={n} onChange={(v) => { setN(v); reset() }} />
      </div>
      <p aria-live="polite">
        {k === 0 ? 'Each step cuts off the largest possible square.' : `After ${k} ${k === 1 ? 'cut' : 'cuts'}:`} <b>gcd({a}, {b})</b>
        {b === 0 && <b style={{ color: 'var(--good)' }}>. Nothing is left, so the gcd is {a}: the side of the last square.</b>}
      </p>
      {controls}
    </Widget>
  )
}

export function EuclidRunner({ mode }: { mode: 'subtract' | 'divide' }) {
  const sub = mode === 'subtract'
  const [a, setA] = useState(sub ? 375 : 60)
  const [b, setB] = useState(sub ? 825 : 16)
  const [m, n] = [a || 1, b || 1]
  const pairs = euclid(m, n, mode, 400)
  const { k, reset, controls } = useRunner(pairs.length - 1, 900)
  const total = reductions(m, n, mode)
  const [p, q] = pairs[k]
  const shown = pairs.slice(0, k + 1)
  return (
    <Widget title={sub ? 'Execute Euclid’s algorithm' : 'Execute Āryabhaṭa’s algorithm'} tag="Run it">
      <div className="row">
        <NumberBox label="m" value={a} max={9999999} onChange={(v) => { setA(v); reset() }} />
        <NumberBox label="n" value={b} max={9999999} onChange={(v) => { setB(v); reset() }} />
        {(sub ? [[375, 825], [99, 2], [48, 36]] : [[60, 16], [99, 2], [825, 375], [1789287, 237656]]).map(([x, y]) => (
          <button key={x} className="btn small" onClick={() => { setA(x); setB(y); reset() }}>
            {x}, {y}
          </button>
        ))}
      </div>
      <div className="grid2" style={{ margin: '12px 0' }}>
        <div>
          {m < n && <p className="small muted">Since {m} &lt; {n}, Step 1 reverses the numbers.</p>}
          {sub ? (
            <div className="calls">
              {shown.length > 12 && <div className="muted">… {shown.length - 12} earlier steps</div>}
              {shown.slice(-12).map(([x, y], i) => (
                <div key={`${x}-${y}`} className={i === Math.min(shown.length, 12) - 1 ? 'now' : ''}>
                  gcd({x}, {y})
                  {y > 0 && <span className="muted"> {x} − {y} = {x - y}</span>}
                </div>
              ))}
            </div>
          ) : (
            <DivisionTable m={m} n={n} shown={k} />
          )}
          <p aria-live="polite" style={{ fontWeight: 600, color: q === 0 ? 'var(--good)' : undefined }}>
            {q === 0 ? `Now n = 0, so the answer is ${p}. It took ${total.toLocaleString('en-IN')} ${total === 1 ? 'reduction' : 'reductions'}.` : `Now compute gcd(${p}, ${q}). Reductions so far: ${k}.`}
          </p>
          {total > 400 && <p className="muted small">This needs {total.toLocaleString('en-IN')} reductions, so only the first 400 can be shown.</p>}
        </div>
        <Algo algo={sub ? T.EUCLID : T.ARYABHATA} active={q === 0 ? [1] : k === 0 && m < n ? [0, 2] : [2]} />
      </div>
      {controls}
    </Widget>
  )
}

/* ---------------- Race ---------------- */

export function GcdRace() {
  const [a, setA] = useState(825)
  const [b, setB] = useState(375)
  const [m, n] = [a || 1, b || 1]
  const lo = Math.min(m, n)
  const rows: [string, number][] = [
    ['Two lists: check 1 to m, and 1 to n', m + n],
    ['One scan up to max(m, n)', Math.max(m, n)],
    ['One scan up to min(m, n)', lo],
    ['Scan backwards from min(m, n)', lo - gcd(m, n) + 1],
    ['Euclid: repeated subtraction', reductions(m, n, 'subtract')],
    ['Āryabhaṭa: repeated division', reductions(m, n, 'divide')],
  ]
  const best = Math.min(...rows.map((x) => x[1]))
  return (
    <Widget title="The great gcd race" tag="Compare">
      <div className="row">
        <NumberBox label="m" value={a} max={999999999} onChange={setA} />
        <NumberBox label="n" value={b} max={999999999} onChange={setB} />
        {[[825, 375], [99, 2], [54000, 81000], [1789287, 237656]].map(([x, y]) => (
          <button key={x} className="btn small" onClick={() => { setA(x); setB(y) }}>
            {x}, {y}
          </button>
        ))}
      </div>
      <p>
        gcd({m}, {n}) = <b>{gcd(m, n).toLocaleString('en-IN')}</b>. All the methods agree. How many numbers does each one check, or how many reductions does it make?
      </p>
      <table className="data">
        <thead>
          <tr>
            <th>Method</th>
            <th>Steps</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([name, v]) => (
            <tr key={name}>
              <td style={{ textAlign: 'left', whiteSpace: 'normal' }}>{name}</td>
              <td className={v === best ? 'hl' : ''}>{v.toLocaleString('en-IN')}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Widget>
  )
}

/* ---------------- Put the steps in order ---------------- */

export function StepOrder({ title, lines, shuffled }: { title: string; lines: string[]; shuffled: number[] }) {
  const [got, setGot] = useState(0)
  const [wrong, setWrong] = useState<number | null>(null)
  return (
    <Widget title={title} tag="Puzzle">
      <p>Click the steps in the correct order.</p>
      <ol>
        {lines.slice(0, got).map((l) => (
          <li key={l} className="fadein">
            {l}
          </li>
        ))}
      </ol>
      <div style={{ display: 'grid', gap: 8 }}>
        {shuffled.filter((i) => i >= got).map((i) => (
          <button key={i} className="btn option" style={wrong === i ? { borderColor: 'var(--bad)', color: 'var(--bad)' } : undefined} onClick={() => (lines[i] === lines[got] ? (setGot(got + 1), setWrong(null)) : setWrong(i))}>
            <span>{lines[i]}</span>
          </button>
        ))}
      </div>
      <p aria-live="polite" style={{ fontWeight: 600, color: wrong !== null ? 'var(--bad)' : 'var(--good)' }}>
        {wrong !== null ? 'Not yet. Something else must happen first.' : got === lines.length ? '✓ The algorithm is complete.' : ''}
      </p>
    </Widget>
  )
}
