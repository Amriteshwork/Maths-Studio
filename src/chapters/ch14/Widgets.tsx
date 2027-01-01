import { useEffect, useRef, useState } from 'react'
import { Scene } from '../../components/Scene'
import { Table } from '../../components/Table'
import { M } from '../../components/Tex'
import { Slider, Widget } from '../../components/ui'
import { fmt } from '../../lib/math'
import { SERIES } from '../../lib/palette'
import { box, EDGE, ring, sphere, tube, type Face, type V3 } from '../../lib/solid'
import { CupFig, PackingFig } from './figures'
import { foldedNet, stack, threePyramids, unrolled } from './shapes'

const [BLUE, ORANGE, GREEN, YELLOW, PINK, , VIOLET] = SERIES
const good = { color: 'var(--good)', fontWeight: 600 }
const big = (n: number, dp = 0) => n.toLocaleString('en-IN', { maximumFractionDigits: dp })

/** A number that glides to its new value. */
function useGlide(target: number, ms = 900) {
  const [v, setV] = useState(target)
  const at = useRef(target)
  useEffect(() => {
    const from = at.current
    const t0 = performance.now()
    let id = requestAnimationFrame(function step(t) {
      const k = Math.min(1, Math.max(0, (t - t0) / ms))
      at.current = from + (target - from) * k
      setV(at.current)
      if (k < 1) id = requestAnimationFrame(step)
    })
    return () => cancelAnimationFrame(id)
  }, [target, ms])
  return v
}

/* ---------------- 14.1 ---------------- */

export function NetFolder() {
  const [l, setL] = useState(4)
  const [w, setW] = useState(3)
  const [h, setH] = useState(2)
  const [t, setT] = useState(0)
  const k = useGlide(t, 700)
  return (
    <Widget title="Fold the net">
      <div className="grid2">
        <Scene title="Net of a cuboid that folds up" turn yaw={10} pitch={48} w={420} h={330} faces={foldedNet(l, w, h, k)} centre={[l / 2 + ((1 - k) * l) / 2, w / 2, (k * h) / 2]} reach={(1 - k) * (l + h + 1) + k * (0.55 * Math.hypot(l, w, h) + 1)} />
        <div>
          <Slider label="length l" min={1} max={6} value={l} onChange={setL} />
          <Slider label="width w" min={1} max={6} value={w} onChange={setW} />
          <Slider label="height h" min={1} max={6} value={h} onChange={setH} />
          <button className="btn primary" onClick={() => setT(t ? 0 : 1)}>
            {t ? 'Unfold' : 'Fold it up'}
          </button>
          <p>
            🟦 top and bottom: <M tex={`2 \\times ${l} \\times ${w} = ${2 * l * w}`} />
            <br />
            🟧 front and back: <M tex={`2 \\times ${l} \\times ${h} = ${2 * l * h}`} />
            <br />
            🟩 left and right: <M tex={`2 \\times ${w} \\times ${h} = ${2 * w * h}`} />
          </p>
          <p aria-live="polite" style={good}>
            Total surface area: {2 * (l * w + l * h + w * h)} square units
          </p>
        </div>
      </div>
    </Widget>
  )
}

export function CubeFiller() {
  const [l, setL] = useState(5)
  const [w, setW] = useState(3)
  const [h, setH] = useState(4)
  const [n, setN] = useState(1)
  const k = Math.min(n, h)
  const cubes = Array.from({ length: k }, (_, z) => Array.from({ length: l * w }, (_, i) => box([i % l, Math.floor(i / l), z], 1, 1, 1, z === k - 1 ? ORANGE : BLUE))).flat(2)
  return (
    <Widget title="Fill a box with unit cubes">
      <div className="grid2">
        <Scene title={`${k} layers of ${l} times ${w} unit cubes in a box`} turn w={420} h={330} faces={cubes} lines={[[0, 0], [l, 0], [l, w], [0, w]].map(([x, y]) => ({ a: [x, y, 0] as V3, b: [x, y, h] as V3, dash: true, color: '#8a90a8' }))} centre={[l / 2, w / 2, h / 2]} reach={0.5 * Math.hypot(l, w, h)} />
        <div>
          <Slider label="length l" min={1} max={6} value={l} onChange={setL} />
          <Slider label="width w" min={1} max={6} value={w} onChange={setW} />
          <Slider label="height h" min={1} max={6} value={h} onChange={setH} />
          <Slider label="layers filled" min={1} max={h} value={k} onChange={setN} />
          <p>
            One layer: <M tex={`${l} \\times ${w} = ${l * w}`} /> cubes.
          </p>
          <p aria-live="polite" style={k === h ? good : undefined}>
            {k} {k === 1 ? 'layer' : 'layers'}: {l * w * k} cubes.{k === h ? ` The box is full: V = l × w × h = ${l * w * h}.` : ' Keep filling!'}
          </p>
        </div>
      </div>
    </Widget>
  )
}

export function SameVolume() {
  const [l, setL] = useState(9)
  const [w, setW] = useState(6)
  const h = 216 / (l * w)
  const s = 2 * (l * w + w * h + h * l)
  const cube = l === 6 && w === 6
  return (
    <Widget title="Same volume, different surface">
      <div className="grid2">
        <Scene title={`Cuboid ${l} by ${w} by ${fmt(h)}`} turn w={420} h={320} faces={box([0, 0, 0], l, w, h, ORANGE)} reach={Math.max(9, 0.5 * Math.hypot(l, w, h))} />
        <div>
          <p>The volume always stays 216 cm³. The height adjusts itself.</p>
          <Slider label="length, cm" min={2} max={18} value={l} onChange={setL} />
          <Slider label="width, cm" min={2} max={18} value={w} onChange={setW} />
          <p>
            height = <M tex={`\\frac{216}{${l} \\times ${w}}`} /> {Math.abs(h * 100 - Math.round(h * 100)) < 1e-9 ? '=' : '≈'} {fmt(h)} cm
          </p>
          <p aria-live="polite" style={cube ? good : { fontWeight: 600 }}>
            Surface area: {fmt(s, 1)} cm².{cube ? ' This is the cube, and the smallest possible value.' : ` That is ${fmt(s - 216, 1)} cm² more than the cube needs.`}
          </p>
        </div>
      </div>
    </Widget>
  )
}

const PAINT = [YELLOW, BLUE, GREEN, ORANGE]

export function PaintedCube() {
  const [n, setN] = useState(5)
  const [gap, setGap] = useState(0)
  const [show, setShow] = useState<number | null>(null)
  const edge = (i: number) => (i === 0 || i === n - 1 ? 1 : 0)
  const u = 1 + gap
  const faces: Face[] = []
  for (let x = 0; x < n; x++)
    for (let y = 0; y < n; y++)
      for (let z = 0; z < n; z++) {
        const k = edge(x) + edge(y) + edge(z)
        if (show === null || show === k) faces.push(...box([x * u, y * u, z * u], 1, 1, 1, PAINT[k]))
      }
  const m = n - 2
  const counts = [m ** 3, 6 * m * m, 12 * m, 8]
  const size = (n - 1) * u + 1
  return (
    <Widget title="The painted cube">
      <div className="grid2">
        <Scene title={`Cube of ${n} by ${n} by ${n} small cubes, coloured by the number of painted faces`} turn w={420} h={380} faces={faces} centre={[size / 2, size / 2, size / 2]} reach={0.87 * size} />
        <div>
          <Slider label="side n" min={3} max={6} value={n} onChange={setN} />
          <Slider label="pull apart" min={0} max={1} step={0.1} value={gap} onChange={setGap} display="" />
          <div className="row">
            <button className={`btn small ${show === null ? 'on' : ''}`} onClick={() => setShow(null)}>
              All
            </button>
            {[3, 2, 1, 0].map((k) => (
              <button key={k} className={`btn small ${show === k ? 'on' : ''}`} onClick={() => setShow(k)}>
                <span aria-hidden style={{ display: 'inline-block', width: 12, height: 12, borderRadius: 3, background: PAINT[k], marginRight: 6 }} />
                {k} painted
              </button>
            ))}
          </div>
          <Table
            head={['Painted faces', 'Where?', 'How many?']}
            rows={[
              ['3', 'corners', '8'],
              ['2', 'edges', `12 × ${m} = ${counts[2]}`],
              ['1', 'faces', `6 × ${m} × ${m} = ${counts[1]}`],
              ['0', 'inside', `${m} × ${m} × ${m} = ${counts[0]}`],
            ]}
          />
          <p aria-live="polite">
            Check: {counts[3]} + {counts[2]} + {counts[1]} + {counts[0]} = {n ** 3} = {n}³ ✓
          </p>
        </div>
      </div>
    </Widget>
  )
}

/* ---------------- 14.2 ---------------- */

export function Unroll() {
  const [r, setR] = useState(2)
  const [h, setH] = useState(5)
  const [t, setT] = useState(0)
  return (
    <Widget title="Unroll a cylinder">
      <div className="grid2">
        <Scene title="Curved surface of a cylinder that opens to a rectangle" turn w={420} h={320} yaw={8} pitch={24} faces={unrolled(r, h, t, GREEN)} centre={[0, -r * (1 - t), h / 2]} reach={Math.max(Math.hypot(h / 2, t * Math.PI * r + (1 - t) * r) + 0.6, 4.6)} />
        <div>
          <Slider label="radius r" min={1} max={4} step={0.5} value={r} onChange={setR} />
          <Slider label="height h" min={1} max={8} step={0.5} value={h} onChange={setH} />
          <Slider label="unroll" min={0} max={1} step={0.02} value={t} onChange={setT} display={`${Math.round(t * 100)}%`} />
          <p>
            {t > 0.97 ? 'A rectangle! Its sides are the circumference and the height:' : 'Pull the slider to 100%.'}
          </p>
          {t > 0.97 && <M block tex={`2\\pi r \\times h = 2\\pi \\times ${r} \\times ${h} = ${fmt(2 * r * h)}\\pi`} />}
        </div>
      </div>
    </Widget>
  )
}

export function SlantedStack() {
  const [n, setN] = useState(12)
  const [s, setS] = useState(0)
  return (
    <Widget title="A stack of khakhras">
      <Scene title="Stack of round slices that can be pushed sideways" turn w={460} h={320} pitch={16} yaw={4} faces={stack(n, () => 1.5, 3.4, s, YELLOW)} centre={[0, 0, 1.7]} reach={2.7} />
      <Slider label="number of slices" min={4} max={40} value={n} onChange={setN} />
      <Slider label="push sideways" min={0} max={2.4} step={0.1} value={s} onChange={setS} display="" />
      <p>
        Each slice has the area <M tex="\pi r^2" />. Pushing the stack changes its shape, but not the slices and not the height. So the volume stays <M tex="\pi r^2 h" />.
      </p>
    </Widget>
  )
}

export function CylinderLab() {
  const [a, setA] = useState(1)
  const [b, setB] = useState(1)
  return (
    <Widget title="Radius or height: which matters more?">
      <div className="grid2">
        <Scene title="Original cylinder in green and changed cylinder in orange" w={420} h={320} pitch={14} yaw={0} faces={[...tube([-3.2, 0, 0], 1, 1, 2, GREEN), ...tube([2, 0, 0], a, a, 2 * b, ORANGE)]} centre={[0, 0, 2.6]} reach={4.3} />
        <div>
          <p>🟩 before, 🟧 after</p>
          <Slider label="radius ×" min={0.5} max={3} step={0.5} value={a} onChange={setA} />
          <Slider label="height ×" min={0.5} max={3} step={0.5} value={b} onChange={setB} />
          <Table
            head={['', 'is multiplied by']}
            rows={[
              ['Curved surface area', `${a} × ${b} = ${fmt(a * b, 3)}`],
              ['Volume', `${a} × ${a} × ${b} = ${fmt(a * a * b, 3)}`],
            ]}
          />
          <p aria-live="polite" style={{ fontWeight: 600 }}>
            {a === 2 && b === 0.5 ? 'This is Question 1 of Exercise Set 14.2: the curved surface stays the same, but the volume doubles.' : 'The radius counts twice in the volume, because the base is πr².'}
          </p>
        </div>
      </div>
    </Widget>
  )
}

/* ---------------- 14.3 ---------------- */

export function ConeMaker() {
  const [r, setR] = useState(3)
  const [l, setL] = useState(5)
  const R = Math.min(r, l - 0.5)
  const h = Math.sqrt(l * l - R * R)
  const deg = (360 * R) / l
  const k = 105 / 8
  const a = (deg * Math.PI) / 180
  const p = (t: number) => `${130 + l * k * Math.sin(t)},${120 - l * k * Math.cos(t)}`
  return (
    <Widget title="From a flat sector to a cone">
      <div className="grid2">
        <svg viewBox="0 0 260 240" className="svgbox" role="img" aria-label={`Sector with radius ${l} and angle ${fmt(deg, 0)} degrees`} style={{ maxWidth: 320, touchAction: 'auto', background: '#fff', borderRadius: 12, border: '1px solid var(--line)' }}>
          <circle cx={130} cy={120} r={l * k} fill="none" stroke="#8a90a8" strokeDasharray="4 4" />
          <path d={`M130,120 L${p(-a / 2)} A${l * k},${l * k} 0 ${deg > 180 ? 1 : 0} 1 ${p(a / 2)} Z`} fill={ORANGE} fillOpacity={0.45} stroke={EDGE} strokeWidth={2} />
          <path d={`M${p(-a / 2)} A${l * k},${l * k} 0 ${deg > 180 ? 1 : 0} 1 ${p(a / 2)}`} fill="none" stroke="#e11d48" strokeWidth={4} />
          <text x={130} y={234} textAnchor="middle" fontSize={13} fill={EDGE}>
            red arc = 2πr
          </text>
        </svg>
        <Scene title="The cone made from this sector" turn w={320} h={290} yaw={0} pitch={14} faces={tube([0, 0, 0], R, 0, h, ORANGE, { opacity: 0.5 })} lines={[{ a: [0, 0, 0], b: [0, 0, h], dash: true }, { a: [0, 0, 0], b: [R, 0, 0], color: '#e11d48' }, { a: [R, 0, 0], b: [0, 0, h], color: '#1757ac' }]} labels={[{ at: [-0.45, 0, h * 0.4], t: 'h' }, { at: [R / 2, 0, -0.5], t: 'r', color: '#be123c' }, { at: [R / 2 + 0.6, 0, h / 2], t: 'l', color: '#1757ac' }]} centre={[0, 0, h / 2]} reach={5.4} />
      </div>
      <Slider label="radius r of the base" min={1} max={7} step={0.5} value={R} onChange={setR} />
      <Slider label="slant length l" min={2} max={8} step={0.5} value={l} onChange={setL} />
      <p aria-live="polite">
        Angle of the sector: <M tex={`360^\\circ \\times \\frac{${R}}{${l}}`} /> ≈ {fmt(deg, 1)}°. Height: <M tex={`\\sqrt{${fmt(l * l)} - ${fmt(R * R)}} \\approx ${fmt(h)}`} />. Curved surface area: <M tex={`\\pi r l = ${fmt(R * l)}\\pi`} />.
      </p>
      <p className="muted small">Make r almost as large as l. The cone becomes flat, and the sector almost a full circle.</p>
    </Widget>
  )
}

export function SaltPour() {
  const [n, setN] = useState(0)
  const v = useGlide(n)
  const [r, h] = [1, 2.4]
  return (
    <Widget title="How many cones fill the cylinder?">
      <div className="grid2">
        <Scene title={`Cone of salt and a cylinder with ${n} thirds of salt`} w={420} h={300} pitch={12} yaw={0} faces={[...tube([-1.5, 0, 0], 0, r, h, '#9fb4d6', { opacity: 0.2, layer: 1 }), ...(v === n && n < 3 ? tube([-1.5, 0, 0], 0, r, h, YELLOW, { layer: 0 }) : []), ...(v > 0 ? tube([1.5, 0, 0], r, r, (h * v) / 3, YELLOW, { layer: 0 }) : []), ...tube([1.5, 0, 0], r, r, h, '#9fb4d6', { opacity: 0.2, layer: 1 })]} centre={[0, 0, h / 2]} reach={2.1} />
        <div>
          <p>The cone and the cylinder have the same base radius and the same height. Before you start: guess how many cones of salt we need.</p>
          <div className="row">
            <button className="btn primary" disabled={n === 3} onClick={() => setN(n + 1)}>
              Empty the cone into the cylinder
            </button>
            <button className="btn" onClick={() => setN(0)}>
              Start again
            </button>
          </div>
          <p aria-live="polite" style={n === 3 ? good : undefined}>
            {['The cylinder is empty.', '1 cone: one third full.', '2 cones: two thirds full.', '3 cones: full to the brim! So a cone is one third of its cylinder.'][n]}
          </p>
        </div>
      </div>
    </Widget>
  )
}

export function SliceLab() {
  const [n, setN] = useState(5)
  const hi = ((n + 1) * (2 * n + 1)) / (6 * n * n)
  const lo = ((n - 1) * (2 * n - 1)) / (6 * n * n)
  return (
    <Widget title="Why one third? Cut the cone into slices">
      <div className="grid2">
        <Scene title={`Cone built from ${n} round slices`} turn w={420} h={320} yaw={0} pitch={14} faces={stack(n, (k) => (1.5 * (n - k)) / n, 3, 0, ORANGE)} centre={[0, 0, 1.5]} reach={2.1} />
        <div>
          <Slider label="slices n" min={2} max={60} value={n} onChange={setN} />
          <p>Each slice is a flat cylinder. This tower is a little larger than the cone. Without its lowest slice, and moved down by one step, it is a little smaller.</p>
          <p aria-live="polite">
            The cone lies between <b>{lo.toFixed(4)}</b> and <b>{hi.toFixed(4)}</b> of the cylinder.
          </p>
          <p className="muted small">The two numbers differ by exactly 1/n. Both come closer and closer to 1/3 = 0.3333… The full proof is under “Gaps filled” in the solutions.</p>
        </div>
      </div>
    </Widget>
  )
}

export function HalfCup() {
  const [k, setK] = useState(50)
  const q = k / 100
  return (
    <Widget title="The half-full cup that is not half full">
      <div className="grid2">
        <CupFig k={q} size={300} turn />
        <div>
          <Slider label="depth of the water" min={0} max={100} value={k} onChange={setK} display={`${k}%`} />
          <p>At this depth, the water has {k}% of the depth and also {k}% of the radius of the cup.</p>
          <M block tex={`${q} \\times ${q} \\times ${q} = ${fmt(q ** 3, 4)}`} />
          <p aria-live="polite" style={k === 50 || k === 79 ? good : undefined}>
            The cup is {fmt(100 * q ** 3, 1)}% full.{k === 50 ? ' Half the depth is only one eighth of the volume!' : k === 79 ? ' So this is about half of the volume.' : ''}
          </p>
          <p className="muted small">At which depth is the cup really half full?</p>
        </div>
      </div>
    </Widget>
  )
}

/* ---------------- 14.4 ---------------- */

export function PyramidLab() {
  const [n, setN] = useState(4)
  const [h, setH] = useState(3)
  const [s, setS] = useState(0)
  const N = n > 12 ? 48 : n
  const area = (N / 2) * 4 * Math.sin((2 * Math.PI) / N)
  const name = n > 12 ? 'a circle: this is a cone' : n === 3 ? 'a triangle' : n === 4 ? 'a square' : `a polygon with ${n} sides`
  return (
    <Widget title="One formula for every base">
      <div className="grid2">
        <Scene title={`Pyramid whose base is ${name}`} turn w={420} h={330} yaw={12} faces={tube([0, 0, 0], 2, 0, h, n > 12 ? ORANGE : BLUE, { n: N, edge: n > 12 ? undefined : EDGE, turn: n === 4 ? Math.PI / 4 : 0.3, shift: [s, 0] })} centre={[0, 0, 1.6]} reach={3.4} />
        <div>
          <Slider label="sides of the base" min={3} max={13} value={n} onChange={setN} display={n > 12 ? 'circle' : n} />
          <Slider label="height" min={1} max={4} step={0.5} value={h} onChange={setH} />
          <Slider label="move the apex sideways" min={0} max={2} step={0.1} value={s} onChange={setS} display="" />
          <p>The base is {name}.</p>
          <p aria-live="polite">
            <M tex={`\\frac{1}{3} \\times ${fmt(area)} \\times ${h} ${Math.abs(area * 100 - Math.round(area * 100)) < 1e-9 && Number.isInteger((area * h * 100) / 3) ? '=' : '\\approx'} ${fmt((area * h) / 3)}`} />
          </p>
          <p className="muted small">When you move the apex sideways at the same height, every slice only moves. The volume does not change.</p>
        </div>
      </div>
    </Widget>
  )
}

export function ThreePyramids() {
  const [g, setG] = useState(0)
  return (
    <Widget title="Three pyramids make a cube">
      <div className="grid2">
        <Scene title="Cube cut into three equal square pyramids" turn w={420} h={330} yaw={-32} faces={threePyramids(g)} centre={[(1 + g) / 2, (1 + g) / 2, (1 + g) / 2]} reach={1.75} />
        <div>
          <Slider label="pull apart" min={0} max={1} step={0.05} value={g} onChange={setG} display="" />
          <p>
            Choose one corner of a cube. Join it to the three faces that do not touch it. We get three pyramids of exactly the same shape, and together they fill the cube.
          </p>
          <p>
            Each has a square base of area <M tex="a^2" /> and the height <M>a</M>. So each has the volume <M tex="\frac{1}{3} \times a^2 \times a" />.
          </p>
        </div>
      </div>
    </Widget>
  )
}

/* ---------------- 14.5 ---------------- */

export function HatBox() {
  const [z, setZ] = useState(0)
  const d = 0.2
  const rho = Math.sqrt(1 - z * z)
  return (
    <Widget title="A sphere in a tight cylinder">
      <div className="grid2">
        <Scene
          title="Sphere with a narrow belt, and the belt at the same height on the cylinder"
          turn
          w={420}
          h={330}
          yaw={0}
          pitch={12}
          faces={[
            ...sphere([-1.25, 0, 0], 1, ORANGE, { to: z - d / 2, rows: 10, n: 30 }),
            ...sphere([-1.25, 0, 0], 1, VIOLET, { from: z - d / 2, to: z + d / 2, rows: 2, n: 30 }),
            ...sphere([-1.25, 0, 0], 1, ORANGE, { from: z + d / 2, rows: 10, n: 30 }),
            ...tube([1.25, 0, -1], 1, 1, 1 + z - d / 2, GREEN, { layer: 0, edge: undefined, top: false }),
            ...tube([1.25, 0, z - d / 2], 1, 1, d, VIOLET, { layer: 1, top: false, bottom: false }),
            ...tube([1.25, 0, z + d / 2], 1, 1, 1 - z - d / 2, GREEN, { layer: 2, bottom: false }),
          ]}
          centre={[0, 0, 0]}
          reach={1.9}
        />
        <div>
          <Slider label="height of the belt" min={-0.85} max={0.85} step={0.05} value={z} onChange={setZ} display="" />
          <p>
            Near the poles the belt on the sphere is <b>shorter</b>, but it is also <b>more slanted</b>, and so wider. The two effects cancel.
          </p>
          <Table
            head={['Belt', 'on the sphere', 'on the cylinder']}
            rows={[
              ['length', `${fmt(rho)} × 2πr`, '1 × 2πr'],
              ['width', `${fmt(1 / rho)} × thickness`, '1 × thickness'],
              ['area', '1 × 2πr × thickness', '1 × 2πr × thickness'],
            ]}
          />
          <p>
            All the belts together: sphere = curved surface of the cylinder = <M tex="2\pi r \times 2r = 4\pi r^2" />.
          </p>
        </div>
      </div>
    </Widget>
  )
}

export function SphereSlices() {
  const [y, setY] = useState(50)
  const q = y / 100
  const s = Math.sqrt(1 - q * q)
  const disc = (x: number, r: number, c: string): Face => ({ p: ring([x, 0, q], r), color: c, edge: EDGE, layer: 2 })
  return (
    <Widget title="Hemisphere = cylinder − cone">
      <Scene
        title="A hemisphere, and a cylinder with a cone cut out, sliced at the same height"
        turn
        w={520}
        h={280}
        yaw={0}
        pitch={24}
        faces={[
          ...sphere([-1.25, 0, 0], 1, PINK, { from: 0, opacity: 0.3, layer: 1 }),
          ...tube([1.25, 0, 0], 1, 1, 1, GREEN, { opacity: 0.18, layer: 1 }),
          ...(q > 0 ? tube([1.25, 0, 0], 0, q, q, ORANGE, { opacity: 0.5, layer: 1, top: false }) : []),
          ...tube([1.25, 0, q], q, 1, 1 - q, ORANGE, { opacity: 0.45, layer: 4, bottom: false, top: false }),
          disc(-1.25, s, PINK),
          disc(1.25, 1, GREEN),
          ...(q > 0 ? [{ ...disc(1.25, q, '#ffffff'), layer: 3 }] : []),
        ]}
        centre={[0, 0, 0.45]}
        reach={1.55}
      />
      <Slider label="height of the cut" min={0} max={99} value={y} onChange={setY} display={`${fmt(q)} r`} />
      <p aria-live="polite">
        Pink disc: <M tex={`\\pi(r^2 - ${fmt(q)}^2r^2) = ${fmt(1 - q * q, 4)}\\pi r^2`} />. Green ring: <M tex={`\\pi r^2 - \\pi \\times ${fmt(q)}^2r^2 = ${fmt(1 - q * q, 4)}\\pi r^2`} />. <b>They are equal at every height.</b>
      </p>
      <p>
        So the two solids have the same volume: <M tex="\pi r^2 \times r - \frac{1}{3}\pi r^2 \times r = \frac{2}{3}\pi r^3" />. A whole sphere has twice as much: <M tex="\frac{4}{3}\pi r^3" />.
      </p>
    </Widget>
  )
}

export function GrowSphere() {
  const [x, setX] = useState(10)
  const k = 1 + x / 100
  return (
    <Widget title="A small change of the radius">
      <div className="grid2">
        <Scene title={`Sphere of radius 1 and sphere of radius ${fmt(k)}`} w={360} h={240} yaw={0} pitch={10} balls={[{ at: [-2, 0, 0], r: 1, color: BLUE }, { at: [1.6, 0, 0], r: k, color: ORANGE }]} centre={[0, 0, 0]} reach={2.1} />
        <div>
          <Slider label="radius grows by" min={0} max={100} value={x} onChange={setX} display={`${x}%`} />
          <Table
            head={['', 'multiplied by', 'grows by']}
            rows={[
              ['radius', fmt(k), `${x}%`],
              ['surface area', `${fmt(k)}² = ${fmt(k * k, 4)}`, `${fmt(100 * (k * k - 1))}%`],
              ['volume', `${fmt(k)}³ = ${fmt(k ** 3, 6)}`, `${fmt(100 * (k ** 3 - 1), 4)}%`],
            ]}
          />
          <p aria-live="polite" style={{ fontWeight: 600 }}>
            {x === 100 ? 'Double radius: 4 times the surface, and 8 times the volume!' : x === 20 ? 'The volume grows by 72.8%. Do you recognise this number from Question 7?' : x === 10 ? 'The volume grows by exactly 33.1%.' : 'The volume always grows fastest.'}
          </p>
        </div>
      </div>
    </Widget>
  )
}

/* ---------------- 14.6 ---------------- */

export function Golgappas() {
  const [guess, setGuess] = useState('')
  const [r, setR] = useState(1.5)
  const [f, setF] = useState(60)
  const one = (4 / 3) * Math.PI * r ** 3
  const n = (5000 * Math.PI) / (one * (f / 100))
  const g = Number(guess.replace(/[,\s]/g, ''))
  return (
    <Widget title="Lallan’s golgappa stall">
      <label>
        First, your guess: how many golgappas can he serve?{' '}
        <input className="textin" inputMode="numeric" value={guess} onChange={(e) => setGuess(e.target.value)} placeholder="your guess" />
      </label>
      {g > 0 && (
        <div className="fadein">
          <p>The vessel holds π × 10² × 50 ≈ {big(5000 * Math.PI)} cm³ of pani. Now choose your assumptions:</p>
          <Slider label="radius of a golgappa" min={1} max={2.5} step={0.05} value={r} onChange={setR} display={`${fmt(r)} cm`} />
          <Slider label="part filled with pani" min={30} max={100} step={5} value={f} onChange={setF} display={`${f}%`} />
          <p>
            One golgappa holds {fmt(one)} × {fmt(f / 100)} ≈ {fmt(one * (f / 100), 1)} cm³ of pani.
          </p>
          <p aria-live="polite" style={good}>
            He can serve about {big(Math.round(n / 10) * 10)} golgappas.{' '}
            {g / n > 2 ? 'Your guess was too high.' : n / g > 2 ? 'Your guess was too low.' : 'Your guess was good!'}
          </p>
          <p className="muted small">Change the radius from 1.5 cm to 1.75 cm. Such a small change has a large effect, because the radius is cubed.</p>
        </div>
      )}
    </Widget>
  )
}

const PACK = {
  A: { name: 'A: one above the other', n: 1687500, how: '150 × 150 balls in each of 75 layers' },
  B: { name: 'B: in the hollows of squares', n: 2346952, how: '105 layers, with 150 × 150 and 149 × 149 balls in turn' },
  C: { name: 'C: in the hollows of triangles', n: 2346874, how: '91 layers, with 25,864 and 25,714 balls in turn' },
}

export function PackingLab() {
  const [k, setK] = useState<'A' | 'B' | 'C'>('A')
  const p = PACK[k]
  const part = (p.n * 36 * Math.PI) / (900 * 900 * 450)
  return (
    <Widget title="Packing tennis balls">
      <div className="row">
        {(['A', 'B', 'C'] as const).map((x) => (
          <button key={x} className={`btn small ${x === k ? 'on' : ''}`} onClick={() => setK(x)}>
            {PACK[x].name}
          </button>
        ))}
      </div>
      <div className="grid2">
        <PackingFig key={k} kind={k} size={340} />
        <div>
          <p>Classroom: 900 cm × 900 cm × 450 cm. Balls: radius 3 cm.</p>
          <p>{p.how}.</p>
          <p aria-live="polite" style={good}>
            About {big(p.n)} balls. They fill {fmt(100 * part, 0)}% of the room.
          </p>
          <p className="muted small">No packing of equal balls fills more than about 74% of a large space. Kepler guessed this in 1611. It was proved only in 1998!</p>
        </div>
      </div>
    </Widget>
  )
}

const GLOBES = [
  { name: 'Volleyball', r: 0.105, t: '10.5 cm' },
  { name: 'Moon', r: 1737000, t: '1,737 km' },
  { name: 'Earth', r: 6370000, t: '6,370 km' },
  { name: 'Jupiter', r: 69900000, t: '69,900 km' },
]

export function StringGap() {
  const [i, setI] = useState(0)
  const [x, setX] = useState(1)
  const g = GLOBES[i]
  const gap = x / (2 * Math.PI)
  return (
    <Widget title="A longer string around the Earth">
      <div className="row">
        {GLOBES.map((b, k) => (
          <button key={b.name} className={`btn small ${k === i ? 'on' : ''}`} onClick={() => setI(k)}>
            {b.name}
          </button>
        ))}
      </div>
      <Slider label="extra string" min={0.5} max={5} step={0.5} value={x} onChange={setX} display={`${x} m`} />
      <p>
        {g.name}: radius {g.t}. Around the equator we need about {big(Number((2 * Math.PI * g.r).toPrecision(3)), 2)} m of string. We add {x} m.
      </p>
      <p aria-live="polite" style={good}>
        The string is {fmt(100 * gap, 1)} cm above the ground.
      </p>
      <p className="muted small">Change the ball. What happens to the gap?</p>
    </Widget>
  )
}

