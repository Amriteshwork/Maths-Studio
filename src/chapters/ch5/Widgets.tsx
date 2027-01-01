import { useState } from 'react'
import { CircleBoard } from '../../components/CircleBoard'
import { DragBoard } from '../../components/DragBoard'
import { Options } from '../../components/Options'
import { ProofStepper } from '../../components/ProofStepper'
import { Table } from '../../components/Table'
import { Slider, Widget } from '../../components/ui'
import { angleAt, arcWithout, ccw, circumcircle, onCircle } from '../../lib/circle'
import { dist, mid, type Pt } from '../../lib/geo'
import { fmt, rand } from '../../lib/math'
import { ArcFigure, BLUE, Circ, CyclicFigure, GREEN, InOut, MidChord, ORANGE, Parallel, RED } from './figures'

const good = { color: 'var(--good)' }
const bad = { color: 'var(--bad)' }
const box = { background: '#fff', border: '1px solid var(--line)', borderRadius: 12 }
const INK = '#334155'

const Ln = ({ a, b, c = INK, w = 2.5, dash }: { a: Pt; b: Pt; c?: string; w?: number; dash?: boolean }) => <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={c} strokeWidth={w} strokeLinecap="round" strokeDasharray={dash ? '7 6' : undefined} />
const Dot = ({ p, name, c = INK, dx = 10, dy = -8 }: { p: Pt; name?: string; c?: string; dx?: number; dy?: number }) => (
  <g>
    <circle cx={p[0]} cy={p[1]} r={4.5} fill={c} stroke="#fff" strokeWidth={1.5} />
    {name && <text x={p[0] + dx} y={p[1] + dy} fontSize={14} fontWeight={700} fill={INK} paintOrder="stroke" stroke="#fff" strokeWidth={4}>{name}</text>}
  </g>
)
/** The angle p–at–q as a small arc, in pixels. */
function Ang({ p, at, q, c, r = 24, big }: { p: Pt; at: Pt; q: Pt; c: string; r?: number; big?: boolean }) {
  const u = (t: Pt): Pt => { const d = dist(t, at) || 1; return [(t[0] - at[0]) / d, (t[1] - at[1]) / d] }
  const [a, b] = [u(p), u(q)]
  const sweep = a[0] * b[1] - a[1] * b[0] > 0 !== !!big ? 1 : 0
  return <path d={`M${at[0]},${at[1]} L${at[0] + r * a[0]},${at[1] + r * a[1]} A${r},${r} 0 ${big ? 1 : 0} ${sweep} ${at[0] + r * b[0]},${at[1] + r * b[1]} Z`} fill={c} fillOpacity={0.3} stroke={c} strokeWidth={2} />
}
/** A coloured arc, anticlockwise from `from` over `size` degrees. */
const Sweep = ({ at, R, from, size, c }: { at: (d: number) => Pt; R: number; from: number; size: number; c: string }) => {
  const [p, q] = [at(from), at(from + size)]
  return <path d={`M${p} A${R},${R} 0 ${size > 180 ? 1 : 0} 0 ${q}`} fill="none" stroke={c} strokeWidth={6} />
}

/* ---------------- 5.1 and 5.2 ---------------- */

const SHAPES = { square: 4, pentagon: 5, hexagon: 6, circle: 0 } as const
export function SpinLab() {
  const [shape, setShape] = useState<keyof typeof SHAPES>('square')
  const [deg, setDeg] = useState(30)
  const [lines, setLines] = useState(false)
  const n = SHAPES[shape]
  const pts = (t: number) => Array.from({ length: n }, (_, i) => { const p = onCircle(90 + t + (360 / n) * i, 105, [0, 0]); return `${150 + p[0]},${130 - p[1]}` }).join(' ')
  const same = n === 0 || (deg * n) % 360 === 0
  const mirrors = n || 24
  return (
    <Widget title="Turn it. Does it look the same?">
      <Options all={['square', 'pentagon', 'hexagon', 'circle'] as const} on={shape} set={setShape} label="Shape" />
      <svg viewBox="0 0 300 260" className="svgbox" role="img" aria-label={`A ${shape}, turned by ${deg} degrees`} style={{ ...box, maxWidth: 380, marginTop: 8 }}>
        {n ? <><polygon points={pts(0)} fill="none" stroke="#94a3b8" strokeWidth={2} strokeDasharray="6 5" /><polygon points={pts(deg)} fill={same ? GREEN : BLUE} fillOpacity={0.25} stroke={same ? GREEN : BLUE} strokeWidth={3} /></> : <circle cx={150} cy={130} r={105} fill={GREEN} fillOpacity={0.25} stroke={GREEN} strokeWidth={3} />}
        {lines && Array.from({ length: mirrors }, (_, i) => { const p = onCircle(90 + (180 / mirrors) * i, 122); return <line key={i} x1={150 + p[0]} y1={130 - p[1]} x2={150 - p[0]} y2={130 + p[1]} stroke={ORANGE} strokeWidth={1.5} strokeDasharray="5 4" /> })}
        <circle cx={150} cy={130} r={4} fill={INK} />
      </svg>
      <Slider label="turn" value={deg} min={0} max={360} onChange={setDeg} display={`${deg}°`} />
      <label className="row small" style={{ width: 'fit-content' }}><input type="checkbox" checked={lines} onChange={(e) => setLines(e.target.checked)} /> Show the mirror lines</label>
      <p aria-live="polite" style={same ? good : undefined}><b>{n === 0 ? 'The circle looks the same after every turn.' : same ? 'It looks the same!' : 'It does not look the same.'}</b> {n ? `The ${shape} looks the same after every ${360 / n}°. It has ${n} mirror lines.` : 'Each line through the centre is a mirror line. There are infinitely many; we draw only a few.'}</p>
    </Widget>
  )
}

export function FindCentre() {
  const [k, setK] = useState(0)
  const [t, setT] = useState([20, 75])
  const text = ['A paper circle. Where is its centre?', 'Fold it in half, so that the edges lie on each other. The crease is a diameter.', 'Open it, and fold it in half in another direction. Now there are two diameters.', 'Both diameters go through the centre. So the centre is where they cross.']
  const P = (d: number): Pt => { const p = onCircle(d, 100); return [150 + p[0], 120 - p[1]] }
  return (
    <Widget title="Find the centre by folding">
      <svg viewBox="0 0 300 240" className="svgbox" role="img" aria-label={text[k]} style={{ ...box, maxWidth: 380 }}>
        <circle cx={150} cy={120} r={100} fill="#fef3c7" stroke={ORANGE} strokeWidth={2.5} />
        {k >= 1 && <Ln a={P(t[0])} b={P(t[0] + 180)} c={BLUE} dash />}
        {k >= 2 && <Ln a={P(t[1])} b={P(t[1] + 180)} c={RED} dash />}
        {k >= 3 && <Dot p={[150, 120]} name="O" c={RED} dy={-12} />}
      </svg>
      <p aria-live="polite" style={{ minHeight: '3em' }}>{text[k]}</p>
      <div className="row">
        <button className="btn small" disabled={k === 0} onClick={() => setK(k - 1)}>← Back</button>
        <button className="btn small primary" disabled={k === 3} onClick={() => setK(k + 1)}>Next step</button>
        <button className="btn small" onClick={() => { const a = rand(0, 179); setT([a, a + rand(30, 150)]) }}>Fold in other directions</button>
      </div>
    </Widget>
  )
}

/* ---------------- 5.3 ---------------- */

export function TwoPoints() {
  const [t, setT] = useState(2)
  const [all, setAll] = useState(false)
  const u = 20
  const C: Pt = [190, 175]
  const r = Math.hypot(2, t)
  const S = (x: number, y: number): Pt => [C[0] + x * u, C[1] - y * u]
  return (
    <Widget title="Circles through A and B">
      <svg viewBox="0 0 380 350" className="svgbox" role="img" aria-label={`Circle through A and B with its centre ${Math.abs(t)} units from the midpoint`} style={{ ...box, maxWidth: 480 }}>
        <Ln a={[C[0], 0]} b={[C[0], 350]} c={GREEN} dash w={2} />
        {all && [-4, -3, -2, -1, 0, 1, 2, 3, 4].map((y) => <circle key={y} cx={C[0]} cy={S(0, y)[1]} r={Math.hypot(2, y) * u} fill="none" stroke="#94a3b8" strokeWidth={1.2} />)}
        <circle cx={C[0]} cy={S(0, t)[1]} r={r * u} fill={BLUE} fillOpacity={0.08} stroke={BLUE} strokeWidth={3} />
        <Ln a={S(-2, 0)} b={S(2, 0)} />
        <Ln a={S(0, t)} b={S(-2, 0)} c={RED} />
        <Ln a={S(0, t)} b={S(2, 0)} c={RED} />
        <Dot p={S(-2, 0)} name="A" dx={-22} dy={5} />
        <Dot p={S(2, 0)} name="B" dx={10} dy={5} />
        <Dot p={S(0, t)} name="O" c={RED} />
      </svg>
      <Slider label="move the centre" value={t} min={-4} max={4} step={0.25} onChange={setT} display={fmt(t)} />
      <label className="row small" style={{ width: 'fit-content' }}><input type="checkbox" checked={all} onChange={(e) => setAll(e.target.checked)} /> Show many circles</label>
      <p aria-live="polite">AB = 4. OA = OB = <b>{fmt(r)}</b>. {t === 0 ? <b style={good}>This is the smallest circle: AB is its diameter, and the radius is 2.</b> : 'The farther the centre is from AB, the larger the circle.'}</p>
    </Widget>
  )
}

export function CircumLab() {
  const [pts, setPts] = useState<Record<string, Pt>>({ A: [4, 7], B: [3, 2], C: [9, 3] })
  const [show, setShow] = useState(true)
  const { A, B, C } = pts
  const k = circumcircle(A, B, C)
  const ang = k ? [angleAt(B, A, C), angleAt(A, B, C), angleAt(A, C, B)] : []
  const max = Math.max(...ang)
  const type = Math.abs(max - 90) < 0.05 ? 1 : max < 90 ? 0 : 2
  const far = (p: Pt, q: Pt): [Pt, Pt] => { const m = mid(p, q); const d = dist(p, q) || 1; const v: Pt = [-(q[1] - p[1]) / d, (q[0] - p[0]) / d]; return [[m[0] - 30 * v[0], m[1] - 30 * v[1]], [m[0] + 30 * v[0], m[1] + 30 * v[1]]] }
  const same = dist(A, B) < 0.1 || dist(B, C) < 0.1 || dist(A, C) < 0.1
  const set = (a: Pt, b: Pt, c: Pt) => setPts({ A: a, B: b, C: c })
  return (
    <Widget title="One circle through three points">
      <p>Drag A, B and C.</p>
      <DragBoard title="Three points and the circle through them" pts={pts} onMove={(n, p) => setPts({ ...pts, [n]: p })} cols={12} rows={9} snap={0.5}>
        {(S, u) => (
          <g>
            {show && !same && ([[A, B, GREEN], [B, C, ORANGE], [A, C, '#6a4ce2']] as [Pt, Pt, string][]).map(([p, q, c], i) => { const [s, e] = far(p, q); return <Ln key={i} a={S(s)} b={S(e)} c={c} dash w={1.8} /> })}
            {k && <circle cx={S(k.c)[0]} cy={S(k.c)[1]} r={k.r * u} fill={BLUE} fillOpacity={0.07} stroke={BLUE} strokeWidth={3} />}
            <Ln a={S(A)} b={S(B)} /><Ln a={S(B)} b={S(C)} /><Ln a={S(C)} b={S(A)} />
            {k && <Dot p={S(k.c)} name="O" c={RED} />}
          </g>
        )}
      </DragBoard>
      <div className="row" style={{ marginTop: 8 }}>
        <button className="btn small" onClick={() => set([6, 7.5], [3, 2], [9, 2])}>Acute</button>
        <button className="btn small" onClick={() => set([3, 7], [3, 2], [9, 2])}>Right angle</button>
        <button className="btn small" onClick={() => set([5, 4], [2, 3], [9, 3])}>Obtuse</button>
        <button className="btn small" onClick={() => set([2, 2], [5, 4], [8, 6])}>On one line</button>
        <label className="row small"><input type="checkbox" checked={show} onChange={(e) => setShow(e.target.checked)} /> Perpendicular bisectors</label>
      </div>
      <div aria-live="polite">
        {same ? <p style={bad}><b>Two of the points are equal.</b> Use three different points.</p> : !k ? <p style={bad}><b>The points are on one line. The bisectors are parallel, so there is no circle.</b></p> : <p>Angles: {ang.map((x) => `${fmt(x, 1)}°`).join(', ')}. Radius: {fmt(k.r)}. <b>{['All angles are acute: O is inside.', 'There is a right angle: O is the midpoint of the longest side.', 'There is an obtuse angle: O is outside.'][type]}</b></p>}
      </div>
    </Widget>
  )
}

export const OneCircleProof = () => {
  const A: Pt = [1.5, 4]
  const B: Pt = [0, 0]
  const C: Pt = [4.2, 0]
  const k = circumcircle(A, B, C)!
  const S = (p: Pt): Pt => [90 + p[0] * 42, 215 - p[1] * 42]
  const bis = (p: Pt, q: Pt): [Pt, Pt] => { const m = mid(p, q); const v: Pt = [-(q[1] - p[1]) / dist(p, q), (q[0] - p[0]) / dist(p, q)]; return [S([m[0] - 3.4 * v[0], m[1] - 3.4 * v[1]]), S([m[0] + 3.4 * v[0], m[1] + 3.4 * v[1]])] }
  const [l, m] = [bis(A, B), bis(A, C)]
  return (
    <ProofStepper title="Theorem 1: exactly one circle" steps={[
      { name: 'Given', text: 'A, B and C are not on one line. We look for a point O with OA = OB = OC.' },
      { name: 'OA = OB', text: 'OA = OB means: O is on the perpendicular bisector of AB (green).' },
      { name: 'OA = OC', text: 'OA = OC means: O is on the perpendicular bisector of AC (orange). The two lines are not parallel, because A, B and C are not on one line. So they meet in exactly one point.' },
      { name: 'Circle', text: 'The circle around O through A goes through B and C too. Another circle would need another centre. But there is no other common point. **So there is exactly one circle.**' },
    ]} fig={(n) => (
      <svg viewBox="0 0 360 270" className="svgbox" role="img" aria-label="Construction of the circle through A, B and C" style={{ ...box, maxWidth: 420 }}>
        {n >= 3 && <circle cx={S(k.c)[0]} cy={S(k.c)[1]} r={k.r * 42} fill={BLUE} fillOpacity={0.08} stroke={BLUE} strokeWidth={3} />}
        {n >= 1 && <Ln a={l[0]} b={l[1]} c={GREEN} dash />}
        {n >= 2 && <Ln a={m[0]} b={m[1]} c={ORANGE} dash />}
        <Ln a={S(A)} b={S(B)} /><Ln a={S(A)} b={S(C)} />
        {n >= 3 && [A, B, C].map((p, i) => <Ln key={i} a={S(k.c)} b={S(p)} c={RED} w={2} />)}
        <Dot p={S(A)} name="A" dy={-12} dx={-4} /><Dot p={S(B)} name="B" dx={-22} dy={8} /><Dot p={S(C)} name="C" dy={8} />
        {n >= 2 && <Dot p={S(k.c)} name="O" c={RED} />}
      </svg>
    )} />
  )
}

/* ---------------- 5.4 and 5.5 ---------------- */

export function EqualChordLab() {
  const [a, setA] = useState(70)
  const [turn, setTurn] = useState(150)
  const len = 2 * 5 * Math.sin((a * Math.PI) / 360)
  return (
    <Widget title="Turn the wheel with the thread">
      <div className="grid2">
        <Circ title={`Two chords with the angle ${a} degrees at the centre`} on={{ A: 20, B: 20 + a, D: 20 + turn, E: 20 + turn + a }} lines={a === 180 ? 'AB1 DE2' : 'AB1 DE2 OA OB OD OE'} areas={a === 180 ? undefined : 'OAB1 ODE2'} />
        <div>
          <Slider label="angle at O" value={a} min={10} max={180} onChange={setA} display={`${a}°`} />
          <Slider label="turn the wheel" value={turn} min={0} max={360} onChange={setTurn} display={`${turn}°`} />
          <div aria-live="polite">
            <p>Radius 5. ∠AOB = ∠DOE = <b>{a}°</b></p>
            <p>AB = DE = <b>{fmt(len)}</b>{a === 180 && ': a diameter'}</p>
          </div>
          <p className="muted">Turning does not change the length or the angle. A greater angle gives a longer chord.</p>
        </div>
      </div>
    </Widget>
  )
}

export const MidpointProof = () => (
  <ProofStepper title="Theorem 4: centre and midpoint" steps={[
    { name: 'Given', text: 'M is the midpoint of the chord AB. We want to show that OM is perpendicular to AB.' },
    { name: 'Radii', text: 'OA = OB, because both are radii. So ∆OAB is isosceles, and ∠A = ∠B.' },
    { name: 'Congruent', text: 'OA = OB, ∠A = ∠B and AM = BM. So ∆OMA ≅ ∆OMB by SAS.' },
    { name: '90°', text: 'So the two angles at M are equal. Together they are 180°. **So each of them is 90°.**' },
  ]} fig={(n) => <MidChord stage={n} />} />
)

/* ---------------- 5.6 ---------------- */

export function DistanceLab() {
  const [d, setD] = useState(6)
  const [rows, setRows] = useState<number[]>([])
  const R = 10
  const half = Math.sqrt(R * R - d * d)
  const y = d / R
  const x = half / R
  const len = fmt(2 * half)
  return (
    <Widget title="Push the chord away from the centre">
      <div className="grid2">
        {d < R ? <Circ title={`Chord at the distance ${d} from the centre`} on={{}} more={d > 0 ? { A: [-x, y], B: [x, y], M: [0, y] } : { A: [-1, 0], B: [1, 0] }} lines={d > 0 ? 'AB1 OM2 OA3' : 'AB1'} rights={d > 0.8 ? 'OMA' : undefined} areas={d > 0 ? 'OMA1' : undefined} /> : <Circ title="Only one point is left" on={{}} more={{ M: [0, 1] }} lines="OM2" />}
        <div>
          <Slider label="distance d" value={d} min={0} max={10} step={0.5} onChange={setD} />
          <div aria-live="polite">
            <p>Radius 10. Half chord: √(100 − {fmt(d * d)}) = {fmt(half)}</p>
            <p><b>{d === R ? 'Length 0: only one point is left. This is not a chord any more.' : `Chord: ${len}`}</b>{d === 0 && '. The longest chord is the diameter.'}</p>
          </div>
          <div className="row">
            <button className="btn small primary" disabled={rows.includes(d) || rows.length > 7} onClick={() => setRows([...rows, d].sort((a, b) => a - b))}>Write into the table</button>
            <button className="btn small" disabled={!rows.length} onClick={() => setRows([])}>Empty the table</button>
          </div>
        </div>
      </div>
      {rows.length > 0 && <Table head={['distance', 'length']} rows={rows.map((v) => [fmt(v), fmt(2 * Math.sqrt(100 - v * v))])} />}
      {rows.length > 1 && <p className="muted">The longer the chord, the closer it is to the centre.</p>}
    </Widget>
  )
}

export function ParallelLab() {
  const [side, setSide] = useState<'different sides' | 'same side'>('different sides')
  const same = side === 'same side'
  return (
    <Widget title="Two parallel chords">
      <Options all={['different sides', 'same side'] as const} on={side} set={setSide} label="Sides of the centre" />
      <div className="grid2">
        <Parallel r={5} a={3} b={4} same={same} />
        <div aria-live="polite">
          <p>Radius 5, chords 6 and 8.</p>
          <p>Distances from the centre: √(25 − 9) = <b>4</b> and √(25 − 16) = <b>3</b></p>
          <p>Distance between the chords: <b>{same ? '4 − 3 = 1' : '4 + 3 = 7'}</b></p>
          <p className="muted">Always ask: is the centre between the chords?</p>
        </div>
      </div>
    </Widget>
  )
}

/* ---------------- 5.7 ---------------- */

export function ArcLab() {
  const [p, setP] = useState<Record<string, number>>({ A: 205, B: 325, D: 80 })
  const { A, B, D } = p
  const broken = A === B || A === D || B === D
  const { from, size } = arcWithout(A, B, D)
  return (
    <Widget title="The angle at the centre and the angle on the circle">
      <p>Drag A, B and D along the circle. The orange arc is the arc AB without D.</p>
      <div className="grid2">
        <CircleBoard pts={p} onMove={(n, d) => setP({ ...p, [n]: d })} title="A circle with the points A, B and D">
          {(at, O, R) => broken ? null : (
            <g>
              <Sweep at={at} R={R} from={from} size={size} c={ORANGE} />
              <Ang p={at(A)} at={O} q={at(B)} c={RED} big={size > 180} />
              <Ang p={at(A)} at={at(D)} q={at(B)} c={BLUE} r={34} />
              <Ln a={O} b={at(A)} c={RED} /><Ln a={O} b={at(B)} c={RED} />
              <Ln a={at(D)} b={at(A)} c={BLUE} /><Ln a={at(D)} b={at(B)} c={BLUE} />
              <Dot p={O} name="O" dy={20} dx={-5} />
            </g>
          )}
        </CircleBoard>
        <div aria-live="polite">
          {broken ? <p style={bad}>Two points are at the same place. Move them apart.</p> : <>
            <p style={{ color: RED }}>Angle of the arc at the centre: <b>{size}°</b></p>
            <p style={{ color: BLUE }}>∠ADB on the circle: <b>{fmt(size / 2, 1)}°</b></p>
            <p>{size === 180 ? <b style={good}>AB is a diameter. So ∠ADB = 90°.</b> : size < 180 ? 'The orange arc is a minor arc.' : 'The orange arc is a major arc. Its angle at the centre is more than 180°.'}</p>
          </>}
          <p className="muted">First move only D. What happens when D goes past A or B?</p>
          <div className="row">
            <button className="btn small" onClick={() => setP({ A: 180, B: 0, D: 70 })}>AB is a diameter</button>
            <button className="btn small" onClick={() => setP({ A: 205, B: 325, D: 80 })}>Start again</button>
          </div>
        </div>
      </div>
    </Widget>
  )
}

export const CentralProof = () => (
  <ProofStepper title="Theorem 9, case 1: the line DO meets the arc" steps={[
    { name: 'Given', text: 'The orange arc AB, its angle at the centre, and the angle at D. We want to show: the angle at O is double the angle at D.' },
    { name: 'Helper line', text: 'Draw the line from D through O. It meets the circle at E. OA = OD, so ∆AOD is isosceles. Its angles at A and D are equal.' },
    { name: 'Outside angle', text: '∠AOE is an exterior angle of ∆AOD. So it is the sum of the two other angles: ∠AOE = 2 × ∠ODA.' },
    { name: 'Add', text: 'The same is true on the other side: ∠EOB = 2 × ∠ODB. Add both: **∠AOB = 2 × ∠ADB.**' },
  ]} fig={(n) => <ArcFigure stage={n} />} />
)
export const CentralProof2 = () => (
  <ProofStepper title="Theorem 9, case 2: the line DO does not meet the arc" steps={[
    { name: 'Given', text: 'Now D is closer to one side. The angle at O and the angle at D still look at the same arc AB.' },
    { name: 'Helper line', text: 'Draw the line from D through O. It meets the circle at E. But now E is not on the orange arc.' },
    { name: 'Outside angle', text: 'As before: ∠AOE = 2 × ∠ODA and ∠BOE = 2 × ∠ODB.' },
    { name: 'Subtract', text: 'Now we subtract: ∠AOB = ∠AOE − ∠BOE and ∠ADB = ∠ODA − ∠ODB. **So again ∠AOB = 2 × ∠ADB.**' },
  ]} fig={(n) => <ArcFigure kase={2} stage={n} />} />
)

/* ---------------- 5.8 ---------------- */

const CEN: Pt = [6, 4.5]
const RAD = 3.5
const PA = onCircle(215, RAD, CEN)
const PB = onCircle(325, RAD, CEN)
export function InsideOutside() {
  const [D, setD] = useState<Pt>([7.5, 8.5])
  const ang = angleAt(PA, D, PB)
  const below = D[1] <= PA[1]
  const off = dist(D, CEN) - RAD
  const on = Math.abs(off) < 0.06
  const snap = (p: Pt): Pt => { const d = dist(p, CEN); return d > 0 && Math.abs(d - RAD) < 0.18 ? [CEN[0] + ((p[0] - CEN[0]) * RAD) / d, CEN[1] + ((p[1] - CEN[1]) * RAD) / d] : p }
  return (
    <Widget title="From where do you see AB under 55°?">
      <p>On the circle, above AB, the angle is always 55°. Drag D to other places.</p>
      <DragBoard title="Point D and the chord AB" pts={{ D }} onMove={(_, p) => setD(snap(p))} cols={12} rows={9} snap={0.1} grid={false}>
        {(S, u) => (
          <g>
            <circle cx={S(CEN)[0]} cy={S(CEN)[1]} r={RAD * u} fill="none" stroke="#64748b" strokeWidth={2.5} />
            <Ang p={S(PA)} at={S(D)} q={S(PB)} c={BLUE} r={38} />
            <Ln a={S(PA)} b={S(PB)} /><Ln a={S(D)} b={S(PA)} c={BLUE} /><Ln a={S(D)} b={S(PB)} c={BLUE} />
            <Dot p={S(PA)} name="A" dx={-20} dy={12} /><Dot p={S(PB)} name="B" dy={14} />
          </g>
        )}
      </DragBoard>
      <p aria-live="polite">∠ADB = <b>{fmt(ang, 1)}°</b>. {below ? 'D is not above AB. Here the rule is different: on the lower arc the angle is 180° − 55° = 125°.' : on ? <b style={good}>D is on the circle.</b> : off > 0 ? 'D is outside the circle: the angle is less than 55°.' : 'D is inside the circle: the angle is more than 55°.'}</p>
    </Widget>
  )
}

export const ConcyclicProof = () => (
  <ProofStepper title="Theorem 10: D must be on the circle" steps={[
    { name: 'Given', text: 'C and D are on the same side of AB, and ∠ACB = ∠ADB. Draw the circle through A, B and C. Suppose D is **outside**.' },
    { name: 'Point E', text: 'M is the midpoint of AB. The line from M to D meets the circle at E. So E is on the circle, and ∠AEB = ∠ACB.' },
    { name: 'Too small', text: 'E is closer to AB than D. By the exterior angle theorem, ∠AEB is greater than ∠ADB. But both should be equal to ∠ACB. This is impossible.' },
    { name: 'Inside', text: 'Suppose D is **inside**. Then ∠ADB is greater than ∠AEB. This is impossible too. **So D is on the circle.**' },
  ]} fig={(n) => <InOut inside={n === 3} stage={n} />} />
)
export const CyclicProof = () => (
  <ProofStepper title="Theorem 11: opposite angles" steps={[
    { name: 'Given', text: 'A, B, C and D are on a circle. We look at the opposite angles at A and at C.' },
    { name: 'Angle A', text: 'A is outside the red arc BCD. So ∠A is half of the red angle at the centre.' },
    { name: 'Angle C', text: 'C is outside the blue arc BAD. So ∠C is half of the blue angle. The red and the blue angle together are 360°. **So ∠A + ∠C = 180°.**' },
  ]} fig={(n) => <CyclicFigure stage={n} />} />
)

export function QuadLab() {
  const [p, setP] = useState<Record<string, number>>({ A: 150, B: 75, C: 325, D: 215 })
  const n = ['A', 'B', 'C', 'D']
  const gap = n.map((k, i) => ccw(p[n[(i + 1) % 4]], p[k])) // arcs AB, BC, CD, DA when the order is clockwise
  const back = n.map((k, i) => ccw(p[k], p[n[(i + 1) % 4]]))
  const sum = (a: number[]) => a.reduce((x, y) => x + y, 0)
  const arcs = sum(gap) === 360 ? gap : back
  const equal = new Set(Object.values(p)).size < 4
  const ok = !equal && sum(arcs) === 360
  const ang = [arcs[1] + arcs[2], arcs[2] + arcs[3], arcs[3] + arcs[0], arcs[0] + arcs[1]].map((x) => x / 2)
  const col = [RED, BLUE, RED, BLUE]
  return (
    <Widget title="Drag the corners of a cyclic quadrilateral">
      <div className="grid2">
        <CircleBoard pts={p} onMove={(k, d) => setP({ ...p, [k]: d })} title="A quadrilateral ABCD on a circle">
          {(at) => (
            <g>
              {ok && <polygon points={n.map((k) => at(p[k]).join(',')).join(' ')} fill={BLUE} fillOpacity={0.08} />}
              {n.map((k, i) => <Ln key={k} a={at(p[k])} b={at(p[n[(i + 1) % 4]])} c={ok ? INK : '#94a3b8'} />)}
              {ok && n.map((k, i) => <Ang key={'a' + k} p={at(p[n[(i + 1) % 4]])} at={at(p[k])} q={at(p[n[(i + 3) % 4]])} c={col[i]} r={30} />)}
            </g>
          )}
        </CircleBoard>
        <div aria-live="polite">
          {ok ? <>
            <p style={{ color: RED }}>∠A + ∠C = {fmt(ang[0], 1)}° + {fmt(ang[2], 1)}° = <b>180°</b></p>
            <p style={{ color: BLUE }}>∠B + ∠D = {fmt(ang[1], 1)}° + {fmt(ang[3], 1)}° = <b>180°</b></p>
            <p className="muted">Try to make all four angles 90°. What shape do you get?</p>
          </> : <p style={bad}>{equal ? 'Two corners are at the same place.' : 'The sides cross. Put the corners in the order A, B, C, D around the circle.'}</p>}
          <div className="row">
            <button className="btn small" onClick={() => setP({ A: 150, B: 75, C: 325, D: 215 })}>Start again</button>
            <button className="btn small" onClick={() => setP({ A: 145, B: 35, C: 325, D: 215 })}>Rectangle</button>
          </div>
        </div>
      </div>
    </Widget>
  )
}
