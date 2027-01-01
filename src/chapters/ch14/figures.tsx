import { Scene } from '../../components/Scene'
import { box, EDGE, ring, sphere, tube, type V3 } from '../../lib/solid'
import { SERIES } from '../../lib/palette'
import { packing } from './shapes'

const [BLUE, ORANGE, GREEN, YELLOW, PINK] = SERIES

/** See-through containers, light enough not to change the colour of what is inside. */
const GLASS = '#9fb4d6'

/** A cuboid with its three edges named. l goes right, w goes back, h goes up. */
export function CuboidFig({ l, w, h, names = ['l', 'w', 'h'], color = BLUE, size = 260 }: { l: number; w: number; h: number; names?: string[]; color?: string; size?: number }) {
  const d = 0.13 * Math.hypot(l, w, h)
  return <Scene title={`Cuboid with edges ${names.join(', ')}`} w={size} h={size * 0.8} faces={box([0, 0, 0], l, w, h, color)} labels={[{ at: [l / 2, -d, -d / 2], t: names[0] }, { at: [-d, w / 2, -d / 2], t: names[1] }, { at: [l + d, 0, h / 2], t: names[2] }]} reach={0.5 * Math.hypot(l, w, h) + d} />
}

export function TwoCubes() {
  return <Scene title="Two cubes of side 5 cm joined to a cuboid" yaw={20} faces={[...box([0, 0, 0], 5, 5, 5, BLUE), ...box([5, 0, 0], 5, 5, 5, ORANGE)]} labels={[{ at: [5, -1.6, -0.8], t: '10 cm' }, { at: [-2, 2.5, -0.8], t: '5 cm' }, { at: [11.8, 0, 2.5], t: '5 cm' }]} reach={8.6} />
}

/** A solid of turning: cylinder (r2 = r), cone (r2 = 0), with its measures. */
export function RoundFig({ kind, r, h, rt = 'r', ht = 'h', lt, color = GREEN, size = 260 }: { kind: 'cylinder' | 'cone'; r: number; h: number; rt?: string; ht?: string; lt?: string; color?: string; size?: number }) {
  const d = 0.1 * Math.hypot(2 * r, h)
  const cone = kind === 'cone'
  return (
    <Scene
      title={`${cone ? 'Cone' : 'Cylinder'} with radius ${rt} and height ${ht}`}
      w={size}
      h={size}
      yaw={0}
      pitch={18}
      faces={tube([0, 0, 0], r, cone ? 0 : r, h, color, { opacity: 0.35 })}
      lines={[{ a: [0, 0, 0], b: [0, 0, h], dash: true }, { a: [0, 0, 0], b: [r, 0, 0], color: '#e11d48' }, ...(lt ? [{ a: [r, 0, 0] as V3, b: [0, 0, h] as V3, color: '#1757ac' }] : [])]}
      labels={[{ at: [r / 2, 0, -d * 0.9], t: rt, color: '#be123c' }, { at: [-d, 0, h * 0.45], t: ht }, ...(lt ? [{ at: [r / 2 + d * 1.5, 0, h / 2] as V3, t: lt, color: '#1757ac' }] : [])]}
      reach={0.5 * Math.hypot(2 * r, h) + d}
    />
  )
}

export function SphereFig({ rt = 'r', size = 200 }: { rt?: string; size?: number }) {
  return <Scene title={`Sphere with radius ${rt}`} w={size} h={size} yaw={0} pitch={18} faces={[...sphere([0, 0, 0], 1, ORANGE, { opacity: 0.3 }), { p: ring([0, 0, 0], 1), color: BLUE, opacity: 0.12, edge: '#1757ac' }]} lines={[{ a: [0, 0, 0], b: [1, 0, 0], color: '#e11d48' }]} labels={[{ at: [0.5, 0, 0.16], t: rt, color: '#be123c' }]} reach={1.08} />
}

export function HemisphereFig({ rt = 'r', size = 220, flip }: { rt?: string; size?: number; flip?: boolean }) {
  const s = flip ? -1 : 1
  const faces = sphere([0, 0, 0], 1, PINK, flip ? { to: 0, opacity: 0.4 } : { from: 0, opacity: 0.4 })
  return <Scene title={`Hemisphere with radius ${rt}`} w={size} h={size * 0.75} yaw={0} pitch={22} centre={[0, 0, 0.4 * s]} reach={0.95} faces={[...faces, { p: ring([0, 0, 0], 1), color: YELLOW, opacity: 0.45, edge: EDGE }]} lines={[{ a: [0, 0, 0], b: [1, 0, 0], color: '#e11d48' }]} labels={[{ at: [0.5, 0, 0.13], t: rt, color: '#be123c' }]} />
}

/** A sphere that fits exactly into a cylinder. */
export function SphereInCylinder({ size = 240 }: { size?: number }) {
  return <Scene title="Sphere of radius r inside a cylinder of radius r and height 2r" w={size} h={size} yaw={0} pitch={14} faces={[...sphere([0, 0, 0], 1, ORANGE, { layer: 0 }), ...tube([0, 0, -1], 1, 1, 2, GLASS, { opacity: 0.2, layer: 1 })]} labels={[{ at: [1.32, 0, 0], t: '2r' }, { at: [0.5, 0, 1.28], t: 'r' }]} lines={[{ a: [0, 0, 1], b: [1, 0, 1], color: '#e11d48' }, { a: [1.12, 0, -1], b: [1.12, 0, 1] }]} reach={1.65} />
}

const sq = (r: number, z = 0): V3[] => ring([0, 0, z], r, 4, Math.PI / 4)

export function PyramidInCylinder({ size = 260 }: { size?: number }) {
  return <Scene title="Square pyramid inside a cylinder" w={size} h={size} yaw={12} pitch={24} turn faces={[...tube([0, 0, 0], 1, 0, 1.9, ORANGE, { n: 4, edge: EDGE, turn: Math.PI / 4, layer: 0 }), ...tube([0, 0, 0], 1, 1, 1.9, GLASS, { opacity: 0.2, layer: 1 })]} />
}

/** The base of that pyramid, seen from above. */
export function SquareInCircle() {
  const p = sq(1).map(([x, y]) => `${110 + 85 * x},${110 - 85 * y}`)
  return (
    <svg viewBox="0 0 220 220" className="svgbox" role="img" aria-label="Square with its corners on a circle; the diagonal is 2r" style={{ maxWidth: 220, touchAction: 'auto', background: '#fff', borderRadius: 12, border: '1px solid var(--line)', margin: '8px 0' }}>
      <circle cx={110} cy={110} r={85} fill={GREEN} fillOpacity={0.2} stroke={EDGE} />
      <polygon points={p.join(' ')} fill={ORANGE} fillOpacity={0.5} stroke={EDGE} strokeWidth={2} />
      <line x1={110 - 60.1} y1={110 + 60.1} x2={110 + 60.1} y2={110 - 60.1} stroke="#e11d48" strokeWidth={2.5} />
      <g fontSize={15} fontWeight={700} textAnchor="middle" paintOrder="stroke" stroke="#fff" strokeWidth={4}>
        <text x={97} y={102} fill="#be123c">
          2r
        </text>
        <text x={110} y={186} fill={EDGE}>
          a
        </text>
        <text x={184} y={115} fill={EDGE}>
          a
        </text>
      </g>
    </svg>
  )
}

/** A cone-shaped cup, filled up to a part k of its depth. */
export function CupFig({ k, size = 240, turn }: { k: number; size?: number; turn?: boolean }) {
  return <Scene title={`Cone-shaped cup, filled to ${Math.round(100 * k)} percent of its depth`} w={size} h={size} yaw={0} pitch={16} turn={turn} faces={[...(k > 0 ? tube([0, 0, 0], 0, 0.7 * k, 2 * k, BLUE, { layer: 0, topColor: '#84b9f3' }) : []), ...tube([0, 0, 0], 0, 0.7, 2, GLASS, { opacity: 0.2, layer: 1 })]} centre={[0, 0, 1]} reach={1.25} />
}

export function PackingFig({ kind, size = 220 }: { kind: 'A' | 'B' | 'C'; size?: number }) {
  return <Scene title={`Packing ${kind}: two layers of balls`} w={size} h={size * 0.85} pitch={30} yaw={24} turn balls={packing(kind)} />
}

/** World map strips between latitudes 0°, 30°, 60° and 90°: two different cylinder maps. */
export function MapStrips() {
  const lat = [0, 30, 60, 90]
  const maps = [
    { name: 'Projected sideways', y: (t: number) => 46.2 * Math.sin((t * Math.PI) / 180) },
    { name: 'The map in Fig. 14.13', y: (t: number) => (46.2 * t * Math.PI) / 180 },
  ]
  return (
    <svg viewBox="0 0 360 322" className="svgbox" role="img" aria-label="Two world maps with lines of latitude. On the first the lines get closer near the poles. On the second they are evenly spaced." style={{ maxWidth: 360, touchAction: 'auto', background: '#fff', borderRadius: 12, border: '1px solid var(--line)', margin: '8px 0' }}>
      {maps.map((m, i) => {
        const c = i === 0 ? 76 : 236
        return (
          <g key={m.name}>
            <text x={14} y={c - m.y(90) - 12} fontSize={14} fontWeight={700} fill={EDGE}>
              {m.name}
            </text>
            {[1, -1].map((s) =>
              [0, 1, 2].map((k) => {
                const [a, b] = [m.y(lat[k]), m.y(lat[k + 1])]
                return <rect key={`${s}${k}`} x={14} width={290} y={s > 0 ? c - b : c + a} height={b - a} fill={[GREEN, BLUE, ORANGE][k]} fillOpacity={0.35} stroke={EDGE} strokeWidth={0.8} />
              }),
            )}
            {(i === 0 ? [60, 30, 0, -30, -60] : [90, 60, 30, 0, -30, -60, -90]).map((t) => (
              <text key={t} x={310} y={c - Math.sign(t) * m.y(Math.abs(t)) + 4} fontSize={11.5} fill={EDGE}>
                {Math.abs(t)}°{t > 0 ? ' N' : t < 0 ? ' S' : ''}
              </text>
            ))}
          </g>
        )
      })}
    </svg>
  )
}
