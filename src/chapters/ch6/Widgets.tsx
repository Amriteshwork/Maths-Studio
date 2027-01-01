import { useState } from 'react'
import { DragBoard } from '../../components/DragBoard'
import { Options } from '../../components/Options'
import { Pic, type Area, type Label, type Line } from '../../components/Pic'
import { ProofStepper } from '../../components/ProofStepper'
import { Table } from '../../components/Table'
import { Slider, Widget } from '../../components/ui'
import { arc, bump, heron, ring, spin } from '../../lib/curve'
import { add, sub, type Pt } from '../../lib/geo'
import { fmt } from '../../lib/math'
import { BLUE, GREEN, MedianCut, ORANGE, RED, Squaring } from './figures'

const good = { color: 'var(--good)' }
const bad = { color: 'var(--bad)' }
const INK = '#334155'
const circle = (x: number, y: number, r: number) => arc(x, y, r, 0, 360)
const regular = (n: number, R: number, t = 90): Pt[] => Array.from({ length: n }, (_, i) => arc(0, 0, R, t + (360 / n) * i, t + (360 / n) * i)[0])

/* ---------------- 6.1 to 6.3 ---------------- */
export function RollLab() {
  const [d, setD] = useState(2)
  const [t, setT] = useState(0)
  const x = (Math.PI * d * t) / 100
  const end = Math.PI * d
  const spot = arc(x, d / 2, d / 2, -90 - 3.6 * t, -90 - 3.6 * t)[0]
  return (
    <Widget title="Roll the wheel once">
      <p>The ruler is marked in diameters. How many diameters long is one turn?</p>
      <Pic title={`A wheel with the diameter ${d}, rolled ${t} percent of one turn`} areas={[[circle(x, d / 2, d / 2), BLUE, 0.2]]} lines={[[[[-d / 2, 0], [end + d / 2, 0]], '#94a3b8'], [[[0, 0], [x, 0]], RED, false, 5], [circle(x, d / 2, d / 2), BLUE, false, 3], [[[x, d / 2], spot], INK], ...[0, 1, 2, 3].map((i): Line => [[[i * d, 0], [i * d, -0.22 * d]], INK])]} dots={[spot]} texts={[0, 1, 2, 3].map((i): Label => [i * d, -0.42 * d, `${i}`])} w={480} h={200} />
      <Slider label="diameter" value={d} min={1} max={10} onChange={setD} display={`${d} cm`} />
      <Slider label="roll" value={t} min={0} max={100} onChange={setT} display={`${t}%`} />
      <p aria-live="polite">Way: {fmt(x)} cm = <b>{fmt(x / d, 3)} diameters</b>. {t === 100 && <b style={good}>One full turn is always a little more than 3 diameters, for every wheel: C ÷ D ≈ 3.14.</b>}</p>
    </Widget>
  )
}

export function PolygonPi() {
  const [k, setK] = useState<'6' | '12' | '24' | '48' | '96'>('6')
  const n = Number(k)
  const [lo, hi] = [n * Math.sin(Math.PI / n), n * Math.tan(Math.PI / n)]
  return (
    <Widget title="Catch π between two polygons">
      <Options all={['6', '12', '24', '48', '96'] as const} on={k} set={setK} label="Number of sides" />
      <div className="grid2">
        <Pic title={`Polygons with ${n} sides inside and outside a circle`} lines={[[circle(0, 0, 1), GREEN, false, 3], [ring(regular(n, 1)), BLUE], [ring(regular(n, 1 / Math.cos(Math.PI / n))), RED]]} w={270} h={250} pad={12} />
        <div aria-live="polite">
          <p>The diameter is 2. Perimeter ÷ diameter:</p>
          <p style={{ color: BLUE }}>inside: <b>{lo.toFixed(4)}</b></p>
          <p style={{ color: RED }}>outside: <b>{hi.toFixed(4)}</b></p>
          <p>So {lo.toFixed(4)} &lt; π &lt; {hi.toFixed(4)}. The gap is {(hi - lo).toFixed(4)}.</p>
          {n === 96 && <p style={good}><b>This is as far as Archimedes went, without a calculator!</b></p>}
        </div>
      </div>
    </Widget>
  )
}

export function SeriesLab() {
  const [n, setN] = useState(3)
  let sum = 0
  const pts: Pt[] = []
  for (let i = 0; i < n; i++) { sum += (i % 2 ? -4 : 4) / (2 * i + 1); pts.push([i, sum]) }
  const show = pts.slice(-40)
  const x0 = show[0][0]
  const scale = Math.max(4, show.length) / 2.4
  const P = show.map(([x, y]): Pt => [x - x0, y * scale])
  const w = Math.max(4, show.length - 1)
  return (
    <Widget title="Mādhava’s formula at work">
      <p>4 × (1 − 1/3 + 1/5 − 1/7 + …). Add more and more terms.</p>
      <Pic title={`The first ${n} sums. They jump around the line π`} lines={[[[[0, Math.PI * scale], [w, Math.PI * scale]], GREEN], [P, BLUE, false, 1.6]]} dots={P} texts={[[w * 0.95, (Math.PI + 0.13) * scale, 'π', GREEN]]} w={480} h={210} />
      <Slider label="number of terms" value={n} min={1} max={500} onChange={setN} />
      <p aria-live="polite">Sum: <b>{sum.toFixed(5)}</b>. Difference from π: {Math.abs(sum - Math.PI).toFixed(5)}</p>
      <p className="muted">The sums are too large, too small, too large, … They come as close to π as you like, but slowly. Mādhava found clever corrections to speed this up.</p>
    </Widget>
  )
}

/* ---------------- 6.4 and 6.5 ---------------- */
export function ArcLab({ area = false }: { area?: boolean }) {
  const [t, setT] = useState(area ? 90 : 60)
  const [r, setR] = useState(7)
  const [seg, setSeg] = useState(false)
  const a = arc(0, 0, r / 14, 0, t)
  const e = a[a.length - 1]
  const part = (v: number) => (v * t) / 360
  const C = 2 * Math.PI * r
  const A = Math.PI * r * r
  const tri = (r * r * Math.sin((t * Math.PI) / 180)) / 2
  const areas: Area[] = area ? (seg ? [[a, RED, 0.45]] : [[[[0, 0], ...a], BLUE, 0.35]]) : []
  return (
    <Widget title={area ? 'Sectors and segments' : 'Which part of the circle is it?'}>
      {area && <Options all={['sector', 'segment'] as const} on={seg ? 'segment' : 'sector'} set={(v) => setSeg(v === 'segment')} label="Region" />}
      <div className="grid2">
        <Pic title={`Circle with an angle of ${t} degrees`} areas={areas} lines={[[circle(0, 0, 1), '#ffffff', false, 0], [circle(0, 0, r / 14), '#94a3b8'], [[[r / 14, 0], [0, 0], e], INK], ...(area && seg ? [[[[r / 14, 0], e], INK] as Line] : []), [a, area ? BLUE : RED, false, 5]]} dots={[[0, 0], [r / 14, 0], e]} w={260} h={250} pad={14} />
        <div>
          <Slider label="angle" value={t} min={1} max={360} onChange={setT} display={`${t}°`} />
          <Slider label="radius" value={r} min={3} max={14} onChange={setR} display={`${r} cm`} />
          <div aria-live="polite">
            <p>Part of the circle: {t}/360 = {fmt(t / 360, 3)}</p>
            {area ? <>
              <p>Circle: πr² = {fmt(A)} cm²</p>
              <p>Sector: {fmt(A)} × {t}/360 = <b>{fmt(part(A))} cm²</b></p>
              {seg && <p>{t === 180 ? 'There is no triangle. The segment is the half circle: ' : t < 180 ? `Triangle: ${fmt(tri)} cm². Sector − triangle = ` : `Now the triangle is added: ${fmt(-tri)} cm². Sector + triangle = `}<b style={{ color: RED }}>{fmt(part(A) - tri)} cm²</b></p>}
            </> : <>
              <p>Circumference: 2πr = {fmt(C)} cm</p>
              <p>Arc: {fmt(C)} × {t}/360 = <b style={{ color: RED }}>{fmt(part(C))} cm</b></p>
            </>}
          </div>
          <div className="row">{[60, 90, 180, 270].map((v) => <button key={v} className="btn small" onClick={() => setT(v)}>{v}°</button>)}</div>
        </div>
      </div>
    </Widget>
  )
}

export function TrackLab() {
  const [lane, setLane] = useState(2)
  const [track, setTrack] = useState<'400 m track' | '200 m track'>('400 m track')
  const big = track === '400 m track'
  const [L, R] = big ? [84.39, 36.5] : [42.195, 18.1]
  const run = (n: number) => 2 * L + 2 * Math.PI * (R + 0.3 + 1.22 * (n - 1))
  const laps = big ? 1 : 2
  const path = (r: number): Pt[] => ring([...arc(L / 2, 0, r, -90, 90), ...arc(-L / 2, 0, r, 90, 270)])
  return (
    <Widget title="How long is each lane?">
      <Options all={['400 m track', '200 m track'] as const} on={track} set={setTrack} label="Track" />
      <Pic title={`Track with 8 lanes. Lane ${lane} is red`} lines={[...Array.from({ length: 9 }, (_, i): Line => [path(R + 1.22 * i), '#cbd5e1', false, 1]), [path(R + 1.22 * (lane - 0.5)), RED, false, 3], [[[-L / 2, -R], [-L / 2, R]], INK, true], [[[L / 2, -R], [L / 2, R]], INK, true]]} texts={[[0, R * 0.6, `${fmt(L)} m`], [L / 2 + R / 2, 0, `${fmt(R)} m`]]} dots={[[-L / 2, 0], [L / 2, 0]]} w={480} h={270} pad={10} />
      <Slider label="lane" value={lane} min={1} max={8} onChange={setLane} />
      <div aria-live="polite">
        <p>One round in lane {lane}: 2 × {fmt(L)} + 2π × {fmt(R + 0.3 + 1.22 * (lane - 1))} = <b>{fmt(run(lane))} m</b></p>
        <p>This is {fmt(run(lane) - run(1))} m more than in lane 1{lane > 1 && `: ${lane - 1} × 7.67 m`}.</p>
        <p>For a race of 400 m ({laps === 1 ? 'one round' : 'two rounds'}), lane {lane} starts <b>{fmt(laps * (run(lane) - run(1)))} m</b> ahead of lane 1.</p>
      </div>
      <p className="muted">All runners keep 0.3 m from their inner line. The lanes are 1.22 m wide. Change the track: the extra way for one round stays the same!</p>
    </Widget>
  )
}

export function TwoPaths() {
  const [n, setN] = useState(3)
  const [v, setV] = useState(0)
  const w = Array.from({ length: n }, (_, i) => 1 + v * Math.abs(Math.sin(2.3 * i + 1)))
  const T = w.reduce((a, b) => a + b, 0)
  const cut = w.reduce<number[]>((c, x) => [...c, c[c.length - 1] + (12 * x) / T], [0])
  return (
    <Widget title="One large arc or many small ones?">
      <Pic title={`A large half circle and ${n} small ones`} lines={[[arc(6, 0, 6, 180, 0), RED, false, 3.5], [cut.slice(1).flatMap((x, i) => bump([cut[i], 0], [x, 0])), BLUE, false, 3.5], [[[0, 0], [12, 0]], INK, true]]} dots={[[0, 0], [12, 0]]} texts={[[-0.6, 0, 'P'], [12.6, 0, 'Q']]} w={430} h={300} />
      <Slider label="small half circles" value={n} min={1} max={30} onChange={setN} />
      <Slider label="make them different" value={v} min={0} max={4} step={0.5} onChange={setV} />
      <p aria-live="polite">PQ = 12 cm. Red: π × 6 = <b>{fmt(6 * Math.PI)} cm</b>. Blue: {n === 1 ? '' : 'all together '}<b>{fmt(cut.slice(1).reduce((t, x, i) => t + (Math.PI * (x - cut[i])) / 2, 0))} cm</b>. <b style={good}>Always equal!</b></p>
      {n >= 20 && <p className="muted">Strange: the blue line looks almost like the segment PQ. But it is still much longer than 12 cm. A line that looks the same need not have the same length!</p>}
    </Widget>
  )
}

/* ---------------- 6.6 to 6.8 ---------------- */
export function ShearLab() {
  const [A, setA] = useState<Pt>([4, 6])
  const [cut, setCut] = useState(false)
  const [B, C]: Pt[] = [[2, 1], [7, 1]]
  const D: Pt = [A[0] + 5, A[1]]
  const h = A[1] - 1
  const E: Pt = [2, A[1]]
  const Fp: Pt = [7, A[1]]
  const poly = (S: (p: Pt) => Pt, p: Pt[]) => p.map((x) => S(x).join(',')).join(' ')
  return (
    <Widget title="Push the parallelogram">
      <p>Drag A. The base BC stays 5 units long.</p>
      <DragBoard title="Parallelogram ABCD" pts={{ A }} onMove={(_, p) => setA([Math.min(11, p[0]), Math.max(2, p[1])])} cols={16} rows={9}>
        {(S) => (
          <g>
            <polygon points={poly(S, [B, C, D, A])} fill={BLUE} fillOpacity={0.3} stroke={BLUE} strokeWidth={2.5} />
            {cut && <><polygon points={poly(S, [B, E, A])} fill={GREEN} fillOpacity={0.35} /><polygon points={poly(S, [C, Fp, D])} fill={GREEN} fillOpacity={0.35} /><polygon points={poly(S, [B, C, Fp, E])} fill="none" stroke={RED} strokeWidth={2.5} strokeDasharray="7 5" /></>}
            {([[B, 'B'], [C, 'C'], [D, 'D']] as [Pt, string][]).map(([p, n]) => <text key={n} x={S(p)[0] + 4} y={S(p)[1] + (n === 'D' ? -8 : 20)} fontSize={15} fontWeight={700} fill="#1e2235">{n}</text>)}
          </g>
        )}
      </DragBoard>
      <label className="row small" style={{ width: 'fit-content' }}><input type="checkbox" checked={cut} onChange={(e) => setCut(e.target.checked)} /> Show the rectangle and the two green triangles</label>
      <p aria-live="polite">Base 5, height {h}. Area = 5 × {h} = <b>{5 * h}</b>. AB = {fmt(Math.hypot(A[0] - 2, h))}. {cut && 'The green triangles are congruent. So the blue shape is as large as the red rectangle.'}</p>
      <p className="muted">Move A only to the left or right: the sides change, but the area stays the same.</p>
    </Widget>
  )
}

export function TriangleLab() {
  const [A, setA] = useState<Pt>([5, 7])
  const [copy, setCopy] = useState(false)
  const [B, C]: Pt[] = [[3, 1], [9, 1]]
  const h = A[1] - 1
  const D = add(A, sub(C, B))
  const out = A[0] < 3 || A[0] > 9
  return (
    <Widget title="Half of a parallelogram">
      <p>Drag A. The base BC is 6 units long.</p>
      <DragBoard title="Triangle ABC" pts={{ A }} onMove={(_, p) => setA([p[0], Math.max(2, p[1])])} cols={16} rows={9}>
        {(S) => {
          const pl = (p: Pt[]) => p.map((x) => S(x).join(',')).join(' ')
          const foot = S([A[0], 1])
          return (
            <g>
              {copy && <polygon points={pl([A, C, D])} fill={ORANGE} fillOpacity={0.35} stroke={ORANGE} strokeWidth={2} />}
              <polygon points={pl([A, B, C])} fill={BLUE} fillOpacity={0.3} stroke={BLUE} strokeWidth={2.5} />
              {out && <line x1={S(A[0] < 3 ? B : C)[0]} y1={foot[1]} x2={foot[0]} y2={foot[1]} stroke={INK} strokeDasharray="6 5" strokeWidth={2} />}
              <line x1={S(A)[0]} y1={S(A)[1]} x2={foot[0]} y2={foot[1]} stroke={RED} strokeDasharray="6 5" strokeWidth={2} />
              <text x={S(B)[0] - 4} y={S(B)[1] + 20} fontSize={15} fontWeight={700}>B</text>
              <text x={S(C)[0]} y={S(C)[1] + 20} fontSize={15} fontWeight={700}>C</text>
            </g>
          )
        }}
      </DragBoard>
      <label className="row small" style={{ width: 'fit-content' }}><input type="checkbox" checked={copy} onChange={(e) => setCopy(e.target.checked)} /> Add a second copy, turned by 180°</label>
      <p aria-live="polite">Base 6, height {h}. Area = ½ × 6 × {h} = <b>{3 * h}</b>. {out && 'The foot of the height is outside the triangle. The formula is still true.'}</p>
    </Widget>
  )
}

const CUT = [
  { name: 'Cut', text: 'AD is a median. So ∆ABD and ∆ACD have the same area. We cut ∆ABD into 4 pieces.' },
  { name: 'Turn up', text: 'Turn the lower corner (red and orange) by 180° around the midpoint of AB. Now we have a parallelogram.' },
  { name: 'Slide', text: 'Slide the parallelogram to the right, by half of BD.' },
  { name: 'Turn down', text: 'Turn the upper corner (red and green) by 180° around the midpoint of AC. **The 4 pieces cover ∆ACD exactly!**' },
]
export const CutLab = () => <ProofStepper title="Cut one triangle into the other" steps={CUT} fig={(k) => <MedianCut stage={k} />} />

export function Rect40() {
  const [a, setA] = useState(15)
  const b = 20 - a
  return (
    <Widget title="All rectangles with the perimeter 40">
      <Pic title={`Rectangle ${a} by ${fmt(b)}`} areas={[[[[0, 0], [a, 0], [a, b], [0, b]], a === 10 ? GREEN : BLUE, 0.35]]} lines={[[ring([[0, 0], [20, 0], [20, 20], [0, 20]]), '#ffffff', false, 0], [ring([[0, 0], [a, 0], [a, b], [0, b]]), a === 10 ? GREEN : BLUE]]} w={270} h={250} pad={14} />
      <Slider label="side a" value={a} min={0.5} max={19.5} step={0.5} onChange={setA} />
      <p aria-live="polite">b = 20 − {a} = {fmt(b)}. Area = {a} × {fmt(b)} = <b>{fmt(a * b)}</b>. {a === 10 ? <b style={good}>The square has the largest area: 100.</b> : `This is ${fmt((a - 10) ** 2)} less than 100.`}</p>
    </Widget>
  )
}

/* ---------------- 6.8.1 and 6.9 ---------------- */
export function HeronLab() {
  const [a, setA] = useState(14)
  const [b, setB] = useState(13)
  const [c, setC] = useState(15)
  const s = (a + b + c) / 2
  const ok = a + b > c && b + c > a && a + c > b
  const A = heron(a, b, c)
  const x = (a * a + c * c - b * b) / (2 * a)
  const h = (2 * A) / a
  return (
    <Widget title="Heron’s formula">
      <div className="grid2">
        {ok ? <Pic title={`Triangle with the sides ${a}, ${b} and ${c}`} areas={[[[[0, 0], [a, 0], [x, h]], BLUE]]} lines={[[ring([[0, 0], [a, 0], [x, h]]), BLUE], [[[x, h], [x, 0]], RED, true]]} texts={[[a / 2, -a * 0.07, `a = ${a}`], [(a + x) / 2 + a * 0.06, h / 2, `b = ${b}`], [x / 2 - a * 0.06, h / 2, `c = ${c}`]]} w={280} h={230} pad={42} /> : <p style={bad}><b>There is no such triangle.</b> One side is as long as the two others together, or longer.</p>}
        <div>
          <Slider label="a" value={a} min={2} max={20} onChange={setA} />
          <Slider label="b" value={b} min={2} max={20} onChange={setB} />
          <Slider label="c" value={c} min={2} max={20} onChange={setC} />
          {ok && <div aria-live="polite">
            <p>s = ({a} + {b} + {c}) ÷ 2 = {s}</p>
            <p>√({s} × {s - a} × {s - b} × {s - c}) = <b>{fmt(A)}</b></p>
            <p className="muted">Check: height on a ≈ {fmt(h)}, and ½ × {a} × {fmt(h)} ≈ {fmt(A)}</p>
          </div>}
        </div>
      </div>
      <div className="row">
        {([[14, 13, 15], [3, 5, 4], [10, 10, 10], [5, 3, 9]] as const).map((t) => <button key={t.join()} className="btn small" onClick={() => { setA(t[0]); setB(t[1]); setC(t[2]) }}>{t.join(', ')}</button>)}
      </div>
    </Widget>
  )
}

export function RhombusLab() {
  const [t, setT] = useState(63)
  const e = arc(0, 0, 3, t, t)[0]
  const q: Pt[] = [[0, 0], [3, 0], [3 + e[0], e[1]], e]
  return (
    <Widget title="Four sticks of length 3">
      <Pic title={`Rhombus with the angle ${t} degrees`} areas={[[q, t === 90 ? GREEN : BLUE]]} lines={[[[[-3, 0], [6, 0]], '#ffffff', false, 0], [[[0, 0], [0, 3]], '#ffffff', false, 0], [ring(q), t === 90 ? GREEN : BLUE, false, 4], [[e, [e[0], 0]], RED, true]]} dots={q} w={380} h={170} />
      <Slider label="angle" value={t} min={5} max={175} onChange={setT} display={`${t}°`} />
      <p aria-live="polite">Sides 3, 3, 3, 3. Height {fmt(e[1])}. Area = <b>{fmt(3 * e[1])}</b>. {t === 90 ? <b style={good}>The square has the largest area: 9. It is the only cyclic one.</b> : 'The sides did not change, but the area did.'}</p>
    </Widget>
  )
}

export const SquaringSteps = () => (
  <ProofStepper title="Baudhāyana’s construction" steps={[
    { name: 'Given', text: 'A rectangle ABCD with AD = a and AB = b, and a > b. Here a = 6 and b = 3.' },
    { name: 'E and F', text: 'Mark E on AD with AE = AB = b. F is the midpoint of ED. So AF = (a + b) ÷ 2.' },
    { name: 'Large square', text: 'Draw the square AFGH. H lies on the line AB, above B. HB = (a + b) ÷ 2 − b = (a − b) ÷ 2.' },
    { name: 'Arc', text: 'Draw the arc around H from A to G. It cuts BC at K. So HK = HA = (a + b) ÷ 2.' },
    { name: 'New square', text: 'Draw the line through K parallel to AH. It cuts HG at P. The green square on HP is the answer.' },
    { name: 'Why?', text: '∆HPK has a right angle at P, and PK = HB. So $HP^2 = \\left(\\frac{a+b}{2}\\right)^2 - \\left(\\frac{a-b}{2}\\right)^2 = ab$. **The square has the same area as the rectangle:** here $HP = \\sqrt{18} \\approx 4.24$.' },
  ]} fig={(k) => <Squaring stage={Math.min(k, 4)} />} />
)

/* ---------------- 6.10 ---------------- */
export function SliceLab() {
  const [k, setK] = useState<'8' | '16' | '32' | '64'>('8')
  const [open, setOpen] = useState(false)
  const n = Number(k)
  const step = 360 / n
  const w = 2 * Math.sin(Math.PI / n)
  const hh = Math.cos(Math.PI / n)
  const slices: Area[] = Array.from({ length: n }, (_, i) => {
    const s: Pt[] = [[0, 0], ...arc(0, 0, 1, -90 - step / 2, -90 + step / 2)]
    if (!open) return [spin(s, [0, 0], step * i), i % 2 ? ORANGE : BLUE, 0.55]
    const up = i % 2 === 0
    const at = (i * w) / 2
    return [up ? s.map(([x, y]): Pt => [x + at, y + hh]) : s.map(([x, y]): Pt => [-x + at, -y]), up ? BLUE : ORANGE, 0.55]
  })
  return (
    <Widget title="Cut the circle into slices">
      <Options all={['8', '16', '32', '64'] as const} on={k} set={setK} label="Number of slices" />
      <Pic title={open ? `${n} slices in a row` : `Circle with ${n} slices`} areas={slices} lines={slices.map((s): Line => [ring(s[0]), '#ffffff', false, n > 20 ? 0.6 : 1.4])} w={480} h={220} />
      <button className="btn primary" onClick={() => setOpen(!open)}>{open ? 'Back to the circle' : 'Put the slices in a row'}</button>
      <p aria-live="polite">{open ? <>Height ≈ r. The {n / 2} blue arcs at the bottom are half of the circumference: πr. So the area is almost <b>πr × r = πr²</b>. {n >= 32 && <b style={good}>It already looks like a rectangle!</b>}</> : 'Half of the slices are blue, and half are orange.'}</p>
    </Widget>
  )
}

export function RatioLab() {
  const [f, setF] = useState(2)
  const P = [[4 * f, f * f], [3 * f, (Math.sqrt(3) / 4) * f * f], [2 * Math.PI * f, Math.PI * f * f]]
  return (
    <Widget title="Perimeter² ÷ area">
      <Slider label="size" value={f} min={1} max={20} onChange={setF} />
      <Table head={['shape', 'perimeter P', 'area A', 'P² ÷ A']} rows={[[`square, side ${f}`, fmt(P[0][0]), fmt(P[0][1]), <b key="1">{fmt(P[0][0] ** 2 / P[0][1])}</b>], [`equilateral triangle, side ${f}`, fmt(P[1][0]), fmt(P[1][1]), <b key="2">{fmt(P[1][0] ** 2 / P[1][1])}</b>], [`circle, radius ${f}`, fmt(P[2][0]), fmt(P[2][1]), <b key="3">{fmt(P[2][0] ** 2 / P[2][1])}</b>]]} />
      <p className="muted">The last column never changes. For the circle it is 4π ≈ 12.57. The Babylonians used 12. A small number means: much area with little perimeter. The circle wins!</p>
    </Widget>
  )
}
