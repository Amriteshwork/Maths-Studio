import { dist, sub, type Pt } from './geo'

/** Circle geometry. Angles are in degrees, anticlockwise from the right. */
export const onCircle = (deg: number, r = 1, c: Pt = [0, 0]): Pt => [c[0] + r * Math.cos((deg * Math.PI) / 180), c[1] + r * Math.sin((deg * Math.PI) / 180)]

/** The angle p–at–q, from 0° to 180°. */
export function angleAt(p: Pt, at: Pt, q: Pt): number {
  const [u, v] = [sub(p, at), sub(q, at)]
  return (Math.abs(Math.atan2(u[0] * v[1] - u[1] * v[0], u[0] * v[0] + u[1] * v[1])) * 180) / Math.PI
}

/** How far you turn anticlockwise from a to b: 0 ≤ … < 360. */
export const ccw = (a: number, b: number) => (((b - a) % 360) + 360) % 360

/** The arc from A to B that does not contain D: where it starts (anticlockwise) and its size. */
export function arcWithout(a: number, b: number, d: number): { from: number; size: number } {
  return ccw(a, d) < ccw(a, b) ? { from: b, size: ccw(b, a) } : { from: a, size: ccw(a, b) }
}

/** The circle through three points; null if they are collinear. */
export function circumcircle(a: Pt, b: Pt, c: Pt): { c: Pt; r: number } | null {
  const [p, q] = [sub(b, a), sub(c, a)]
  const d = 2 * (p[0] * q[1] - p[1] * q[0])
  if (Math.abs(d) < 1e-9) return null
  const [m, n] = [p[0] ** 2 + p[1] ** 2, q[0] ** 2 + q[1] ** 2]
  const o: Pt = [a[0] + (q[1] * m - p[1] * n) / d, a[1] + (p[0] * n - q[0] * m) / d]
  return { c: o, r: dist(o, a) }
}
