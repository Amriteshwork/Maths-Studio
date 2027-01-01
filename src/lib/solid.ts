/** Small 3D toolkit: solids made of flat faces, seen from a chosen direction. x goes right, y goes back, z goes up. */
export type V3 = [number, number, number]

export interface Face {
  p: V3[]
  color: string
  opacity?: number
  /** Edge colour. Leave it out for curved surfaces, so that the seams are not visible. */
  edge?: string
  /** A point inside the convex solid this face belongs to. Faces that look away from us are then skipped. */
  inside?: V3
  /** Drawn in this order first, then from back to front. Useful for stacks. */
  layer?: number
}

export interface Ball {
  at: V3
  r: number
  color: string
  layer?: number
}

export const EDGE = '#1e2235'
const TAU = 2 * Math.PI

const mean = (p: V3[]): V3 => [0, 1, 2].map((i) => p.reduce((t, v) => t + v[i], 0) / p.length) as V3
const minus = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const unit = (a: V3): V3 => {
  const d = Math.hypot(...a) || 1
  return [a[0] / d, a[1] / d, a[2] / d]
}

/** Normal of a polygon (Newell's method, so repeated points do no harm). */
export function normal(p: V3[]): V3 {
  const n: V3 = [0, 0, 0]
  p.forEach((a, i) => {
    const b = p[(i + 1) % p.length]
    n[0] += (a[1] - b[1]) * (a[2] + b[2])
    n[1] += (a[2] - b[2]) * (a[0] + b[0])
    n[2] += (a[0] - b[0]) * (a[1] + b[1])
  })
  return unit(n)
}

interface Look {
  opacity?: number
  edge?: string
  layer?: number
}

/** Turn polygons into the faces of one convex solid. See-through solids keep their back faces. */
export function convex(polys: V3[][], color: string, look: Look = {}): Face[] {
  const inside = mean(polys.flat())
  return polys.map((p) => ({ p, color, ...look, inside: look.opacity === undefined ? inside : undefined }))
}

export function box([x, y, z]: V3, l: number, w: number, h: number, color: string, look: Look = { edge: EDGE }): Face[] {
  const c = (i: number, j: number, k: number): V3 => [x + i * l, y + j * w, z + k * h]
  return convex(
    [
      [c(0, 0, 0), c(1, 0, 0), c(1, 1, 0), c(0, 1, 0)],
      [c(0, 0, 1), c(1, 0, 1), c(1, 1, 1), c(0, 1, 1)],
      [c(0, 0, 0), c(1, 0, 0), c(1, 0, 1), c(0, 0, 1)],
      [c(0, 1, 0), c(1, 1, 0), c(1, 1, 1), c(0, 1, 1)],
      [c(0, 0, 0), c(0, 1, 0), c(0, 1, 1), c(0, 0, 1)],
      [c(1, 0, 0), c(1, 1, 0), c(1, 1, 1), c(1, 0, 1)],
    ],
    color,
    look,
  )
}

export const ring = ([x, y, z]: V3, r: number, n = 48, turn = 0): V3[] => Array.from({ length: n }, (_, i) => [x + r * Math.cos((TAU * i) / n + turn), y + r * Math.sin((TAU * i) / n + turn), z])

interface TubeLook extends Look {
  /** Number of sides; 48 looks round. */
  n?: number
  /** Move the top sideways, for slanted solids. */
  shift?: [number, number]
  top?: boolean
  bottom?: boolean
  turn?: number
  topColor?: string
}

/** Cylinder, cone (r2 = 0), frustum, prism or pyramid (small n). */
export function tube(at: V3, r1: number, r2: number, h: number, color: string, { n = 48, shift = [0, 0], top = true, bottom = true, turn = 0, topColor, ...look }: TubeLook = {}): Face[] {
  const a = ring(at, r1, n, turn)
  const b = ring([at[0] + shift[0], at[1] + shift[1], at[2] + h], r2, n, turn)
  const polys = a.map((p, i) => {
    const j = (i + 1) % n
    return r2 === 0 ? [p, a[j], b[0]] : r1 === 0 ? [a[0], b[j], b[i]] : [p, a[j], b[j], b[i]]
  })
  const caps: V3[][] = []
  if (bottom && r1 > 0) caps.push(a)
  if (top && r2 > 0) caps.push(b)
  const all = convex([...polys, ...caps], color, look)
  const open = !(top || r2 === 0) || !(bottom || r1 === 0)
  return all.map((f, i) => ({
    ...f,
    inside: open ? undefined : f.inside,
    edge: i >= polys.length ? (look.edge ?? EDGE) : look.edge,
    color: topColor && f.p === b ? topColor : f.color,
  }))
}

/** The part of a sphere between two heights (measured from the centre, −r to r). */
export function sphere([x, y, z]: V3, r: number, color: string, { from = -r, to = r, rows = 14, n = 36, ...look }: Look & { from?: number; to?: number; rows?: number; n?: number } = {}): Face[] {
  const a = Math.asin(Math.max(-1, from / r))
  const b = Math.asin(Math.min(1, to / r))
  const at = (i: number, k: number): V3 => {
    const t = a + ((b - a) * i) / rows
    const u = (TAU * k) / n
    return [x + r * Math.cos(t) * Math.cos(u), y + r * Math.cos(t) * Math.sin(u), z + r * Math.sin(t)]
  }
  return Array.from({ length: rows * n }, (_, q) => {
    const i = Math.floor(q / n)
    const k = q % n
    return { p: [at(i, k), at(i, k + 1), at(i + 1, k + 1), at(i + 1, k)], color, ...look, inside: look.opacity === undefined ? ([x, y, z] as V3) : undefined }
  })
}

/** Turn a point for a viewer. Returns [right, up, towards us]. */
export function view([x, y, z]: V3, yaw: number, pitch: number): V3 {
  const X = x * Math.cos(yaw) - y * Math.sin(yaw)
  const Y = x * Math.sin(yaw) + y * Math.cos(yaw)
  return [X, z * Math.cos(pitch) + Y * Math.sin(pitch), z * Math.sin(pitch) - Y * Math.cos(pitch)]
}

function shade(hex: string, k: number) {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))
  const to = k > 0 ? 255 : 0
  return `rgb(${c.map((v) => Math.round(v + (to - v) * Math.abs(k))).join(',')})`
}

const LIGHT = unit([-0.45, 0.75, 0.6])

export type Drawn = { kind: 'face'; pts: [number, number][]; fill: string; edge?: string; opacity?: number } | { kind: 'ball'; x: number; y: number; r: number; color: string }

/** Everything to draw, from back to front. */
export function render(faces: Face[], balls: Ball[], yaw: number, pitch: number): Drawn[] {
  const out: { layer: number; group: number; depth: number; d: Drawn }[] = []
  for (const f of faces) {
    const q = f.p.map((p) => view(p, yaw, pitch))
    const c = mean(q)
    let n = normal(q)
    const group = f.inside ? view(f.inside, yaw, pitch) : c
    if (f.inside && dot(n, minus(c, group)) < 0) n = [-n[0], -n[1], -n[2]]
    if (f.inside && n[2] < 1e-9) continue
    if (n[2] < 0) n = [-n[0], -n[1], -n[2]]
    out.push({ layer: f.layer ?? 0, group: group[2], depth: c[2], d: { kind: 'face', pts: q.map((p) => [p[0], p[1]]), fill: shade(f.color, 0.62 * dot(n, LIGHT) - 0.24), edge: f.edge, opacity: f.opacity } })
  }
  for (const b of balls) {
    const c = view(b.at, yaw, pitch)
    out.push({ layer: b.layer ?? 0, group: c[2], depth: c[2], d: { kind: 'ball', x: c[0], y: c[1], r: b.r, color: b.color } })
  }
  return out.sort((a, b) => a.layer - b.layer || a.group - b.group || a.depth - b.depth).map((x) => x.d)
}
