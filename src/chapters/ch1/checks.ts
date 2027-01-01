import { dist, turn, type Pt } from '../../lib/geo'
import { parseNum } from '../../lib/math'
import { co, dist2, quadrant, readPoints, root } from '../../lib/points'
import { overlap, type Box } from './room'

type Result = { ok: boolean; msg?: string }
const no = (msg: string): Result => ({ ok: false, msg })
const same = (a: Pt, b: Pt) => dist(a, b) < 1e-6

/** A number; a unit such as ft may follow. */
export const num = (v: number, tol = 1e-9) => (raw: string): Result => {
  const n = parseNum(raw)
  if (isNaN(n)) return no('Type a number.')
  return Math.abs(n - v) <= tol + 1e-9 ? { ok: true } : no('Not quite. Check your working.')
}

/** The number √n: as √29, sqrt(29) or 2√10, or rounded to two decimals. */
export const rootIs = (n: number) => (raw: string): Result => {
  const m = raw.replace(/\s|\*/g, '').match(/^(\d*)(?:√|sqrt)\(?(\d+)\)?$/i)
  if (m) return Number(m[1] || 1) ** 2 * Number(m[2]) === n ? { ok: true } : no('Not quite. Check the number under the root.')
  const x = parseNum(raw)
  if (isNaN(x)) return no('Type a number, or a root like √29 or sqrt(29).')
  if (Math.abs(x - Math.sqrt(n)) < 0.0055) return { ok: true }
  return no(x === n && root(n)[1] !== 1 ? 'This is the square of the length. Take the square root.' : 'Not quite. Check your working.')
}

const read = (raw: string, n: number): Pt[] | string => {
  const p = readPoints(raw)
  if (!p) return n === 1 ? 'Type a point like (3, -4).' : 'Type the points like (3, -4), (0, 2).'
  return p.length === n ? p : `Type ${n} ${n === 1 ? 'point' : 'points'}, each in brackets.`
}

/** Exactly this point, with help for the usual slips. */
export const pointIs = (x: number, y: number) => (raw: string): Result => {
  const p = read(raw, 1)
  if (typeof p === 'string') return no(p)
  const [a, b] = p[0]
  if (same([a, b], [x, y])) return { ok: true }
  if (same([b, a], [x, y])) return no('The numbers are right, but the order is wrong: x comes first.')
  if (same([Math.abs(a), Math.abs(b)], [Math.abs(x), Math.abs(y)])) return no('The sizes are right. Check the signs.')
  return no('Not quite. First go left or right, then up or down.')
}

/** Exactly these points, in any order. */
export const pointsAre = (want: Pt[]) => (raw: string): Result => {
  const p = read(raw, want.length)
  if (typeof p === 'string') return no(p)
  const wrong = p.find((a) => !want.some((b) => same(a, b)))
  if (wrong) return no(`${co(wrong)} is not one of them.`)
  return want.every((b) => p.some((a) => same(a, b))) ? { ok: true } : no('One point is there twice.')
}

/** The box of a rectangle with sides parallel to the axes, from its corners in any order. */
export function asBox(p: Pt[]): Box | null {
  const xs = p.map((a) => a[0])
  const ys = p.map((a) => a[1])
  const b: Box = [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)]
  const all: Pt[] = [[b[0], b[1]], [b[2], b[1]], [b[2], b[3]], [b[0], b[3]]]
  return p.length === 4 && b[0] < b[2] && b[1] < b[3] && all.every((c) => p.some((a) => same(a, c))) ? b : null
}

/** Four corners of a w × h rectangle (either way round) inside `room`, clear of the boxes in `avoid`. */
export const placed = (w: number, h: number, room: Box, avoid: [Box, string][] = [], centre?: Pt) => (raw: string): Result => {
  const p = read(raw, 4)
  if (typeof p === 'string') return no(p)
  const b = asBox(p)
  if (!b) return no('These four points are not the corners of a rectangle with sides along the walls.')
  const [x, y] = [b[2] - b[0], b[3] - b[1]]
  if (!((x === w && y === h) || (x === h && y === w))) return no(`Your rectangle measures ${x} ft × ${y} ft.`)
  if (b[0] < room[0] || b[1] < room[1] || b[2] > room[2] || b[3] > room[3]) return no('It does not lie completely in the room.')
  const hit = avoid.find(([a]) => overlap(a, b))
  if (hit) return no(hit[1])
  if (centre && !same([(b[0] + b[2]) / 2, (b[1] + b[3]) / 2], centre)) return no('The centre of your table is not the centre of the room.')
  return { ok: true }
}

/** Two points that form a right-angled triangle with z. */
export const rightWith = (z: Pt) => (raw: string): Result => {
  const p = read(raw, 2)
  if (typeof p === 'string') return no(p)
  const t = [z, p[0], p[1]]
  if (Math.abs(turn(t[0], t[1], t[2])) < 1e-9) return no('These three points lie on one line.')
  const [a, b, c] = [dist2(t[0], t[1]), dist2(t[1], t[2]), dist2(t[2], t[0])].sort((u, v) => u - v)
  if (Math.abs(a + b - c) > 1e-6) return no('There is no right angle in this triangle. Tip: go straight up or down, and straight left or right from one point.')
  const say = (n: number) => (Number.isInteger(Math.sqrt(n)) ? String(Math.sqrt(n)) : `√${+n.toFixed(4)}`)
  return { ok: true, msg: `A right-angled triangle! Its sides are ${say(a)}, ${say(b)} and ${say(c)} units.` }
}

/** Two points that form an isosceles triangle with the origin. */
export const isosceles = (kind: 'right' | 'III and IV') => (raw: string): Result => {
  const p = read(raw, 2)
  if (typeof p === 'string') return no(p)
  const o: Pt = [0, 0]
  if (Math.abs(turn(o, p[0], p[1])) < 1e-9) return no('These points and the origin lie on one line.')
  const d = [dist2(o, p[0]), dist2(p[0], p[1]), dist2(p[1], o)].sort((u, v) => u - v)
  const eq = (u: number, v: number) => Math.abs(u - v) < 1e-6
  if (kind === 'right') return eq(d[0], d[1]) && eq(d[0] + d[1], d[2]) ? { ok: true } : no(eq(d[0], d[1]) || eq(d[1], d[2]) ? 'Two sides are equal, but there is no right angle.' : 'Two sides must be equal, and the angle between them 90°.')
  if (p.map(quadrant).sort().join() !== '3,4') return no('One point must lie in Quadrant III (both negative) and one in Quadrant IV (x positive, y negative).')
  return eq(d[0], d[1]) || eq(d[1], d[2]) ? { ok: true } : no('No two sides are equal.')
}
