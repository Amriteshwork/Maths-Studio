import type { Pt } from '../../lib/geo'

/** Reiaan's home, read from Fig. 1.3 and Fig. 1.5. One unit is one foot. */
export type Box = [x0: number, y0: number, x1: number, y1: number]
export const BED: Box = [0.5, 5, 6.5, 8]
export const WARDROBE: Box = [3, 0, 7, 2]
export const BEDROOM: Box = [0, 0, 12, 10]
export const BATHROOM: Box = [-6, 0, 0, 9]
export const DINING: Box = [-6, -15, 12, 0]
/** The showering area S, H, W, R. */
export const SHOWER: Pt[] = [[-6, 6], [-3, 6], [-2, 9], [-6, 9]]

export const corners = ([a, b, c, d]: Box): Pt[] => [[a, b], [c, b], [c, d], [a, d]]
const inside = ([x, y]: Pt, [a, b, c, d]: Box, e = 1e-9) => x > a + e && x < c - e && y > b + e && y < d - e
export const overlap = (p: Box, q: Box) => p[0] < q[2] && q[0] < p[2] && p[1] < q[3] && q[1] < p[3]

export type Hinge = 'B1' | 'B2'
/** The bathroom door opens into the bedroom. Its ends when it is turned by `deg` degrees. B1 stays at (0, 1.5) or B2 at (0, 4). */
export function door(hinge: Hinge, w: number, deg: number): [Pt, Pt] {
  const t = (deg * Math.PI) / 180
  const h: Pt = hinge === 'B1' ? [0, 1.5] : [0, 4]
  return [h, [w * Math.sin(t), h[1] + (hinge === 'B1' ? 1 : -1) * w * Math.cos(t)]]
}
/** What does the door hit first when it opens up to 90°? The headboard fills the gap between the bed and the wall. */
export function doorHits(hinge: Hinge, w: number): { what: 'wardrobe' | 'bed'; deg: number } | null {
  for (let deg = 0; deg <= 90; deg += 0.5) {
    const [h, e] = door(hinge, w, deg)
    for (let k = 1; k <= 40; k++) {
      const p: Pt = [h[0] + ((e[0] - h[0]) * k) / 40, h[1] + ((e[1] - h[1]) * k) / 40]
      if (inside(p, WARDROBE)) return { what: 'wardrobe', deg }
      if (inside(p, [0, 5, 6.5, 8])) return { what: 'bed', deg }
    }
  }
  return null
}
/** Does a rectangle reach into the swing of the room door (hinge R1 (11.5, 0), 3.5 ft wide)? */
export const inRoomDoor = ([a, b, c, d]: Box) => {
  const x = Math.min(c, 11.5)
  const near: Pt = [Math.min(x, Math.max(a, 11.5)), Math.max(b, 0)]
  return a < 11.5 && d > 0 && Math.hypot(near[0] - 11.5, near[1]) < 3.5 - 1e-9
}
