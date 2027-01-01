/** Plane geometry helpers. */
export type Pt = [number, number]

export const sub = (a: Pt, b: Pt): Pt => [a[0] - b[0], a[1] - b[1]]
export const add = (a: Pt, b: Pt): Pt => [a[0] + b[0], a[1] + b[1]]
export const mid = (a: Pt, b: Pt): Pt => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
export const dist = (a: Pt, b: Pt) => Math.hypot(a[0] - b[0], a[1] - b[1])
/** Positive when a → b → c turns left. */
export const turn = (a: Pt, b: Pt, c: Pt) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
const cross = (u: Pt, v: Pt) => u[0] * v[1] - u[1] * v[0]
const dot = (u: Pt, v: Pt) => u[0] * v[0] + u[1] * v[1]
const near = (x: number, y = 0) => Math.abs(x - y) < 1e-7

export const parallel = (a: Pt, b: Pt, c: Pt, d: Pt) => near(cross(sub(b, a), sub(d, c)))
export const perpendicular = (a: Pt, b: Pt, c: Pt, d: Pt) => near(dot(sub(b, a), sub(d, c)))
export const sameLength = (a: Pt, b: Pt, c: Pt, d: Pt) => near(dist(a, b), dist(c, d))

/** Where the lines ab and cd meet (null when parallel). */
export function meet(a: Pt, b: Pt, c: Pt, d: Pt): Pt | null {
  const k = cross(sub(b, a), sub(d, c))
  if (near(k)) return null
  const t = cross(sub(c, a), sub(d, c)) / k
  return [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]
}

/** Do the segments ab and cd cross at an inner point of both? */
const crosses = (a: Pt, b: Pt, c: Pt, d: Pt) => turn(a, b, c) * turn(a, b, d) < -1e-9 && turn(c, d, a) * turn(c, d, b) < -1e-9

export type Kind = 'collinear' | 'crossed' | 'dented' | 'convex'

/** What kind of 4-gon is ABCD? 'collinear' means that three of the points are on one line. */
export function kind([a, b, c, d]: Pt[]): Kind {
  if ([turn(a, b, c), turn(b, c, d), turn(c, d, a), turn(d, a, b)].some((t) => near(t))) return 'collinear'
  if (crosses(a, b, c, d) || crosses(b, c, d, a)) return 'crossed'
  return crosses(a, c, b, d) ? 'convex' : 'dented'
}

/** Internal angles in degrees of a polygon whose sides do not cross. */
export function angles(ps: Pt[]): number[] {
  const n = ps.length
  const area = ps.reduce((t, p, i) => t + cross(p, ps[(i + 1) % n]), 0)
  return ps.map((p, i) => {
    const u = sub(ps[(i + 1) % n], p)
    const v = sub(ps[(i + n - 1) % n], p)
    const deg = (Math.atan2(cross(u, v), dot(u, v)) * 180) / Math.PI
    return (((area > 0 ? deg : -deg) % 360) + 360) % 360
  })
}

export interface Facts {
  parallel: boolean
  oppSides: boolean
  oppAngles: boolean
  bisect: boolean
  onePair: boolean
  equalDiagonals: boolean
  perpDiagonals: boolean
  name: string
}

/** Properties of a quadrilateral ABCD whose sides do not cross. */
export function facts(q: Pt[]): Facts {
  const [a, b, c, d] = q
  const an = angles(q)
  const abdc = parallel(a, b, d, c)
  const bcad = parallel(b, c, a, d)
  const par = abdc && bcad
  const oppSides = sameLength(a, b, c, d) && sameLength(b, c, d, a)
  const rhombus = oppSides && sameLength(a, b, b, c)
  const right = an.every((x) => Math.abs(x - 90) < 1e-6)
  const kite = (sameLength(a, b, a, d) && sameLength(c, b, c, d)) || (sameLength(b, a, b, c) && sameLength(d, a, d, c))
  const name = par ? (rhombus && right ? 'square' : rhombus ? 'rhombus' : right ? 'rectangle' : 'parallelogram') : kite ? (kind(q) === 'dented' ? 'dart (a dented kite)' : 'kite') : abdc || bcad ? 'trapezium' : kind(q) === 'dented' ? 'non-convex quadrilateral' : 'quadrilateral with no special name'
  return {
    parallel: par,
    oppSides,
    oppAngles: Math.abs(an[0] - an[2]) < 1e-6 && Math.abs(an[1] - an[3]) < 1e-6,
    bisect: near(dist(mid(a, c), mid(b, d))),
    onePair: (abdc && sameLength(a, b, c, d)) || (bcad && sameLength(b, c, d, a)),
    equalDiagonals: sameLength(a, c, b, d),
    perpDiagonals: perpendicular(a, c, b, d),
    name,
  }
}
