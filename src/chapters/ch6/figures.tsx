import { Pic, type Area, type Label, type Line } from '../../components/Pic'
import { arc, bump, ring, shift, spin } from '../../lib/curve'
import { meet, mid, type Pt } from '../../lib/geo'

export const BLUE = '#257de0'
export const RED = '#e11d48'
export const GREEN = '#008a17'
export const ORANGE = '#d97706'
const INK = '#334155'
const H3 = Math.sqrt(3) / 2
const full = (x: number, y: number, r: number) => arc(x, y, r, 0, 360)

/* ---------- perimeter ---------- */
const S10: Pt[] = [[0, 0], [10, 0], [10, 10], [0, 10]]
const T12: Pt[] = [[0, 0], [12, 0], [6, 12 * H3]]
const R68: Pt[] = [[0, 0], [8, 0], [8, 6]]
const around = (p: Pt[]): Pt[] => p.flatMap((a, i) => bump(a, p[(i + 1) % p.length]))
const SHAPES: { lines: Line[]; texts: Label[]; note: string }[] = [
  { lines: [[[...arc(80, 30, 30, -90, 90), ...arc(0, 30, 30, 90, 270), [80, 0]], BLUE], [[[0, 0], [0, 60]], INK, true], [[[80, 0], [80, 60]], INK, true]], texts: [[40, 9, '80 m'], [14, 32, '60 m']], note: 'rectangle with two half circles' },
  { lines: [[[...arc(0, 0, 6, 0, 180), ...arc(0, 0, 4, 180, 0), [6, 0]], BLUE], [[[-4, 0], [4, 0]], INK, true]], texts: [[0, 0.9, '8 cm'], [0, -1, '12 cm in all']], note: 'arch' },
  { lines: [[around(S10), BLUE], [ring(S10), INK, true]], texts: [[5, 2, '10 cm']], note: 'square with four half circles' },
  { lines: [[around(T12), BLUE], [ring(T12), INK, true]], texts: [[6, 2, '12 cm']], note: 'equilateral triangle with three half circles' },
  { lines: [[[...bump([0, -14], [14, -14]), ...arc(14, 0, 14, -90, 0), ...bump([28, 0], [28, 14]), ...arc(14, 14, 14, 0, 90), ...bump([14, 28], [0, 28]), ...arc(0, 14, 14, 90, 180), ...bump([-14, 14], [-14, 0]), ...arc(0, 0, 14, 180, 270)], BLUE], ...([[[0, -14], [0, 28]], [[14, -14], [14, 28]], [[-14, 0], [28, 0]], [[-14, 14], [28, 14]], [[0, -14], [14, -14]], [[0, 28], [14, 28]], [[-14, 0], [-14, 14]], [[28, 0], [28, 14]]] as Pt[][]).map((l): Line => [l, INK, true])], texts: [[7, 7, '14 cm']], note: 'cross of squares with four half circles and four quarter circles' },
  { lines: [[[...arc(14, 0, 14, 0, 180), ...bump([0, 0], [7, 0]), ...bump([14, 0], [7, 0]).reverse(), ...bump([14, 0], [21, 0]), ...bump([28, 0], [21, 0]).reverse()], BLUE], [[[0, 0], [28, 0]], INK, true]], texts: [[14, -5.5, '28 cm in all']], note: 'large half circle and four small ones' },
  { lines: [[around(R68), BLUE], [ring(R68), INK, true]], texts: [[4, 0.9, '8 cm'], [9.2, 3, '6 cm']], note: 'right-angled triangle with three half circles' },
  { lines: [[arc(6, 0, 6, 0, 180), BLUE], [[...arc(2, 0, 2, 180, 0), ...arc(6, 0, 2, 180, 0), ...arc(10, 0, 2, 180, 0)], BLUE], [[[0, 0], [12, 0]], INK, true]], texts: [[2, -1, '4 cm'], [6, -1, '4 cm'], [10, -1, '4 cm']], note: 'large half circle with three small ones inside' },
  { lines: [[arc(10, 0, 10, 0, 180), BLUE], [[...arc(5, 0, 5, 180, 0), ...bump([10, 0], [20, 0])], BLUE], [[[0, 0], [20, 0]], INK, true]], texts: [[5, -1.5, '10 cm'], [15, 1.6, '10 cm']], note: 'large half circle and an S-shaped line' },
]
export const Shape = ({ n, w = 200, h = 165 }: { n: number; w?: number; h?: number }) => <Pic title={`Shape ${n + 1}: ${SHAPES[n].note}`} lines={SHAPES[n].lines} texts={SHAPES[n].texts} w={w} h={h} pad={18} />
export const ROMAN = ['i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii', 'ix']
export const AllShapes = () => (
  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 8 }}>
    {SHAPES.map((_, n) => <div key={n}><b>({ROMAN[n]})</b><Shape n={n} /></div>)}
  </div>
)

const petal: Pt[] = [...arc(7, 0, 7, 180, 90), ...arc(0, 7, 7, 0, -90)]
const sq = (a: number, x = 0, y = 0): Pt[] => [[x, y], [x + a, y], [x + a, y + a], [x, y + a]]
export const Flower4 = ({ side = '14 cm' }: { side?: string }) => {
  const ps = [0, 90, 180, 270].map((d) => spin(petal, [7, 7], d))
  return <Pic title="Flower with four petals in a square" areas={ps.map((p): Area => [p, BLUE])} lines={[[ring(sq(14)), INK, true], ...ps.map((p): Line => [p, BLUE])]} dots={[[7, 0], [14, 7], [7, 14], [0, 7]]} texts={[[16.6, 7, side]]} w={250} />
}
const hex = (r = 1): Pt[] => [0, 1, 2, 3, 4, 5].map((i) => arc(0, 0, r, 60 * i, 60 * i)[0])
export const Flower6 = () => {
  const V = hex()
  const p0 = [...arc(V[1][0], V[1][1], 1, 240, 300), ...arc(V[5][0], V[5][1], 1, 60, 120)]
  const ps = V.map((_, i) => spin(p0, [0, 0], 60 * i))
  return <Pic title="Flower with six petals in a regular hexagon" areas={ps.map((p): Area => [p, RED])} lines={[[ring(V), INK, true], ...ps.map((p): Line => [p, RED])]} dots={V} texts={[[0.98, 0.55, '42 cm']]} w={250} />
}
export const OneArc6 = () => {
  const V = hex()
  return <Pic title="One arc of the flower: 120 degrees around a vertex" areas={[[[V[1], ...arc(V[1][0], V[1][1], 1, 180, 300)], ORANGE]]} lines={[[ring(V), INK, true], [arc(V[1][0], V[1][1], 1, 180, 300), RED], [[V[1], [0, 0]], INK, true]]} dots={[...V, [0, 0]]} texts={[[0.28, 0.58, '60°'], [0.62, 0.3, '60°']]} w={250} />
}
const A0: Pt = [0, 0]
const B0: Pt = [1, 0]
const C0: Pt = [0.5, H3]
const D0: Pt = [0.5, -H3]
const lens: Pt[] = [...arc(0, 0, 1, -60, 60), ...arc(1, 0, 1, 120, 240)]
export const TwoCircles = ({ inner = false }: { inner?: boolean }) => (
  <Pic title="Two circles, each through the centre of the other" areas={inner ? [[lens, RED]] : [[[A0, B0, C0], BLUE, 0.2], [[A0, B0, D0], BLUE, 0.2]]} lines={[[arc(0, 0, 1, 60, 300), RED, false, 3], [arc(1, 0, 1, -120, 120), RED, false, 3], [lens, RED, true], [[A0, C0, B0, D0, A0, B0], INK]]} dots={[A0, B0, C0, D0]} texts={[[-0.14, 0, 'A'], [1.14, 0, 'B'], [0.5, H3 + 0.2, 'C'], [0.5, -H3 - 0.2, 'D']]} w={290} />
)
export const TwoPathsFig = () => <Pic title="One large half circle above and three small half circles below the line PQ" lines={[[arc(6, 0, 6, 180, 0), RED, false, 3], [[...bump([0, 0], [3, 0]), ...bump([3, 0], [8, 0]), ...bump([8, 0], [12, 0])], BLUE, false, 3], [[[0, 0], [12, 0]], INK, true]]} dots={[[0, 0], [12, 0]]} texts={[[-0.8, 0, 'P'], [12.8, 0, 'Q'], [6, 5, 'a', RED], [1.5, -0.7, 'b', BLUE], [5.5, -1.3, 'c', BLUE], [10, -1, 'd', BLUE]]} />

/** Sector of the angle t; optionally with its triangle (segment). */
export const Sector = ({ t, r, seg = false, text = `${t}°` }: { t: number; r?: string; seg?: boolean; text?: string }) => {
  const a = arc(0, 0, 1, 0, t)
  const e = a[a.length - 1]
  const m = arc(0, 0, 0.42, t / 2, t / 2)[0]
  return <Pic title={`Circle with a sector of ${t} degrees`} areas={seg ? [[a, RED, 0.45], [[A0, B0, e], BLUE, 0.25]] : [[[A0, ...a], BLUE]]} lines={[[full(0, 0, 1), '#94a3b8'], [[B0, A0, e], INK], ...(seg ? [[[B0, e], INK] as Line] : []), [a, RED, false, 4]]} dots={[A0, B0, e]} texts={[[m[0], m[1], text], ...(r ? [[0.5, -0.13, r] as Label] : []), [-0.1, -0.12, 'O']]} w={240} />
}
export const Inscribed = ({ n, star = false }: { n: number; star?: boolean }) => {
  const V = Array.from({ length: n }, (_, i) => arc(0, 0, 1, 90 + (360 / n) * i, 90 + (360 / n) * i)[0])
  const tri = star ? [V[0], V[2], V[4]] : []
  return <Pic title={`Regular polygon with ${n} sides in a circle`} areas={[[V, BLUE], ...(star ? [[tri, RED, 0.35] as Area] : [])]} lines={[[full(0, 0, 1), '#94a3b8'], [ring(V), BLUE], ...(star ? [[ring(tri), RED] as Line] : []), ...V.map((v): Line => [[A0, v], INK, true])]} dots={[A0, ...V]} texts={[[0.14, -0.06, 'O']]} w={230} />
}

/* ---------- parallelogram and triangle ---------- */
export const Para = ({ thin = false }: { thin?: boolean }) => {
  const d = thin ? 5 : 1.6
  const b = 3
  const h = 2.6
  const [A, D, E, Fp]: Pt[] = [[d, h], [d + b, h], [0, h], [b, h]]
  return <Pic title="Parallelogram ABCD and rectangle EBCF on the same base" areas={[[[[0, 0], [b, 0], D, A], BLUE], [[[0, 0], E, A], GREEN, 0.35], [[[b, 0], Fp, D], GREEN, 0.35]]} lines={[[ring([[0, 0], [b, 0], D, A]), BLUE], [[[0, 0], E, Fp, [b, 0]], GREEN, true], [[Fp, A], GREEN, true]]} dots={[[0, 0], [b, 0], A, D, E, Fp]} texts={[[-0.1, -0.4, 'B'], [b + 0.1, -0.4, 'C'], [d, h + 0.4, 'A'], [d + b, h + 0.4, 'D'], [0, h + 0.4, 'E'], [b, h + 0.4, 'F'], [1.5, -0.35, 'b'], [-0.3, 1.3, 'h']]} w={310} h={190} />
}
export const TriBox = ({ obtuse = false }: { obtuse?: boolean }) => {
  const [F, Gp, E, J]: Pt[] = obtuse ? [[1.6, 0], [4.6, 0], [0, 3], [0, 0]] : [[0, 0], [4.6, 0], [1.6, 3], [1.6, 0]]
  return <Pic title={obtuse ? 'Triangle EFG with an obtuse angle at F. The foot J lies outside' : 'Triangle EFG in a rectangle'} areas={[[[E, F, Gp], BLUE], ...(obtuse ? [[[E, J, F], ORANGE, 0.25] as Area] : [])]} lines={[[ring([E, F, Gp]), BLUE], [[E, J], RED, true], ...(obtuse ? [[[J, F], INK, true] as Line] : [[ring([[0, 0], [4.6, 0], [4.6, 3], [0, 3]]), INK, true] as Line])]} dots={[E, F, Gp, J]} texts={[[E[0], 3.35, 'E'], [F[0], -0.38, 'F'], [Gp[0], -0.38, 'G'], [J[0], -0.38, 'J'], [E[0] + 0.28, 1, 'h', RED]]} w={270} h={190} />
}
export const TwoCopies = () => <Pic title="Two copies of triangle ABC form a parallelogram" areas={[[[[0, 2.4], [1, 0], [4.2, 0]], BLUE], [[[0, 2.4], [3.2, 2.4], [4.2, 0]], ORANGE]]} lines={[[ring([[0, 2.4], [1, 0], [4.2, 0]]), BLUE], [[[0, 2.4], [3.2, 2.4], [4.2, 0]], ORANGE]]} dots={[[0, 2.4], [1, 0], [4.2, 0], [3.2, 2.4]]} texts={[[-0.2, 2.7, 'A'], [1, -0.35, 'B'], [4.3, -0.35, 'C'], [3.3, 2.75, 'D']]} w={270} h={180} />
export const Median = ({ p = false }: { p?: boolean }) => {
  const [A, B, C, D]: Pt[] = [[1.4, 3], [0, 0], [4.6, 0], [2.3, 0]]
  const Pp: Pt = [1.85, 1.5]
  return <Pic title="Triangle ABC with the median AD" areas={p ? [[[A, B, Pp], BLUE], [[A, C, Pp], ORANGE]] : [[[A, B, D], BLUE], [[A, D, C], ORANGE]]} lines={[[ring([A, B, C]), INK], [[A, D], RED], ...(p ? [[[B, Pp, C], INK] as Line] : [[[A, [1.4, 0]], INK, true] as Line])]} dots={p ? [A, B, C, D, Pp] : [A, B, C, D]} texts={[[1.4, 3.35, 'A'], [-0.1, -0.38, 'B'], [4.7, -0.38, 'C'], [2.3, -0.38, 'D'], ...(p ? [[2.1, 1.75, 'P'] as Label] : [[1.15, 1, 'h'] as Label])]} w={270} h={190} />
}
/** A triangle ABD and its neighbour ACD with an equal base, cut into four pieces. Stage 0..3. */
export function medianPieces(stage: number): { at: Pt[]; color: string }[] {
  const A: Pt = [2, 3.2]
  const [B, D]: Pt[] = [[0, 0], [3, 0]]
  const K = mid(B, D)
  const N = mid(A, B)
  const Z: Pt = [A[0] - 1.5, A[1]]
  const Mm = mid(A, D)
  const X = meet(A, N, Z, Mm)!
  const C: Pt = [6, 0]
  const N2 = mid(A, C)
  const step = (pts: Pt[], first: boolean, last: boolean): Pt[] => {
    let q = pts
    if (stage === 0 && first) q = spin(q, N, 180)
    if (stage >= 2) q = shift(q, 1.5)
    if (stage >= 3 && last) q = spin(q, N2, 180)
    return q
  }
  return [
    { at: step([A, Z, X], true, true), color: RED },
    { at: step([Z, N, X], true, false), color: ORANGE },
    { at: step([A, X, Mm], false, true), color: GREEN },
    { at: step([X, N, K, D, Mm], false, false), color: BLUE },
  ]
}
export const MedianCut = ({ stage }: { stage: number }) => <Pic title={`The four pieces, step ${stage + 1}`} areas={medianPieces(stage).map((p): Area => [p.at, p.color, 0.5])} lines={[[ring([[2, 3.2], [0, 0], [6, 0]]), INK, true], [[[2, 3.2], [3, 0]], INK, true], ...medianPieces(stage).map((p): Line => [ring(p.at), INK, false, 1.6])]} dots={[[2, 3.2], [0, 0], [3, 0], [6, 0]]} texts={[[2, 3.6, 'A'], [-0.25, -0.1, 'B'], [3, -0.4, 'D'], [6.25, -0.1, 'C']]} w={380} h={230} />

/* ---------- Heron, Brahmagupta, squaring ---------- */
export const Height = ({ base = '', sides = ['', ''], foot = 1.5, h = 3, b = 4.5, d = 'D' }: { base?: string; sides?: [string, string] | string[]; foot?: number; h?: number; b?: number; d?: string }) => <Pic title="Triangle ABC with the height from A" areas={[[[[foot, h], [0, 0], [b, 0]], BLUE]]} lines={[[ring([[foot, h], [0, 0], [b, 0]]), BLUE], [[[foot, h], [foot, 0]], RED, true]]} dots={[[foot, h], [0, 0], [b, 0], [foot, 0]]} texts={[[foot, h + 0.35, 'A'], [-0.2, -0.3, 'B'], [b + 0.2, -0.3, 'C'], [foot, -0.35, d], [foot + 0.22, h * 0.35, 'h', RED], [foot / 2 - 0.35, h / 2 + 0.15, sides[0]], [(foot + b) / 2 + 0.35, h / 2 + 0.15, sides[1]], ...(base ? [[b * 0.72, -0.35, base] as Label] : [])]} w={270} h={200} />
export const TwoCirclesTriangle = () => {
  const [A, B, C]: Pt[] = [[1.2, 3.2], [0, 0], [4.4, 0]]
  const [a, b, c] = [4.4, Math.hypot(3.2, 3.2), Math.hypot(1.2, 3.2)]
  const p = a + b + c
  const I: Pt = [(a * A[0] + b * B[0] + c * C[0]) / p, (a * A[1]) / p]
  const r = (a * 3.2) / p
  const O: Pt = [2.2, (1.2 ** 2 + 3.2 ** 2 - 4.4 * 1.2) / 6.4]
  return <Pic title="Triangle with circumcircle and incircle" areas={[[[A, B, C], BLUE, 0.15], [full(I[0], I[1], r), ORANGE]]} lines={[[full(O[0], O[1], Math.hypot(O[0], O[1])), GREEN], [full(I[0], I[1], r), ORANGE], [ring([A, B, C]), BLUE], [[I, [I[0], 0]], ORANGE], [[I, A], INK, true], [[I, B], INK, true], [[I, C], INK, true]]} dots={[A, B, C, I]} texts={[[1.1, 3.6, 'A'], [-0.3, -0.15, 'B'], [4.7, -0.15, 'C'], [I[0] + 0.2, r / 2, 'r', ORANGE], [3.1, 1.75, 'b'], [0.35, 1.8, 'c'], [3.3, -0.3, 'a']]} w={270} h={230} />
}
export const CyclicAbcd = () => {
  const [A, B, C, D] = [150, 215, 325, 85].map((d) => arc(0, 0, 1, d, d)[0])
  return <Pic title="Cyclic 4-gon ABCD with the sides a, b, c, d and the diagonal AC" areas={[[[A, B, C], BLUE], [[A, C, D], ORANGE]]} lines={[[full(0, 0, 1), '#94a3b8'], [ring([A, B, C, D]), INK], [[A, C], RED, true]]} dots={[A, B, C, D]} texts={[[A[0] - 0.14, A[1] + 0.05, 'A'], [B[0] - 0.14, B[1] - 0.05, 'B'], [C[0] + 0.14, C[1] - 0.05, 'C'], [D[0], D[1] + 0.16, 'D'], [-0.72, -0.05, 'a'], [0, -0.45, 'b'], [0.56, 0.28, 'c'], [-0.34, 0.6, 'd'], [0.06, 0.1, 'x', RED]]} w={250} h={230} />
}
export const Rhombi = () => (
  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 8 }}>
    {([[90, '9'], [62.9, '8.01'], [37, '5.41']] as [number, string][]).map(([t, a]) => { const e = arc(0, 0, 3, t, t)[0]; const q: Pt[] = [[0, 0], [3, 0], [3 + e[0], e[1]], e]; return <div key={a}><Pic title={`Rhombus with side 3 and area ${a}`} areas={[[q, BLUE]]} lines={[[ring(q), BLUE]]} texts={[[1.5 + e[0] / 2, e[1] / 2, a]]} w={190} h={130} /></div> })}
  </div>
)
/** Baudhāyana's construction for a = 6, b = 3. */
export const Squaring = ({ stage = 5 }: { stage?: number }) => {
  const [a, b] = [6, 3]
  const f = (a + b) / 2
  const k = Math.sqrt(a * b)
  return <Pic title="Construction of a square with the same area as the rectangle ABCD" areas={[[[[0, 0], [a, 0], [a, b], [0, b]], RED, 0.2], ...(stage >= 4 ? [[[[0, f - k], [k, f - k], [k, f], [0, f]], GREEN, 0.3] as Area] : [])]} lines={[[ring([[0, 0], [a, 0], [a, b], [0, b]]), RED], ...(stage >= 2 ? [[[[0, b], [0, f], [f, f], [f, 0]], INK] as Line] : [[[[0, 0], [0, f]], '#ffffff'] as Line]), ...(stage >= 3 ? [[arc(0, f, f, 270, 360), BLUE, true] as Line, [[[0, f], [k, b]], BLUE] as Line] : []), ...(stage >= 4 ? [[ring([[0, f - k], [k, f - k], [k, f], [0, f]]), GREEN, false, 3] as Line] : [])]} dots={[[0, 0], [a, 0], [a, b], [0, b], ...(stage >= 1 ? [[b, 0], [f, 0]] as Pt[] : []), ...(stage >= 2 ? [[0, f], [f, f]] as Pt[] : []), ...(stage >= 3 ? [[k, b]] as Pt[] : []), ...(stage >= 4 ? [[k, f], [0, f - k], [k, f - k]] as Pt[] : [])]} texts={[[-0.3, 0, 'A'], [-0.3, b, 'B'], [a + 0.3, b, 'C'], [a + 0.3, 0, 'D'], ...(stage >= 1 ? [[b, -0.4, 'E'], [f, -0.4, 'F']] as Label[] : []), ...(stage >= 2 ? [[-0.3, f, 'H'], [f + 0.15, f + 0.35, 'G']] as Label[] : []), ...(stage >= 3 ? [[k + 0.25, b - 0.35, 'K']] as Label[] : []), ...(stage >= 4 ? [[k - 0.15, f + 0.35, 'P'], [-0.3, f - k, 'S'], [k - 0.3, f - k + 0.33, 'Q']] as Label[] : [])]} w={330} h={270} />
}

/* ---------- Exercise Set 6.2 ---------- */
export const Fig631 = () => <Pic title="Rectangle ABCD with triangle ADE, E on BC" areas={[[[[0, 8], [0, 0], [10, 4]], BLUE]]} lines={[[ring([[0, 0], [10, 0], [10, 8], [0, 8]]), INK], [[[0, 8], [10, 4], [0, 0]], BLUE]]} dots={[[0, 0], [10, 0], [10, 8], [0, 8], [10, 4]]} texts={[[-0.6, 8, 'A'], [10.6, 8.2, 'B'], [10.6, 0, 'C'], [-0.6, 0, 'D'], [9.2, 4.9, 'E'], [5, -0.8, '10 cm'], [11.2, 2.3, '8 cm']]} w={270} />
export const Trap = ({ labels = ['20', '40', '26', '24'] }: { labels?: string[] }) => <Pic title="Isosceles trapezium with its height" areas={[[[[0, 0], [40, 0], [30, 24], [10, 24]], BLUE]]} lines={[[ring([[0, 0], [40, 0], [30, 24], [10, 24]]), BLUE], [[[10, 24], [10, 0]], RED, true]]} texts={[[20, 27, labels[0]], [24, -3, labels[1]], [38, 13, labels[2]], [13, 10, labels[3], RED], [4.5, -3, '10']]} w={260} h={190} />
const PP: Pt[] = [[0, 0], [4, 0], [5.2, 2.6], [1.2, 2.6]]
export const SameBase = () => <Pic title="Parallelogram ABCD with P and Q on AB" areas={[[[PP[0], PP[1], [2, 2.6]], BLUE], [[PP[0], PP[1], [4.1, 2.6]], ORANGE]]} lines={[[ring(PP), INK], [[PP[0], [2, 2.6], PP[1]], BLUE], [[PP[0], [4.1, 2.6], PP[1]], ORANGE]]} dots={[...PP, [2, 2.6], [4.1, 2.6]]} texts={[[-0.2, -0.3, 'D'], [4.2, -0.3, 'C'], [5.4, 2.9, 'B'], [1.1, 2.95, 'A'], [2, 2.95, 'P'], [4.1, 2.95, 'Q']]} w={270} h={180} />
export const OnDiagonal = () => { const O: Pt = [2, 1]; return <Pic title="Parallelogram PQRS with O on the diagonal PR" areas={[[[PP[0], PP[3], O], BLUE], [[PP[0], PP[1], O], ORANGE]]} lines={[[ring(PP), INK], [[PP[0], PP[2]], RED], [[PP[1], O, PP[3]], INK]]} dots={[...PP, O]} texts={[[-0.2, -0.3, 'P'], [4.2, -0.3, 'Q'], [5.4, 2.9, 'R'], [1.1, 2.95, 'S'], [2.3, 0.85, 'O']]} w={270} h={180} /> }
export const Varignon = () => { const q: Pt[] = [[0, 0.3], [4.6, 0], [3.9, 3], [1, 2.5]]; const m = q.map((a, i) => mid(a, q[(i + 1) % 4])); return <Pic title="4-gon ABCD with the midpoints P, Q, R, S" areas={[[m, BLUE], [[q[0], m[0], m[3]], ORANGE], [[q[2], m[1], m[2]], ORANGE]]} lines={[[ring(q), INK], [ring(m), BLUE], [[q[1], q[3]], RED, true]]} dots={[...q, ...m]} texts={[[-0.2, 0.1, 'A'], [4.85, -0.1, 'B'], [4.1, 3.25, 'C'], [0.8, 2.8, 'D'], [2.3, -0.25, 'P'], [4.55, 1.55, 'Q'], [2.5, 3.1, 'R'], [0.2, 1.5, 'S']]} w={270} h={200} /> }
export const InSquare = () => { const q = sq(4); const p: Pt = [2.9, 2.6]; return <Pic title="Square with a point P inside" areas={[[[q[0], q[3], p], RED], [[q[1], q[2], p], RED], [[q[0], q[1], p], GREEN], [[q[2], q[3], p], GREEN]]} lines={[[ring(q), INK], ...q.map((v): Line => [[v, p], INK]), [[[0, 2.6], [4, 2.6]], RED, true]]} dots={[...q, p]} texts={[[-0.25, 4.2, 'A'], [-0.25, -0.2, 'B'], [4.25, -0.2, 'C'], [4.25, 4.2, 'D'], [2.9, 3.05, 'P']]} w={220} h={210} /> }
export const Fig634 = () => { const [A, B, C]: Pt[] = [[2, 3.2], [0, 0], [5, 0]]; const D = mid(A, B); const P: Pt = [3.4, 0]; const t = 2.5 / 3.4; const Q: Pt = [A[0] * t, A[1] * t]; return <Pic title="Triangle ABC with D, P and Q. CQ is parallel to PD" areas={[[[B, P, Q], BLUE]]} lines={[[ring([A, B, C]), INK], [[P, D], RED, true], [[C, Q], RED, true], [[D, C], GREEN, true], [[P, Q], BLUE]]} dots={[A, B, C, D, P, Q]} texts={[[2, 3.55, 'A'], [-0.2, -0.3, 'B'], [5.2, -0.3, 'C'], [0.7, 1.75, 'D'], [3.4, -0.38, 'P'], [Q[0] - 0.3, Q[1] + 0.15, 'Q']]} w={270} h={210} /> }

/* ---------- end of chapter ---------- */
export const Identity = ({ kind }: { kind: 'sum' | 'diff' | 'three' }) => {
  if (kind === 'diff') {
    const [a, b] = [5, 2]
    return <div className="grid2"><Pic title="Square a times a without the small square b times b" areas={[[[[0, 0], [a, 0], [a, a - b], [0, a - b]], BLUE], [[[0, a - b], [a - b, a - b], [a - b, a], [0, a]], ORANGE]]} lines={[[ring([[0, 0], [a, 0], [a, a - b], [a - b, a - b], [a - b, a], [0, a]]), INK], [[[0, a - b], [a - b, a - b]], INK, true], [[[a - b, a], [a, a], [a, a - b]], INK, true]]} texts={[[2.5, -0.5, 'a'], [-0.5, 2.5, 'a'], [4, 4, 'b²'], [1.5, 4, 'b(a − b)'], [2.5, 1.5, 'a(a − b)']]} w={220} h={220} /><Pic title="The pieces form a rectangle with the sides a plus b and a minus b" areas={[[[[0, 0], [a, 0], [a, a - b], [0, a - b]], BLUE], [[[a, 0], [a + b, 0], [a + b, a - b], [a, a - b]], ORANGE]]} lines={[[ring([[0, 0], [a + b, 0], [a + b, a - b], [0, a - b]]), INK], [[[a, 0], [a, a - b]], INK, true]]} texts={[[2.5, -0.5, 'a'], [6, -0.5, 'b'], [-0.6, 1.5, 'a−b']]} w={260} h={170} /></div>
  }
  const cut = kind === 'sum' ? [0, 3, 5] : [0, 3, 5, 6.4]
  const nm = ['a', 'b', 'c']
  const n = cut.length - 1
  const T = cut[n]
  const c = (i: number) => (cut[i] + cut[i + 1]) / 2
  return <Pic title="A square cut into squares and rectangles" areas={nm.slice(0, n).flatMap((_, i) => nm.slice(0, n).map((__, j): Area => [[[cut[i], T - cut[j]], [cut[i + 1], T - cut[j]], [cut[i + 1], T - cut[j + 1]], [cut[i], T - cut[j + 1]]], i === j ? BLUE : ORANGE, i === j ? 0.35 : 0.18]))} lines={cut.flatMap((v): Line[] => [[[[v, 0], [v, T]], INK], [[[0, v === 0 ? 0 : T - v], [T, v === 0 ? 0 : T - v]], INK]]).concat([[ring(sq(T)), INK]])} texts={nm.slice(0, n).flatMap((x, i): Label[] => [[c(i), T + 0.4, x], [-0.4, T - c(i), x], ...nm.slice(0, n).map((y, j): Label => [c(i), T - c(j), i === j ? x + '²' : [x, y].sort().join('')])])} w={250} h={250} />
}
export const TrapCut = ({ kind }: { kind: 'para' | 'diagonal' | 'copies' }) => {
  const [a, b, h, x] = [2.2, 5.2, 2.8, 1.3]
  const q: Pt[] = [[0, 0], [b, 0], [x + a, h], [x, h]]
  if (kind === 'copies') return <Pic title="Two copies of a trapezium form a parallelogram" areas={[[q, BLUE], [[[b, 0], [b + a, 0], [x + a + b, h], [x + a, h]], ORANGE]]} lines={[[ring(q), BLUE], [[[b, 0], [b + a, 0], [x + a + b, h], [x + a, h]], ORANGE]]} texts={[[2.6, -0.35, 'b'], [b + a / 2, -0.35, 'a'], [x + a / 2, h + 0.35, 'a'], [x + a + b / 2, h + 0.35, 'b']]} w={330} h={170} />
  const m: Line = kind === 'para' ? [[[a, 0], [x + a, h]], RED] : [[[0, 0], [x + a, h]], RED]
  return <Pic title={kind === 'para' ? 'Trapezium cut into a parallelogram and a triangle' : 'Trapezium cut by a diagonal into two triangles'} areas={kind === 'para' ? [[[q[0], [a, 0], q[2], q[3]], BLUE], [[[a, 0], q[1], q[2]], ORANGE]] : [[[q[0], q[1], q[2]], BLUE], [[q[0], q[2], q[3]], ORANGE]]} lines={[[ring(q), INK], m, [[[x + a, h], [x + a, 0]], INK, true]]} texts={[[x + a / 2, h + 0.35, 'a'], [x + a + 0.25, 1, 'h'], ...(kind === 'para' ? [[a / 2, -0.38, 'a'], [(a + b) / 2, -0.38, 'b − a']] as Label[] : [[b / 2, -0.38, 'b']] as Label[])]} w={270} h={180} />
}
export const KiteBox = () => <Pic title="Kite ABCD in a rectangle whose sides are as long as the diagonals" areas={[[[[0, 1.6], [1.5, 0], [5, 1.6], [1.5, 3.2]], BLUE]]} lines={[[ring([[0, 0], [5, 0], [5, 3.2], [0, 3.2]]), INK, true], [ring([[0, 1.6], [1.5, 0], [5, 1.6], [1.5, 3.2]]), BLUE], [[[0, 1.6], [5, 1.6]], RED], [[[1.5, 0], [1.5, 3.2]], RED]]} dots={[[0, 1.6], [1.5, 0], [5, 1.6], [1.5, 3.2], [1.5, 1.6]]} texts={[[-0.3, 1.6, 'A'], [1.5, -0.38, 'B'], [5.3, 1.6, 'C'], [1.5, 3.55, 'D'], [1.8, 1.9, 'M']]} w={270} h={200} />
export const Scaled = ({ n }: { n: number }) => {
  const at = (i: number, j: number): Pt => [i * 1.5 + j * 0.55, j * 1.2]
  const areas: Area[] = []
  const lines: Line[] = []
  for (let j = 0; j < n; j++) for (let i = 0; i < n - j; i++) {
    const t = [at(i, j), at(i + 1, j), at(i, j + 1)]
    areas.push([t, BLUE]); lines.push([ring(t), INK])
    if (i < n - j - 1) areas.push([[at(i + 1, j), at(i + 1, j + 1), at(i, j + 1)], ORANGE])
  }
  return <Pic title={`Triangle with sides ${n} times as long, cut into ${n * n} copies`} areas={areas} lines={lines} w={250} h={190} />
}
export const Scaled4 = () => <Pic title="Four rectangles form a rectangle with double sides" areas={[[[[0, 0], [3, 0], [3, 2], [0, 2]], BLUE], [[[3, 2], [6, 2], [6, 4], [3, 4]], BLUE], [[[3, 0], [6, 0], [6, 2], [3, 2]], ORANGE], [[[0, 2], [3, 2], [3, 4], [0, 4]], ORANGE]]} lines={[[ring([[0, 0], [6, 0], [6, 4], [0, 4]]), INK], [[[3, 0], [3, 4]], INK], [[[0, 2], [6, 2]], INK]]} texts={[[1.5, -0.4, 'a'], [-0.4, 1, 'b']]} w={220} h={170} />
export const Fig643 = ({ help = false }: { help?: boolean }) => { const [P, Q, R]: Pt[] = [[0, 0], [1, 3], [5.6, 0]]; const Mm = mid(P, Q); const X: Pt = [Q[0] + 4.6 / 3, 2]; const Y: Pt = [Q[0] + 9.2 / 3, 1]; return <Pic title="Triangle PQR with a shaded part" areas={[[[P, Mm, X, Y], BLUE]]} lines={[[ring([P, Q, R]), INK], [[Mm, X], BLUE], [[P, Y], BLUE], ...(help ? [[[P, X], RED, true] as Line] : [])]} dots={[P, Q, R, Mm, X, Y]} texts={[[-0.2, -0.3, 'P'], [1, 3.35, 'Q'], [5.8, -0.3, 'R'], [0.2, 1.75, 'M'], [2.75, 2.3, 'X'], [4.25, 1.35, 'Y']]} w={260} h={180} /> }
export const Fig644 = ({ help = false }: { help?: boolean }) => { const L: [Pt, Pt][] = [[[0, 4], [2, 0]], [[2, 4], [4, 0]], [[0, 0], [4, 2]], [[0, 2], [4, 4]]]; const x = (i: number, j: number) => meet(...L[i], ...L[j])!; const c = [x(0, 2), x(1, 2), x(1, 3), x(0, 3)]; return <Pic title="Square with a smaller shaded square inside" areas={[[c, BLUE, 0.4], ...(help ? [[[[0, 4], [2, 0], [4, 0], [2, 4]], ORANGE, 0.2] as Area] : [])]} lines={[[ring(sq(4)), INK], ...L.map((l): Line => [l, INK])]} dots={[...sq(4), ...c]} w={210} h={210} pad={16} /> }
export const Circles = ({ n }: { n: number }) => <Pic title={`${n} circles in a rectangle`} areas={[[[[0, 0], [2 * n, 0], [2 * n, 2], [0, 2]], ORANGE, 0.15], ...Array.from({ length: n }, (_, i): Area => [full(2 * i + 1, 1, 1), BLUE])]} lines={[[ring([[0, 0], [2 * n, 0], [2 * n, 2], [0, 2]]), INK], ...Array.from({ length: n }, (_, i): Line => [full(2 * i + 1, 1, 1), BLUE])]} w={80 + 50 * n} h={100} />
export const Fig647 = () => <Pic title="Nine identical rectangles in a large rectangle" areas={[[[[0, 0], [20, 0], [20, 9], [0, 9]], ORANGE, 0.2]]} lines={[[ring([[0, 0], [20, 0], [20, 9], [0, 9]]), INK], [[[0, 5], [20, 5]], INK], ...[1, 2, 3, 4].map((i): Line => [[[4 * i, 0], [4 * i, 5]], INK]), ...[1, 2, 3].map((i): Line => [[[5 * i, 5], [5 * i, 9]], INK])]} texts={[[2.5, 9.9, 'l'], [-0.8, 7, 'b'], [2, -1, 'b'], [-0.8, 2.5, 'l']]} w={270} h={170} />
export const Fig648 = () => { const [A, B, X, Y, C]: Pt[] = [[1.3, 3], [0, 0], [2, 0], [4, 0], [6, 0]]; return <Pic title="Triangle ABC. X and Y cut BC into three equal parts" areas={[[[A, B, X], BLUE, 0.4], [[A, Y, C], RED, 0.5]]} lines={[[ring([A, B, C]), INK], [[A, X], INK], [[A, Y], INK]]} dots={[A, B, X, Y, C]} texts={[[1.3, 3.35, 'A'], [-0.2, -0.35, 'B'], [2, -0.38, 'X'], [4, -0.38, 'Y'], [6.2, -0.35, 'C']]} w={280} h={190} /> }
export const Fig649 = () => { const leaf = [...arc(1, 0, 1, 180, 90), ...arc(0, 1, 1, 0, -90)]; const B = [...arc(0, 0, 2, 0, 90), ...arc(0, 1, 1, 90, 0), ...arc(1, 0, 1, 90, 0)]; return <Pic title="Quarter circle and two half circles in a square. A is the leaf, B the region outside both half circles" areas={[[leaf, ORANGE, 0.6], [B, BLUE, 0.4]]} lines={[[ring(sq(2)), INK], [arc(0, 0, 2, 0, 90), INK], [arc(0, 1, 1, -90, 90), INK], [arc(1, 0, 1, 0, 180), INK]]} texts={[[0.5, 0.5, 'A'], [1.15, 1.3, 'B']]} w={220} h={220} /> }
export const Ring = () => { const R = Math.hypot(1, 0.85); return <Pic title="Two concentric circles. The chord BC of the large one touches the small one at A" areas={[[[...full(0, 0, R), ...full(0, 0, 0.85)], GREEN]]} lines={[[full(0, 0, R), GREEN], [full(0, 0, 0.85), GREEN], [[[-1, 0.85], [1, 0.85]], BLUE], [[[0, 0], [0, 0.85]], RED], [[[0, 0], [1, 0.85]], INK]]} dots={[[0, 0], [-1, 0.85], [1, 0.85], [0, 0.85]]} texts={[[-1.14, 0.98, 'B'], [1.14, 0.98, 'C'], [-0.14, 0.7, 'A'], [-0.14, -0.05, 'O'], [0.12, 0.42, 'r', RED], [0.62, 0.3, 'R']]} w={230} h={230} /> }
export const Lunes = ({ names = true }: { names?: boolean }) => { const [P, Q, O]: Pt[] = [[0, 2.6], [4.6, 0], [0, 0]]; const c = mid(P, Q); const r = Math.hypot(c[0], c[1]); const deg = (p: Pt) => (Math.atan2(p[1] - c[1], p[0] - c[0]) * 180) / Math.PI; const inner1 = arc(c[0], c[1], r, deg(O) + 360, deg(P)); const inner2 = arc(c[0], c[1], r, deg(Q), deg(O)); return <Pic title="Right-angled triangle with half circles on its sides" areas={[[[P, Q, O], BLUE], [[...bump(P, O), ...inner1], ORANGE, 0.45], [[...bump(O, Q), ...inner2], ORANGE, 0.45]]} lines={[[ring([P, Q, O]), INK], [bump(P, O), INK], [bump(O, Q), INK], [[...inner1].reverse(), RED], [inner2, RED]]} dots={[P, Q, O]} texts={names ? [[-1, 1.3, 'A'], [2.3, -1.85, 'B'], [1.35, 0.95, 'C']] : []} w={280} h={230} /> }
export const Fig654 = () => { const [P, T, R, Mm]: Pt[] = [[0, 0], [5, 4], [8, 2], [5, 2]]; return <Pic title="Rectangle with three triangles A, B and C that meet at the point M" areas={[[[P, T, Mm], BLUE], [[P, Mm, R], GREEN], [[T, Mm, R], RED]]} lines={[[ring([[0, 0], [8, 0], [8, 4], [0, 4]]), INK], [[P, T, R, P], INK], [[P, Mm, T], INK], [[Mm, R], INK], [[[5, 2], [5, 0]], INK, true], [[[0, 2], [5, 2]], INK, true]]} dots={[P, T, R, Mm]} texts={[[3.1, 2.15, 'A'], [5, 1.55, 'B'], [5.9, 2.7, 'C'], [5, 4.45, 'T'], [8.4, 2, 'R'], [-0.35, -0.15, 'P'], [5.35, 2.3, 'M']]} w={290} h={190} /> }
export const Fig655 = () => { const [A, O, C, B]: Pt[] = [[-1, 0], [0, 0], [1, 0], [0, 1]]; const outer = arc(-0.5, 0.5, Math.SQRT1_2, 45, 225); return <Pic title="Half circle ABC with centre O, triangle AOB and the moon between the arcs AEB and AFB" areas={[[[A, O, B], BLUE, 0.35], [[...outer, ...arc(0, 0, 1, 180, 90)], ORANGE, 0.45]]} lines={[[arc(0, 0, 1, 0, 180), INK], [[A, C], INK], [[B, O], INK], [[A, B], INK], [outer, ORANGE]]} dots={[A, O, C, B, [-0.5, 0.5]]} texts={[[-1, -0.16, 'A'], [0, -0.16, 'O'], [1, -0.16, 'C'], [0.06, 1.14, 'B'], [-1.05, 1.15, 'E'], [-0.56, 0.68, 'F'], [-0.4, 0.38, 'D']]} w={290} h={210} /> }
export const PolygonTriangles = ({ n = 6 }: { n?: number }) => { const V = Array.from({ length: n }, (_, i) => arc(0, 0, 1, (360 / n) * (i + 0.5), (360 / n) * (i + 0.5))[0]); const r = Math.cos(Math.PI / n); return <Pic title={`Regular polygon with ${n} sides, its inner circle, and triangles to the centre`} areas={[[V, BLUE, 0.15], [[A0, V[0], V[n - 1]], ORANGE, 0.45]]} lines={[[ring(V), BLUE], [full(0, 0, r), GREEN], ...V.map((v): Line => [[A0, v], INK, true]), [[A0, [r, 0]], RED]]} dots={[A0]} texts={[[0.45, 0.1, 'r', RED], [-0.1, -0.12, 'O']]} w={210} h={210} pad={14} /> }
export const Hexagons = () => { const V = hex(); const W = hex(1 / H3); return <Pic title="Hexagon inside and hexagon outside a circle of radius 1" areas={[[V, BLUE, 0.2]]} lines={[[full(0, 0, 1), GREEN], [ring(V), BLUE], [ring(spin(W, [0, 0], 30)), RED], [[A0, V[0]], INK], [[A0, V[1]], INK]]} dots={[A0]} texts={[[0.5, -0.12, '1'], [-0.1, -0.12, 'O']]} w={230} h={230} pad={12} /> }
