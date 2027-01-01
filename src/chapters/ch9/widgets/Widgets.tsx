import { useState, type ReactNode } from 'react'
import { Fig } from '../../../components/Fig'
import { ProofStepper } from '../../../components/ProofStepper'
import { Slider, Widget } from '../../../components/ui'
import type { Pt } from '../../../lib/geo'
import { fmt } from '../../../lib/math'
import { BANK, converseOf, ifThen } from '../bank'
import { bisectorPoints, factorCount, factorPairs, smallestFactor, triangleFromAngles } from '../maths'
import { AltitudeFigure, AreaTriangle, IncentreFigure, PythagorasPair } from './Figures'

const verdict = (ok: boolean) => <span className={`pill ${ok ? 'good' : 'bad'}`}>{ok ? 'True' : 'False'}</span>

/* ---------------- Is it a proposition? ---------------- */

const SENTENCES: { s: string; yes: boolean; why: string }[] = [
  { s: '7 is a prime number.', yes: true, why: 'It is true, so it is a proposition.' },
  { s: 'Every even number is a multiple of 4.', yes: true, why: 'It is false (think of 6), and a false statement is still a proposition.' },
  { s: 'Please close the door.', yes: false, why: 'A request cannot be true or false.' },
  { s: 'What is the time?', yes: false, why: 'A question cannot be true or false.' },
  { s: 'If a triangle has a right angle, then it has two acute angles.', yes: true, why: 'It is true: the other two angles add up to 90°.' },
  { s: 'The sum of two odd numbers is odd.', yes: true, why: 'It is false (3 + 5 = 8), but it is a proposition.' },
]

/** Sentences with a set of buttons each and instant feedback. */
function SortGame({ rows, options }: { rows: { text: ReactNode; right: number; why: ReactNode }[]; options: string[] }) {
  const [ans, setAns] = useState<Record<number, number>>({})
  return (
    <div style={{ display: 'grid', gap: 10 }}>
      {rows.map((c, i) => (
        <div key={i} className="card" style={{ margin: 0, padding: '12px 16px' }}>
          <div>{c.text}</div>
          <div className="row" style={{ gap: 6, marginTop: 8 }}>
            {options.map((o, k) => (
              <button
                key={o}
                className={`btn small ${ans[i] === k && k === c.right ? 'on' : ''}`}
                style={ans[i] === k && k !== c.right ? { borderColor: 'var(--bad)', color: 'var(--bad)' } : undefined}
                onClick={() => setAns({ ...ans, [i]: k })}
              >
                {o}
              </button>
            ))}
          </div>
          {ans[i] !== undefined && (
            <div className="small fadein" style={{ marginTop: 6, fontWeight: 600, color: ans[i] === c.right ? 'var(--good)' : 'var(--bad)' }}>
              {ans[i] === c.right ? '✓ ' : '✗ Not quite. '}
              {ans[i] === c.right ? c.why : 'Try again.'}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

export function PropositionSorter() {
  return (
    <Widget title="Is it a proposition?" tag="Game">
      <SortGame options={['Proposition', 'Not a proposition']} rows={SENTENCES.map((x) => ({ text: x.s, right: x.yes ? 0 : 1, why: x.why }))} />
    </Widget>
  )
}

/* ---------------- Swap the parts to make the converse ---------------- */

export function ConverseMachine() {
  const [i, setI] = useState(1)
  const [swapped, setSwapped] = useState(false)
  const [show, setShow] = useState(false)
  const p = BANK[i]
  const [first, second] = swapped ? converseOf(p) : [p.x, p.y]
  const box = (word: string, text: string, color: string) => (
    <div key={word + text} className="card pop" style={{ margin: 0, flex: '1 1 220px', borderTop: `5px solid ${color}` }}>
      <span className="muted small">{word}</span>
      <br />
      <b>{text}</b>
    </div>
  )
  const [blue, orange] = ['var(--c1)', 'var(--c4)']
  return (
    <Widget title="The converse machine: swap the two parts">
      <div className="row" style={{ alignItems: 'stretch' }}>
        {box('IF', first, swapped ? orange : blue)}
        {box('THEN', second, swapped ? blue : orange)}
      </div>
      <p>
        <b>{swapped ? 'Converse:' : 'Proposition:'}</b> {ifThen(first, second)}
      </p>
      <div className="row">
        <button className="btn primary" onClick={() => { setSwapped(!swapped); setShow(false) }}>
          ⇄ Swap the parts
        </button>
        <button className="btn" onClick={() => setShow(true)}>
          Is it true?
        </button>
        <button className="btn ghost" onClick={() => { setI((i + 1) % BANK.length); setSwapped(false); setShow(false) }}>
          Another proposition →
        </button>
      </div>
      {show && (
        <p className="fadein">
          {verdict(swapped ? p.c : p.p)} {swapped ? p.whyC : p.whyP}
        </p>
      )}
    </Widget>
  )
}

/* ---------------- Example 1: rain and the wet road ---------------- */

const SCENES = [
  { name: 'It rains', icon: '🌧️', rain: true, wet: true },
  { name: 'A tanker spills water', icon: '🚚', rain: false, wet: true },
  { name: 'A dry, sunny day', icon: '☀️', rain: false, wet: false },
]

function Judge({ title, ifTrue, thenTrue }: { title: string; ifTrue: boolean; thenTrue: boolean }) {
  const broken = ifTrue && !thenTrue
  return (
    <div className="card" style={{ margin: 0, borderColor: broken ? 'var(--bad)' : undefined }}>
      <b>{title}</b>
      <div className="small">
        “If” part: <b>{ifTrue ? 'true' : 'false'}</b> · “Then” part: <b>{thenTrue ? 'true' : 'false'}</b>
      </div>
      <div style={{ color: broken ? 'var(--bad)' : ifTrue ? 'var(--good)' : 'var(--ink-soft)', fontWeight: 600 }}>
        {broken ? '✗ Counterexample! The statement is broken.' : ifTrue ? '✓ This case agrees with the statement.' : 'The “if” part did not happen, so this case does not break the statement.'}
      </div>
    </div>
  )
}

export function RainRoad() {
  const [k, setK] = useState(0)
  const s = SCENES[k]
  return (
    <Widget title="What happened to the road?">
      <div className="row">
        {SCENES.map((x, i) => (
          <button key={x.name} className={`btn ${i === k ? 'on' : ''}`} onClick={() => setK(i)}>
            {x.icon} {x.name}
          </button>
        ))}
      </div>
      <svg viewBox="0 0 560 150" className="svgbox" style={{ margin: '12px 0', borderRadius: 12 }} role="img" aria-label={`${s.name}. The road is ${s.wet ? 'wet' : 'dry'}.`}>
        <rect width={560} height={150} fill={s.rain ? '#cbd5e1' : '#e0f2fe'} />
        <rect y={100} width={560} height={50} fill={s.wet ? '#334155' : '#94a3b8'} />
        {[30, 130, 230, 330, 430, 530].map((x) => (
          <rect key={x} x={x - 20} y={123} width={40} height={4} fill="#fff" opacity={0.8} />
        ))}
        {s.wet && [90, 260, 420].map((x) => <ellipse key={x} cx={x} cy={138} rx={44} ry={6} fill="#38bdf8" opacity={0.75} className="pop" />)}
        {s.rain && Array.from({ length: 40 }, (_, i) => <line key={i} x1={(i * 47) % 560} y1={30 + ((i * 31) % 62)} x2={((i * 47) % 560) - 4} y2={42 + ((i * 31) % 62)} stroke="#0284c7" strokeWidth={2} />)}
        <text x={280} y={s.icon === '🚚' ? 112 : 45} fontSize={46} textAnchor="middle">
          {s.icon}
        </text>
      </svg>
      <div className="grid2">
        <Judge title="P: If it rains, then the road is wet." ifTrue={s.rain} thenTrue={s.wet} />
        <Judge title="Q: If the road is wet, then it has rained." ifTrue={s.wet} thenTrue={s.rain} />
      </div>
    </Widget>
  )
}

/* ---------------- Statement 2: equal angles give equal sides ---------------- */

export function AnglesAndSides() {
  const [B, setB] = useState(50)
  const [C, setC] = useState(70)
  const { A, AB, AC, pts } = triangleFromAngles(B, C)
  const eq = B === C
  return (
    <Widget title="Make two angles equal and watch the sides">
      <div className="grid2">
        <Fig
          title={`Triangle with angle B ${B} degrees and angle C ${C} degrees`}
          pts={pts}
          fill={['A', 'B', 'C']}
          segs={[
            { from: 'A', to: 'B', color: 'var(--c1)', width: 4, label: fmt(AB, 1) },
            { from: 'A', to: 'C', color: 'var(--c4)', width: 4, label: fmt(AC, 1) },
            { from: 'B', to: 'C' },
          ]}
          arcs={[
            { at: 'B', p: 'A', q: 'C' },
            { at: 'C', p: 'A', q: 'B' },
          ]}
        />
        <div>
          <Slider label="∠B" min={30} max={80} step={5} value={B} onChange={setB} display={`${B}°`} />
          <Slider label="∠C" min={30} max={80} step={5} value={C} onChange={setC} display={`${C}°`} />
          <p>
            ∠A = {A}°, <b className="c1">AB = {fmt(AB, 1)}</b>, <b className="c4">AC = {fmt(AC, 1)}</b>
          </p>
          <p style={{ fontWeight: 600, color: eq ? 'var(--good)' : undefined }}>{eq ? '∠B = ∠C, and AB = AC.' : 'The angles are different, and so are the sides. Make them equal.'}</p>
        </div>
      </div>
      <p className="muted small">Trying many triangles makes us believe the statement. Only a proof shows it for every triangle.</p>
    </Widget>
  )
}

/* ---------------- Step-by-step proofs ---------------- */

export function IsoscelesProof() {
  return (
    <ProofStepper
      title="Proof: equal angles give equal opposite sides"
      fig={(k) => <AltitudeFigure stage={k} />}
      steps={[
        { name: 'What we know', text: 'In $\\triangle ABC$ we are given $\\angle B = \\angle C$. We want to show $AB = AC$.' },
        { name: 'Draw the altitude', text: 'Draw $AD$ perpendicular to $BC$. So $\\angle ADB = \\angle ADC = 90^\\circ$.' },
        { name: 'Compare triangles', text: 'In $\\triangle ABD$ and $\\triangle ACD$: $\\angle B = \\angle C$ (given), $\\angle ADB = \\angle ADC$ (both $90^\\circ$), and $AD$ is a side of both. So they are congruent by **AAS**.' },
        { name: 'Conclude', text: 'Matching sides of congruent triangles are equal, so $AB = AC$. The converse is **true**.' },
      ]}
    />
  )
}

export function PythagorasProof() {
  return (
    <ProofStepper
      title="Proof: if a² + b² = c², the triangle is right-angled"
      fig={(k) => <PythagorasPair stage={k} />}
      steps={[
        { name: 'What we know', text: '$\\triangle ABC$ has sides with $a^2 + b^2 = c^2$. We do **not** yet know that $\\angle C$ is $90^\\circ$, so we must not use it.' },
        { name: 'Build a right triangle', text: 'Construct a new triangle $XYZ$ with $YZ = a$, $XZ = b$ and $\\angle Z = 90^\\circ$.' },
        { name: 'Find XY', text: 'This triangle **is** right-angled, so the theorem applies: $XY^2 = a^2 + b^2$. But $a^2 + b^2 = c^2$, so $XY = c$.' },
        { name: 'Compare', text: 'Both triangles now have sides $a$, $b$ and $c$. So $\\triangle ABC \\cong \\triangle XYZ$ by **SSS**.' },
        { name: 'Conclude', text: 'Matching angles are equal, so $\\angle C = \\angle Z = 90^\\circ$. The triangle had to be right-angled. The converse is **true**.' },
      ]}
    />
  )
}

/* ---------------- Example 2: hunt for a counterexample ---------------- */

export function CounterexampleHunt() {
  const [conv, setConv] = useState(false)
  const [n, setN] = useState<number | null>(null)
  const [a, b] = conv ? [3, 6] : [6, 3]
  let msg: ReactNode = 'Click a number to test it.'
  let color = 'var(--ink-soft)'
  if (n !== null) {
    if (n % a !== 0) msg = `${n} is not a multiple of ${a}. The “if” part is false, so ${n} cannot be a counterexample.`
    else if (n % b === 0) {
      msg = `${n} is a multiple of ${a}, and also of ${b}. It agrees with the statement.`
      color = 'var(--good)'
    } else {
      msg = `Counterexample! ${n} is a multiple of ${a} but not of ${b}. One such number is enough to show that the statement is false.`
      color = 'var(--bad)'
    }
  }
  return (
    <Widget title="Hunt for a counterexample">
      <div className="row">
        <button className={`btn ${conv ? '' : 'on'}`} onClick={() => { setConv(false); setN(null) }}>
          P: multiple of 6 → multiple of 3
        </button>
        <button className={`btn ${conv ? 'on' : ''}`} onClick={() => { setConv(true); setN(null) }}>
          Q: multiple of 3 → multiple of 6
        </button>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(46px, 1fr))', gap: 6, margin: '14px 0' }}>
        {Array.from({ length: 36 }, (_, i) => i + 1).map((v) => (
          <button key={v} className={`btn small ${n === v ? 'on' : ''}`} style={{ justifyContent: 'center', background: v % a === 0 ? '#fef3c7' : undefined }} onClick={() => setN(v)}>
            {v}
          </button>
        ))}
      </div>
      <p className="small muted">Yellow numbers are multiples of {a}: these make the “if” part true.</p>
      <p style={{ fontWeight: 600, color }} aria-live="polite">
        {msg}
      </p>
    </Widget>
  )
}

/* ---------------- Claims about primes ---------------- */

const CLAIMS = [
  { name: 'Fermat: 2^(2ⁿ) + 1', f: (n: number) => 2 ** 2 ** n + 1, max: 5, note: 'Fermat checked n = 0 to 4 and believed it always works. Euler found that the very next one fails.' },
  { name: 'n² + n + 41', f: (n: number) => n * n + n + 41, max: 40, note: 'It works 40 times in a row, from n = 0 to n = 39. Then it fails: 40² + 40 + 41 = 40 × 41 + 41 = 41 × 41.' },
]

export function PrimeClaims() {
  const [c, setC] = useState(0)
  const [n, setN] = useState(0)
  const claim = CLAIMS[c]
  const v = claim.f(n)
  const d = smallestFactor(v)
  return (
    <Widget title="Does the formula always give a prime?">
      <div className="row">
        {CLAIMS.map((x, i) => (
          <button key={x.name} className={`btn ${i === c ? 'on' : ''}`} onClick={() => { setC(i); setN(0) }}>
            {x.name}
          </button>
        ))}
      </div>
      <Slider label="n" min={0} max={claim.max} value={n} onChange={setN} />
      <div className="big-number">{v.toLocaleString('en-IN')}</div>
      {d === v ? (
        <p style={{ color: 'var(--good)', fontWeight: 600 }}>
          Prime ✓ {n + 1} {n ? 'values' : 'value'} tested so far, and no counterexample yet. Is that a proof?
        </p>
      ) : (
        <p style={{ color: 'var(--bad)', fontWeight: 600 }}>
          Not prime! {v.toLocaleString('en-IN')} = {d.toLocaleString('en-IN')} × {(v / d).toLocaleString('en-IN')}. {claim.note}
        </p>
      )}
      <div className="row">
        <button className="btn primary" disabled={n >= claim.max} onClick={() => setN(n + 1)}>
          Next n
        </button>
        <button className="btn ghost" onClick={() => setN(claim.max)}>
          Jump to the counterexample
        </button>
      </div>
    </Widget>
  )
}

/* ---------------- Example 4: same area, different shape ---------------- */

export function SameArea() {
  const [x, setX] = useState(3)
  const same = x === 1 || x === 5
  return (
    <Widget title="Same area, but are they congruent?">
      <div className="grid2">
        <div>
          <b>Fixed triangle</b>
          <AreaTriangle apex={1} />
        </div>
        <div>
          <b>Your triangle</b>
          <AreaTriangle apex={x} />
        </div>
      </div>
      <Slider label="Move the top corner" min={0} max={6} step={0.5} value={x} onChange={setX} />
      <p>
        Both areas are ½ × 6 × 4 = <b>12</b>, wherever the corner is.{' '}
        <b style={{ color: same ? 'var(--good)' : 'var(--bad)' }}>{same ? 'Here the sides match, so the triangles are congruent.' : 'The sides are different, so the triangles are not congruent: a counterexample.'}</b>
      </p>
    </Widget>
  )
}

/* ---------------- Example 3: factor partners ---------------- */

export function FactorPairs() {
  const [n, setN] = useState(12)
  const pairs = factorPairs(n)
  const count = factorCount(n)
  const sq = count % 2 === 1
  return (
    <Widget title="Factor partners">
      <Slider label="n" min={1} max={100} value={n} onChange={setN} />
      <div className="row" style={{ margin: '12px 0' }}>
        {pairs.map(([a, b]) => (
          <span key={a} className="card pop" style={{ margin: 0, padding: '8px 14px', fontWeight: 700, background: a === b ? '#fef3c7' : undefined }}>
            {a} × {b}
            {a === b && <div className="small">same number twice</div>}
          </span>
        ))}
      </div>
      <p>
        {n} has <b>{count}</b> {count === 1 ? 'factor' : 'factors'}: an <b>{sq ? 'odd' : 'even'}</b> number.{' '}
        {sq ? `The pair ${Math.sqrt(n)} × ${Math.sqrt(n)} adds only one factor, and ${n} is a perfect square.` : 'Every factor has a different partner, so the factors come in twos.'}
      </p>
      <div className="row">
        {[12, 25, 35, 36, 49, 100].map((v) => (
          <button key={v} className={`btn small ${v === n ? 'on' : ''}`} onClick={() => setN(v)}>
            {v}
          </button>
        ))}
      </div>
    </Widget>
  )
}

/* ---------------- All four possibilities ---------------- */

export function FourWays() {
  const rows = [2, 4, 7, 5, 6, 8].map((i) => {
    const p = BANK[i]
    return {
      text: ifThen(p.x, p.y),
      right: p.p ? (p.c ? 0 : 1) : p.c ? 2 : 3,
      why: `Statement: ${p.whyP} Converse: ${p.whyC}`,
    }
  })
  return (
    <Widget title="Which is true: the statement, its converse, both or neither?" tag="Game">
      <SortGame options={['Both true', 'Only the statement', 'Only the converse', 'Both false']} rows={rows} />
    </Widget>
  )
}

/* ---------------- Example 5: three sides, is there a right angle? ---------------- */

export function ThreeSides() {
  const [a, setA] = useState(5)
  const [b, setB] = useState(7)
  const [c, setC] = useState(9)
  const ok = a + b > c && b + c > a && a + c > b
  const sum = a * a + b * b
  const cos = (sum - c * c) / (2 * a * b)
  const angle = (Math.acos(cos) * 180) / Math.PI
  const right = sum === c * c
  return (
    <Widget title="Choose three sides. Can you make a right angle at C?">
      <div className="grid2">
        {ok ? (
          <Fig
            title={`Triangle with sides ${a}, ${b}, ${c}`}
            pts={{ C: [0, 0], A: [b, 0], B: [a * cos, a * Math.sqrt(1 - cos * cos)] }}
            fill={['A', 'B', 'C']}
            segs={[
              { from: 'B', to: 'C', color: 'var(--c1)', label: `a = ${a}` },
              { from: 'C', to: 'A', color: 'var(--c3)', label: `b = ${b}` },
              { from: 'A', to: 'B', color: 'var(--c2)', label: `c = ${c}` },
            ]}
            rights={right ? [{ at: 'C', p: 'A', q: 'B' }] : []}
            arcs={right ? [] : [{ at: 'C', p: 'A', q: 'B', color: 'var(--c4)' }]}
          />
        ) : (
          <p style={{ color: 'var(--bad)', fontWeight: 600 }}>These lengths cannot make a triangle: two sides together must be longer than the third.</p>
        )}
        <div>
          <Slider label="a" min={3} max={15} value={a} onChange={setA} />
          <Slider label="b" min={3} max={15} value={b} onChange={setB} />
          <Slider label="c" min={3} max={17} value={c} onChange={setC} />
          <table className="data">
            <tbody>
              <tr>
                <th>a² + b²</th>
                <td className={right ? 'hl' : ''}>{sum}</td>
              </tr>
              <tr>
                <th>c²</th>
                <td className={right ? 'hl' : ''}>{c * c}</td>
              </tr>
              <tr>
                <th>Angle at C</th>
                <td>{!ok ? '—' : right ? '90°' : `about ${fmt(angle, 1)}°`}</td>
              </tr>
            </tbody>
          </table>
          {right && <p style={{ color: 'var(--good)', fontWeight: 600 }}>a² + b² = c², and the angle is exactly 90°.</p>}
        </div>
      </div>
      <div className="row">
        <span className="small muted">Try:</span>
        {[
          [3, 4, 5],
          [5, 12, 13],
          [8, 15, 17],
          [6, 7, 8],
        ].map((t) => (
          <button key={t.join()} className="btn small" onClick={() => { setA(t[0]); setB(t[1]); setC(t[2]) }}>
            {t.join(', ')}
          </button>
        ))}
      </div>
    </Widget>
  )
}

/* ---------------- Exercise 9.1, Question 3 ---------------- */

export function BisectorLab() {
  const [B, setB] = useState(65)
  const [C, setC] = useState(65)
  const t = bisectorPoints(B, C)
  const row = (name: string, v: number, w: number, other: string) => (
    <p style={{ margin: '4px 0' }}>
      {name} = {fmt(v)}, {other} = {fmt(w)} {Math.abs(v - w) < 1e-9 ? <b style={{ color: 'var(--good)' }}>equal</b> : <b style={{ color: 'var(--bad)' }}>not equal</b>}
    </p>
  )
  return (
    <div className="card" style={{ margin: 0 }}>
      <div className="grid2">
        <IncentreFigure B={B} C={C} />
        <div>
          <Slider label="∠B" min={30} max={80} step={5} value={B} onChange={setB} display={`${B}°`} />
          <Slider label="∠C" min={30} max={80} step={5} value={C} onChange={setC} display={`${C}°`} />
          <p style={{ margin: '4px 0' }}>∠A = {t.A}°</p>
          {row('AB', t.AB, t.AC, 'AC')}
          {row('IE', t.IE, t.IF, 'IF')}
        </div>
      </div>
    </div>
  )
}

/* ---------------- Exercise 9.1, Question 17 ---------------- */

export function StickLab() {
  const [L1, setL1] = useState(8)
  const [L2, setL2] = useState(8)
  const [t1, setT1] = useState(50)
  const [t2, setT2] = useState(50)
  const [ang, setAng] = useState(60)
  const th = (ang * Math.PI) / 180
  const end = (L: number, t: number, a: number): Pt => [L * t * Math.cos(a), L * t * Math.sin(a)]
  const pts: Record<string, Pt> = {
    A: end(-L1, t1 / 100, 0),
    C: end(L1, 1 - t1 / 100, 0),
    B: end(-L2, t2 / 100, th),
    D: end(L2, 1 - t2 / 100, th),
  }
  const eq = L1 === L2
  const perp = ang === 90
  const mid = t1 === 50 && t2 === 50
  let name = 'a quadrilateral with no special name'
  if (mid) name = eq && perp ? 'a square' : eq ? 'a rectangle' : perp ? 'a rhombus' : 'a parallelogram'
  else if (perp && (t1 === 50 || t2 === 50)) name = 'a kite'
  else if (t1 === t2 || t1 + t2 === 100) name = eq ? 'a trapezium with equal slanting sides' : 'a trapezium'
  return (
    <div className="card" style={{ margin: 0 }}>
      <div className="grid2">
        <Fig
          title={`Two sticks as diagonals, making ${name}`}
          pts={pts}
          fill={['A', 'B', 'C', 'D']}
          segs={[
            { from: 'A', to: 'B' },
            { from: 'B', to: 'C' },
            { from: 'C', to: 'D' },
            { from: 'D', to: 'A' },
            { from: 'A', to: 'C', color: '#b45309', width: 7 },
            { from: 'B', to: 'D', color: '#d97706', width: 7 },
          ]}
          h={280}
        />
        <div>
          <Slider label="Stick AC" min={4} max={10} value={L1} onChange={setL1} display={`${L1} cm`} />
          <Slider label="Stick BD" min={4} max={10} value={L2} onChange={setL2} display={`${L2} cm`} />
          <Slider label="Cross AC at" min={20} max={80} step={5} value={t1} onChange={setT1} display={`${t1}%`} />
          <Slider label="Cross BD at" min={20} max={80} step={5} value={t2} onChange={setT2} display={`${t2}%`} />
          <Slider label="Angle" min={30} max={150} step={5} value={ang} onChange={setAng} display={`${ang}°`} />
        </div>
      </div>
      <p style={{ marginBottom: 0 }}>
        The sticks are <b>{eq ? 'equal' : 'unequal'}</b>. This is <b>{name}</b>.
      </p>
    </div>
  )
}
