import type { Pt } from './geo'

/** Points on a circle from one angle to another, in degrees. */
export const arc = (cx: number, cy: number, r: number, from: number, to: number): Pt[] => {
  const n = Math.max(2, Math.ceil(Math.abs(to - from) / 4))
  return Array.from({ length: n + 1 }, (_, i) => { const t = ((from + ((to - from) * i) / n) * Math.PI) / 180; return [cx + r * Math.cos(t), cy + r * Math.sin(t)] })
}
/** The half circle on the segment pq, on the right-hand side when you walk from p to q. */
export const bump = (p: Pt, q: Pt): Pt[] => {
  const t = (Math.atan2(q[1] - p[1], q[0] - p[0]) * 180) / Math.PI
  return arc((p[0] + q[0]) / 2, (p[1] + q[1]) / 2, Math.hypot(q[0] - p[0], q[1] - p[1]) / 2, t + 180, t + 360)
}
export const spin = (pts: Pt[], [cx, cy]: Pt, deg: number): Pt[] => {
  const [c, s] = [Math.cos((deg * Math.PI) / 180), Math.sin((deg * Math.PI) / 180)]
  return pts.map(([x, y]) => [cx + c * (x - cx) - s * (y - cy), cy + s * (x - cx) + c * (y - cy)])
}
export const shift = (pts: Pt[], dx: number, dy = 0): Pt[] => pts.map(([x, y]) => [x + dx, y + dy])
/** Close a path. */
export const ring = (pts: Pt[]): Pt[] => [...pts, pts[0]]
/** Area inside a closed path. */
export const areaOf = (p: Pt[]) => Math.abs(p.reduce((t, a, i) => { const b = p[(i + 1) % p.length]; return t + a[0] * b[1] - a[1] * b[0] }, 0)) / 2
/** Heron's formula; 0 if there is no such triangle. */
export const heron = (a: number, b: number, c: number) => { const s = (a + b + c) / 2; return Math.sqrt(Math.max(0, s * (s - a) * (s - b) * (s - c))) }
