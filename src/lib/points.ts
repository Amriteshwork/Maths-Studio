import type { Pt } from './geo'
import { fmt, parseNum } from './math'

/** A number with a proper minus sign. */
export const nice = (n: number, dp = 2) => fmt(n, dp).replace('-', '−')
/** A point as text: (−3, 4). */
export const co = (p: Pt) => `(${nice(p[0])}, ${nice(p[1])})`

export const ROMAN = ['', 'I', 'II', 'III', 'IV']
/** 1 to 4 for the quadrants, 0 for a point on an axis. */
export const quadrant = ([x, y]: Pt) => (x === 0 || y === 0 ? 0 : x > 0 ? (y > 0 ? 1 : 4) : y > 0 ? 2 : 3)
export const where = (p: Pt) => (quadrant(p) ? `in Quadrant ${ROMAN[quadrant(p)]}` : p[0] === 0 && p[1] === 0 ? 'at the origin' : p[1] === 0 ? 'on the x-axis' : 'on the y-axis')

/** Square of the distance: exact for whole numbers, so that lengths can be compared without rounding. */
export const dist2 = (a: Pt, b: Pt) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2

/** √n in simplest form: [k, m] means k√m. */
export function root(n: number): [number, number] {
  for (let i = Math.floor(Math.sqrt(n)); i > 1; i--) if (n % (i * i) === 0) return [i, n / (i * i)]
  return [1, n]
}
/** √n as TeX, simplified: 5, \sqrt{29}, 2\sqrt{10}. */
export function rootTex(n: number): string {
  if (n === 0) return '0'
  const [k, m] = root(n)
  return m === 1 ? String(k) : `${k === 1 ? '' : k}\\sqrt{${m}}`
}

/** Read points such as "(3, −4), (1/2, 0)". One point may be typed without brackets. */
export function readPoints(raw: string): Pt[] | null {
  const groups = raw.match(/\(([^()]*)\)/g) ?? [raw]
  const pts = groups.map((g) => g.replace(/[()]/g, '').split(',').map(parseNum))
  return pts.every((p) => p.length === 2 && p.every((v) => !isNaN(v))) ? (pts as Pt[]) : null
}
