import { useState } from 'react'
import { NumLine } from '../../components/NumLine'
import { Table } from '../../components/Table'
import { M } from '../../components/Tex'
import { Slider, Widget } from '../../components/ui'
import { pick, rand } from '../../lib/math'
import { SERIES } from '../../lib/palette'
import { decTex, expand, factors, factorTex, gcd, mean, plain, pq, rat, sub, val, type Rat } from '../../lib/rational'
import { DivisionTable, Spiral } from './figures'
import { OPS, opSteps, repeatSteps, type Op } from './steps'

const [BLUE, ORANGE, , , , DEEP, , RED] = SERIES
const good = { color: 'var(--good)' }
const neg = (n: number) => String(n).replace('-', '−')
const par = (n: number) => (n < 0 ? `(${neg(n)})` : String(n))

function Options<T extends string>({ all, on, set, label }: { all: readonly T[]; on: T; set: (v: T) => void; label: string }) {
  return (
    <div className="row" role="group" aria-label={label}>
      {all.map((k) => (
        <button key={k} className={`btn small ${k === on ? 'on' : ''}`} aria-pressed={k === on} onClick={() => set(k)}>
          {k}
        </button>
      ))}
    </div>
  )
}

/** One pebble for each cow. */
export function PebbleHerd() {
  const [cows] = useState(9)
  const [out, setOut] = useState(0)
  const [home, setHome] = useState(0)
  const [lost, setLost] = useState(2)
  const evening = out === cows
  const done = evening && home === cows - lost
  const left = out - home
  return (
    <Widget title="One cow, one pebble">
      <p>{!evening ? 'Morning: for every cow that leaves, put one pebble into the pot.' : !done ? 'Evening: for every cow that returns, take one pebble out.' : 'It is dark now. No more cows are coming.'}</p>
      <div className="grid2">
        <div>
          <b>Cows at home</b>
          <div style={{ fontSize: '1.7em', minHeight: '2.6em' }} aria-label={`${cows - out + home} cows at home`}>{'🐄'.repeat(cows - out + home)}</div>
        </div>
        <div>
          <b>Pebbles in the pot</b>
          <div style={{ fontSize: '1.7em', minHeight: '2.6em' }} aria-label={`${left} pebbles`}>{'🪨'.repeat(left)}</div>
        </div>
      </div>
      <div className="row">
        <button className="btn small primary" disabled={evening} onClick={() => setOut(out + 1)}>A cow leaves</button>
        <button className="btn small primary" disabled={!evening || done} onClick={() => setHome(home + 1)}>A cow returns</button>
        <button className="btn small" onClick={() => { setOut(0); setHome(0); setLost(rand(0, 3)) }}>New day</button>
      </div>
      <p aria-live="polite">{done && <b style={lost ? { color: 'var(--bad)' } : good}>{lost ? `The pot is not empty. ${lost} ${lost === 1 ? 'cow is' : 'cows are'} missing!` : 'The pot is empty. The herd is safe.'}</b>}</p>
      <p className="muted">The herder never says a number. Matching one thing with one thing is enough.</p>
    </Widget>
  )
}

/** Try to arrange the notches in equal rows. */
export function IshangoBone() {
  const [n, setN] = useState(13)
  const [w, setW] = useState(3)
  const rest = n % w
  return (
    <Widget title="The notches on the Ishango bone">
      <div className="row" role="group" aria-label="Choose a group of notches">
        {[11, 13, 17, 19, 12, 15].map((k) => (
          <button key={k} className={`btn small ${k === n ? 'on' : ''}`} aria-pressed={k === n} onClick={() => { setN(k); setW(Math.min(w, k - 1)) }}>
            {k}{k === 12 || k === 15 ? ' (to compare)' : ''}
          </button>
        ))}
      </div>
      <Slider label="notches in one row" value={w} min={2} max={n - 1} onChange={setW} />
      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${w}, 16px)`, gap: 4, minHeight: 190, alignContent: 'start' }} aria-hidden>
        {Array.from({ length: n }, (_, i) => <span key={i} style={{ height: 17, width: 5, borderRadius: 3, background: i >= n - rest ? RED : DEEP }} />)}
      </div>
      <p aria-live="polite">
        <b>{n} = {Math.floor(n / w)} × {w}{rest ? ` + ${rest}` : ''}</b>. {rest ? 'The last row is not full.' : <span style={good}>A full rectangle! So {n} is not a prime number.</span>}
      </p>
      <p className="muted">Try every width for 11, 13, 17 and 19. No rectangle ever works. Such numbers are called prime numbers.</p>
    </Widget>
  )
}

/** Adding and subtracting on the number line. */
export function FortuneLine() {
  const [a, setA] = useState(3)
  const [b, setB] = useState(-5)
  const [op, setOp] = useState<'add' | 'take away'>('add')
  const move = op === 'add' ? b : -b
  const end = a + move
  const word = (n: number) => (n === 0 ? 'nothing' : `a ${n > 0 ? 'fortune' : 'debt'} of ₹${Math.abs(n)}`)
  return (
    <Widget title="Fortunes and debts on the number line">
      <Slider label="you have" value={a} min={-6} max={6} onChange={setA} display={neg(a)} />
      <Slider label="second number" value={b} min={-6} max={6} onChange={setB} display={neg(b)} />
      <Options all={['add', 'take away'] as const} on={op} set={setOp} label="Add or take away" />
      <NumLine lo={-12} hi={12} w={700} names={(v) => (v % 2 ? null : neg(v))} title={`From ${a} to ${end}`} jumps={[{ a, b: end, c: move >= 0 ? DEEP : RED, t: move === 0 ? undefined : `${move > 0 ? '+' : '−'}${Math.abs(move)}` }]} marks={[{ x: a, c: BLUE }, { x: end, c: move >= 0 ? DEEP : RED }]} />
      <div aria-live="polite">
        <p style={{ fontSize: '1.3rem' }}><b>{neg(a)} {op === 'add' ? '+' : '−'} {par(b)} = {neg(end)}</b></p>
        <p>You have {word(a)}. {op === 'add' ? `You get ${word(b)}.` : `Someone takes away ${word(b)}.`} Now you have {word(end)}.</p>
        {op === 'take away' && b < 0 && <p style={good}>A debt is taken away. This is the same as getting ₹{-b}.</p>}
      </div>
    </Widget>
  )
}

/** (−3) × 4, (−3) × 3, … */
export function SignPattern() {
  const [a, setA] = useState(-3)
  const [k, setK] = useState(3)
  const rows = Array.from({ length: k }, (_, i) => 4 - i)
  const step = -a
  return (
    <Widget title="Why is debt times debt a fortune?">
      <Options all={['−3', '−5', '4']} on={neg(a)} set={(v) => { setA(Number(v.replace('−', '-'))); setK(3) }} label="First factor" />
      <div style={{ fontSize: '1.15em', fontVariantNumeric: 'tabular-nums' }} aria-live="polite">
        {rows.map((m) => (
          <div key={m} className="fadein" style={m < 0 ? { color: 'var(--good)', fontWeight: 700 } : undefined}>
            {par(a)} × {par(m)} = {neg(a * m)}
            {m < 4 && <span className="muted small"> &nbsp; ({step > 0 ? '+' : '−'}{Math.abs(step)})</span>}
          </div>
        ))}
      </div>
      <p>The second factor becomes smaller by 1 each time. What happens to the result? It changes by {step > 0 ? '+' : '−'}{Math.abs(step)} each time.</p>
      <div className="row">
        <button className="btn small primary" disabled={k >= 9} onClick={() => setK(k + 1)}>Next row</button>
        <button className="btn small" onClick={() => setK(3)}>Start again</button>
      </div>
      {k >= 6 && <p style={good}><b>The pattern does not stop at 0. {a < 0 ? 'So a negative number times a negative number must be positive.' : 'So a positive number times a negative number must be negative.'}</b></p>}
    </Widget>
  )
}

/** Equivalent fractions as bars. */
export function SameAmount() {
  const [k, setK] = useState(3)
  const bar = (p: number, q: number, c: string) => (
    <div style={{ display: 'grid', gridTemplateColumns: `repeat(${q}, 1fr)`, height: 42, border: '2px solid #334155', borderRadius: 6, overflow: 'hidden', margin: '6px 0' }} aria-hidden>
      {Array.from({ length: q }, (_, i) => <span key={i} style={{ background: i < p ? c : '#fff', borderRight: i < q - 1 ? '1px solid #334155' : undefined }} />)}
    </div>
  )
  return (
    <Widget title="The same amount, cut into more pieces">
      <Slider label="cut each piece into" value={k} min={1} max={8} onChange={setK} display={`${k} ${k === 1 ? 'part' : 'parts'}`} />
      {bar(2, 3, BLUE)}
      {bar(2 * k, 3 * k, ORANGE)}
      <p aria-live="polite"><M tex={`\\frac{2}{3} = \\frac{2 \\times ${k}}{3 \\times ${k}} = \\frac{${2 * k}}{${3 * k}}`} /></p>
      <p className="muted">There are more pieces, but they are smaller. The coloured amount does not change. Cross check: 2 × {3 * k} = {6 * k} and 3 × {2 * k} = {6 * k}.</p>
    </Widget>
  )
}

/** Calculate with any two fractions. */
export function FractionLab() {
  const [v, setV] = useState([2, 5, 3, 10])
  const [op, setOp] = useState<Op>('+')
  const set = (i: number) => (n: number) => setV(v.map((o, k) => (k === i ? n : o)))
  const [a, b] = [rat(v[0], v[1]), rat(v[2], v[3])]
  const zero = op === '÷' && b[0] === 0
  const { lines } = zero ? { lines: [] } : opSteps(a, b, op)
  return (
    <Widget title="Calculate with two rational numbers">
      <div className="grid2">
        <div>
          <Slider label="first numerator" value={v[0]} min={-12} max={12} onChange={set(0)} display={neg(v[0])} />
          <Slider label="first denominator" value={v[1]} min={1} max={14} onChange={set(1)} />
          <Slider label="second numerator" value={v[2]} min={-12} max={12} onChange={set(2)} display={neg(v[2])} />
          <Slider label="second denominator" value={v[3]} min={1} max={14} onChange={set(3)} />
          <Options all={OPS} on={op} set={setOp} label="Operation" />
        </div>
        <div aria-live="polite" style={{ fontSize: '1.15em' }}>
          {zero ? <p style={{ color: 'var(--bad)' }}><b>We cannot divide by 0.</b> No number times 0 gives {plain(a)}{a[0] === 0 ? ', or rather: every number does, so there is no single answer' : ''}.</p> : lines.map((l, i) => <div key={i} style={{ margin: '10px 0' }}><M tex={l} /></div>)}
        </div>
      </div>
      <p className="muted">The fractions are first written in lowest terms. {op === '+' || op === '−' ? 'For + and − we need pieces of the same size: a common denominator.' : op === '×' ? 'For × we multiply the numerators, and we multiply the denominators.' : 'Dividing by a fraction is the same as multiplying by its reciprocal.'}</p>
    </Widget>
  )
}

/** Find p/q on the line. */
export function LocateFraction() {
  const [p, setP] = useState(9)
  const [q, setQ] = useState(4)
  const x = p / q
  const lo = Math.min(-1, Math.floor(x))
  const hi = Math.max(1, Math.ceil(x))
  const big = hi - lo > 8 ? 2 : 1
  return (
    <Widget title="Find p/q on the number line">
      <Slider label="p" value={p} min={-14} max={14} onChange={setP} display={neg(p)} />
      <Slider label="q" value={q} min={1} max={8} onChange={setQ} />
      <NumLine lo={lo} hi={hi} parts={q} title={`${p}/${q} on the number line`} names={(v) => (v % big ? null : neg(v))} jumps={[{ a: 0, b: x, c: BLUE, t: `${Math.abs(p)} ${Math.abs(p) === 1 ? 'step' : 'steps'}` }]} marks={[{ x, t: q === 1 ? neg(p) : `${p < 0 ? '−' : ''}${Math.abs(p)}/${q}`, c: RED }]} />
      <ol aria-live="polite">
        <li>Divide each unit into <b>{q}</b> equal {q === 1 ? 'part' : 'parts'}.</li>
        <li>Start at 0. Go <b>{Math.abs(p)}</b> of these parts to the {p < 0 ? 'left' : 'right'}.</li>
        {gcd(p, q) > 1 && p !== 0 && <li>This is the same point as <b>{plain(rat(p, q))}</b>.</li>}
      </ol>
    </Widget>
  )
}

/** |a − b| is the distance. */
export function DistanceLine() {
  const [a, setA] = useState(3)
  const [b, setB] = useState(-4)
  const d = Math.abs(a - b)
  return (
    <Widget title="Distance on the number line">
      <Slider label="a" value={a} min={-6} max={6} step={0.5} onChange={setA} display={neg(a)} />
      <Slider label="b" value={b} min={-6} max={6} step={0.5} onChange={setB} display={neg(b)} />
      <NumLine lo={-6} hi={6} parts={2} title={`Distance between ${a} and ${b}`} marks={[{ x: a, t: 'a', c: BLUE, up: true }, { x: b, t: 'b', c: RED, up: true, lift: a === b ? 20 : 0 }]}>
        {(X, y) => <line x1={X(a)} x2={X(b)} y1={y} y2={y} stroke="#f2a600" strokeWidth={6} opacity={0.6} />}
      </NumLine>
      <p aria-live="polite"><b>|a − b| = |{neg(a)} − {par(b)}| = |{neg(a - b)}| = {d}</b></p>
      <p className="muted">With b = 0 you get |a|, the distance of a from 0. And |b − a| is the same as |a − b|.</p>
    </Widget>
  )
}

/** Averages again and again. */
export function DensityZoom() {
  const [[a, b], set] = useState<[Rat, Rat]>([[1, 1], [2, 1]])
  const [n, setN] = useState(0)
  const m = mean(a, b)
  const gap = val(b) - val(a)
  const go = (x: Rat, y: Rat) => { set([x, y]); setN(n + 1) }
  return (
    <Widget title="Is there always another one?">
      <NumLine key={n} lo={val(a) - gap * 0.15} hi={val(b) + gap * 0.15} step={gap * 1.3} names={() => null} title={`The average of ${plain(a)} and ${plain(b)}`} marks={[{ x: val(a), t: plain(a), c: BLUE }, { x: val(m), t: plain(m), c: RED, up: true }, { x: val(b), t: plain(b), c: BLUE }]} />
      <div aria-live="polite">
        <p>Between {plain(a)} and {plain(b)} lies their average <b style={{ color: '#c81e1e' }}>{plain(m)}</b>.</p>
        <p className="muted">The distance of the two blue points: {plain(sub(b, a))}. You have zoomed in {n} {n === 1 ? 'time' : 'times'}.</p>
      </div>
      <div className="row">
        <button className="btn small primary" disabled={n >= 16} onClick={() => go(a, m)}>🔍 Zoom into the left half</button>
        <button className="btn small primary" disabled={n >= 16} onClick={() => go(m, b)}>🔍 Zoom into the right half</button>
        <button className="btn small" onClick={() => { set([[1, 1], [2, 1]]); setN(0) }}>Start again</button>
      </div>
      {n >= 16 && <p style={good}>We stop here because the fractions become long. But mathematics never stops: there is always another one.</p>}
    </Widget>
  )
}

const DIGITS = ['1', '1.4', '1.41', '1.414', '1.4142', '1.41421', '1.414213']
/** √2 between two decimals. */
export function SqueezeRoot() {
  const [k, setK] = useState(1)
  const lo = Number(DIGITS[k])
  const s = 10 ** -k
  const hi = Number((lo + s).toFixed(k))
  return (
    <Widget title="Hunting for √2 with decimals">
      <NumLine key={k} lo={lo - s * 0.2} hi={hi + s * 0.2} step={s * 1.4} names={() => null} title="The square root of 2 between two decimals" marks={[{ x: lo, t: DIGITS[k], c: BLUE }, { x: hi, t: hi.toFixed(k), c: BLUE }, { x: Math.SQRT2, t: '√2', c: RED, up: true }]} />
      <Table head={['', 'number', 'its square', '']} rows={[['left', DIGITS[k], (lo * lo).toFixed(2 * k), 'less than 2'], ['right', hi.toFixed(k), (hi * hi).toFixed(2 * k), 'more than 2']]} />
      <div className="row">
        <button className="btn small" disabled={k === 0} onClick={() => setK(k - 1)}>← Zoom out</button>
        <button className="btn small primary" disabled={k === DIGITS.length - 1} onClick={() => setK(k + 1)}>🔍 One more digit</button>
      </div>
      <p className="muted">The square is never exactly 2. More digits make the error smaller, but the proof shows that no fraction will ever hit it.</p>
    </Widget>
  )
}

/** Build √2, √3, √4, … and turn the length onto the number line. */
export function SpiralBuilder() {
  const [n, setN] = useState(2)
  const [turned, setTurned] = useState(true)
  const root = Math.sqrt(n + 1)
  return (
    <Widget title="The square root spiral">
      <Slider label="triangles" value={n} min={1} max={16} onChange={setN} />
      <label className="row small" style={{ cursor: 'pointer', width: 'fit-content' }}>
        <input type="checkbox" checked={turned} onChange={(e) => setTurned(e.target.checked)} /> Turn the last hypotenuse onto the number line with a compass
      </label>
      <Spiral n={n} turned={turned} labels={n <= 12} />
      <p aria-live="polite">
        <M tex={`\\sqrt{${n}}^{\\,2} + 1^2 = ${n} + 1 = ${n + 1}`} />, so the last hypotenuse is <M tex={`\\sqrt{${n + 1}}${Number.isInteger(root) ? ` = ${root}` : ` \\approx ${root.toFixed(3)}`}`} />. {Number.isInteger(root) ? 'This one is a whole number!' : ''}
      </p>
    </Widget>
  )
}

/** 4 − 4/3 + 4/5 − … */
export function MadhavaSeries() {
  const [n, setN] = useState(6)
  const sums: number[] = []
  let s = 0
  for (let i = 0; i < n; i++) { s += ((i % 2 ? -4 : 4) / (2 * i + 1)); sums.push(s) }
  const [W, H] = [600, 240]
  const X = (i: number) => 50 + (i * (W - 80)) / Math.max(n - 1, 1)
  const Y = (v: number) => H - 30 - ((v - 2.5) / 1.6) * (H - 50)
  return (
    <Widget title="Mādhava’s infinite sum">
      <Slider label="number of terms" value={n} min={1} max={60} onChange={setN} />
      <svg viewBox={`0 0 ${W} ${H}`} className="svgbox" role="img" aria-label={`The sums of the first ${n} terms jump around pi and come closer`} style={{ maxWidth: W, background: '#fff', borderRadius: 12, border: '1px solid var(--line)', margin: '8px 0' }}>
        {[2.5, 3, 3.5, 4].map((v) => <g key={v}><line x1={45} x2={W - 15} y1={Y(v)} y2={Y(v)} stroke="#e3e6ef" /><text x={38} y={Y(v) + 4} textAnchor="end" fontSize={12} fill="#545a75">{v}</text></g>)}
        <line x1={45} x2={W - 15} y1={Y(Math.PI)} y2={Y(Math.PI)} stroke={RED} strokeWidth={2} strokeDasharray="6 4" />
        <text x={W - 22} y={Y(Math.PI) - 7} fontSize={16} fontWeight={700} fill={RED} paintOrder="stroke" stroke="#fff" strokeWidth={4}>π</text>
        <polyline points={sums.map((v, i) => `${X(i)},${Y(v)}`).join(' ')} fill="none" stroke={BLUE} strokeWidth={2} />
        {sums.map((v, i) => <circle key={i} cx={X(i)} cy={Y(v)} r={n > 30 ? 3 : 4.5} fill={BLUE} />)}
        <text x={W / 2} y={H - 6} textAnchor="middle" fontSize={12} fill="#545a75">number of terms: 1 to {n}</text>
      </svg>
      <p aria-live="polite"><b>{n} {n === 1 ? 'term' : 'terms'}: {s.toFixed(5)}</b>. The error is {Math.abs(s - Math.PI).toFixed(5)}.</p>
      <p className="muted">The sums are in turn too large and too small, and they come closer and closer to π = 3.14159… But slowly: with 1000 terms we get 3.14059.</p>
    </Widget>
  )
}

/** Long division, one digit at a time. */
export function DivisionLab() {
  const [p, setP] = useState(1)
  const [q, setQ] = useState(7)
  const [k, setK] = useState(0)
  const d = expand(p, q)
  const done = k >= d.rows.length
  const digits = d.rows.slice(0, k).map((x) => x.digit).join('')
  return (
    <Widget title="Long division and its remainders">
      <Slider label="numerator" value={p} min={1} max={30} onChange={(v) => { setP(v); setK(0) }} />
      <Slider label="denominator" value={q} min={2} max={30} onChange={(v) => { setQ(v); setK(0) }} />
      <p style={{ fontSize: '1.35em', overflowWrap: 'anywhere' }} aria-live="polite"><M tex={`\\frac{${p}}{${q}} = ${done ? decTex(d) : digits ? `${d.int}.${digits}\\dots` : `${d.int}.\\,?`}`} /></p>
      <div className="strip" aria-label="Possible remainders">
        {Array.from({ length: q }, (_, i) => <span key={i} className={d.rows.slice(0, k).some((x) => x.from === i) || (k === d.rows.length && d.loop < 0 && i === 0) ? 'yes' : ''}>{i}</span>)}
      </div>
      <p className="muted">Possible remainders. The green ones have already appeared.</p>
      {k > 0 && <DivisionTable q={q} rows={d.rows} loop={d.loop} upto={k} />}
      <div className="row">
        <button className="btn small primary" disabled={done} onClick={() => setK(k + 1)}>Next digit</button>
        <button className="btn small" disabled={done} onClick={() => setK(d.rows.length)}>All digits</button>
        <button className="btn small" disabled={k === 0} onClick={() => setK(0)}>Start again</button>
      </div>
      {done && (
        <p style={good}>
          <b>{d.loop < 0 ? 'The remainder is 0. The decimal ends.' : `The remainder ${d.rows[d.loop].from} is back. From here on, everything repeats. The block has ${d.rep.length} ${d.rep.length === 1 ? 'digit' : 'digits'}.`}</b>
        </p>
      )}
    </Widget>
  )
}

/** Only the prime factors of the denominator matter. */
export function PredictDecimal() {
  const [q, setQ] = useState(20)
  const [p, setP] = useState(3)
  const [ok, setOk] = useState<boolean | null>(null)
  const [a, b] = rat(p, q)
  const fs = factors(b)
  const ends = fs.every((f) => f === 2 || f === 5)
  const other = [...new Set(fs.filter((f) => f !== 2 && f !== 5))]
  const twos = fs.filter((f) => f === 2).length
  const fives = fs.filter((f) => f === 5).length
  const m = Math.max(twos, fives)
  const fresh = () => { setQ(pick([8, 12, 15, 16, 20, 24, 25, 28, 30, 35, 40, 45, 48, 50, 60, 75, 80, 125])); setP(pick([3, 6, 7, 9, 12, 13])); setOk(null) }
  return (
    <Widget title="Predict it without dividing">
      <p style={{ fontSize: '1.4em' }}><M tex={`\\frac{${p}}{${q}}`} /></p>
      <p>Does the decimal end, or does it repeat?</p>
      <div className="row">
        <button className="btn small" disabled={ok !== null} onClick={() => setOk(ends)}>It ends</button>
        <button className="btn small" disabled={ok !== null} onClick={() => setOk(!ends)}>It repeats</button>
        <button className="btn small primary" onClick={fresh}>New fraction</button>
      </div>
      <div aria-live="polite">
        {ok !== null && (
          <>
            <p style={ok ? good : { color: 'var(--bad)' }}><b>{ok ? 'Right!' : 'Not quite.'}</b></p>
            <ol>
              <li>{b === q ? 'The fraction is already in lowest terms.' : <>First reduce: <M tex={`\\frac{${p}}{${q}} = ${pq(a, b)}`} />.</>}</li>
              <li>The denominator: <M tex={b === 1 || fs.length === 1 ? String(b) : `${b} = ${factorTex(b)}`} />. {ends ? 'There are no prime factors other than 2 and 5.' : `There is the prime factor ${other.join(' and ')}.`}</li>
              <li>{ends ? <>So it ends. <M tex={`${pq(a, b)} = ${pq((a * 10 ** m) / b, 10 ** m)} = ${decTex(expand(a, b))}`} /></> : <>So it repeats. <M tex={`${pq(a, b)} = ${decTex(expand(a, b))}`} /></>}</li>
            </ol>
          </>
        )}
      </div>
    </Widget>
  )
}

/** Turn any repeating decimal into a fraction. */
export function RepeatToFraction() {
  const [v, setV] = useState({ int: '2', pre: '35', rep: '7' })
  const [k, setK] = useState(1)
  const valid = /^\d{1,3}$/.test(v.int) && /^\d{0,4}$/.test(v.pre) && /^\d{1,4}$/.test(v.rep)
  const s = valid ? repeatSteps(v.int, v.pre, v.rep) : null
  const field = (key: keyof typeof v, label: string) => (
    <label className="row" style={{ gap: 6 }}>
      <span className="small">{label}</span>
      <input className="textin" style={{ width: 90 }} inputMode="numeric" value={v[key]} onChange={(e) => { setV({ ...v, [key]: e.target.value.trim() }); setK(1) }} />
    </label>
  )
  return (
    <Widget title="From a repeating decimal to a fraction">
      <div className="row">
        {field('int', 'before the point')}
        {field('pre', 'digits that do not repeat')}
        {field('rep', 'repeating block')}
      </div>
      <div className="row" style={{ marginTop: 8 }}>
        {([['0', '', '6'], ['0', '', '45'], ['0', '1', '6'], ['2', '45', '37'], ['0', '', '9']] as const).map(([int, pre, rep]) => (
          <button key={int + pre + rep} className="btn small ghost" onClick={() => { setV({ int, pre, rep }); setK(1) }}><M tex={decTex({ int, pre, rep })} /></button>
        ))}
      </div>
      {s ? (
        <div aria-live="polite">
          <ol>{s.lines.slice(0, k).map(([l, why], i) => <li key={i} className="fadein" style={{ margin: '8px 0' }}><M tex={l} /><div className="small muted">{why}</div></li>)}</ol>
          <div className="row">
            <button className="btn small primary" disabled={k >= s.lines.length} onClick={() => setK(k + 1)}>Next step</button>
            <button className="btn small" disabled={k >= s.lines.length} onClick={() => setK(s.lines.length)}>All steps</button>
          </div>
        </div>
      ) : <p style={{ color: 'var(--bad)' }}>Type digits only: 1 to 3 before the point, at most 4 that do not repeat, and 1 to 4 in the block.</p>}
    </Widget>
  )
}

/** The digits of 1/n in a ring. */
export function CyclicWheel() {
  const [n, setN] = useState<'7' | '13' | '17'>('7')
  const [k, setK] = useState(1)
  const q = Number(n)
  const ring = expand(1, q).rep
  const now = expand(k, q).rep
  const len = ring.length
  const at = Array.from({ length: len }, (_, i) => i).find((i) => ring.slice(i) + ring.slice(0, i) === now) ?? -1
  const [C, R] = [130, 92]
  const pos = (i: number, r = R) => { const t = (2 * Math.PI * i) / len - Math.PI / 2; return [C + r * Math.cos(t), C + r * Math.sin(t)] }
  return (
    <Widget title="The digits in a ring">
      <Options all={['7', '13', '17'] as const} on={n} set={(x) => { setN(x); setK(1) }} label="Denominator" />
      <Slider label="numerator" value={k} min={1} max={q - 1} onChange={setK} />
      <div className="grid2">
        <svg viewBox="0 0 260 260" className="svgbox" role="img" aria-label={`The repeating block of 1/${n} written in a ring`} style={{ maxWidth: 300 }}>
          <circle cx={C} cy={C} r={R} fill="none" stroke="#c9cde0" strokeWidth={2} />
          {[...ring].map((c, i) => {
            const [x, y] = pos(i)
            return <g key={i}><circle cx={x} cy={y} r={len > 10 ? 15 : 20} fill={i === at ? '#f2a600' : '#fff'} stroke={BLUE} strokeWidth={2} /><text x={x} y={y + 6} textAnchor="middle" fontSize={18} fontWeight={700} fill="#1e2235">{c}</text></g>
          })}
          {at >= 0 && <line x1={C} y1={C} x2={pos(at, R - 26)[0]} y2={pos(at, R - 26)[1]} stroke="#b45309" strokeWidth={4} strokeLinecap="round" />}
        </svg>
        <div aria-live="polite">
          <p style={{ fontSize: '1.2em', overflowWrap: 'anywhere' }}><M tex={`\\frac{${k}}{${n}} = 0.\\overline{${now}}`} /></p>
          {at >= 0 ? <p style={good}><b>The same ring! Start at the yellow digit and go clockwise.</b></p> : <p style={{ color: 'var(--bad)' }}><b>These digits are not in this ring. They form a second ring: {now}.</b></p>}
          {q === 7 && <p>142857 × {k} = <b>{142857 * k}</b></p>}
          <p className="muted">{q === 13 ? 'For 13 there are two rings with 6 digits each. Six numerators belong to each ring.' : `All ${q - 1} numerators use the same ring of ${len} digits. So this is a cyclic number.`}</p>
        </div>
      </div>
    </Widget>
  )
}

const FAM = ['natural', 'integer', 'rational', 'irrational'] as const
type Fam = (typeof FAM)[number]
const SORT: { t: string; f: Fam; why: string }[] = [
  { t: '17', f: 'natural', why: 'We use it for counting.' },
  { t: '0', f: 'integer', why: 'In this book the natural numbers start at 1. So 0 is an integer, but not natural.' },
  { t: '-26', f: 'integer', why: 'It is a whole number below 0.' },
  { t: '\\frac{12}{4}', f: 'natural', why: 'It looks like a fraction, but it is 3.' },
  { t: '-\\frac{7}{8}', f: 'rational', why: 'It is a quotient of two integers, and not a whole number.' },
  { t: '\\sqrt{81}', f: 'natural', why: 'It looks irrational, but it is 9.' },
  { t: '\\sqrt{12}', f: 'irrational', why: '12 is not a perfect square.' },
  { t: '0.\\overline{3}', f: 'rational', why: 'It repeats: it is 1/3.' },
  { t: '0.\\overline{9}', f: 'natural', why: 'A trick question: it is exactly 1.' },
  { t: '\\pi', f: 'irrational', why: 'Lambert proved this in 1761.' },
  { t: '3.14', f: 'rational', why: 'It ends: it is 314/100. It is only close to π.' },
  { t: '1.01001000100001\\dots', f: 'irrational', why: 'There is a pattern, but no block repeats.' },
  { t: '-\\sqrt{25}', f: 'integer', why: 'It is −5.' },
]
/** Put numbers into the smallest family. */
export function NumberSorter() {
  const [i, setI] = useState(0)
  const [got, setGot] = useState<Fam | null>(null)
  const [score, setScore] = useState(0)
  const x = SORT[i % SORT.length]
  return (
    <Widget title="Who belongs where?">
      <p>Choose the <b>smallest</b> family of the number:</p>
      <p style={{ fontSize: '1.7em' }}><M tex={x.t} /></p>
      <div className="row">
        {FAM.map((f) => <button key={f} className={`btn small ${got === f ? 'on' : ''}`} disabled={got !== null} onClick={() => { setGot(f); if (f === x.f) setScore(score + 1) }}>{f}</button>)}
        <button className="btn small primary" disabled={got === null} onClick={() => { setI(i + 1); setGot(null) }}>Next number</button>
      </div>
      <div aria-live="polite">
        {got && <p style={got === x.f ? good : { color: 'var(--bad)' }}><b>{got === x.f ? 'Right!' : `No, the smallest family is: ${x.f}.`}</b> {x.why}</p>}
        <p className="muted">Right answers: {score}</p>
      </div>
    </Widget>
  )
}
