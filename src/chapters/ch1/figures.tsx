import type { Pt } from '../../lib/geo'
import { Plane, type Area, type Mark, type Seg } from '../../components/Plane'
import { SERIES } from '../../lib/palette'
import { co } from '../../lib/points'
import { BATHROOM, BED, BEDROOM, corners, DINING, SHOWER, WARDROBE, type Box } from './room'

const [BLUE, ORANGE, GREEN, , , DEEP, VIOLET, RED] = SERIES
const WALL = '#334155'

export const rect = (b: Box, c: string, t?: string, o?: number, line?: string): Area => ({ p: corners(b), c, t, o, line })

interface RoomProps {
  bath?: boolean
  dining?: boolean
  u?: number
  areas?: Area[]
  segs?: Seg[]
  marks?: Mark[]
  drag?: Record<string, Pt>
  onMove?: (name: string, p: Pt) => void
  snap?: number
  labels?: boolean
  title?: string
}

/** The floor plan of Fig. 1.3, with the bathroom of Fig. 1.5 and the dining room of Exercise Set 1.2. */
export function Room({ bath, dining, u = bath ? 21 : 28, areas = [], segs = [], marks = [], labels = true, title = 'Floor plan of Reiaan’s room', ...rest }: RoomProps) {
  const base: Area[] = [
    ...(dining ? [{ ...rect(DINING, GREEN, 'Dining room', 0.1, WALL), at: [3, -3] as Pt }] : []),
    rect(BEDROOM, ORANGE, undefined, 0.1, WALL),
    ...(bath ? [rect(BATHROOM, BLUE, undefined, 0.14, WALL), { p: SHOWER, c: BLUE, t: 'Shower', o: 0.3 }] : []),
    rect(BED, VIOLET, 'Bed', 0.22),
    rect(WARDROBE, ORANGE, 'Wardrobe', 0.4),
  ]
  const names: Mark[] = labels
    ? [
        { at: [0, 0], t: 'O', d: 'ne' },
        { at: [12, 0], t: 'A', d: 'n' },
        { at: [12, 10], t: 'B', d: 'ne' },
        { at: [0, 10], t: 'C', d: 'ne' },
      ]
    : []
  return <Plane box={[bath || dining ? -7 : -1, 13, dining ? -16 : -1, 11]} u={u} areas={[...base, ...areas]} segs={segs} marks={[...names, ...marks]} title={title} {...rest} />
}

/** Fig. 1.3: the two doors and the corners of the bed and the wardrobe. */
export const DOORS: Seg[] = [
  { a: [8, 0], b: [11.5, 0], c: RED, w: 6 },
  { a: [0, 1.5], b: [0, 4], c: RED, w: 6 },
]
export const Fig13 = () => (
  <Room
    segs={DOORS}
    marks={[
      { at: [8, 0], t: 'D₁', d: 'n', c: RED },
      { at: [11.5, 0], t: 'R₁', d: 'nw', c: RED },
      { at: [0, 1.5], t: 'B₁', d: 'e', c: RED },
      { at: [0, 4], t: 'B₂', d: 'e', c: RED },
    ]}
  />
)
export const Fig15 = () => (
  <Room
    bath
    segs={DOORS}
    marks={[
      { at: [-6, 0], t: 'P', d: 'nw' },
      { at: [-6, 9], t: 'R', d: 'nw' },
      { at: [0, 9], t: 'F', d: 'e' },
      { at: [-6, 6], t: 'S', d: 'nw' },
      { at: [-3, 6], t: 'H', d: 'se' },
      { at: [-2, 9], t: 'W', d: 'n' },
      { at: [8, 0], t: 'D₁', d: 'n', c: RED },
      { at: [11.5, 0], t: 'R₁', d: 'nw', c: RED },
      { at: [0, 1.5], t: 'B₁', d: 'e', c: RED },
      { at: [0, 4], t: 'B₂', d: 'e', c: RED },
    ]}
  />
)

/** Fig. 1.2 and Fig. 1.4 in one picture. */
export const AxesFig = () => (
  <Plane
    box={[-7, 7, -6, 6]}
    u={25}
    title="Coordinate plane with points on the axes"
    marks={[
      { at: [4.5, 0], t: 'B = (4.5, 0)', d: 'n', c: BLUE },
      { at: [-2.9, 0], t: 'E = (−2.9, 0)', d: 'n', c: BLUE },
      { at: [0, 4], t: 'H = (0, 4)', d: 'e', c: DEEP },
      { at: [0, -4.5], t: 'G = (0, −4.5)', d: 'e', c: DEEP },
      { at: [0, 0], t: 'O', d: 'ne' },
    ]}
  />
)

export const QuadrantFig = ({ marks = [] }: { marks?: Mark[] }) => (
  <Plane
    box={[-7, 7, -6, 6]}
    u={25}
    title="The four quadrants"
    areas={[
      { ...rect([0, 0, 7, 6], GREEN, 'I  (+, +)', 0.12), at: [5.3, 5.2] },
      { ...rect([-7, 0, 0, 6], BLUE, 'II  (−, +)', 0.12), at: [-5.3, 5.2] },
      { ...rect([-7, -6, 0, 0], VIOLET, 'III  (−, −)', 0.12), at: [-5.3, -1.6] },
      { ...rect([0, -6, 7, 0], ORANGE, 'IV  (+, −)', 0.12), at: [5.3, -1.6] },
    ]}
    marks={marks}
  />
)

interface PolyProps {
  pts: Record<string, Pt>
  box: [number, number, number, number]
  u?: number
  step?: number
  /** Close the figure. */
  closed?: boolean
  segs?: Seg[]
  dirs?: Record<string, Mark['d']>
  color?: string
  title: string
}
/** Labelled points joined in order. */
export function Poly({ pts, box, u, step, closed, segs = [], dirs = {}, color = BLUE, title }: PolyProps) {
  const e = Object.entries(pts)
  return (
    <Plane
      box={box}
      u={u}
      step={step}
      title={title}
      areas={closed ? [{ p: e.map(([, p]) => p), c: color, o: 0.16 }] : []}
      segs={[...(closed ? [] : e.slice(1).map(([, p], i) => ({ a: e[i][1], b: p, c: color }))), ...segs]}
      marks={e.map(([n, p]) => ({ at: p, t: `${n} ${co(p)}`, d: dirs[n] }))}
    />
  )
}

/** Circle K of Question 12. */
export const CircleK = () => (
  <Plane
    box={[-10, 10, -10, 10]}
    u={19}
    step={2}
    title="Circle with centre O and radius √65"
    marks={[
      { at: [1, -8], t: 'A', d: 'se' },
      { at: [-4, 7], t: 'B', d: 'nw' },
      { at: [-7, -4], t: 'C', d: 'sw' },
      { at: [-5, 6], t: 'D', d: 'se', c: DEEP },
      { at: [0, 9], t: 'E', d: 'e', c: RED },
    ]}
  >
    {(s) => <circle cx={s.X(0)} cy={s.Y(0)} r={s.X(Math.sqrt(65)) - s.X(0)} fill={BLUE} fillOpacity={0.1} stroke={BLUE} strokeWidth={2.4} />}
  </Plane>
)

/** The screen of Question 15: 800 × 600 pixels. */
export function Screen({ a = [100, 150], b = [250, 230], ra = 80, rb = 100, drag = false, onMove }: { a?: Pt; b?: Pt; ra?: number; rb?: number; drag?: boolean; onMove?: (name: string, p: Pt) => void }) {
  return (
    <Plane box={[0, 800, 0, 600]} u={0.55} step={100} snap={10} title="A screen with two round icons" drag={drag ? { A: a, B: b } : {}} onMove={onMove} areas={[rect([0, 0, 800, 600], '#94a3b8', undefined, 0.08)]} marks={drag ? [] : [{ at: a, t: 'A', d: 's' }, { at: b, t: 'B', d: 'n' }]}>
      {(s) => (
        <>
          {([[a, ra, BLUE], [b, rb, ORANGE]] as const).map(([c, r, k], i) => (
            <circle key={i} cx={s.X(c[0])} cy={s.Y(c[1])} r={s.X(r) - s.X(0)} fill={k} fillOpacity={0.25} stroke={k} strokeWidth={2.4} />
          ))}
          <line x1={s.X(a[0])} y1={s.Y(a[1])} x2={s.X(b[0])} y2={s.Y(b[1])} stroke={WALL} strokeDasharray="5 4" strokeWidth={2} />
        </>
      )}
    </Plane>
  )
}
