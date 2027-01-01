import { SERIES } from '../../lib/palette'
import { EDGE, tube, type Ball, type Face, type V3 } from '../../lib/solid'

const [BLUE, ORANGE, GREEN] = SERIES

/** Three ways of packing balls: one above the other, in the hollows of squares, in the hollows of triangles. */
export function packing(kind: 'A' | 'B' | 'C'): Ball[] {
  const out: Ball[] = []
  const add = (x: number, y: number, z: number, layer: number) => out.push({ at: [x, y, z], r: 1, color: layer ? ORANGE : BLUE, layer })
  for (let k = 0; k < 2; k++)
    for (let i = 0; i < 3; i++)
      for (let j = 0; j < 3; j++) {
        if (kind === 'A') add(2 * i, 2 * j, 2 * k, k)
        if (kind === 'B') add(2 * i + k, 2 * j + k, k * Math.SQRT2, k)
        if (kind === 'C') add(2 * i + (j % 2) + k, j * Math.sqrt(3) + k / Math.sqrt(3), k * Math.sqrt(8 / 3), k)
      }
  return out
}

/** Round slices on top of each other; `shift` slants the stack. */
export const stack = (n: number, r: (k: number) => number, h: number, shift: number, color: string, x = 0): Face[] =>
  Array.from({ length: n }, (_, k) => tube([x + shift * ((k + 0.5) / n - 0.5), 0, (h * k) / n], r(k), r(k), h / n, color, { layer: k, n: 40 })).flat()

/** The net of Fig. 14.2, folded by t = 0 (flat) to 1 (closed). */
export function foldedNet(l: number, w: number, h: number, t: number): Face[] {
  const a = (t * Math.PI) / 2
  const [c, s] = [Math.cos(a), Math.sin(a)]
  const R: V3 = [l + h * c, 0, h * s]
  const f = (color: string, ...p: V3[]): Face => ({ p, color, edge: EDGE })
  return [
    f(BLUE, [0, 0, 0], [l, 0, 0], [l, w, 0], [0, w, 0]),
    f(ORANGE, [0, 0, 0], [l, 0, 0], [l, -h * c, h * s], [0, -h * c, h * s]),
    f(ORANGE, [0, w, 0], [l, w, 0], [l, w + h * c, h * s], [0, w + h * c, h * s]),
    f(GREEN, [0, 0, 0], [0, w, 0], [-h * c, w, h * s], [-h * c, 0, h * s]),
    f(GREEN, [l, 0, 0], [l, w, 0], [R[0], w, R[2]], R),
    f(BLUE, R, [R[0], w, R[2]], [R[0] + l * Math.cos(2 * a), w, R[2] + l * Math.sin(2 * a)], [R[0] + l * Math.cos(2 * a), 0, R[2] + l * Math.sin(2 * a)]),
  ]
}

/** The curved surface of a cylinder, rolled out by t = 0 (closed) to 1 (flat). */
export function unrolled(r: number, h: number, t: number, color: string, n = 60): Face[] {
  const at = (i: number): [number, number] => {
    const s = 2 * Math.PI * r * (i / n - 0.5)
    const c = (1 - t) / r
    return c < 1e-6 ? [s, 0] : [Math.sin(c * s) / c, -(1 - Math.cos(c * s)) / c]
  }
  return Array.from({ length: n }, (_, i) => {
    const [a, b] = [at(i), at(i + 1)]
    return { p: [[a[0], a[1], 0], [b[0], b[1], 0], [b[0], b[1], h], [a[0], a[1], h]], color }
  })
}

/** A cube cut into three equal pyramids that share the corner (0, 0, 0), pulled apart by g. */
export function threePyramids(g: number): Face[] {
  const body = (color: string, move: V3, base: V3[]) => {
    const m = (p: V3): V3 => [p[0] + g * move[0], p[1] + g * move[1], p[2] + g * move[2]]
    const q = base.map(m)
    const A = m([0, 0, 0])
    const inside: V3 = [0, 1, 2].map((i) => 0.75 * q.reduce((t, p) => t + p[i] / 4, 0) + 0.25 * A[i]) as V3
    return [q, ...q.map((p, i): V3[] => [A, p, q[(i + 1) % 4]])].map((p): Face => ({ p, color, edge: EDGE, inside }))
  }
  return [
    ...body(BLUE, [1, 0, 0], [[1, 0, 0], [1, 1, 0], [1, 1, 1], [1, 0, 1]]),
    ...body(GREEN, [0, 1, 0], [[0, 1, 0], [1, 1, 0], [1, 1, 1], [0, 1, 1]]),
    ...body(ORANGE, [0, 0, 1], [[0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]]),
  ]
}
