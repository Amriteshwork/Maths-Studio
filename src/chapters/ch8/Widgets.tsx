import { useState } from 'react'
import { Frame, T } from '../../components/Frame'
import { Options } from '../../components/Options'
import { ProofStepper } from '../../components/ProofStepper'
import { Table } from '../../components/Table'
import { Slider, Widget } from '../../components/ui'
import { ap, gp, regions, rhythms, sums } from '../../lib/sequence'
import { APStairs, BLUE, Bounces, Chords, Cross, Ells, Fractal, GREEN, ORANGE, Plot, points, RED, Rhythms, Stairs, TriDots } from './figures'

const r = String.raw
const good = { color: 'var(--good)' }
const m = (x: number) => (Object.is(x, -0) ? 0 : +x.toFixed(4)).toLocaleString('en-US', { maximumFractionDigits: 4 }).replace('-', '−')
const list = (t: number[]) => t.map(m).join(', ')
const par = (x: number) => (x < 0 ? `(${m(x)})` : m(x))
/** pn + q as text. */
const lin = (p: number, q: number) => (p === 0 ? m(q) : `${p === 1 ? '' : p === -1 ? '−' : m(p)}n${q ? (q > 0 ? ` + ${q}` : ` − ${-q}`) : ''}`)
const ord = (n: number) => `${n}${n % 100 > 10 && n % 100 < 14 ? 'th' : (['th', 'st', 'nd', 'rd'][n % 10] ?? 'th')}`

export function DotLab() {
  const [kind, setKind] = useState<'triangular' | 'square'>('triangular')
  const [n, setN] = useState(4)
  const tri = kind === 'triangular'
  const parts = Array.from({ length: n }, (_, i) => (tri ? i + 1 : 2 * i + 1))
  return (
    <Widget title="Build numbers with dots">
      <Options all={['triangular', 'square'] as const} on={kind} set={setKind} label="Kind of number" />
      <Slider label="place n" value={n} min={1} max={9} onChange={setN} />
      {tri ? <TriDots n={n} all={false} /> : <Ells n={n} />}
      <p aria-live="polite">The {ord(n)} {kind} number is {n > 1 && <>{parts.join(' + ')} = </>}<b>{tri ? (n * (n + 1)) / 2 : n * n}</b>. {tri ? 'Each new row has one dot more than the row before.' : 'Each new L-shape has two dots more than the L-shape before.'}</p>
    </Widget>
  )
}

export function CircleLab() {
  const [n, setN] = useState(3)
  return (
    <Widget title="A trap: cut the circle">
      <p>Put points on a circle, and join all of them. Count the parts. Guess the next number before you move the slider!</p>
      <Chords n={n} />
      <Slider label="points" value={n} min={1} max={6} onChange={setN} />
      <p aria-live="polite">Parts so far: <b>{list(Array.from({ length: n }, (_, i) => regions(i + 1)))}</b>{n === 6 ? <>. <b style={{ color: 'var(--bad)' }}>31, and not 32!</b> Five numbers looked like doubling, but the pattern broke.</> : ', …'}</p>
    </Widget>
  )
}

export function RuleLab() {
  const [p, setP] = useState(2)
  const [q, setQ] = useState(-1)
  const [n, setN] = useState(53)
  const first = Array.from({ length: 6 }, (_, i) => p * (i + 1) + q)
  return (
    <Widget title="The rule machine">
      <p>Put a place n into the machine. The term comes out.</p>
      <Slider label="number before n" value={p} min={-6} max={6} onChange={setP} display={m(p)} />
      <Slider label="number added" value={q} min={-10} max={10} onChange={setQ} display={m(q)} />
      <p>Rule: <b>tₙ = {lin(p, q)}</b></p>
      <Table head={['n', '1', '2', '3', '4', '5', '6']} rows={[['tₙ', ...first.map(m)]]} />
      <Slider label="place n" value={n} min={1} max={200} onChange={setN} />
      <p aria-live="polite">{ord(n)} term: {m(p)} × {n} {q < 0 ? '−' : '+'} {Math.abs(q)} = <b>{m(p * n + q)}</b>. {p === 0 ? 'All terms are equal.' : `Each step changes the term by ${m(p)}. This is the number before n.`}</p>
    </Widget>
  )
}

const RULES = { '2n − 1': [2, -1], '5n − 2': [5, -2], '3n − 7': [3, -7], '24 − 3n': [-3, 24] } as const
export function PlaceLab() {
  const [rule, setRule] = useState<keyof typeof RULES>('5n − 2')
  const [raw, setRaw] = useState('308')
  const [p, q] = RULES[rule]
  const s = raw.trim().replace(/[−–]/g, '-').replace(/,/g, '')
  const x = /^-?\d{1,9}$/.test(s) ? Number(s) : null
  const n = x === null ? 0 : (x - q) / p
  const ok = Number.isInteger(n) && n >= 1
  return (
    <Widget title="Is it a term?">
      <Options all={Object.keys(RULES) as (keyof typeof RULES)[]} on={rule} set={setRule} label="Rule" />
      <p><label>Number: <input className="textin" style={{ width: 140 }} value={raw} onChange={(e) => setRaw(e.target.value)} inputMode="text" aria-label="Number to test" /></label></p>
      <div aria-live="polite">
        {x === null ? <p>Type a whole number, for example 308 or −81.</p> : (
          <>
            <p>{rule} = {m(x)}, so n = {m(+n.toFixed(4))}{Number.isInteger(n) || Number.isInteger(n * 10000) ? '' : '…'}</p>
            <p>{ok ? <b style={good}>Yes! {m(x)} is the {ord(n)} term.</b> : <b style={{ color: 'var(--bad)' }}>No. {Number.isInteger(n) ? `There is no place number ${m(n)}. Places begin with 1.` : 'n is not a natural number. There is no such place.'}</b>}</p>
          </>
        )}
      </div>
    </Widget>
  )
}

const RECS = {
  'double, + 3': { start: [1], next: (t: number[]) => 2 * t[t.length - 1] + 3, how: (t: number[]) => `2 × ${m(t[t.length - 1])} + 3`, tex: 'u₁ = 1, uₙ = 2uₙ₋₁ + 3' },
  's × (s − 1)': { start: [3], next: (t: number[]) => t[t.length - 1] * (t[t.length - 1] - 1), how: (t: number[]) => `${m(t[t.length - 1])} × ${m(t[t.length - 1] - 1)}`, tex: 's₁ = 3, sₙ = sₙ₋₁ × (sₙ₋₁ − 1)' },
  'add the last two': { start: [1, 2], next: (t: number[]) => t[t.length - 1] + t[t.length - 2], how: (t: number[]) => `${m(t[t.length - 1])} + ${m(t[t.length - 2])}`, tex: 'V₁ = 1, V₂ = 2, Vₙ = Vₙ₋₁ + Vₙ₋₂' },
}
export function StepLab() {
  const [k, setK] = useState<keyof typeof RECS>('double, + 3')
  const R = RECS[k]
  const [t, setT] = useState<number[]>(R.start)
  const max = k === 's × (s − 1)' ? 5 : 14
  return (
    <Widget title="From one term to the next">
      <Options all={Object.keys(RECS) as (keyof typeof RECS)[]} on={k} set={(v) => { setK(v); setT(RECS[v].start) }} label="Recursive rule" />
      <p>Rule: <b>{R.tex}</b></p>
      <p style={{ fontSize: '1.15em', overflowWrap: 'anywhere' }} aria-live="polite">{list(t)}, …</p>
      <div className="row">
        <button className="btn primary" disabled={t.length >= max} onClick={() => setT([...t, R.next(t)])}>Next term</button>
        <button className="btn" disabled={t.length === R.start.length} onClick={() => setT(t.slice(0, -1))}>Back</button>
        <button className="btn" onClick={() => setT(R.start)}>Start again</button>
      </div>
      <p aria-live="polite">{t.length > R.start.length ? <>Term {t.length}: {R.how(t.slice(0, -1))} = <b>{m(t[t.length - 1])}</b></> : <>You know {R.start.length === 1 ? 'the first term' : 'the first two terms'}. Press “Next term”.</>}</p>
    </Widget>
  )
}

export function RhythmLab() {
  const [n, setN] = useState(4)
  const all = rhythms(n)
  const s = all.filter((r) => r[r.length - 1] === 1)
  const l = all.filter((r) => r[r.length - 1] === 2)
  return (
    <Widget title="Count the rhythms">
      <p>Blue: a short syllable, 1 beat. Orange: a long syllable, 2 beats.</p>
      <Slider label="beats" value={n} min={1} max={7} onChange={setN} />
      <p>The last syllable is short: <b>{s.length}</b></p>
      <Rhythms list={s} n={n} />
      {l.length > 0 && <><p>The last syllable is long: <b>{l.length}</b></p><Rhythms list={l} n={n} /></>}
      <p aria-live="polite">Together: {s.length} + {l.length} = <b>{all.length}</b> rhythms with {n} {n === 1 ? 'beat' : 'beats'}. {n > 2 && `${s.length} is the number for ${n - 1} beats, and ${l.length} is the number for ${n - 2} ${n === 3 ? 'beat' : 'beats'}.`}</p>
    </Widget>
  )
}

export function CrossLab() {
  const [n, setN] = useState(3)
  return (
    <Widget title="The growing pattern">
      <Cross stage={n} />
      <Slider label="stage" value={n} min={1} max={12} onChange={setN} />
      <p aria-live="polite">Stage {n}: 1 + {n - 1} × 4 = <b>{4 * n - 3}</b> squares. {n > 1 ? 'The 4 new squares are orange.' : 'There is only the red square.'}</p>
    </Widget>
  )
}

export function APLab() {
  const [a, setA] = useState(2)
  const [d, setD] = useState(3)
  const t = ap(a, d, 7)
  return (
    <Widget title="Build an AP, and see its points">
      <Slider label="first term a" value={a} min={-10} max={10} onChange={setA} display={m(a)} />
      <Slider label="common difference d" value={d} min={-5} max={5} onChange={setD} display={m(d)} />
      <p aria-live="polite"><b>{list(t)}, …</b><br />tₙ = {m(a)} + (n − 1) × {par(d)} = <b>{lin(d, a - d)}</b></p>
      <Plot title={`Points of the AP ${list(t)}`} sets={[{ pts: points(t), line: true }]} />
      <p className="muted">{d > 0 ? 'd is positive: the points go up.' : d < 0 ? 'd is negative: the points go down.' : 'd is 0: all terms are equal, and the line is flat.'} They always lie on a straight line.</p>
    </Widget>
  )
}

const U = 46
const PairFig = ({ k }: { k: number }) => (
  <Frame title="1 + 2 + … + 6, forwards and backwards" w={6 * U + 90} h={152}>
    {[1, 2, 3, 4, 5, 6].map((i) => (
      <g key={i}>
        <rect x={60 + (i - 1) * U} y={10} width={U - 6} height={32} rx={6} fill={BLUE} fillOpacity={0.15} /><T x={60 + (i - 1) * U + 20} y={31}>{i}</T>
        {k > 0 && <><rect x={60 + (i - 1) * U} y={54} width={U - 6} height={32} rx={6} fill={ORANGE} fillOpacity={0.2} /><T x={60 + (i - 1) * U + 20} y={75}>{7 - i}</T></>}
        {k > 1 && <T x={60 + (i - 1) * U + 20} y={114} fill={GREEN}>7</T>}
      </g>
    ))}
    <T x={30} y={31}>S =</T>{k > 0 && <T x={30} y={75}>S =</T>}{k > 1 && <T x={28} y={114} fill={GREEN}>2S =</T>}
    {k > 2 && <T x={60 + 3 * U} y={141} fill={GREEN}>{k === 3 ? '2S = 6 × 7 = 42' : 'S = 6 × 7 ÷ 2 = 21'}</T>}
  </Frame>
)
export const PairProof = () => (
  <ProofStepper
    title="Forwards and backwards"
    fig={(k) => <PairFig k={k} />}
    steps={[
      { name: 'Forwards', text: 'Write the sum: S = 1 + 2 + 3 + 4 + 5 + 6.' },
      { name: 'Backwards', text: 'Write the same sum again, but backwards. It is still S, because the order does not matter.' },
      { name: 'Pairs', text: 'Add each pair. In each step, the top number grows by 1 and the lower number falls by 1. So each pair gives **7**.' },
      { name: 'Count', text: 'There are 6 pairs. So 2S = 6 × 7 = 42.' },
      { name: 'Halve', text: r`We counted S two times. So S = 21. With n instead of 6: $S = \frac{n(n + 1)}{2}$.` },
    ]}
  />
)

export function StairLab() {
  const [n, setN] = useState(6)
  return (
    <Widget title="Two staircases make a rectangle">
      <Stairs n={n} />
      <Slider label="steps n" value={n} min={1} max={12} onChange={setN} />
      <p aria-live="polite">The rectangle has {n} × {n + 1} = {n * (n + 1)} dots. Half of them are red: 1 + 2 + … + {n} = <b>{(n * (n + 1)) / 2}</b>.</p>
    </Widget>
  )
}

export function SumLab() {
  const [a, setA] = useState(2)
  const [d, setD] = useState(3)
  const [n, setN] = useState(5)
  const t = ap(a, d, n)
  const l = t[n - 1]
  return (
    <Widget title="The sum of any AP">
      <Slider label="first term a" value={a} min={1} max={8} onChange={setA} />
      <Slider label="common difference d" value={d} min={0} max={4} onChange={setD} />
      <Slider label="number of terms n" value={n} min={2} max={8} onChange={setN} />
      <APStairs a={a} d={d} n={n} />
      <p aria-live="polite">{t.join(' + ')} = {n} × ({a} + {l}) ÷ 2 = <b>{sums(t)[n - 1]}</b>. Blue is the sum, and orange is the same sum, upside down.</p>
    </Widget>
  )
}

const RATIOS = { '3': 3, '2': 2, '3/2': 1.5, '1': 1, '3/4': 0.75, '1/2': 0.5, '−1/2': -0.5, '−1': -1, '−2': -2 } as const
export function GPLab() {
  const [a, setA] = useState(3)
  const [k, setK] = useState<keyof typeof RATIOS>('2')
  const q = RATIOS[k]
  const t = gp(a, q, 7)
  return (
    <Widget title="Build a GP, and see its points">
      <Slider label="first term a" value={a} min={1} max={10} onChange={setA} />
      <Options all={['3', '2', '3/2', '1', '3/4', '1/2', '−1/2', '−1', '−2'] as const} on={k} set={setK} label="Common ratio" />
      <p aria-live="polite"><b>{list(t)}, …</b><br />Each term is the term before × {q < 0 ? `(${k})` : k}.</p>
      <Plot title={`Points of the GP ${list(t)}`} sets={[{ pts: points(t), color: RED, line: true }]} />
      <p className="muted">{q > 1 ? 'The ratio is greater than 1: the steps become larger and larger.' : q === 1 ? 'The ratio is 1: nothing changes.' : q > 0 ? 'The ratio is between 0 and 1: the terms fall towards 0, but never reach it.' : q === -1 ? 'The ratio is −1: the terms jump between two numbers.' : 'The ratio is negative: the signs change each time.'}</p>
    </Widget>
  )
}

export function RaceLab() {
  const [n, setN] = useState(5)
  const A = ap(100, 100, n)
  const G = gp(1, 2, n)
  const [x, y] = [sums(A)[n - 1], sums(G)[n - 1]]
  return (
    <Widget title="Which pocket money is better?">
      <p>Plan A: ₹100 on day 1, and ₹100 more each day. Plan B: ₹1 on day 1, and then double it each day.</p>
      <Slider label="days" value={n} min={1} max={20} onChange={setN} />
      <Table head={['', `day ${n}`, 'all days together']} rows={[['Plan A', `₹${m(A[n - 1])}`, `₹${m(x)}`], ['Plan B', `₹${m(G[n - 1])}`, `₹${m(y)}`]]} />
      <p aria-live="polite">{x > y ? <>Together, plan A is better for {n} {n === 1 ? 'day' : 'days'}. Wait a little …</> : <b style={good}>Now plan B is better! Doubling always overtakes adding at some time.</b>}</p>
    </Widget>
  )
}

export function FractalLab() {
  const [kind, setKind] = useState<'triangle' | 'carpet'>('triangle')
  const [k, setK] = useState(2)
  const [keep, of] = kind === 'triangle' ? [3, 4] : [8, 9]
  const n = Math.min(k, kind === 'triangle' ? 6 : 4)
  return (
    <Widget title="Grow a fractal">
      <Options all={['triangle', 'carpet'] as const} on={kind} set={(v) => { setKind(v); setK(2) }} label="Fractal" />
      <Fractal kind={kind} stage={n} size={300} />
      <Slider label="stage" value={n} min={0} max={kind === 'triangle' ? 6 : 4} onChange={setK} />
      <p aria-live="polite">Stage {n}: <b>{m(keep ** n)}</b> {kind === 'triangle' ? 'black triangles' : 'red squares'}. Each has the area 1/{m(of ** n)}. Together: {m(keep ** n)}/{m(of ** n)} ≈ <b>{((keep / of) ** n).toFixed(3)}</b> of the first area.</p>
    </Widget>
  )
}

export function BallLab() {
  const [h, setH] = useState(24)
  const [p, setP] = useState(75)
  const [n, setN] = useState(7)
  const t = gp(h, p / 100, n + 1)
  const dist = h + 2 * t.slice(1, n).reduce((a, b) => a + b, 0)
  return (
    <Widget title="The bouncing ball">
      <Slider label="start height" value={h} min={10} max={100} onChange={setH} display={`${h} m`} />
      <Slider label="it bounces back to" value={p} min={30} max={90} step={5} onChange={setP} display={`${p}%`} />
      <Slider label="bounces" value={n} min={1} max={9} onChange={setN} />
      <Bounces heights={t} unit="m" />
      <p aria-live="polite">After bounce {n} the ball reaches {h} × {p / 100}{n > 1 && <sup>{n}</sup>} ≈ <b>{t[n].toFixed(2)} m</b>. When it hits the ground for the {ord(n)} time, it has travelled <b>{dist.toFixed(2)} m</b>{n > 1 && ': the first height once, and the next heights two times'}.</p>
    </Widget>
  )
}

export function ConsecutiveLab() {
  const [N, setN] = useState(100)
  const ways: string[] = []
  for (let k = 2; (k * (k + 1)) / 2 <= N; k++) {
    const a = (N - (k * (k - 1)) / 2) / k
    if (Number.isInteger(a)) ways.push(k <= 5 ? ap(a, 1, k).join(' + ') : `${a} + ${a + 1} + … + ${a + k - 1}`)
  }
  return (
    <Widget title="Sums of consecutive numbers">
      <Slider label="number" value={N} min={3} max={200} onChange={setN} />
      <div aria-live="polite">
        {ways.length ? <ul>{ways.map((w) => <li key={w}>{N} = {w}</li>)}</ul> : <p><b>{N} has no such sum.</b> It is a power of 2. Try 4, 8, 16, 32, 64 and 128, too!</p>}
      </div>
    </Widget>
  )
}
