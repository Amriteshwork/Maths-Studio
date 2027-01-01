import { useState } from 'react'
import { Frame, T } from '../../components/Frame'
import { Options } from '../../components/Options'
import { Slider, Widget } from '../../components/ui'
import { chance, draws, paths } from '../../lib/chance'
import { plain, rat } from '../../lib/rational'
import { BLUE, Cards, ChanceScale, Dart, Deck, FreqBars, GREEN, Grid36, ORANGE, PURPLE, RED, Tree } from './figures'

const good = { color: 'var(--good)' }
const pct = (x: number, d = 1) => `${(100 * x).toFixed(d)}%`
const frac = (p: number, q: number) => { const r = rat(p, q); return r[1] === q || !p ? `${p}/${q}` : `${p}/${q} = ${plain(r)}` }

export function DeckLab() {
  const [n, setN] = useState(1)
  const word = n === 0 ? 'impossible' : n < 3 ? 'less likely' : n === 3 ? 'even chance' : n < 6 ? 'more likely' : 'certain'
  return (
    <Widget title="Six cards, some of them purple">
      <Deck n={n} />
      <Slider label="purple cards" value={n} min={0} max={6} onChange={setN} />
      <ChanceScale marks={[{ p: n / 6, label: 'purple', color: PURPLE }, { p: 1 - n / 6, label: 'green', color: GREEN, row: 1 }]} />
      <p aria-live="polite">You draw one card without looking. P(purple) = {n}/6 ≈ {(n / 6).toFixed(2)}: <b>{word}</b>. P(green) = {6 - n}/6. Together they always give 1.</p>
    </Widget>
  )
}

export function GuessLab() {
  const [log, setLog] = useState<[string, string][]>([])
  const right = log.filter(([a, b]) => a === b).length
  const last = log[log.length - 1]
  const play = (g: string) => setLog([...log, [g, Math.random() < 0.5 ? 'heads' : 'tails']])
  return (
    <Widget title="Can you predict the coin?">
      <p>First say what will come. Then the coin is tossed.</p>
      <div className="row">
        <button className="btn primary" onClick={() => play('heads')}>I say heads</button>
        <button className="btn primary" onClick={() => play('tails')}>I say tails</button>
        <button className="btn" onClick={() => setLog([])}>Start again</button>
      </div>
      <p aria-live="polite">{last ? <>The coin shows <b>{last[1]}</b>. {last[0] === last[1] ? <b style={good}>You guessed right!</b> : 'Not this time.'} You were right in <b>{right} of {log.length}</b> tosses ({pct(right / log.length, 0)}).</> : 'No toss yet.'}</p>
      {log.length >= 20 && <p className="muted">After many tosses, nearly everybody is right in about half of the cases. There is no trick.</p>}
    </Widget>
  )
}

const KINDS = { coin: { names: ['heads', 'tails'], p: [0.5, 0.5] }, die: { names: ['1', '2', '3', '4', '5', '6'], p: Array<number>(6).fill(1 / 6) }, 'strange die': { names: ['1', '2', '3', '4', '5', '6'], p: [0.08, 0.16, 0.16, 0.16, 0.16, 0.28] } }
export function TrialLab({ theory = false }: { theory?: boolean }) {
  const [kind, setKind] = useState<keyof typeof KINDS>('die')
  const { names, p } = KINDS[kind]
  const [counts, setCounts] = useState<number[]>(Array<number>(6).fill(0))
  const n = counts.reduce((a, b) => a + b, 0)
  const run = (k: number) => {
    const c = [...counts]
    for (let i = 0; i < k; i++) { let x = Math.random(); let j = 0; while (j < p.length - 1 && x >= p[j]) x -= p[j++]; c[j]++ }
    setCounts(c)
  }
  const reset = (k = kind) => setCounts(Array<number>(KINDS[k].names.length).fill(0))
  return (
    <Widget title={theory ? 'Experiment against theory' : 'Do the experiment'}>
      <Options all={['coin', 'die', 'strange die'] as const} on={kind} set={(k) => { setKind(k); reset(k) }} label="Experiment" />
      <FreqBars names={names} counts={counts} theory={theory ? names.map(() => 1 / names.length) : undefined} />
      <div className="row">
        {[1, 10, 100, 1000].map((k) => <button key={k} className="btn small" disabled={n + k > 100000} onClick={() => run(k)}>{k === 1 ? 'once' : `${k} times`}</button>)}
        <button className="btn small" onClick={() => reset()}>Start again</button>
      </div>
      <p aria-live="polite">Number of trials: <b>{n}</b>. The number on each bar is the relative frequency: times ÷ trials. {theory && 'The red line is the theoretical probability for a fair object.'}</p>
      {kind === 'strange die' && n >= 1000 && <p style={good}><b>Do you see it? This die is not fair. Two of its faces have a wrong chance. Theory alone could not tell you that.</b></p>}
    </Widget>
  )
}

export function Tally() {
  const [what, setWhat] = useState<'coin' | 'paper cup'>('paper cup')
  const names = what === 'coin' ? ['heads', 'tails'] : ['bottom', 'top', 'side']
  const [log, setLog] = useState<number[]>([])
  const counts = names.map((_, i) => log.filter((x) => x === i).length)
  return (
    <Widget title="A tally for your own experiment">
      <p>Take a real coin or a real paper cup. Toss it, and press the button with the result.</p>
      <div style={{ display: 'grid', gap: 8 }}>
      <Options all={['coin', 'paper cup'] as const} on={what} set={(v) => { setWhat(v); setLog([]) }} label="Object" />
      <div className="row">
        {names.map((t, i) => <button key={t} className="btn primary" onClick={() => setLog([...log, i])}>{t}</button>)}
        <button className="btn" disabled={!log.length} onClick={() => setLog(log.slice(0, -1))}>Undo</button>
      </div>
      </div>
      <FreqBars names={names} counts={counts} colors={[BLUE, ORANGE, GREEN]} />
      <p aria-live="polite">Trials: <b>{log.length}</b>. {log.length > 0 && names.map((t, i) => `P(${t}) ≈ ${counts[i]}/${log.length} = ${(counts[i] / log.length).toFixed(2)}`).join(', ')}</p>
    </Widget>
  )
}

export function WordLab() {
  const [raw, setRaw] = useState('PROBABILITY')
  const word = [...raw.toUpperCase()].filter((c) => /\p{L}/u.test(c))
  const [sel, setSel] = useState('B')
  const letters = [...new Set(word)]
  const c = letters.includes(sel) ? sel : letters[0]
  const on = word.flatMap((x, i) => (x === c ? [i] : []))
  return (
    <Widget title="Draw a letter">
      <label className="row">Your word: <input value={raw} maxLength={16} onChange={(e) => setRaw(e.target.value)} aria-label="Your word" /></label>
      {word.length ? <>
        <Cards items={word} on={on} title="Letters" />
        <div className="row" role="group" aria-label="Letter">{letters.map((x) => <button key={x} className={`btn small ${x === c ? 'on' : ''}`} aria-pressed={x === c} onClick={() => setSel(x)}>{x}</button>)}</div>
        <p aria-live="polite">Favourable: {on.length}. Possible: {word.length}. P({c}) = <b>{frac(on.length, word.length)}</b> ≈ {(on.length / word.length).toFixed(3)} = {pct(on.length / word.length)}</p>
      </> : <p>Type a word, for example your name.</p>}
    </Widget>
  )
}

/** Ask n people; each one says yes with the probability p. */
const ask = (n: number, p: number) => { let c = 0; for (let i = 0; i < n; i++) if (Math.random() < p) c++; return c / n }
export function SampleLab() {
  const TRUE = 0.38
  const [n, setN] = useState(50)
  const [from, setFrom] = useState<'the whole school' | 'one class'>('the whole school')
  const [runs, setRuns] = useState<number[]>([])
  const [show, setShow] = useState(false)
  const size = from === 'one class' ? Math.min(n, 50) : n
  const take = (k: number) => setRuns([...runs, ...Array.from({ length: k }, () => ask(size, from === 'one class' ? 0.6 : TRUE))].slice(-40))
  const X = (p: number) => 30 + 440 * p
  const last = runs[runs.length - 1]
  return (
    <Widget title="Ask only a few students">
      <p>A school has 1500 students. What part of them likes mangoes best? You do not know it. Take samples!</p>
      <Options all={['the whole school', 'one class'] as const} on={from} set={(v) => { setFrom(v); setRuns([]) }} label="Ask students from" />
      <Slider label="students in the sample" value={size} min={10} max={from === 'one class' ? 50 : 500} step={10} onChange={(v) => { setN(v); setRuns([]) }} />
      <div className="row">
        <button className="btn primary" onClick={() => take(1)}>Take a sample</button>
        <button className="btn" onClick={() => take(20)}>20 samples</button>
        <button className="btn" onClick={() => setShow(!show)}>{show ? 'Hide the truth' : 'Show the truth'}</button>
      </div>
      <Frame title={`${runs.length} estimates${last === undefined ? '' : `, the last one is ${last.toFixed(2)}`}`} w={500} h={120}>
        <line x1={X(0)} x2={X(1)} y1={88} y2={88} stroke="#1e2235" strokeWidth={2} />
        {[0, 0.2, 0.4, 0.6, 0.8, 1].map((p) => <g key={p}><line x1={X(p)} x2={X(p)} y1={84} y2={92} stroke="#1e2235" /><T x={X(p)} y={108}>{p}</T></g>)}
        {show && <><line x1={X(TRUE)} x2={X(TRUE)} y1={18} y2={88} stroke={RED} strokeWidth={2.5} /><T x={X(TRUE)} y={14} fill={RED}>truth {TRUE}</T></>}
        {runs.map((p, i) => <circle key={i} cx={X(p)} cy={78 - 8 * (runs.slice(0, i).filter((q) => Math.abs(q - p) < 0.011).length % 7)} r={4.5} fill={i === runs.length - 1 ? ORANGE : BLUE} fillOpacity={0.75} />)}
      </Frame>
      <p aria-live="polite">{last === undefined ? 'Each dot will be one sample.' : <>Last sample: {Math.round(last * size)} of {size} like mangoes. Estimate for the school: {last.toFixed(2)} × 1500 = <b>{Math.round(last * 1500)} mangoes</b>.</>}</p>
      {show && <p className="muted">{from === 'one class' ? 'In this class, mangoes are much more popular than in the rest of the school. So nearly all samples are wrong in the same direction. Such a sample is biased.' : 'Small samples jump around. Large samples stay close to the truth.'}</p>}
    </Widget>
  )
}

interface Run { n: number; h: number; pts: [number, number][] }
const START: Run = { n: 0, h: 0, pts: [] }
export function LongRunLab() {
  const [s, setS] = useState(START)
  const go = (k: number) => {
    let { n, h } = s
    const pts = [...s.pts]
    for (let i = 0; i < k; i++) { n++; if (Math.random() < 0.5) h++; if (n <= 30 || n >= pts[pts.length - 1][0] * 1.035) pts.push([n, h / n]) }
    setS({ n, h, pts })
  }
  const X = (n: number) => 46 + 88 * Math.log10(Math.max(n, 1))
  const Y = (p: number) => 180 - 160 * p
  const line = [...s.pts, ...(s.n ? [[s.n, s.h / s.n] as [number, number]] : [])].map(([n, p]) => `${X(n).toFixed(1)},${Y(p).toFixed(1)}`).join(' ')
  const d = 2 * s.h - s.n
  return (
    <Widget title="Toss a coin up to 100,000 times">
      <Frame title={`Relative frequency of heads after ${s.n} tosses`} w={520} h={222}>
        {[0, 0.25, 0.5, 0.75, 1].map((p) => <g key={p}><line x1={46} x2={496} y1={Y(p)} y2={Y(p)} stroke={p === 0.5 ? RED : '#cbd5e1'} strokeWidth={p === 0.5 ? 2 : 1} strokeDasharray={p === 0.5 ? '6 4' : undefined} /><T x={38} y={Y(p) + 4} size={12} anchor="end">{p}</T></g>)}
        {[0, 1, 2, 3, 4, 5].map((k) => <T key={k} x={X(10 ** k)} y={198} size={12}>{(10 ** k).toLocaleString('en-US')}</T>)}
        <T x={270} y={215} size={12} bold={false}>number of tosses (each step is 10 times as many)</T>
        <polyline points={line} fill="none" stroke={BLUE} strokeWidth={2.2} strokeLinejoin="round" />
        {s.n > 0 && <circle cx={X(s.n)} cy={Y(s.h / s.n)} r={4.5} fill={BLUE} />}
      </Frame>
      <div className="row">
        {[1, 10, 100, 1000, 10000].map((k) => <button key={k} className="btn small" disabled={s.n + k > 100000} onClick={() => go(k)}>+ {k.toLocaleString('en-US')}</button>)}
        <button className="btn small" onClick={() => setS(START)}>Start again</button>
      </div>
      <p aria-live="polite">{s.n === 0 ? 'No toss yet.' : <>Tosses: {s.n.toLocaleString('en-US')}. Heads: {s.h.toLocaleString('en-US')}. Relative frequency: <b>{(s.h / s.n).toFixed(4)}</b>. Difference between heads and tails: <b>{Math.abs(d)}</b></>}</p>
      <p className="muted">Watch both numbers. The relative frequency comes closer to 0.5. But the difference between heads and tails usually does not go to 0!</p>
    </Widget>
  )
}

export function MemoryLab() {
  const [k, setK] = useState(6)
  const [res, setRes] = useState<[number, number]>([0, 0])
  const go = () => {
    let run = 0
    let [h, t] = res
    for (let i = 0; i < 100000; i++) { const head = Math.random() < 0.5; if (run >= k) { if (head) h++; else t++ } run = head ? run + 1 : 0 }
    setRes([h, t])
  }
  const n = res[0] + res[1]
  return (
    <Widget title="What comes after many heads?">
      <p>The computer tosses a coin 100,000 times. It looks at all places with {k} heads in a row. What comes next?</p>
      <Slider label="heads in a row" value={k} min={1} max={9} onChange={(v) => { setK(v); setRes([0, 0]) }} />
      <button className="btn primary" disabled={n > 500000} onClick={go}>Toss 100,000 times</button>
      <FreqBars names={['heads again', 'tails']} counts={res} theory={[0.5, 0.5]} colors={[ORANGE, BLUE]} />
      <p aria-live="polite">{n ? <>We found {n.toLocaleString('en-US')} such places. After them came tails in <b>{pct(res[1] / n)}</b> of the cases. <b style={good}>The coin has no memory.</b></> : 'First guess: more heads, more tails, or the same?'}</p>
    </Widget>
  )
}

export function DropLab() {
  const [d, setD] = useState<[number, number][]>([])
  const drop = (k: number) => setD([...d, ...Array.from({ length: k }, (): [number, number] => [3 * Math.random(), 2 * Math.random()])])
  const hit = d.filter(([x, y]) => (x - 1.5) ** 2 + (y - 1) ** 2 < 0.25).length
  return (
    <Widget title="Random drops">
      <Dart drops={d} />
      <div className="row">
        {[1, 10, 100, 1000].map((k) => <button key={k} className="btn small" disabled={d.length + k > 4000} onClick={() => drop(k)}>+ {k}</button>)}
        <button className="btn small" onClick={() => setD([])}>Start again</button>
      </div>
      <p aria-live="polite">{d.length ? <>{hit} of {d.length} drops are in the circle: <b>{(hit / d.length).toFixed(3)}</b>. Theory: π/24 ≈ 0.131. {d.length >= 1000 && <>So π ≈ 24 × {(hit / d.length).toFixed(3)} = <b>{((24 * hit) / d.length).toFixed(2)}</b>. Chance can measure π!</>}</> : 'No drop yet.'}</p>
    </Widget>
  )
}

const SPACES = {
  die: ['1', '2', '3', '4', '5', '6'],
  'two coins': ['HH', 'HT', 'TH', 'TT'],
  'three coins': ['HHH', 'HHT', 'HTH', 'HTT', 'THH', 'THT', 'TTH', 'TTT'],
  'coin and card': ['H', 'T'].flatMap((c) => [1, 2, 3, 4, 5, 6].map((n) => c + n)),
}
const heads = (t: string) => t.split('H').length - 1
const TASKS: Record<keyof typeof SPACES, [string, (t: string) => boolean][]> = {
  die: [['an even number', (t) => Number(t) % 2 === 0], ['a number greater than 4', (t) => Number(t) > 4], ['a prime number', (t) => '235'.includes(t)]],
  'two coins': [['at least one head', (t) => heads(t) > 0], ['exactly one head', (t) => heads(t) === 1]],
  'three coins': [['exactly two heads', (t) => heads(t) === 2], ['at least one tail', (t) => heads(t) < 3], ['all coins equal', (t) => heads(t) % 3 === 0]],
  'coin and card': [['heads and an odd number', (t) => t[0] === 'H' && Number(t[1]) % 2 === 1], ['a number less than 3', (t) => Number(t[1]) < 3]],
}
export function EventLab() {
  const [sp, setSp] = useState<keyof typeof SPACES>('two coins')
  const [task, setTask] = useState(0)
  const [on, setOn] = useState<string[]>([])
  const S = SPACES[sp]
  const [name, test] = TASKS[sp][task]
  const ok = S.every((t) => test(t) === on.includes(t))
  return (
    <Widget title="Collect the outcomes of an event">
      <Options all={['die', 'two coins', 'three coins', 'coin and card'] as const} on={sp} set={(v) => { setSp(v); setTask(0); setOn([]) }} label="Experiment" />
      <p>Tap all outcomes that belong to the event <b>“{name}”</b>.</p>
      <div className="row" role="group" aria-label="Outcomes">
        {S.map((t) => <button key={t} className={`btn ${on.includes(t) ? 'on' : ''}`} aria-pressed={on.includes(t)} onClick={() => setOn(on.includes(t) ? on.filter((x) => x !== t) : [...on, t])}>{t}</button>)}
      </div>
      <p aria-live="polite">E = {'{'}{S.filter((t) => on.includes(t)).join(', ')}{'}'}, n(S) = {S.length}. P(E) = <b>{frac(on.length, S.length)}</b> {ok ? <b style={good}>Correct! This is the event.</b> : on.some((t) => !test(t)) ? 'One of your outcomes does not belong to the event.' : 'Some outcomes are still missing.'}</p>
      <button className="btn" onClick={() => { setTask((task + 1) % TASKS[sp].length); setOn([]) }}>Next event</button>
    </Widget>
  )
}

const DICE = { 'sum is 7': (a: number, b: number) => a + b === 7, 'sum is 2': (a: number, b: number) => a + b === 2, 'sum at least 10': (a: number, b: number) => a + b >= 10, 'same numbers': (a: number, b: number) => a === b, 'at least one 6': (a: number, b: number) => a === 6 || b === 6 }
export function TwoDice() {
  const [e, setE] = useState<keyof typeof DICE>('sum is 7')
  const [not, setNot] = useState(false)
  const on = (a: number, b: number) => DICE[e](a, b) !== not
  const k = [1, 2, 3, 4, 5, 6].flatMap((a) => [1, 2, 3, 4, 5, 6].filter((b) => on(a, b))).length
  return (
    <Widget title="Two dice: 36 outcomes">
      <Options all={Object.keys(DICE) as (keyof typeof DICE)[]} on={e} set={setE} label="Event" />
      <Grid36 on={on} />
      <label className="row small" style={{ width: 'fit-content' }}><input type="checkbox" checked={not} onChange={(x) => setNot(x.target.checked)} /> Show the opposite: “not ({e})”</label>
      <p aria-live="polite">{k} of 36 fields. P = <b>{frac(k, 36)}</b> ≈ {(k / 36).toFixed(3)}. The opposite event has 36 − {k} = {36 - k} fields.</p>
    </Widget>
  )
}

const EVENTS = { 'same colour': (n: string[]) => n.every((t) => t === n[0]), 'different colours': (n: string[]) => n.some((t) => t !== n[0]), 'last ball red': (n: string[]) => n[n.length - 1] === 'red', 'at least one red': (n: string[]) => n.includes('red') }
export function TreeLab() {
  const [r, setR] = useState(4)
  const [b, setB] = useState(5)
  const [back, setBack] = useState<'put it back' | 'lay it aside'>('lay it aside')
  const [times, setTimes] = useState<'2 draws' | '3 draws'>('2 draws')
  const [e, setE] = useState<keyof typeof EVENTS>('same colour')
  const k = Number(times[0])
  const tree = draws({ red: r, blue: b }, k, back === 'put it back')
  const ok = back === 'put it back' || r + b >= k
  const hot = ok ? paths(tree).filter((q) => EVENTS[e](q.names)) : []
  return (
    <Widget title="Build a tree">
      <div className="grid2">
        <Slider label="red balls" value={r} min={1} max={9} onChange={setR} />
        <Slider label="blue balls" value={b} min={1} max={9} onChange={setB} />
      </div>
      <div style={{ display: 'grid', gap: 8 }}>
      <Options all={['lay it aside', 'put it back'] as const} on={back} set={setBack} label="After each draw" />
      <Options all={['2 draws', '3 draws'] as const} on={times} set={setTimes} label="Number of draws" />
      <Options all={Object.keys(EVENTS) as (keyof typeof EVENTS)[]} on={e} set={setE} label="Event" />
      </div>
      {ok ? <>
        <Tree tree={tree} heads={['first', 'second', 'third'].slice(0, k)} on={EVENTS[e]} />
        <p aria-live="polite">P({e}) = {hot.length ? <>{hot.length > 1 && `${hot.map((q) => plain(q.p)).join(' + ')} = `}<b>{plain(chance(tree, EVENTS[e]))}</b></> : <b>0</b>}</p>
      </> : <p>There are only {r + b} balls. You cannot draw {k} balls.</p>}
    </Widget>
  )
}
