import { useState } from 'react'
import { Options } from '../../components/Options'
import { Table } from '../../components/Table'
import { M } from '../../components/Tex'
import { Slider, Widget } from '../../components/ui'
import { pick, rand } from '../../lib/math'
import { C, CubeParts, DifferenceSquare, Gnomon, Grid, Tiles } from './figures'
import { factorPairs, lin, polyTex } from './steps'

const good = { color: 'var(--good)' }
const bad = { color: 'var(--bad)' }
const neg = (n: number) => String(Math.round(n * 1e4) / 1e4).replace('-', '−')
const par = (n: number) => (n < 0 ? `(${neg(n)})` : neg(n))

/** Example 1 and the pattern with four squares. */
export function SquarePattern() {
  const [n, setN] = useState(5)
  const [kind, set] = useState<'three squares' | 'four squares'>('three squares')
  const three = kind === 'three squares'
  const q = (three ? [n - 1, n, n + 1] : [n - 1, n, n + 1, n + 2]).map((k) => k * k)
  const res = three ? q[0] + q[2] - 2 * q[1] : q[0] + q[3] - q[1] - q[2]
  return (
    <Widget title="A surprising pattern">
      <Options all={['three squares', 'four squares'] as const} on={kind} set={set} label="Pattern" />
      <Slider label="start at" value={n - 1} min={0} max={40} onChange={(v) => setN(v + 1)} display={`${n - 1}²`} />
      <div aria-live="polite">
        <p>The squares: <b>{q.join(', ')}</b></p>
        <p>{three ? `Smallest + largest: ${q[0]} + ${q[2]} = ${q[0] + q[2]}. Twice the middle one: ${2 * q[1]}.` : `Smallest + largest: ${q[0]} + ${q[3]} = ${q[0] + q[3]}. The two in the middle: ${q[1]} + ${q[2]} = ${q[1] + q[2]}.`}</p>
        <p style={good}><b>The difference: {res}</b></p>
      </div>
      <p className="muted">Is it always {res}? You cannot test all numbers with a slider. For this we need algebra.</p>
    </Widget>
  )
}

/** (a + b)² as an area. */
export function AreaModel() {
  const [a, setA] = useState(5)
  const [b, setB] = useState(2)
  const [part, setPart] = useState<'all' | 'a²' | 'ab' | 'b²'>('all')
  const o = (t: string) => (part === 'all' || part === t ? 0.6 : 0.08)
  return (
    <Widget title="The square of a sum">
      <div className="grid2">
        <Grid cols={[a, b]} rows={[a, b]} top={['a', 'b']} left={['a', 'b']} dim="a + b" w={260} title={`A square of side ${a} + ${b}`} cell={(i, j) => (i + j === 0 ? { t: 'a²', c: C.a2, o: o('a²') } : i + j === 1 ? { t: 'ab', c: C.ab, o: o('ab') } : { t: 'b²', c: C.b2, o: o('b²') })} />
        <div>
          <Slider label="a" value={a} min={1} max={9} onChange={setA} />
          <Slider label="b" value={b} min={1} max={9} onChange={setB} />
          <Options all={['all', 'a²', 'ab', 'b²'] as const} on={part} set={setPart} label="Show parts" />
          <div aria-live="polite">
            <p>a² = {a * a}, ab = {a * b} (two times!), b² = {b * b}</p>
            <p><b>{a * a} + 2 × {a * b} + {b * b} = {(a + b) ** 2} = {a + b}²</b></p>
            <p className="muted">Without the two rectangles you get only {a * a + b * b}. So (a + b)² is not a² + b².</p>
          </div>
        </div>
      </div>
    </Widget>
  )
}

/** Which one is greater? */
export function WhichGreater() {
  const [a, setA] = useState(4)
  const [b, setB] = useState(-3)
  const [l, r] = [(a + b) ** 2, a * a + b * b]
  const s = l > r ? '>' : l < r ? '<' : '='
  return (
    <Widget title="(a + b)² or a² + b²: which one is greater?">
      <Slider label="a" value={a} min={-8} max={8} onChange={setA} display={neg(a)} />
      <Slider label="b" value={b} min={-8} max={8} onChange={setB} display={neg(b)} />
      <div aria-live="polite">
        <p style={{ fontSize: '1.25rem' }}><b>(a + b)² = {l} &nbsp;{s}&nbsp; {r} = a² + b²</b></p>
        <p>The difference is 2ab = 2 × {par(a)} × {par(b)} = <b>{neg(2 * a * b)}</b>. {a * b > 0 ? 'a and b have the same sign.' : a * b < 0 ? 'a and b have different signs.' : 'One of them is 0.'}</p>
      </div>
    </Widget>
  )
}

/** Expand (px ± qy)². */
export function ExpandLab() {
  const [p, setP] = useState(5)
  const [q, setQ] = useState(2)
  const t = lin(p, q, 'x', 'y')
  const A = p === 1 ? 'x' : `${p}x`
  const B = Math.abs(q) === 1 ? 'y' : `${Math.abs(q)}y`
  return (
    <Widget title="Put your own terms into the identity">
      <Slider label="number before x" value={p} min={1} max={9} onChange={setP} />
      <Slider label="number before y" value={q} min={-9} max={9} onChange={(v) => setQ(v || 1)} display={neg(q)} />
      <div aria-live="polite">
        <p>Here <M tex={`a = ${A}`} /> and <M tex={`b = ${B}`} />, {q < 0 ? 'with a minus between them' : 'with a plus between them'}.</p>
        <M block tex={`(${t})^2 = (${A})^2 ${q < 0 ? '-' : '+'} 2(${A})(${B}) + (${B})^2`} />
        <M block tex={`= ${polyTex([[p * p, 'x^2'], [2 * p * q, 'xy'], [q * q, 'y^2']])}`} />
      </div>
      <p className="muted">The last term is always positive. Only the middle term shows the sign.</p>
    </Widget>
  )
}

/** Is it a perfect square? */
export function MiddleTermTest() {
  const [p, setP] = useState(3)
  const [q, setQ] = useState(4)
  const [m, setM] = useState(20)
  const need = 2 * p * q
  const hit = Math.abs(m) === need
  return (
    <Widget title="Find the missing middle term">
      <p>The ends are squares. Which middle term makes the whole expression a perfect square?</p>
      <M block tex={polyTex([[p * p, 'x^2'], [m, 'xy'], [q * q, 'y^2']])} />
      <Slider label="middle number" value={m} min={-need - 12} max={need + 12} onChange={setM} display={neg(m)} />
      <div aria-live="polite">
        <p><M tex={`${p * p}x^2 = (${p}x)^2`} /> and <M tex={`${q * q}y^2 = (${q}y)^2`} /></p>
        {hit ? <p style={good}><b>Yes! <M tex={`2 \\times ${p} \\times ${q} = ${need}`} />, so this is <M tex={`(${lin(p, m < 0 ? -q : q, 'x', 'y')})^2`} />.</b></p> : <p style={bad}>Not yet. The middle term must be 2 times the product of the two roots, with + or −.</p>}
      </div>
      <button className="btn small" onClick={() => { const [a, b] = [rand(1, 6), rand(1, 7)]; setP(a); setQ(b); setM(2 * a * b - rand(1, 8)) }}>New ends</button>
    </Widget>
  )
}

/** (a − b)² step by step. */
export function DifferenceModel() {
  const [a, setA] = useState(7)
  const [b, setB] = useState(2)
  const [k, setK] = useState(0)
  const text = [
    `The whole square: a² = ${a * a}.`,
    `Take away the right strip with the area ab = ${a * b}. ${a * a} − ${a * b} = ${a * a - a * b}.`,
    `Take away the rest at the bottom: b(a − b) = ${b * (a - b)}. Now ${(a - b) ** 2} = ${a - b}² is left.`,
    `Together we took away ab + b(a − b) = 2ab − b². So (a − b)² = a² − 2ab + b²: ${a * a} − ${2 * a * b} + ${b * b} = ${(a - b) ** 2}.`,
  ]
  return (
    <Widget title="The square of a difference">
      <div className="grid2">
        <DifferenceSquare a={a} b={b} stage={k} />
        <div>
          <Slider label="a" value={a} min={3} max={10} onChange={(v) => { setA(v); setB(Math.min(b, v - 1)) }} />
          <Slider label="b" value={b} min={1} max={a - 1} onChange={setB} />
          <p aria-live="polite" style={{ minHeight: '5em' }}>{text[k]}</p>
          <div className="row">
            <button className="btn small" disabled={k === 0} onClick={() => setK(k - 1)}>← Back</button>
            <button className="btn small primary" disabled={k === 3} onClick={() => setK(k + 1)}>Next step</button>
          </div>
        </div>
      </div>
      <p className="muted">Grey parts are taken away.</p>
    </Widget>
  )
}

/** Nine parts of (a + b + c)². */
export function ThreeTermModel() {
  const [open, setOpen] = useState<number[]>([])
  const n = ['a', 'b', 'c']
  const size = [3, 2, 1.4]
  const val = (i: number, j: number) => (i === j ? `${n[i]}²` : [n[i], n[j]].sort().join(''))
  const count = (t: string) => open.filter((k) => val(k % 3, Math.floor(k / 3)) === t).length
  const col: Record<string, string> = { 'a²': C.a2, 'b²': C.b2, 'c²': C.c2, ab: C.ab, ac: C.x, bc: C.bc }
  const terms = ['a²', 'b²', 'c²', 'ab', 'bc', 'ac'].filter((t) => count(t)).map((t) => `${count(t) > 1 ? count(t) : ''}${t}`)
  const toggle = (k: number) => setOpen(open.includes(k) ? open.filter((x) => x !== k) : [...open, k])
  return (
    <Widget title="Label the nine parts">
      <div className="grid2">
        <Grid cols={size} rows={size} top={n} left={n} dim="a + b + c" w={280} title="A square of side a + b + c" cell={(i, j) => { const k = 3 * j + i; const t = val(i, j); return open.includes(k) ? { t, c: col[t], o: 0.6, onClick: () => toggle(k) } : { t: '?', c: '#e2e8f0', o: 1, onClick: () => toggle(k) } }} />
        <div>
          <p>Say the area of a part. Then click it, or use the button.</p>
          <div className="row">
            <button className="btn small primary" disabled={open.length === 9} onClick={() => setOpen([...open, [0, 1, 2, 3, 4, 5, 6, 7, 8].find((k) => !open.includes(k))!])}>Next part</button>
            <button className="btn small" onClick={() => setOpen([])}>Start again</button>
          </div>
          <p aria-live="polite" style={{ fontSize: '1.15em' }}><b>{terms.join(' + ') || '…'}</b></p>
          {open.length === 9 && <p style={good}><b>Three squares, and three pairs of equal rectangles. This is the identity!</b></p>}
        </div>
      </div>
    </Widget>
  )
}

/** a² − b² = (a + b)(a − b), cut and moved. */
export function CutAndMove() {
  const [a, setA] = useState(6)
  const [b, setB] = useState(2)
  const [k, setK] = useState(0)
  const text = [
    `The big square is a² = ${a * a}. The pink square is b² = ${b * b}.`,
    `Without the pink square, ${a * a - b * b} is left. Cut off the strip on the left of the pink square. Its sides are b and a − b.`,
    `Turn the strip and put it on the right. Now we have a rectangle with the sides a + b = ${a + b} and a − b = ${a - b}. ${a + b} × ${a - b} = ${a * a - b * b}.`,
  ]
  return (
    <Widget title="From two squares to a rectangle">
      <div className="grid2">
        <Gnomon a={a} b={b} stage={k} />
        <div>
          <Slider label="a" value={a} min={3} max={10} onChange={(v) => { setA(v); setB(Math.min(b, v - 1)) }} />
          <Slider label="b" value={b} min={1} max={a - 1} onChange={setB} />
          <p aria-live="polite" style={{ minHeight: '6em' }}>{text[k]}</p>
          <div className="row">
            <button className="btn small" disabled={k === 0} onClick={() => setK(k - 1)}>← Back</button>
            <button className="btn small primary" disabled={k === 2} onClick={() => setK(k + 1)}>Next step</button>
          </div>
        </div>
      </div>
    </Widget>
  )
}

/** Śhrīdharāchārya's way to square. */
export function QuickSquare() {
  const [n, setN] = useState(55)
  const [d, setD] = useState(5)
  const nice = (n + d) % 10 === 0 || (n - d) % 10 === 0
  return (
    <Widget title="Square a number in your head">
      <Slider label="number" value={n} min={11} max={125} onChange={setN} />
      <Slider label="step b" value={d} min={0} max={10} onChange={setD} />
      <div aria-live="polite">
        <p style={{ fontSize: '1.2rem' }}><b>{n}² = {n + d} × {n - d} + {d}² = {(n + d) * (n - d)} + {d * d} = {n * n}</b></p>
        <p style={nice ? good : undefined}>{nice ? 'Good choice: one factor ends in 0, so the product is easy.' : 'This is right for every step b. But which b makes one factor end in 0?'}</p>
      </div>
      <div className="row">{[35, 65, 85, 105].map((k) => <button key={k} className="btn small" onClick={() => { setN(k); setD(5) }}>{k}²</button>)}</div>
      <p className="muted">For numbers that end in 5: multiply the digits in front by the next number, and write 25 after it. 85²: 8 × 9 = 72, so 7225.</p>
    </Widget>
  )
}

const QUAD = [[7, 12], [5, 6], [11, 30], [8, 15], [9, 20]] as const
/** Arrange the tiles of x² + Sx + P. */
export function TileSplit() {
  const [i, setI] = useState(0)
  const [S, P] = QUAD[i]
  const [a, setA] = useState(2)
  const b = S - a
  const spots = a * b
  return (
    <Widget title="Build a rectangle from the tiles">
      <div className="row" role="group" aria-label="Expression">
        {QUAD.map(([s, p], k) => <button key={s} className={`btn small ${k === i ? 'on' : ''}`} aria-pressed={k === i} onClick={() => { setI(k); setA(1) }}><M tex={`x^2 + ${s}x + ${p}`} /></button>)}
      </div>
      <p>You have one x²-tile, {S} x-tiles and {P} unit tiles. Put some x-tiles on the right, and the others below.</p>
      <Slider label="x-tiles on the right" value={a} min={1} max={S - 1} onChange={setA} display={`${a} and ${b}`} />
      <Tiles a={a} b={b} only={P} w={320} />
      <div aria-live="polite">
        {spots === P ? <p style={good}><b>It fits! <M tex={`x^2 + ${S}x + ${P} = (x + ${a})(x + ${b})`} /></b></p> : <p style={bad}>The corner has {a} × {b} = {spots} places, but there are {P} unit tiles. {spots > P ? `${spots - P} ${spots - P === 1 ? 'place stays' : 'places stay'} empty.` : `${P - spots} ${P - spots === 1 ? 'tile is' : 'tiles are'} left over.`}</p>}
      </div>
    </Widget>
  )
}

/** (px + a)(qx + b) with tiles. */
export function TileProduct() {
  const [v, setV] = useState([2, 3, 3, 1])
  const [p, a, q, b] = v
  const set = (i: number) => (n: number) => setV(v.map((o, k) => (k === i ? n : o)))
  return (
    <Widget title="Multiply with tiles">
      <div className="grid2">
        <Tiles p={p} a={a} q={q} b={b} w={280} />
        <div>
          <Slider label="p" value={p} min={1} max={3} onChange={set(0)} />
          <Slider label="a" value={a} min={0} max={5} onChange={set(1)} />
          <Slider label="q" value={q} min={1} max={3} onChange={set(2)} />
          <Slider label="b" value={b} min={0} max={5} onChange={set(3)} />
          <div aria-live="polite">
            <p><M tex={`(${lin(p, a)})(${lin(q, b)})`} /></p>
            <p>x²-tiles: {p} × {q} = {p * q}<br />x-tiles: {p} × {b} + {a} × {q} = {p * b + a * q}<br />unit tiles: {a} × {b} = {a * b}</p>
            <p><b><M tex={`= ${polyTex([[p * q, 'x^2'], [p * b + a * q, 'x'], [a * b, '']])}`} /></b></p>
          </div>
        </div>
      </div>
    </Widget>
  )
}

/** Find two numbers with the given sum and product. */
export function PairFinder() {
  const [[a, b], set] = useState<[number, number]>([5, 6])
  const [got, setGot] = useState<number | null>(null)
  const [S, P] = [a + b, a * b]
  const pairs = factorPairs(P).sort((x, y) => x[0] + x[1] - (y[0] + y[1]))
  const fresh = () => { const n = () => pick([-9, -8, -7, -6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7, 8, 9]); let p = [n(), n()]; while (p[0] + p[1] === 0) p = [n(), n()]; set([p[0], p[1]]); setGot(null) }
  return (
    <Widget title="Which pair is it?">
      <M block tex={polyTex([[1, 'x^2'], [S, 'x'], [P, '']])} />
      <p>We need two numbers with the <b>product {neg(P)}</b> and the <b>sum {neg(S)}</b>. Here are all pairs with the right product. Choose one.</p>
      <div className="row">
        {pairs.map(([x, y], i) => <button key={i} className={`btn small ${got === i ? 'on' : ''}`} onClick={() => setGot(i)}>{neg(x)} and {neg(y)}</button>)}
      </div>
      <div aria-live="polite">
        {got !== null && (pairs[got][0] + pairs[got][1] === S
          ? <p style={good}><b><M tex={`${polyTex([[1, 'x^2'], [S, 'x'], [P, '']])} = (${lin(1, pairs[got][0])})(${lin(1, pairs[got][1])})`} /></b></p>
          : <p style={bad}>The product is right, but the sum is {neg(pairs[got][0] + pairs[got][1])}, and not {neg(S)}.</p>)}
      </div>
      <div className="row" style={{ marginTop: 12 }}><button className="btn small primary" onClick={fresh}>New expression</button></div>
      <p className="muted">{P > 0 ? `The product is positive, so both numbers have the same sign. The sum is ${S > 0 ? 'positive, so both are positive' : 'negative, so both are negative'}.` : 'The product is negative, so the numbers have different signs.'}</p>
    </Widget>
  )
}

/** The eight parts of (a + b)³. */
export function CubeModel() {
  const [a, setA] = useState(3)
  const [b, setB] = useState(2)
  const [gap, setGap] = useState(0)
  const [show, setShow] = useState<'all' | 'a³' | 'a²b' | 'ab²' | 'b³'>('all')
  const v = { 'a³': [1, a ** 3], 'a²b': [3, a * a * b], 'ab²': [3, a * b * b], 'b³': [1, b ** 3] }
  return (
    <Widget title="Cut a cube of edge a + b">
      <div className="grid2">
        <CubeParts a={a} b={b} gap={gap} show={show} />
        <div>
          <Slider label="a" value={a} min={1} max={5} onChange={setA} />
          <Slider label="b" value={b} min={1} max={5} onChange={setB} />
          <Slider label="pull apart" value={gap} min={0} max={3} step={0.25} onChange={setGap} display="" />
          <Options all={['all', 'a³', 'a²b', 'ab²', 'b³'] as const} on={show} set={setShow} label="Show parts" />
          <div aria-live="polite">
            {show === 'all' ? <p>2 cubes and 6 cuboids.</p> : <p>{v[show][0]} {v[show][0] === 1 ? 'part' : 'parts'} with the volume {show} = {v[show][1]}</p>}
            <p><b>{a ** 3} + 3 × {a * a * b} + 3 × {a * b * b} + {b ** 3} = {(a + b) ** 3} = {a + b}³</b></p>
          </div>
        </div>
      </div>
      <p className="muted">Pull the cube apart to see the parts inside. One part is hidden behind the others: the cube a³ stands in the back corner.</p>
    </Widget>
  )
}

const pw = (v: string, n: number) => (n === 0 ? '' : n === 1 ? v : `${v}^${n}`)
/** xⁿ − yⁿ always has the factor x − y. */
export function PowerPattern() {
  const [n, setN] = useState(3)
  const s = Array.from({ length: n }, (_, i) => pw('x', n - 1 - i) + pw('y', i))
  const times = (v: 'x' | 'y') => Array.from({ length: n }, (_, i) => pw('x', n - 1 - i + (v === 'x' ? 1 : 0)) + pw('y', i + (v === 'y' ? 1 : 0)))
  const [X, Y] = [times('x'), times('y')]
  return (
    <Widget title="Is x − y always a factor?">
      <Slider label="power n" value={n} min={2} max={7} onChange={setN} />
      <div aria-live="polite" style={{ overflowX: 'auto' }}>
        <p><M tex={`(x - y)(${s.join(' + ')})`} /></p>
        <p>x times the bracket: <M tex={X.map((t, i) => (i ? `\\cancel{${t}}` : t)).join(' + ')} /></p>
        <p>minus y times the bracket: <M tex={Y.map((t, i) => (i < n - 1 ? `\\cancel{${t}}` : t)).join(' + ')} /></p>
        <p style={good}><b>What is left: <M tex={`x^${n} - y^${n}`} /></b></p>
      </div>
      <p className="muted">Each term in the middle appears in both lines, so it cancels.</p>
    </Widget>
  )
}

/** x³ + y³ + z³ − 3xyz */
export function ThreeCubesLab() {
  const [v, setV] = useState([2, 3, -4])
  const [x, y, z] = v
  const set = (i: number) => (n: number) => setV(v.map((o, k) => (k === i ? n : o)))
  const sum = x + y + z
  const q = x * x + y * y + z * z - x * y - y * z - z * x
  return (
    <Widget title="Three cubes">
      {['x', 'y', 'z'].map((n, i) => <Slider key={n} label={n} value={v[i]} min={-6} max={6} onChange={set(i)} display={neg(v[i])} />)}
      <div aria-live="polite">
        <p>x³ + y³ + z³ − 3xyz = <b>{neg(x ** 3 + y ** 3 + z ** 3 - 3 * x * y * z)}</b></p>
        <p>(x + y + z)(x² + y² + z² − xy − yz − zx) = {par(sum)} × {par(q)} = <b>{neg(sum * q)}</b></p>
        {sum === 0 ? <p style={good}><b>The sum is 0, so everything is 0. Then x³ + y³ + z³ = 3xyz = {neg(3 * x * y * z)}.</b></p> : <p className="muted">Try to make x + y + z = 0. What happens?</p>}
      </div>
    </Widget>
  )
}

/** Example 16 as numbers and as factors. */
export function CancelLab() {
  const [x, setX] = useState(6)
  const [k, setK] = useState(0)
  const top = x * x - 7 * x + 12
  const bot = 5 * x * x + 5 * x - 100
  const st: [string, string][] = [
    ['\\frac{x^2 - 7x + 12}{5x^2 + 5x - 100}', 'We may not cancel x² or x here. They are terms of a sum, and not factors.'],
    ['\\frac{(x - 3)(x - 4)}{5x^2 + 5x - 100}', 'Top: sum −7, product 12. The numbers are −3 and −4.'],
    ['\\frac{(x - 3)(x - 4)}{5(x^2 + x - 20)}', 'Bottom: first take out the common factor 5.'],
    ['\\frac{(x - 3)(x - 4)}{5(x - 4)(x + 5)}', 'Sum 1, product −20. The numbers are 5 and −4.'],
    ['\\frac{(x - 3)\\cancel{(x - 4)}}{5\\cancel{(x - 4)}(x + 5)} = \\frac{x - 3}{5(x + 5)}', 'x − 4 is a factor of the top and of the bottom. It is not 0, so we may cancel it.'],
  ]
  return (
    <Widget title="Factorise first, then cancel">
      <M block tex={st[k][0]} />
      <p aria-live="polite">{st[k][1]}</p>
      <div className="row">
        <button className="btn small" disabled={k === 0} onClick={() => setK(k - 1)}>← Back</button>
        <button className="btn small primary" disabled={k === st.length - 1} onClick={() => setK(k + 1)}>Next step</button>
      </div>
      <h4 style={{ marginBottom: 4 }}>Test it with a number</h4>
      <Slider label="x" value={x} min={-8} max={10} onChange={setX} display={neg(x)} />
      <Table head={['', 'before', 'after']} rows={[['fraction', `${neg(top)} / ${par(bot)}`, `${neg(x - 3)} / ${par(5 * (x + 5))}`], ['value', bot === 0 ? 'not defined' : neg(top / bot), x === -5 ? 'not defined' : neg((x - 3) / (5 * (x + 5)))]]} />
      {bot === 0 && <p style={bad}><b>For x = {neg(x)} the first denominator is 0.</b> {x === 4 ? 'The simplified fraction has a value here, but the first one does not. So we must remember: x is not 4.' : 'Here both fractions are not defined.'}</p>}
    </Widget>
  )
}

const CLAIMS: { t: string; yes: boolean; l: (a: number, b: number) => number; r: (a: number, b: number) => number; why: string }[] = [
  { t: '(a + b)^2 = a^2 + b^2', yes: false, l: (a, b) => (a + b) ** 2, r: (a, b) => a * a + b * b, why: 'The term 2ab is missing. It is true only if a = 0 or b = 0.' },
  { t: '(a - b)^2 = (b - a)^2', yes: true, l: (a, b) => (a - b) ** 2, r: (a, b) => (b - a) ** 2, why: 'b − a is the opposite of a − b, and opposite numbers have the same square.' },
  { t: '(a + b)(a - b) = a^2 - b^2', yes: true, l: (a, b) => (a + b) * (a - b), r: (a, b) => a * a - b * b, why: 'This is the difference of two squares.' },
  { t: 'a^2 - 1 = 24', yes: false, l: (a) => a * a - 1, r: () => 24, why: 'It is true only for a = 5 and a = −5.' },
  { t: '(a + b)^3 = a^3 + b^3 + 3ab(a + b)', yes: true, l: (a, b) => (a + b) ** 3, r: (a, b) => a ** 3 + b ** 3 + 3 * a * b * (a + b), why: '3ab(a + b) = 3a²b + 3ab².' },
  { t: '(a - b)^2 = a^2 - b^2', yes: false, l: (a, b) => (a - b) ** 2, r: (a, b) => a * a - b * b, why: 'It is true only if b = 0 or a = b.' },
]
/** Equation or identity? */
export function IdentityTest() {
  const [i, setI] = useState(0)
  const [a, setA] = useState(2)
  const [b, setB] = useState(0)
  const [got, setGot] = useState<boolean | null>(null)
  const c = CLAIMS[i % CLAIMS.length]
  const [l, r] = [c.l(a, b), c.r(a, b)]
  return (
    <Widget title="Always true, or only sometimes?">
      <M block tex={c.t} />
      <Slider label="a" value={a} min={-6} max={6} onChange={setA} display={neg(a)} />
      <Slider label="b" value={b} min={-6} max={6} onChange={setB} display={neg(b)} />
      <p aria-live="polite">Left: <b>{neg(l)}</b>, right: <b>{neg(r)}</b>. {l === r ? <span style={good}>Equal for these numbers.</span> : <span style={bad}>Not equal!</span>}</p>
      <div className="row">
        <button className={`btn small ${got === true ? 'on' : ''}`} disabled={got !== null} onClick={() => setGot(true)}>Identity: always true</button>
        <button className={`btn small ${got === false ? 'on' : ''}`} disabled={got !== null} onClick={() => setGot(false)}>Not an identity</button>
        <button className="btn small primary" disabled={got === null} onClick={() => { setI(i + 1); setGot(null); setA(2); setB(0) }}>Next one</button>
      </div>
      {got !== null && <p aria-live="polite" style={got === c.yes ? good : bad}><b>{got === c.yes ? 'Right!' : 'Not quite.'}</b> {c.why}</p>}
      <p className="muted">One pair of numbers that fails is enough to say no. But many pairs that work are not enough to say yes.</p>
    </Widget>
  )
}
