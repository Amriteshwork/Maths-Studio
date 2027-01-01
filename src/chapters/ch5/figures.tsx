import type { ComponentProps } from 'react'
import { G } from '../../components/G'
import { circumcircle, onCircle } from '../../lib/circle'
import { add, meet, mid, sub, type Pt } from '../../lib/geo'

export const BLUE = '#257de0'
export const RED = '#e11d48'
export const GREEN = '#008a17'
export const ORANGE = '#d97706'

interface CircProps extends Omit<ComponentProps<typeof G>, 'pts' | 'circles' | 'lines'> {
  /** Points on the circle by their angle in degrees. */
  on: Record<string, number>
  /** Other points. The radius is 1 and the centre is (0, 0). */
  more?: Record<string, Pt>
  lines?: string
  /** Coloured arc of the circle. */
  sweep?: [number, number, string][]
  centre?: boolean
}
/** One circle with centre O. */
export function Circ({ on, more = {}, lines = '', sweep = [], centre = true, w = 290, h = 260, ...rest }: CircProps) {
  const pts: Record<string, Pt> = { ...(centre ? { O: [0, 0] as Pt } : {}), ...Object.fromEntries(Object.entries(on).map(([n, d]) => [n, onCircle(d)])), ...more }
  return <G pts={pts} lines={lines} w={w} h={h} circles={[{ c: [0, 0], r: 1, arcs: sweep.map(([from, to, color]) => ({ from, to, color })) }]} {...rest} />
}
const m = (a: number, b: number) => mid(onCircle(a), onCircle(b))
const between = (a: Pt, b: Pt, t: number): Pt => [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]

export const Parts = () => <Circ title="A circle with centre, radius, chord and diameter" on={{ A: 150, B: 60, C: 200, D: 20, E: 290 }} lines="AB1 CD2 OE3" notes={[{ at: [-0.08, 0.5], t: 'chord', color: BLUE }]} />
export const EqualChords = ({ angles = true }: { angles?: boolean }) => <Circ title="Two equal chords AB and DE with the radii to their ends" on={{ A: 185, B: 105, D: 250, E: 330 }} lines="AB1 DE1 OA OB OD OE" arcs={angles ? 'AOB2 DOE2' : undefined} />
export const MidChord = ({ stage = 3 }: { stage?: number }) => <Circ title="A chord AB, its midpoint M and the centre O" on={{ A: 155, B: 65 }} more={{ M: m(155, 65) }} lines={`AB1 ${stage >= 1 ? 'OA OB' : ''} OM2`} arcs={stage === 1 || stage === 2 ? 'OAB4 OBA4' : undefined} rights={stage >= 3 ? 'OMA' : undefined} areas={stage >= 2 ? 'OMA1 OMB3' : undefined} />
export const TwoDistances = () => <Circ title="Equal chords AB and FG at equal distances from O" on={{ A: 40, B: 130, G: 165, F: 255 }} more={{ E: m(40, 130), H: m(165, 255) }} lines="AB1 GF1 OE2 OH2 OA OF" rights="OEA OHF" areas="OEA1 OHF1" />
export const Unequal = () => <Circ title="A long chord AB near the centre and a short chord DE farther away" on={{ A: 70, B: 185, D: 25, E: 325 }} more={{ F: m(70, 185), G: m(25, 325) }} lines="AB1 DE3 OF2 OG2 OA OD" rights="OFA OGD" />
export const ChordTriangle = ({ r, d, x }: { r?: string; d?: string; x?: string }) => {
  const M: Pt = [0, 0.55]
  const k = Math.sqrt(1 - 0.3025)
  return <Circ title="Half chord, distance and radius form a right-angled triangle" on={{}} more={{ A: [-k, 0.55], B: [k, 0.55], M }} lines="AB1 OM2 OA3" rights="OMA" areas="OMA1" notes={[...(d ? [{ at: [0.16, 0.28] as Pt, t: d, color: RED }] : []), ...(r ? [{ at: [-0.56, 0.16] as Pt, t: r, color: GREEN }] : []), ...(x ? [{ at: [-0.42, 0.68] as Pt, t: x, color: BLUE }] : [])]} />
}
/** Two parallel chords with half lengths a and b in a circle of radius r. */
export function Parallel({ r, a, b, same }: { r: number; a: number; b: number; same: boolean }) {
  const [p, q] = [Math.sqrt(r * r - a * a) / r, Math.sqrt(r * r - b * b) / r]
  const y = same ? p : -p
  return <Circ title={`Two parallel chords on ${same ? 'the same side' : 'different sides'} of the centre`} on={{}} more={{ A: [-a / r, y], B: [a / r, y], C: [-b / r, q], D: [b / r, q], M: [0, y], N: [0, q] }} lines="AB1 CD3 OM2 ON2 OA- OC-" rights="OMA ONC" hide={['M', 'N']} notes={[{ at: [0.11, y - 0.11], t: 'M' }, { at: [0.11, q - 0.11], t: 'N' }]} />
}
/** Theorem 9. The line DO meets the circle again at E. */
export const ArcFigure = ({ kase = 1, stage = 3 }: { kase?: 1 | 2; stage?: number }) => {
  const [a, b, d] = kase === 1 ? [110, 10, 235] : [105, 10, 160]
  return <Circ title={`Angle at the centre and at D, case ${kase}`} on={{ A: a, B: b, D: d, ...(stage >= 1 ? { E: d + 180 } : {}) }} sweep={[[b, a, ORANGE]]} lines={`OA OB DA1 DB1 ${stage >= 1 ? 'DE-' : ''}`} arcs={stage === 0 ? 'AOB2 ADB1' : stage === 1 ? 'OAD4 ODA4' : 'AOE2 ODA4'} areas={stage === 1 || stage === 2 ? 'AOD1' : stage === 3 ? 'AOD1 BOD3' : undefined} />
}
export const SameArc = () => <Circ title="D, E and F see the chord AB under the same angle" on={{ A: 205, B: 335, D: 130, E: 90, F: 40 }} sweep={[[205, 335, ORANGE]]} lines="DA1 DB1 EA3 EB3 FA4 FB4 OA- OB-" arcs="ADB2 AEB2 AFB2" />
export const Semi = ({ names = false }: { names?: boolean }) => <Circ title="A triangle on a diameter" on={{ B: 180, C: 0, A: 65 }} lines="BC AB1 AC1 OA2-" areas="ABC1" arcs={names ? 'OBA3 OAB3 OCA4 OAC4' : undefined} rights={names ? undefined : 'BAC'} notes={names ? [{ at: [-0.6, 0.12], t: 'a', color: GREEN }, { at: [0.72, 0.16], t: 'b', color: ORANGE }, { at: [0.23, 0.57], t: 'a', color: GREEN }, { at: [0.46, 0.58], t: 'b', color: ORANGE }] : undefined} />
/** Theorem 10: D outside or inside the circle through A, B, C. */
export const InOut = ({ inside, stage = 2 }: { inside: boolean; stage?: number }) => {
  const [A, B] = [onCircle(215), onCircle(325)]
  const M = mid(A, B)
  const E = onCircle(70)
  const D = between(M, E, inside ? 0.72 : 1.22)
  return <Circ centre={false} title={`D is ${inside ? 'inside' : 'outside'} the circle through A, B and C`} on={{ A: 215, B: 325, C: 130, ...(stage >= 1 ? { E: 70 } : {}) }} more={{ D, ...(stage >= 1 ? { M } : {}) }} lines={`AB CA CB DA1 DB1 ${stage >= 1 ? `M${inside ? 'E' : 'D'}- EA3 EB3` : ''}`} arcs={`ACB2 ADB2 ${stage >= 2 ? 'AEB3' : ''}`} h={300} />
}
export const CyclicFigure = ({ stage = 2 }: { stage?: number }) => <Circ title="A cyclic quadrilateral with the two angles at the centre" on={{ A: 155, B: 75, C: 320, D: 215 }} lines={`AB BC CD DA ${stage >= 1 ? 'OB- OD-' : ''}`} sweep={stage === 1 ? [[215, 435, RED]] : stage >= 2 ? [[75, 215, BLUE], [215, 435, RED]] : []} arcs={`BAD2 ${stage >= 1 ? 'BOD2+' : ''} ${stage >= 2 ? 'BCD1 BOD1' : ''}`} areas={stage === 0 ? 'ABCD1' : undefined} />
export const CyclicBackFigure = ({ inside = false }: { inside?: boolean }) => {
  const [B, D] = [onCircle(35), onCircle(200)]
  const M = mid(B, D)
  const E = onCircle(295)
  const C = between(M, E, inside ? 0.7 : 1.25)
  return <Circ centre={false} title={`C is ${inside ? 'inside' : 'outside'} the circle through A, B and D`} on={{ A: 130, B: 35, D: 200, E: 295 }} more={{ C, M }} lines={`AB AD CB1 CD1 BD- M${inside ? 'E' : 'C'}- EB3 ED3`} arcs="BAD4 BCD2 BED3" h={300} />
}
export const Kite = () => {
  const t = (2 * Math.atan(5 / 12) * 180) / Math.PI // the arc of a side of length 5 in a circle of diameter 13
  return <div className="grid2"><Circ title="Kite with the sides 5, 5, 12, 12" on={{ A: 180, B: 180 - t, C: 0, D: 180 + t }} lines="AB2 BC1 CD1 DA2 AC-" rights="ABC ADC" notes={[{ at: [-0.98, 0.52], t: '5', color: RED }, { at: [0.3, 0.52], t: '12', color: BLUE }]} /><Circ title="Rectangle with the sides 5, 12, 5, 12" on={{ A: 180 + t / 2, B: 180 - t / 2, C: t / 2, D: 360 - t / 2 }} lines="AB2 BC1 CD2 DA1 AC-" rights="ABC CDA" notes={[{ at: [-0.78, 0], t: '5', color: RED }, { at: [0, 0.52], t: '12', color: BLUE }]} /></div>
}
/** The circle through a triangle with its perpendicular bisectors. */
export function Circum({ A, B, C, bisectors = true, title }: { A: Pt; B: Pt; C: Pt; bisectors?: boolean; title: string }) {
  const k = circumcircle(A, B, C)!
  return <G title={title} w={260} h={240} pts={{ A, B, C, O: k.c, ...(bisectors ? { K: mid(A, B), L: mid(B, C), M: mid(C, A) } : {}) }} hide={['K', 'L', 'M']} circles={[k]} lines={`AB BC CA ${bisectors ? 'OK2- OL2- OM2-' : 'OA3- OB3- OC3-'}`} areas="ABC1" />
}
export const ThreeTriangles = () => (
  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 12 }}>
    <div><Circum title="Acute-angled triangle" A={[1.5, 4]} B={[0, 0]} C={[4.2, 0]} /><p className="small">All angles acute: O is <b>inside</b>.</p></div>
    <div><Circum title="Right-angled triangle" A={[0, 3]} B={[0, 0]} C={[4, 0]} /><p className="small">Right angle: O is the midpoint of the <b>hypotenuse</b>.</p></div>
    <div><Circum title="Obtuse-angled triangle" A={[1.6, 1.3]} B={[0, 0]} C={[4.4, 0]} /><p className="small">Obtuse angle: O is <b>outside</b>.</p></div>
  </div>
)
export const Crossing = () => {
  const [a, b, c, d] = [200, 50, 130, 340]
  const P = meet(onCircle(a), onCircle(b), onCircle(c), onCircle(d))!
  return <Circ title="Two equal chords AB and CD that meet at P" on={{ A: a, B: b, C: c, D: d }} more={{ M: m(a, b), N: m(c, d), P }} lines="AB1 CD3 OM2 ON2 OP-" rights="OMB OND" />
}
export const FixedChords = () => <Circ title="The midpoints of chords of equal length lie on a circle" on={{}} more={Object.fromEntries('ABCDEFGHIJKLMNPQ'.split('').map((n, i) => [n, i % 2 ? onCircle(45 * ((i - 1) / 2) + 100) : onCircle(45 * (i / 2))]))} hide={'ABCDEFGHIJKLMNPQ'.split('')} lines="AB CD EF GH IJ KL MN PQ" />
export const Hexagon = () => <Circ title="A regular hexagon in a circle" on={{ A: 0, B: 60, C: 120, D: 180, E: 240, F: 300 }} more={{ M: m(60, 120) }} lines="AB1 BC1 CD1 DE1 EF1 FA1 OB OC OM2" areas="OBC1" rights="OMC" arcs="BOC4" />
export const BisectorFigure = () => <Circ title="Equal chords AB and AC" on={{ A: 180, B: 55, C: 305 }} lines="AB1 AC1 AO2 OB OC" arcs="OAB4 OAC4" />
export const ExteriorFigure = () => {
  const [C, D] = [onCircle(330), onCircle(215)]
  return <Circ centre={false} title="The exterior angle ADE of a cyclic quadrilateral" on={{ A: 150, B: 60, C: 330, D: 215 }} more={{ E: add(D, [(D[0] - C[0]) * 0.45, (D[1] - C[1]) * 0.45]) }} lines="AB BC CD DA DE2" arcs="ADE2 ABC2 ADC1" />
}
export const ShortestFigure = () => {
  const A: Pt = [0, 0.5]
  const k = Math.sqrt(0.75)
  const dir = sub(onCircle(-5), A)
  const S = onCircle(-5)
  const t = (-2 * (A[0] * dir[0] + A[1] * dir[1])) / (dir[0] ** 2 + dir[1] ** 2) - 1
  const R: Pt = [A[0] + t * dir[0], A[1] + t * dir[1]]
  return <Circ title="Two chords through A. PQ is perpendicular to OA" on={{}} more={{ A, P: [-k, 0.5], Q: [k, 0.5], R, S, N: mid(R, S) }} lines="PQ1 RS3 OA2 ON2" rights="OAP ONR" />
}
export const MirrorFigure = () => {
  const [c, d] = [125, 50]
  return <Circ title="Two chords perpendicular to the diameter AB" on={{ A: 180, B: 0, C: c, 'C′': -c, D: d, 'D′': -d }} more={{ M: m(c, d), 'M′': m(-c, -d) }} lines="AB CC′1 DD′1 CD C′D′ MM′2" />
}
export const QuadFigure = ({ out = false }: { out?: boolean }) => {
  const q = out ? { A: 120, B: 60, C: 10, D: 170 } : { A: 110, B: 205, C: 330, D: 35 }
  const pts = Object.fromEntries(Object.entries(q).map(([n, d]) => [n, onCircle(d)])) as Record<'A' | 'B' | 'C' | 'D', Pt>
  const note = (at: Pt, to: Pt, t: string, color: string) => {
    const dir = add(sub(to, at), sub([0, 0], at))
    const l = Math.hypot(...dir)
    return { at: [at[0] + (0.3 * dir[0]) / l, at[1] + (0.3 * dir[1]) / l] as Pt, t, color }
  }
  const { A, B, C, D } = pts
  return <Circ title="A cyclic quadrilateral cut into four isosceles triangles" on={q} lines="AB BC CD DA OA1 OB1 OC1 OD1" areas={out ? 'OAB1 OBC3 ODA4' : 'OAB1 OBC3 OCD2 ODA4'} notes={out ? undefined : [note(A, B, 'p', BLUE), note(B, A, 'p', BLUE), note(B, C, 'q', GREEN), note(C, B, 'q', GREEN), note(C, D, 'u', RED), note(D, C, 'u', RED), note(D, A, 'v', ORANGE), note(A, D, 'v', ORANGE)]} w={320} h={290} />
}
export const Fig526 = () => <Circ centre={false} title="Cyclic quadrilateral with 100 degrees at D and x at B" on={{ A: 175, B: 285, C: 5, D: 85 }} lines="AB BC CD DA" arcs="ADC2 ABC1" notes={[{ at: [0.05, 0.58], t: '100°', color: RED }, { at: [0.2, -0.6], t: 'x', color: BLUE }]} />
export const Fig519 = () => <Circ title="Arcs AKB and CLD" on={{ A: 235, B: 135, C: 114, D: 270, K: 180, L: 28 }} lines="OA1 OB1 OC2 OD2" sweep={[[135, 235, BLUE], [270, 474, RED]]} arcs="AOB1 COD2+" />
