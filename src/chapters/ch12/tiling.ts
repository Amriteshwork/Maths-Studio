import { add, dist, sub, type Pt } from '../../lib/geo'

/** All copies of the 4-gon: slides along the diagonals, and the half turns that fill the gaps. */
export function tiling(q: Pt[], reach = 9): { ps: Pt[]; turned: boolean; far: number }[] {
  const [s, o, m, e] = q
  const u = sub(o, e)
  const v = sub(m, s)
  const c = add(o, m)
  const half = q.map((p) => sub(c, p))
  const out: { ps: Pt[]; turned: boolean; far: number }[] = []
  for (let i = -reach; i <= reach; i++)
    for (let j = -reach; j <= reach; j++)
      for (const turned of [false, true]) {
        const d: Pt = [i * u[0] + j * v[0], i * u[1] + j * v[1]]
        const ps = (turned ? half : q).map((p) => add(p, d))
        const mean = (xs: Pt[]): Pt => [xs.reduce((t, p) => t + p[0], 0) / 4, xs.reduce((t, p) => t + p[1], 0) / 4]
        out.push({ ps, turned, far: dist(mean(ps), mean(q)) })
      }
  return out.sort((a, b) => a.far - b.far)
}
