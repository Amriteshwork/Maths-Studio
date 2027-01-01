import { useState, type ReactNode } from 'react'
import { DragBoard } from '../../components/DragBoard'
import { G } from '../../components/G'
import { ProofStepper } from '../../components/ProofStepper'
import { Slider, Widget } from '../../components/ui'
import { add, angles, dist, facts, kind, mid, sub, turn, type Kind, type Pt } from '../../lib/geo'
import { fmt } from '../../lib/math'
import { CentroidFigure, DiagonalFigure, DiagonalsFigure, MidpointFigure } from './figures'
import { SHAPES } from './points'
import { tiling } from './tiling'

type Pts = Record<string, Pt>
type S = (p: Pt) => Pt

const good = { color: 'var(--good)', fontWeight: 600 }
const poly = (S: S, ps: Pt[]) => ps.map((p) => S(p).join(',')).join(' ')
const Line = ({ S, a, b, c = '#334155', w = 2.5, dash }: { S: S; a: Pt; b: Pt; c?: string; w?: number; dash?: boolean }) => {
  const [p, q] = [S(a), S(b)]
  return <line x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} stroke={c} strokeWidth={w} strokeLinecap="round" strokeDasharray={dash ? '7 6' : undefined} />
}
const Dot = ({ S, p, name, c = '#257de0' }: { S: S; p: Pt; name: string; c?: string }) => {
  const [x, y] = S(p)
  return (
    <g>
      <circle cx={x} cy={y} r={5} fill={c} stroke="#fff" strokeWidth={1.5} />
      <text x={x + 9} y={y - 8} fontSize={14} fontWeight={700} fill="#1e2235" paintOrder="stroke" stroke="#fff" strokeWidth={4}>
        {name}
      </text>
    </g>
  )
}

const KIND_TEXT: Record<Kind, string> = {
  collinear: 'Three of the points are on one line, so this is not a quadrilateral.',
  crossed: 'Self-intersecting: two sides cross.',
  dented: 'Non-convex: one internal angle is more than 180°.',
  convex: 'Convex: all internal angles are less than 180°, and the diagonals cross.',
}

/* ---------------- 12.1 ---------------- */

export function StickGrid() {
  const [deg, setDeg] = useState(90)
  const t = (deg * Math.PI) / 180
  const v: Pt = [46 * Math.cos(t), -46 * Math.sin(t)]
  const at = (i: number, j: number): Pt => [90 + i * 46 + j * v[0], 250 + j * v[1]]
  const seg = (a: Pt, b: Pt, k: string) => <line key={k} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="#b45309" strokeWidth={6} strokeLinecap="round" />
  return (
    <Widget title="Push the grid of sticks">
      <svg viewBox="0 0 480 280" className="svgbox" role="img" aria-label={`Grid of sticks at an angle of ${deg} degrees`} style={{ maxWidth: 560 }}>
        <polygon points={[at(2, 2), at(3, 2), at(3, 3), at(2, 3)].map((p) => p.join(',')).join(' ')} fill="#257de0" opacity={0.35} />
        {[0, 1, 2, 3, 4, 5].map((i) => seg(at(i, 0), at(i, 5), 'u' + i))}
        {[0, 1, 2, 3, 4, 5].map((j) => seg(at(0, j), at(5, j), 'h' + j))}
      </svg>
      <Slider label="Angle between the sticks" min={45} max={135} step={5} value={deg} onChange={setDeg} display={`${deg}°`} />
      <p>{deg === 90 ? 'At 90° the tiles are rectangles.' : 'The sticks of each set stay parallel. Every tile is the same parallelogram, and there are no gaps.'}</p>
    </Widget>
  )
}

const WHY = [
  'Four points, no three on a line, and each other point lies on exactly one side.',
  'E, P and O are on one line. The figure is really a triangle.',
  'S, L and Y are on one line, and two sides overlap.',
  'It is a quadrilateral with a dent at D: non-convex.',
  'The sides UT and SC cross each other. It is called self-intersecting, and we usually do not count it.',
  'It has five points and it is not closed.',
]

export function ShapeSorter() {
  const [ans, setAns] = useState<Record<number, boolean>>({})
  return (
    <Widget title="Quadrilateral or not?" tag="Game">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 12 }}>
        {SHAPES.map((x, i) => {
          const right = i === 0 || i === 3
          return (
            <div key={x.name} className="card" style={{ margin: 0, padding: 12 }}>
              <G title={`Figure ${x.name}`} pts={x.pts} lines={x.lines} w={220} h={170} />
              <div className="row" style={{ gap: 6 }}>
                {[true, false].map((v) => (
                  <button key={String(v)} className={`btn small ${ans[i] === v && v === right ? 'on' : ''}`} style={ans[i] === v && v !== right ? { borderColor: 'var(--bad)', color: 'var(--bad)' } : undefined} onClick={() => setAns({ ...ans, [i]: v })}>
                    {v ? 'Yes' : 'No'}
                  </button>
                ))}
              </div>
              {ans[i] !== undefined && (
                <div className="small fadein" aria-live="polite" style={{ marginTop: 6 }}>
                  {ans[i] === right ? `✓ ${WHY[i]}` : '✗ Look again at the points and the sides.'}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </Widget>
  )
}

export function RegionExplorer() {
  const [D, setD] = useState<Pt>([10, 3])
  const [A, B, C]: Pt[] = [[4, 6], [5, 2], [9, 5]]
  const k = kind([A, B, C, D])
  const color = { collinear: '#94a3b8', crossed: '#e11d48', dented: '#d97706', convex: '#008a17' }[k]
  const far = (a: Pt, b: Pt): [Pt, Pt] => [add(a, [(a[0] - b[0]) * 9, (a[1] - b[1]) * 9]), add(b, [(b[0] - a[0]) * 9, (b[1] - a[1]) * 9])]
  return (
    <Widget title="Seven regions for D">
      <p>A, B and C are fixed. Drag D into each of the seven regions.</p>
      <DragBoard title="Board with the point D" pts={{ D }} onMove={(_, p) => setD(p)} cols={14} rows={9} snap={0.5} grid={false}>
        {(S) => (
          <g>
            <clipPath id="board12">
              <rect x={0} y={0} width={480} height={309} />
            </clipPath>
            <g clipPath="url(#board12)">
              {([[A, B], [B, C], [C, A]] as [Pt, Pt][]).map(([a, b], i) => {
                const [p, q] = far(a, b)
                return <Line key={i} S={S} a={p} b={q} c="#cbd5e1" w={1.5} />
              })}
            </g>
            {k !== 'crossed' && <polygon points={poly(S, [A, B, C, D])} fill={color} opacity={0.18} />}
            {([[A, B], [B, C], [C, D], [D, A]] as [Pt, Pt][]).map(([a, b], i) => (
              <Line key={i} S={S} a={a} b={b} c={color} w={3.5} />
            ))}
            <Dot S={S} p={A} name="A" c="#334155" />
            <Dot S={S} p={B} name="B" c="#334155" />
            <Dot S={S} p={C} name="C" c="#334155" />
          </g>
        )}
      </DragBoard>
      <p aria-live="polite" style={{ fontWeight: 600, color }}>
        {KIND_TEXT[k]}
      </p>
    </Widget>
  )
}

/* ---------------- 12.2 ---------------- */

const START: Pts = { A: [3, 6], B: [10, 6], C: [8, 2], D: [1, 2] }
const PRESETS: [string, Pts][] = [
  ['Parallelogram', START],
  ['Kite', { A: [6, 8], B: [9, 6], C: [6, 1], D: [3, 6] }],
  ['Isosceles trapezium', { A: [4, 7], B: [8, 7], C: [11, 2], D: [1, 2] }],
  ['Rhombus', { A: [2, 4], B: [6, 7], C: [10, 4], D: [6, 1] }],
  ['Dart', { A: [1, 2], B: [6, 8], C: [11, 2], D: [6, 4] }],
]

export function QuadInspector() {
  const [pts, setPts] = useState<Pts>(START)
  const q = [pts.A, pts.B, pts.C, pts.D]
  const k = kind(q)
  const ok = k === 'convex' || k === 'dented'
  const f = ok ? facts(q) : null
  const rows: [string, boolean][] = f
    ? [
        ['Both pairs of opposite sides are parallel', f.parallel],
        ['Opposite sides are equal', f.oppSides],
        ['Opposite angles are equal', f.oppAngles],
        ['The diagonals bisect each other', f.bisect],
        ['One pair of opposite sides is equal and parallel', f.onePair],
        ['The diagonals are equal', f.equalDiagonals],
        ['The diagonals are perpendicular', f.perpDiagonals],
      ]
    : []
  const an = ok ? angles(q) : []
  return (
    <Widget title="Quadrilateral inspector">
      <p>Drag the corners. Try to make one of the first five properties true without the others.</p>
      <div className="row" style={{ marginBottom: 10 }}>
        {PRESETS.map(([n, p]) => (
          <button key={n} className="btn small" onClick={() => setPts(p)}>
            {n}
          </button>
        ))}
      </div>
      <div className="grid2">
        <DragBoard title="Board with the quadrilateral ABCD" pts={pts} onMove={(n, p) => setPts({ ...pts, [n]: p })} cols={12} rows={9}>
          {(S) => (
            <g>
              {ok && <polygon points={poly(S, q)} fill="#257de0" opacity={0.14} />}
              <Line S={S} a={pts.A} b={pts.C} c="#94a3b8" w={1.5} dash />
              <Line S={S} a={pts.B} b={pts.D} c="#94a3b8" w={1.5} dash />
              {q.map((p, i) => (
                <Line key={i} S={S} a={p} b={q[(i + 1) % 4]} c="#257de0" w={3.5} />
              ))}
            </g>
          )}
        </DragBoard>
        <div aria-live="polite">
          {f ? (
            <>
              <p style={{ marginTop: 0 }}>
                This is a <b>{f.name}</b>.
              </p>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {rows.map(([t, v], i) => (
                  <li key={t} style={{ color: v ? 'var(--good)' : 'var(--ink-soft)', fontWeight: v ? 600 : 400, marginTop: i === 5 ? 10 : 0 }}>
                    {v ? '✓' : '✗'} {t}
                  </li>
                ))}
              </ul>
              <p className="small muted">
                Angles: {['A', 'B', 'C', 'D'].map((n, i) => `∠${n} = ${fmt(an[i], 1)}°`).join(', ')}
              </p>
            </>
          ) : (
            <p>{KIND_TEXT[k]}</p>
          )}
        </div>
      </div>
    </Widget>
  )
}

interface Proof {
  tab: string
  title: string
  steps: { name: string; text: string }[]
  fig: (k: number) => ReactNode
}

const TESTS: Proof[] = [
  {
    tab: 'Equal opposite sides',
    title: 'Theorem 2: equal opposite sides make a parallelogram',
    fig: () => <DiagonalFigure sides />,
    steps: [
      { name: 'Given', text: 'AB = DC and AD = BC. We do not know yet that any sides are parallel.' },
      { name: 'Congruent triangles', text: 'Draw AC. Then ∆ACD ≅ ∆CAB by **SSS**: CD = AB, DA = BC, and AC is common.' },
      { name: 'Equal angles', text: 'Matching angles are equal: ∠DCA = ∠BAC and ∠DAC = ∠BCA. These are alternate angles for the transversal AC.' },
      { name: 'Conclude', text: 'So AB ∥ DC and AD ∥ BC. ABCD is a **parallelogram**.' },
    ],
  },
  {
    tab: 'Equal opposite angles',
    title: 'Theorem 3: equal opposite angles make a parallelogram',
    fig: () => <G title="Quadrilateral ABCD with equal opposite angles" pts={{ A: [1, 3], B: [6, 3], C: [5, 0], D: [0, 0] }} lines="AB BC CD DA" arcs="DAB1 BCD1 ABC2 CDA2" />,
    steps: [
      { name: 'Given', text: '∠A = ∠C and ∠B = ∠D.' },
      { name: 'Add', text: 'The four angles add up to 360°. So 2 × (∠A + ∠B) = 360°, and ∠A + ∠B = 180°.' },
      { name: 'Parallel sides', text: '∠A and ∠B are interior angles on the same side of AB. They add up to 180°, so AD ∥ BC.' },
      { name: 'Conclude', text: 'In the same way ∠B + ∠C = 180° gives AB ∥ DC. ABCD is a **parallelogram**.' },
    ],
  },
  {
    tab: 'Diagonals bisect',
    title: 'Theorem 4: diagonals that bisect each other make a parallelogram',
    fig: () => <DiagonalsFigure />,
    steps: [
      { name: 'Given', text: 'The diagonals meet at E, with EA = EC and EB = ED.' },
      { name: 'Congruent triangles', text: '∠AED = ∠CEB (vertically opposite). So ∆AED ≅ ∆CEB by **SAS**.' },
      { name: 'Parallel sides', text: 'So ∠DAE = ∠BCE. These are alternate angles, so AD ∥ BC.' },
      { name: 'Conclude', text: 'In the same way ∆EAB ≅ ∆ECD gives AB ∥ DC. ABCD is a **parallelogram**.' },
    ],
  },
  {
    tab: 'One equal and parallel pair',
    title: 'Theorem 5: one pair of equal and parallel sides is enough',
    fig: () => <DiagonalsFigure base />,
    steps: [
      { name: 'Given', text: 'AB ∥ DC and AB = DC. Let the diagonals meet at E.' },
      { name: 'Congruent triangles', text: '∠EAB = ∠ECD and ∠EBA = ∠EDC (alternate angles), and AB = CD. So ∆EAB ≅ ∆ECD by **ASA**.' },
      { name: 'Diagonals', text: 'So EA = EC and EB = ED: the diagonals bisect each other.' },
      { name: 'Conclude', text: 'By Theorem 4, ABCD is a **parallelogram**.' },
    ],
  },
]

export function TestProofs() {
  const [i, setI] = useState(0)
  const p = TESTS[i]
  return (
    <div>
      <div className="row">
        {TESTS.map((t, k) => (
          <button key={t.tab} className={`btn small ${k === i ? 'on' : ''}`} onClick={() => setI(k)}>
            {t.tab}
          </button>
        ))}
      </div>
      <ProofStepper key={p.tab} title={p.title} steps={p.steps} fig={p.fig} />
    </div>
  )
}

/* ---------------- 12.3 ---------------- */

const TRI0: Pts = { A: [4, 8], B: [1, 1], C: [11, 2] }

function useTriangle() {
  const [pts, setPts] = useState<Pts>(TRI0)
  const flat = Math.abs(turn(pts.A, pts.B, pts.C)) < 1e-9
  return { pts, flat, move: (n: string, p: Pt) => setPts({ ...pts, [n]: p }) }
}

export function MidpointLab() {
  const { pts, flat, move } = useTriangle()
  const [all, setAll] = useState(false)
  const { A, B, C } = pts
  const [P, Q, R] = [mid(A, B), mid(A, C), mid(B, C)]
  return (
    <Widget title="Join the midpoints">
      <div className="row">
        <button className={`btn small ${all ? '' : 'on'}`} onClick={() => setAll(false)}>Only PQ</button>
        <button className={`btn small ${all ? 'on' : ''}`} onClick={() => setAll(true)}>All three midpoints</button>
      </div>
      <div className="grid2" style={{ marginTop: 10 }}>
        <DragBoard title="Board with triangle ABC" pts={pts} onMove={move} cols={12} rows={9}>
          {(S) => (
            <g>
              {all && ([[A, P, Q], [P, B, R], [Q, R, C], [P, Q, R]] as Pt[][]).map((t, i) => <polygon key={i} points={poly(S, t)} fill={['#257de0', '#00b894', '#f2a600', '#ee7fac'][i]} opacity={0.35} />)}
              <Line S={S} a={A} b={B} />
              <Line S={S} a={B} b={C} c="#e11d48" w={4} />
              <Line S={S} a={C} b={A} />
              <Line S={S} a={P} b={Q} c="#257de0" w={4} />
              {all && <Line S={S} a={Q} b={R} />}
              {all && <Line S={S} a={P} b={R} />}
              <Dot S={S} p={P} name="P" />
              <Dot S={S} p={Q} name="Q" />
              {all && <Dot S={S} p={R} name="R" />}
            </g>
          )}
        </DragBoard>
        <div>
          <table className="data">
            <tbody>
              <tr>
                <th>BC</th>
                <td>{fmt(dist(B, C))}</td>
              </tr>
              <tr>
                <th>PQ</th>
                <td>{fmt(dist(P, Q))}</td>
              </tr>
              <tr>
                <th>BC ÷ PQ</th>
                <td className="hl">{dist(P, Q) === 0 ? '—' : fmt(dist(B, C) / dist(P, Q))}</td>
              </tr>
            </tbody>
          </table>
          <p>{flat ? 'A, B and C are on one line. Move a corner to get a triangle.' : all ? 'The four small triangles have the same shape and size.' : 'Whatever triangle you make, PQ has the same direction as BC and half its length.'}</p>
        </div>
      </div>
    </Widget>
  )
}

export const MidpointProof = () => (
  <ProofStepper
    title="Proof of the Midpoint Theorem"
    fig={(k) => <MidpointFigure stage={k} />}
    steps={[
      { name: 'Given', text: 'P and Q are the midpoints of AB and AC. We want to show that PQ ∥ BC and that PQ is half of BC.' },
      { name: 'A new line', text: 'Draw the line through C parallel to BA. It meets the line PQ at R.' },
      { name: 'Congruent triangles', text: 'AQ = CQ, the angles at Q are vertically opposite, and ∠APQ = ∠CRQ (alternate). So ∆APQ ≅ ∆CRQ by **AAS**.' },
      { name: 'Parallelogram', text: 'So PQ = QR and CR = AP = PB. CR and PB are equal and parallel, so BCRP is a parallelogram by Theorem 5. Then PR ∥ BC and PR = BC. PQ is half of PR, so **PQ is half of BC**.' },
    ]}
  />
)

export function MedianLab() {
  const { pts, flat, move } = useTriangle()
  const { A, B, C } = pts
  const [P, Q, R] = [mid(A, B), mid(A, C), mid(B, C)]
  const M: Pt = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3]
  return (
    <Widget title="The three medians">
      <div className="grid2">
        <DragBoard title="Board with triangle ABC and its medians" pts={pts} onMove={move} cols={12} rows={9}>
          {(S) => (
            <g>
              <polygon points={poly(S, [A, B, C])} fill="#257de0" opacity={0.1} />
              <Line S={S} a={A} b={B} />
              <Line S={S} a={B} b={C} />
              <Line S={S} a={C} b={A} />
              <Line S={S} a={A} b={R} c="#008a17" w={3.5} />
              <Line S={S} a={B} b={Q} c="#e11d48" w={3.5} />
              <Line S={S} a={C} b={P} c="#257de0" w={3.5} />
              <Dot S={S} p={P} name="P" />
              <Dot S={S} p={Q} name="Q" c="#e11d48" />
              <Dot S={S} p={R} name="R" c="#008a17" />
              <Dot S={S} p={M} name="M" c="#1e2235" />
            </g>
          )}
        </DragBoard>
        <div>
          <table className="data">
            <thead>
              <tr>
                <th>Median</th>
                <th>Corner to M</th>
                <th>M to side</th>
                <th>Ratio</th>
              </tr>
            </thead>
            <tbody>
              {([['AR', A, R], ['BQ', B, Q], ['CP', C, P]] as [string, Pt, Pt][]).map(([n, a, b]) => (
                <tr key={n}>
                  <th>{n}</th>
                  <td>{fmt(dist(a, M))}</td>
                  <td>{fmt(dist(M, b))}</td>
                  <td className="hl">{dist(M, b) < 1e-9 ? '—' : `${fmt(dist(a, M) / dist(M, b))} : 1`}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p>{flat ? 'A, B and C are on one line. Move a corner to get a triangle.' : 'All three medians pass through M, the centroid. Cut a triangle from card, and it will balance on a pencil at this point.'}</p>
        </div>
      </div>
    </Widget>
  )
}

export const CentroidProof = () => (
  <ProofStepper
    title="Why is the ratio 2 : 1?"
    fig={(k) => <CentroidFigure stage={k} />}
    steps={[
      { name: 'Two medians', text: 'Take only the medians CP and BQ. Let them meet at M.' },
      { name: 'More midpoints', text: 'Let X and Y be the midpoints of BM and CM. By the Midpoint Theorem in ∆ABC and in ∆MBC, both PQ and XY are parallel to BC and half as long.' },
      { name: 'Congruent triangles', text: 'So ∆MPQ ≅ ∆MYX by **ASA**. Therefore MP = MY = YC and MQ = MX = XB. The median CP is cut into three equal parts, and CM : MP = 2 : 1.' },
      { name: 'The third median', text: 'AR and BQ also cut each other in the ratio 2 : 1. Only one point divides BQ in this way, so AR passes through **M** too.' },
    ]}
  />
)

export function VarignonLab() {
  const [pts, setPts] = useState<Pts>({ A: [2, 7], B: [10, 8], C: [11, 2], D: [1, 1] })
  const [diag, setDiag] = useState(true)
  const { A, B, C, D } = pts
  const [P, Q, R, T] = [mid(A, B), mid(B, C), mid(C, D), mid(D, A)]
  const k = kind([A, B, C, D])
  const u = sub(C, A)
  const v = sub(D, B)
  const flat = Math.abs(u[0] * v[1] - u[1] * v[0]) < 1e-9
  const name = flat ? 'a single segment, because AC ∥ BD' : `a ${facts([P, Q, R, T]).name}`
  return (
    <Widget title="Midpoints of a quadrilateral">
      <div className="row" style={{ marginBottom: 10 }}>
        {([['Convex', { A: [2, 7], B: [10, 8], C: [11, 2], D: [1, 1] }], ['Non-convex', { A: [1, 2], B: [6, 8], C: [11, 2], D: [6, 4] }], ['Self-intersecting', { A: [2, 7], B: [10, 2], C: [10, 8], D: [1, 2] }], ['Equal diagonals', { A: [2, 4], B: [7, 8], C: [10, 4], D: [7, 0] }]] as [string, Pts][]).map(([n, p]) => (
          <button key={n} className="btn small" onClick={() => setPts(p)}>
            {n}
          </button>
        ))}
        <label className="row small" style={{ cursor: 'pointer' }}>
          <input type="checkbox" checked={diag} onChange={(e) => setDiag(e.target.checked)} /> Show the diagonals
        </label>
      </div>
      <DragBoard title="Board with quadrilateral ABCD and its midpoints" pts={pts} onMove={(n, p) => setPts({ ...pts, [n]: p })} cols={12} rows={9}>
        {(S) => (
          <g>
            <polygon points={poly(S, [P, Q, R, T])} fill="#f2a600" opacity={0.35} />
            {diag && <Line S={S} a={A} b={C} c="#257de0" w={2} dash />}
            {diag && <Line S={S} a={B} b={D} c="#e11d48" w={2} dash />}
            {[A, B, C, D].map((p, i, q) => (
              <Line key={i} S={S} a={p} b={q[(i + 1) % 4]} />
            ))}
            <Line S={S} a={P} b={Q} c="#257de0" w={4} />
            <Line S={S} a={T} b={R} c="#257de0" w={4} />
            <Line S={S} a={Q} b={R} c="#e11d48" w={4} />
            <Line S={S} a={P} b={T} c="#e11d48" w={4} />
            <Dot S={S} p={P} name="P" />
            <Dot S={S} p={Q} name="Q" />
            <Dot S={S} p={R} name="R" />
            <Dot S={S} p={T} name="S" />
          </g>
        )}
      </DragBoard>
      <p aria-live="polite">
        {KIND_TEXT[k]} <b>PQRS is {name}.</b>
      </p>
    </Widget>
  )
}

/* ---------------- 12.4 ---------------- */

const TILES: [string, Pts][] = [
  ['SOME', { S: [9, 6.5], O: [12, 7], M: [12.5, 4.5], E: [8.5, 4] }],
  ['Dart', { S: [9, 4], O: [11, 8], M: [13, 4], E: [11, 5.5] }],
  ['Trapezium', { S: [9.5, 6.5], O: [11.5, 6.5], M: [13, 4.5], E: [8.5, 4.5] }],
]

export function TilingLab() {
  const [pts, setPts] = useState<Pts>(TILES[0][1])
  const [n, setN] = useState(1)
  const [grid, setGrid] = useState(false)
  const q = [pts.S, pts.O, pts.M, pts.E]
  const k = kind(q)
  const ok = k === 'convex' || k === 'dented'
  const MAX = 300
  const copies = ok ? tiling(q).slice(0, n >= 60 ? MAX : n) : []
  return (
    <Widget title="Tile the plane with any quadrilateral">
      <div className="row" style={{ marginBottom: 10 }}>
        {TILES.map(([name, p]) => (
          <button key={name} className="btn small" onClick={() => setPts(p)}>
            {name}
          </button>
        ))}
        <label className="row small" style={{ cursor: 'pointer' }}>
          <input type="checkbox" checked={grid} onChange={(e) => setGrid(e.target.checked)} /> Show the Varignon parallelograms
        </label>
      </div>
      <DragBoard title="Board with the quadrilateral SOME and its copies" pts={pts} onMove={(name, p) => setPts({ ...pts, [name]: p })} cols={22} rows={13} snap={0.5} grid={false} maxWidth={720}>
        {(S) => (
          <g>
            <clipPath id="tiles12">
              <rect x={0} y={0} width={480} height={284} />
            </clipPath>
            <g clipPath="url(#tiles12)">
              {copies.map((c, i) => (
                <polygon key={i} points={poly(S, c.ps)} fill={c.turned ? '#c2703d' : '#4c9f58'} stroke="#fff" strokeWidth={1.5} strokeLinejoin="round" />
              ))}
              {grid &&
                copies.map((c, i) => (
                  <polygon key={i} points={poly(S, c.ps.map((p, j) => mid(p, c.ps[(j + 1) % 4])))} fill="none" stroke="#1e2235" strokeWidth={1.4} />
                ))}
            </g>
            {ok && <polygon points={poly(S, q)} fill="none" stroke="#1e2235" strokeWidth={3} strokeLinejoin="round" />}
            {!ok && q.map((p, i) => <Line key={i} S={S} a={p} b={q[(i + 1) % 4]} c="#e11d48" />)}
          </g>
        )}
      </DragBoard>
      <Slider label="Number of copies" min={1} max={60} value={n} onChange={setN} display={n >= 60 ? 'all' : n} />
      <p aria-live="polite">
        {ok ? (
          <>
            Brown copies are green copies turned by 180° about the midpoint of a side. <span style={good}>No gaps and no overlaps.</span> Drag the corners S, O, M, E and see that it always works.
          </>
        ) : (
          KIND_TEXT[k] + ' Move a corner back.'
        )}
      </p>
    </Widget>
  )
}

export function RegularTiles() {
  const [n, setN] = useState(5)
  const a = ((n - 2) * 180) / n
  const fit = Math.floor(360 / a + 1e-9)
  const gap = 360 - fit * a
  const R = 62
  const side = 2 * R * Math.sin(Math.PI / n)
  const shape = (k: number): string => {
    let x = 150
    let y = 130
    let dir = (-k * a * Math.PI) / 180
    const out = []
    for (let i = 0; i < n; i++) {
      out.push(`${x.toFixed(2)},${y.toFixed(2)}`)
      x += side * Math.cos(dir)
      y += side * Math.sin(dir)
      dir -= ((180 - a) * Math.PI) / 180
    }
    return out.join(' ')
  }
  return (
    <Widget title="Do regular polygons fit around a point?">
      <div className="grid2">
        <svg viewBox="0 0 300 260" className="svgbox" role="img" aria-label={`${fit} regular ${n}-gons around a point`} style={{ maxWidth: 340 }}>
          {Array.from({ length: fit }, (_, k) => (
            <polygon key={k} points={shape(k)} fill={['#257de0', '#00b894', '#f2a600', '#ee7fac', '#6a4ce2', '#f47230'][k]} opacity={0.55} stroke="#fff" strokeWidth={2} />
          ))}
          <circle cx={150} cy={130} r={5} fill="#1e2235" />
        </svg>
        <div>
          <Slider label="Number of sides" min={3} max={10} value={n} onChange={setN} />
          <p>
            Each angle is ({n} − 2) × 180° ÷ {n} = <b>{fmt(a)}°</b>.
          </p>
          <p style={{ fontWeight: 600, color: gap < 1e-6 ? 'var(--good)' : 'var(--bad)' }}>{gap < 1e-6 ? `${fit} copies fill 360° exactly. This shape tiles the plane.` : `${fit} copies leave a gap of ${fmt(gap)}°, and one more would overlap.`}</p>
        </div>
      </div>
    </Widget>
  )
}

/** Diagonals of a polygon, for the lesson summary of Questions 20 and 21. */
export function PolygonLab() {
  const [n, setN] = useState(5)
  const [fan, setFan] = useState(false)
  const p = Array.from({ length: n }, (_, i): Pt => [150 + 110 * Math.sin((2 * Math.PI * i) / n), 130 - 110 * Math.cos((2 * Math.PI * i) / n)])
  const lines: [number, number][] = []
  for (let i = 0; i < n; i++) for (let j = i + 2; j < n; j++) if (!(i === 0 && j === n - 1) && (!fan || i === 0)) lines.push([i, j])
  return (
    <Widget title="Diagonals and triangles in a polygon">
      <div className="grid2">
        <svg viewBox="0 0 300 260" className="svgbox" role="img" aria-label={`${n}-gon with ${lines.length} diagonals`} style={{ maxWidth: 340 }}>
          <polygon points={p.map((x) => x.join(',')).join(' ')} fill="#257de0" fillOpacity={0.15} stroke="#257de0" strokeWidth={3} />
          {lines.map(([i, j]) => (
            <line key={`${i}-${j}`} x1={p[i][0]} y1={p[i][1]} x2={p[j][0]} y2={p[j][1]} stroke="#e11d48" strokeWidth={1.6} />
          ))}
        </svg>
        <div>
          <Slider label="Number of sides" min={3} max={10} value={n} onChange={setN} />
          <div className="row">
            <button className={`btn small ${fan ? '' : 'on'}`} onClick={() => setFan(false)}>All diagonals</button>
            <button className={`btn small ${fan ? 'on' : ''}`} onClick={() => setFan(true)}>From one corner</button>
          </div>
          <p>
            {fan ? (
              <>
                {n - 3} diagonals make {n - 2} triangles. Angle sum: {n - 2} × 180° = <b>{(n - 2) * 180}°</b>
              </>
            ) : (
              <>
                {n} × {n - 3} ÷ 2 = <b>{lines.length}</b> diagonals
              </>
            )}
          </p>
        </div>
      </div>
    </Widget>
  )
}
