import { G } from '../../components/G'
import { add, mid, sub, type Pt } from '../../lib/geo'
import { MIDS, PG, PGE, QUAD, QUAD_SIDES, TRI, TRI_SIDES } from './points'

/** Theorems 1 and 2: the diagonal AC makes two congruent triangles. */
export const DiagonalFigure = ({ sides }: { sides?: boolean }) => <G title="Quadrilateral ABCD with diagonal AC" pts={PG} lines={sides ? 'AB1 DC1 BC2 AD2 AC-' : 'AB DC BC AD AC-'} arcs={sides ? '' : 'BAC1 DCA1 DAC2 BCA2'} areas="ABC1 ACD4" />

/** Theorems 1(c), 4 and 5: both diagonals. */
export const DiagonalsFigure = ({ base }: { base?: boolean }) => <G title="Quadrilateral ABCD with diagonals meeting at E" pts={PGE} lines={base ? 'AB3 DC3 BC AD AC- BD-' : 'AB BC CD DA AE1 EC1 BE2 ED2'} arcs={base ? 'EAB1 ECD1 EBA2 EDC2' : ''} areas={base ? 'EAB1 ECD1' : 'AED1 CEB1'} />

/** The Midpoint Theorem and its converse; stage 0 to 3. */
export const MidpointFigure = ({ stage = 3 }: { stage?: number }) => {
  const pts: Record<string, Pt> = { ...TRI, P: MIDS.P, Q: MIDS.Q, ...(stage >= 1 ? { R: [7, 2] as Pt } : {}) }
  return <G title="Triangle ABC with midpoints P and Q, and R on the line PQ with CR parallel to BA" pts={pts} w={380} lines={`AB BC AC PQ1 ${stage >= 1 ? 'QR1- CR3' : ''} ${stage >= 3 ? 'PB3' : ''}`} areas={stage === 2 ? 'APQ1 CRQ1' : stage >= 3 ? 'BCRP3' : ''} arcs={stage === 2 ? 'AQP2 CQR2 APQ4 CRQ4' : ''} />
}

/** The Centroid Theorem; stage 0 to 3. */
export const CentroidFigure = ({ stage = 3 }: { stage?: number }) => {
  const M: Pt = [8 / 3, 4 / 3]
  const all: Record<string, Pt> = { A: TRI.A, B: TRI.B, C: TRI.C, P: MIDS.P, Q: MIDS.Q, M }
  if (stage === 1 || stage === 2) Object.assign(all, { X: mid(TRI.B, M), Y: mid(TRI.C, M) })
  if (stage >= 3) all.R = MIDS.R
  return <G title="Triangle ABC with medians meeting at M" pts={all} w={400} h={290} lines={`${TRI_SIDES} ${stage === 1 || stage === 2 ? 'PQ3 XY3 CY1 YM1 MP1 BX2 XM2 MQ2' : 'CP1 BQ2'} ${stage >= 3 ? 'AR3' : ''}`} areas={stage === 2 ? 'MPQ4 MYX4' : ''} />
}

/** Theorem 9: the midpoints of the sides of a 4-gon. */
export const VarignonFigure = ({ diagonals = true, q = QUAD }: { diagonals?: boolean; q?: Record<string, Pt> }) => (
  <G title="Quadrilateral ABCD with the parallelogram PQRS of its midpoints" pts={{ ...q, P: mid(q.A, q.B), Q: mid(q.B, q.C), R: mid(q.C, q.D), S: mid(q.D, q.A) }} w={360} h={280} lines={`${QUAD_SIDES} PQ1 SR1 QR2 PS2 ${diagonals ? 'AC1- BD2-' : ''}`} areas="PQRS4" />
)

/** Exercise 12.2, Question 4. */
export const BisectorFigure = () => {
  const s: Record<string, Pt> = { A: [0, 0], B: [6, 0], C: [8, 3.4641], D: [2, 3.4641] }
  const t = Math.sqrt(3)
  return <G title="Parallelogram ABCD with its four angle bisectors" pts={{ ...s, P: [4.5, 4.5 / t], Q: [5, t], R: [3.5, 1.5 / t], S: [3, t] }} w={440} h={250} lines="AB BC CD DA AP1- BQ2- BP2- CR1- DS2- DR2- SP3 PQ3 QR3 RS3" areas="PQRS3" />
}

/** A triangle and its copy, turned by 180° about the midpoint of a side. */
export const TwoTriangles = () => <G title="Two copies of a triangle making a parallelogram" pts={{ A: [2, 3], B: [0, 0], C: [5, 0], D: [7, 3] }} lines="AB BC CA1 CD DA" areas="ABC1 ACD4" />

export const CrossedFigure = () => <G title="Self-intersecting quadrilateral with AB and CD crossing at E" pts={{ A: [0, 3], B: [5, 0.4], C: [5, 3], D: [0, 0], E: [2.69, 1.6] }} lines="AB1 BC CD1 DA" areas="ADE2 BCE4" />

export const TrapeziumFigure = ({ m = true }: { m?: boolean }) => <G title="Trapezium ABCD with midpoints E and F" pts={{ A: [1, 3], B: [4, 3], C: [6, 0], D: [0, 0], E: [0.5, 1.5], F: [5, 1.5], ...(m ? { M: [2, 1.5] as Pt } : {}) }} lines={`AB BC CD DA ${m ? 'EM1 MF3 BD-' : 'EF1'}`} areas={m ? '' : 'ABFE1 EFCD4'} />

/** Exercise 11: points cutting AB and AC into equal parts. */
export function PartsFigure({ n, p }: { n: number; p: number }) {
  const A: Pt = [1.6, 3.4]
  const B: Pt = [0, 0]
  const C: Pt = [9, 0]
  const at = (X: Pt, k: number): Pt => [A[0] + ((X[0] - A[0]) * k) / n, A[1] + ((X[1] - A[1]) * k) / n]
  const pts: Record<string, Pt> = { A, B, C, P: at(B, p), Q: at(C, p) }
  const extra: string[] = []
  const names = 'DEFGHIJKL'
  for (let k = 1, i = 0; k < n; k++) {
    if (k === p) continue
    const [x, y] = [names[i++], names[i++]]
    pts[x] = at(B, k)
    pts[y] = at(C, k)
    extra.push(`${x}${y}-`)
  }
  return <G title={`Triangle with sides AB and AC cut into ${n} equal parts`} pts={pts} hide={[...names]} w={440} h={220} lines={`AB BC AC PQ1 ${extra.join(' ')}`} />
}

export const TrisectFigure = () => <G title="Parallelogram ABCD with segments DM and BN cutting the diagonal AC" pts={{ A: [0, 0], B: [1.5, 3], C: [7.5, 3], D: [6, 0], M: [0.75, 1.5], N: [6.75, 1.5], E: [2.5, 1], F: [5, 2] }} w={440} h={240} lines="AB BC CD DA DM1 BN1 AE2 EF3 FC4" />

/** Exercise 6: six pieces to three congruent triangles. */
export const SallowsFigure = ({ joined }: { joined?: boolean }) => {
  const M: Pt = [8 / 3, 4 / 3]
  const P: Pt = [3, 0]
  return joined ? (
    <G title="The pieces MPB and MPC joined at P" pts={{ C: TRI.C, M, P, 'M′': sub(add(P, P), M) }} lines="CM1 MM′2 M′C3 CP-" areas="MPC1 M′PC4" h={220} />
  ) : (
    <G title="Triangle cut along its three medians" pts={{ ...TRI, M, P, Q: MIDS.Q, R: MIDS.P }} lines={`${TRI_SIDES} AP1 BQ2 CR3`} areas="MPB1 MPC4 MQC3 MQA5 MRA2 MRB6" />
  )
}

/** Exercise 24: the tilted square inside a square. */
export const ShadedSquare = () => (
  <G title="Square with each corner joined to the midpoint of a side, and the inner square shaded" pts={{ A: [0, 10], B: [10, 10], C: [10, 0], D: [0, 0], E: [5, 10], F: [10, 5], G: [5, 0], H: [0, 5], W: [2, 6], X: [6, 8], Y: [8, 4], Z: [4, 2] }} lines="AB BC CD DA AG BH CE DF" areas="WXYZ2" w={300} h={300} />
)

export const SlideFigure = () => {
  const q: Record<string, Pt> = { S: [0.6, 2.4], O: [3, 2.9], M: [3.5, 0.3], E: [0, 0] }
  const pts: Record<string, Pt> = { ...q }
  for (const k of ['S', 'O', 'M']) pts[k + '′'] = add(q[k], q.O)
  return <G title="SOME and its copy, moved along the diagonal EO" pts={pts} w={440} h={340} lines="SO OM ME ES S′O′ O′M′ M′O OS′ EO1- OO′1- SS′1- MM′1-" areas="SOME1 S′O′M′O4" />
}

/** Exercise 23: a 4-gon cut along EO; triangles fill the strips between three parallel lines. */
export function StripFigure() {
  const q: Pt[] = [[1, 3.1], [3, 2], [1.6, 0.4], [0, 2]] // S, O, M, E with EO horizontal
  const [S, O, M, E] = q
  const u = O[0] - E[0]
  const X = (x: number) => 20 + (x + 3) * 38
  const Y = (y: number) => 20 + (3.1 - y) * 58
  const shift = (ps: Pt[], k: number) => ps.map(([x, y]) => `${X(x + k * u)},${Y(y)}`).join(' ')
  const gapUp: Pt[] = [S, [S[0] + u, S[1]], O]
  const gapDown: Pt[] = [M, [M[0] + u, M[1]], O]
  const ks = [-1, 0, 1]
  return (
    <svg viewBox="0 0 470 205" className="svgbox" role="img" aria-label="Strips of triangles between the parallel lines through S, EO and M" style={{ maxWidth: 560, background: '#fff', border: '1px solid var(--line)', borderRadius: 12, margin: '8px 0' }}>
      {ks.map((k) => (
        <g key={k} stroke="#fff" strokeWidth={1.5}>
          <polygon points={shift([E, S, O], k)} fill="#4c9f58" />
          <polygon points={shift([E, O, M], k)} fill="#86c28f" />
          <polygon points={shift(gapUp, k)} fill="#c2703d" />
          <polygon points={shift(gapDown, k)} fill="#dfa27e" />
        </g>
      ))}
      {[S, O, M].map((p, i) => (
        <line key={i} x1={6} x2={464} y1={Y(p[1])} y2={Y(p[1])} stroke="#1e2235" strokeWidth={1.5} strokeDasharray="6 5" />
      ))}
      <polygon points={shift(q, 0)} fill="none" stroke="#1e2235" strokeWidth={3} strokeLinejoin="round" />
      {(['S', 'O', 'M', 'E'] as const).map((n, i) => (
        <text key={n} x={X(q[i][0]) + [0, 12, 0, -12][i]} y={Y(q[i][1]) + [-6, -6, 17, -6][i]} textAnchor="middle" fontSize={15} fontWeight={700} fill="#1e2235" paintOrder="stroke" stroke="#fff" strokeWidth={4}>
          {n}
        </text>
      ))}
    </svg>
  )
}
