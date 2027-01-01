import { useState } from 'react'
import { Plane, type Seg } from '../../components/Plane'
import { Table } from '../../components/Table'
import { M } from '../../components/Tex'
import { Slider, Widget } from '../../components/ui'
import { dist, turn, type Pt } from '../../lib/geo'
import { rand } from '../../lib/math'
import { SERIES } from '../../lib/palette'
import { co, dist2, nice, rootTex, where } from '../../lib/points'
import { DOORS, rect, Room, Screen } from './figures'
import { BED, corners, door, doorHits, inRoomDoor, overlap, SHOWER, WARDROBE, type Box, type Hinge } from './room'

const [BLUE, ORANGE, GREEN, , , DEEP, VIOLET, RED] = SERIES
type Pts = Record<string, Pt>
const good = { color: 'var(--good)' }
/** State for a set of points that can be dragged. */
function usePts(start: Pts) {
  const [pts, set] = useState(start)
  return [pts, (n: string, p: Pt) => set((o) => ({ ...o, [n]: p })), set] as const
}
const par = (n: number) => (n < 0 ? `(${n})` : String(n))

/** Look up the corners of the things in the room. */
export function RoomExplorer() {
  const things: Record<string, { names: string[]; p: Pt[]; say: string }> = {
    Bed: { names: ['S₁', 'S₂', 'S₃', 'S₄'], p: corners(BED), say: 'The bed is 6 ft long and 3 ft wide. S₁ is half a foot from the wall, because of the headboard.' },
    Wardrobe: { names: ['W₁', 'W₂', 'W₃', 'W₄'], p: corners(WARDROBE), say: 'The wardrobe is 4 ft wide and 2 ft deep. It stands against the wall on the x-axis.' },
    'Room door': { names: ['D₁', 'R₁'], p: [[8, 0], [11.5, 0]], say: 'Both ends lie on the x-axis, so their second number is 0.' },
    'Bathroom door': { names: ['B₁', 'B₂'], p: [[0, 1.5], [0, 4]], say: 'Both ends lie on the y-axis, so their first number is 0.' },
    'Shower area': { names: ['S', 'H', 'W', 'R'], p: SHOWER, say: 'The bathroom lies to the left of the y-axis, so the first numbers are negative.' },
  }
  const [on, setOn] = useState('Bed')
  const t = things[on]
  return (
    <Widget title="Read the floor plan">
      <div className="row" role="group" aria-label="Choose a thing">
        {Object.keys(things).map((k) => (
          <button key={k} className={`btn small ${k === on ? 'on' : ''}`} aria-pressed={k === on} onClick={() => setOn(k)}>
            {k}
          </button>
        ))}
      </div>
      <Room bath labels={false} segs={DOORS} areas={t.p.length > 2 ? [{ p: t.p, c: RED, o: 0.15 }] : []} marks={t.p.map((p, i) => ({ at: p, t: t.names[i], c: RED, d: (['sw', 'se', 'ne', 'nw'] as const)[on === 'Room door' ? i + 2 : on === 'Bathroom door' ? i * 2 + 1 : i] }))} />
      <div aria-live="polite">
        <p>
          <b>{t.p.map((p, i) => `${t.names[i]} ${co(p)}`).join(', ')}</b>
        </p>
        <p className="muted">{t.say}</p>
      </div>
    </Widget>
  )
}

/** Walk from the origin to a point. */
export function PointExplorer() {
  const [pts, move] = usePts({ P: [4, 3] })
  const p = pts.P
  const [x, y] = p
  const step = (v: number, plus: string, minus: string) => (v === 0 ? 'do not move' : `${Math.abs(v)} ${Math.abs(v) === 1 ? 'unit' : 'units'} ${v > 0 ? plus : minus}`)
  return (
    <Widget title="Walk to the point">
      <div className="grid2">
        <Plane box={[-6, 6, -6, 6]} u={26} drag={pts} onMove={move} title="Drag the point P" segs={[{ a: [0, 0], b: [x, 0], c: BLUE, w: 4 }, { a: [x, 0], b: p, c: ORANGE, w: 4 }]} />
        <div aria-live="polite">
          <p className="muted">Drag P, or select it and press the arrow keys.</p>
          <p style={{ fontSize: '1.5rem', fontWeight: 700 }}>
            P = (<span style={{ color: BLUE }}>{nice(x)}</span>, <span style={{ color: '#b9480f' }}>{nice(y)}</span>)
          </p>
          <ol>
            <li>Start at O. First along the x-axis: <b>{step(x, 'to the right', 'to the left')}</b>.</li>
            <li>Then parallel to the y-axis: <b>{step(y, 'up', 'down')}</b>.</li>
          </ol>
          <p>P lies <b>{where(p)}</b>.</p>
          <p className="muted">Distance from the y-axis: {Math.abs(x)}. Distance from the x-axis: {Math.abs(y)}. A distance is never negative. The sign tells us the side.</p>
        </div>
      </div>
    </Widget>
  )
}

const target = (not?: Pt): Pt => {
  const t: Pt = [rand(-6, 6), rand(-6, 6)]
  return Math.abs(t[0]) === Math.abs(t[1]) || (not && dist(t, not) === 0) ? target(not) : t
}
/** Put the point on the given coordinates. */
export function TreasureHunt() {
  const [goal, setGoal] = useState<Pt>([-4, 2])
  const [pts, move, set] = usePts({ P: [0, 0] })
  const [msg, setMsg] = useState<{ ok: boolean; t: string } | null>(null)
  const [score, setScore] = useState(0)
  const p = pts.P
  const check = () => {
    if (dist(p, goal) === 0) {
      setScore(score + 1)
      return setMsg({ ok: true, t: `Found! ${co(goal)} lies ${where(goal)}.` })
    }
    const swapped = p[0] === goal[1] && p[1] === goal[0]
    const signs = Math.abs(p[0]) === Math.abs(goal[0]) && Math.abs(p[1]) === Math.abs(goal[1])
    setMsg({ ok: false, t: `You are at ${co(p)}. ${swapped ? 'You changed the order. The first number goes along the x-axis.' : signs ? 'The sizes are right. Look at the signs.' : p[0] === goal[0] ? 'The x-coordinate is right. Check the y-coordinate.' : p[1] === goal[1] ? 'The y-coordinate is right. Check the x-coordinate.' : 'First go left or right, then up or down.'}` })
  }
  return (
    <Widget title="Treasure hunt">
      <div className="grid2">
        <Plane box={[-6, 6, -6, 6]} u={26} drag={pts} onMove={(n, q) => { move(n, q); setMsg(null) }} title="Move P to the treasure" />
        <div>
          <p>The treasure is buried at</p>
          <p style={{ fontSize: '1.6rem', fontWeight: 700 }}>{co(goal)}</p>
          <p>Move P there. Then dig!</p>
          <div className="row">
            <button className="btn small primary" onClick={check} disabled={msg?.ok}>
              Dig here
            </button>
            <button className="btn small" onClick={() => { setGoal(target(goal)); set({ P: [0, 0] }); setMsg(null) }}>
              New treasure
            </button>
          </div>
          <div aria-live="polite">
            {msg && <p style={msg.ok ? good : undefined}><b>{msg.t}</b></p>}
            <p className="muted">Treasures found: {score}</p>
          </div>
        </div>
      </div>
    </Widget>
  )
}

/** P(x, y) and Q(y, x). */
export function SwapPoint() {
  const [pts, move] = usePts({ P: [4, 1] })
  const p = pts.P
  const q: Pt = [p[1], p[0]]
  const eq = p[0] === p[1]
  return (
    <Widget title="Change the order">
      <div className="grid2">
        <Plane box={[-6, 6, -6, 6]} u={26} drag={pts} onMove={move} title="The point P and the point Q with the coordinates in reverse order" segs={[{ a: [-6, -6], b: [6, 6], c: DEEP, dash: true }, { a: p, b: q, c: '#94a3b8', dash: true }]} marks={[{ at: q, t: 'Q', c: RED, d: p[1] > p[0] ? 'se' : 'nw' }]} />
        <div aria-live="polite">
          <p>
            <b>P {co(p)}</b> and <b style={{ color: '#c81e1e' }}>Q {co(q)}</b>
          </p>
          <p style={eq ? good : undefined}>{eq ? 'Now x = y, and the two points coincide!' : 'x and y are different, so P and Q are different points.'}</p>
          <p className="muted">The green line contains all points with x = y. Q is the mirror image of P in this line.</p>
        </div>
      </div>
    </Widget>
  )
}

/** Exercise Set 1.2, Question 2. */
export function DoorSwing() {
  const [w, setW] = useState(2.5)
  const [deg, setDeg] = useState(60)
  const [hinge, setHinge] = useState<Hinge>('B1')
  const [h, e] = door(hinge, w, deg)
  const hit = doorHits(hinge, w)
  const arc = Array.from({ length: 31 }, (_, i) => door(hinge, w, i * 3)[1])
  return (
    <Widget title="Will the door hit the wardrobe?">
      <div className="grid2">
        <Room u={25} labels={false} title="The bathroom door turns about its hinge" areas={[{ p: [h, ...arc], c: RED, o: 0.1 }]} segs={[{ a: h, b: e, c: RED, w: 6 }]} marks={[{ at: h, t: hinge === 'B1' ? 'B₁' : 'B₂', c: RED, d: 'nw' }]} />
        <div>
          <div className="row" role="group" aria-label="Position of the hinge">
            {(['B1', 'B2'] as const).map((k) => (
              <button key={k} className={`btn small ${hinge === k ? 'on' : ''}`} aria-pressed={hinge === k} onClick={() => setHinge(k)}>
                Hinge at {k === 'B1' ? 'B₁' : 'B₂'}
              </button>
            ))}
          </div>
          <Slider label="width of the door" value={w} min={2} max={4} step={0.25} onChange={setW} display={`${w} ft`} />
          <Slider label="open" value={deg} min={0} max={90} onChange={setDeg} display={`${deg}°`} />
          <div aria-live="polite">
            <p style={hit ? { color: 'var(--bad)' } : good}>
              <b>{hit ? `It hits the ${hit.what} after about ${Math.round(hit.deg)}°.` : 'The door opens fully. It touches nothing.'}</b>
            </p>
            <p className="muted">
              {hinge === 'B1' ? 'The end of the door stays ' : 'With the other hinge the end stays '}
              {w} ft from the hinge. {hinge === 'B1' ? 'The wardrobe begins 3 ft to the right of the hinge. So 3 ft is the widest safe door.' : 'Now a wider door is possible.'}
            </p>
          </div>
        </div>
      </div>
    </Widget>
  )
}

/** Exercise Set 1.2, Question 1: find a good place for the table. */
export function PlaceTable() {
  const [pts, move, set] = usePts({ T: [8, 7] })
  const [turned, setTurned] = useState(false)
  const [a, b] = pts.T
  const t: Box = [a, b, a + (turned ? 2 : 3), b + (turned ? 3 : 2)]
  const [x1, y1, x2, y2] = t
  const bad = [
    (x1 < 0 || y1 < 0 || x2 > 12 || y2 > 10) && 'It goes through a wall.',
    overlap(t, [0, 5, 6.5, 8]) && 'It stands on the bed.',
    overlap(t, WARDROBE) && 'It stands in the wardrobe.',
    inRoomDoor(t) && 'The room door cannot open.',
    x1 < 2.5 && y1 < 4 && y2 > 1.5 && dist([0, 1.5], [x1, Math.max(y1, 1.5)]) < 2.5 && 'The bathroom door cannot open.',
  ].filter(Boolean)
  return (
    <Widget title="A good spot for the study table">
      <div className="grid2">
        <Room u={25} snap={0.5} drag={pts} onMove={move} labels={false} segs={DOORS} areas={[rect(t, bad.length ? RED : GREEN, undefined, 0.45)]} title="Drag the corner T of the table" />
        <div>
          <p className="muted">Drag the corner T, or use the arrow keys.</p>
          <div className="row">
            <button className="btn small" onClick={() => setTurned(!turned)}>
              Turn the table
            </button>
            <button className="btn small" onClick={() => { set({ T: [8, 7] }); setTurned(false) }}>
              As in the book
            </button>
          </div>
          <div aria-live="polite">
            <p>
              Feet: <b>{corners(t).map(co).join(', ')}</b>
            </p>
            {bad.length ? <p style={{ color: 'var(--bad)' }}><b>{bad.join(' ')}</b></p> : <p style={good}><b>There is space for the table, and the doors can open.</b></p>}
          </div>
          <p className="muted">Look at the feet: each x-coordinate appears twice, and each y-coordinate appears twice. This is so for every rectangle along the axes.</p>
        </div>
      </div>
    </Widget>
  )
}

/** The distance formula, step by step. */
export function DistanceExplorer() {
  const [pts, move] = usePts({ A: [3, 4], D: [7, 1] })
  const { A, D } = pts
  const C: Pt = [A[0], D[1]]
  const [dx, dy] = [D[0] - A[0], D[1] - A[1]]
  const n = dist2(A, D)
  const whole = Number.isInteger(Math.sqrt(n))
  return (
    <Widget title="Distance between two points">
      <div className="grid2">
        <Plane box={[-6, 9, -6, 7]} u={23} drag={pts} onMove={move} title="Drag the points A and D" areas={dx && dy ? [{ p: [A, C, D], c: BLUE, o: 0.1 }] : []} segs={[...(dy ? [{ a: A, b: C, c: ORANGE, w: 3.5, t: String(Math.abs(dy)) }] : []), ...(dx ? [{ a: C, b: D, c: BLUE, w: 3.5, t: String(Math.abs(dx)) }] : []), { a: A, b: D, w: 3.5 }]} />
        <div aria-live="polite">
          <ol>
            <li>
              Along x: <M tex={`${D[0]} - ${par(A[0])} = ${dx}`} />
            </li>
            <li>
              Along y: <M tex={`${D[1]} - ${par(A[1])} = ${dy}`} />
            </li>
            <li>
              <M tex={`AD^2 = ${par(dx)}^2 + ${par(dy)}^2 = ${dx * dx} + ${dy * dy} = ${n}`} />
            </li>
            <li>
              <M tex={`AD = \\sqrt{${n}}${whole ? ` = ${Math.sqrt(n)}` : ` \\approx ${Math.sqrt(n).toFixed(2)}`}`} />
            </li>
          </ol>
          <p className="muted">{dx === 0 && dy === 0 ? 'A and D are the same point. The distance is 0.' : dx === 0 || dy === 0 ? 'The segment is parallel to an axis. There is no triangle, but the formula still works!' : 'Move D to the left of A. One difference becomes negative, but its square does not.'}</p>
        </div>
      </div>
    </Widget>
  )
}

/** Fig. 1.9 for both axes. */
export function ReflectTriangle() {
  const [pts, move] = usePts({ A: [3, 4], D: [7, 1], M: [9, 6] })
  const [axis, setAxis] = useState<'y' | 'x'>('y')
  const f = (p: Pt): Pt => (axis === 'y' ? [-p[0] || 0, p[1]] : [p[0], -p[1] || 0])
  const e = Object.entries(pts)
  const im = e.map(([, p]) => f(p))
  const L = (p: Pt, q: Pt) => <M tex={rootTex(dist2(p, q))} />
  return (
    <Widget title="Mirror, mirror">
      <div className="row" role="group" aria-label="Mirror line">
        {(['y', 'x'] as const).map((k) => (
          <button key={k} className={`btn small ${axis === k ? 'on' : ''}`} aria-pressed={axis === k} onClick={() => setAxis(k)}>
            Mirror: {k}-axis
          </button>
        ))}
      </div>
      <Plane box={[-9, 9, -7, 7]} u={23} drag={pts} onMove={move} title="Triangle ADM and its mirror image" segs={[axis === 'y' ? { a: [0, -7], b: [0, 7], c: DEEP, w: 4 } : { a: [-9, 0], b: [9, 0], c: DEEP, w: 4 }, ...im.map((p, i): Seg => ({ a: e[i][1], b: p, c: '#94a3b8', dash: true, w: 1.5 }))]} areas={[{ p: e.map(([, p]) => p), c: BLUE }, { p: im, c: ORANGE }]} marks={im.map((p, i) => ({ at: p, t: `${e[i][0]}′`, c: '#b9480f', d: 'n' as const }))} />
      <div aria-live="polite">
        <div style={{ overflowX: 'auto' }}>
          <Table head={['', 'A', 'D', 'M', 'AD', 'DM', 'MA']} rows={[['triangle', ...e.map(([, p]) => co(p)), L(pts.A, pts.D), L(pts.D, pts.M), L(pts.M, pts.A)], ['image', ...im.map(co), L(im[0], im[1]), L(im[1], im[2]), L(im[2], im[0])]]} />
        </div>
        <p>
          The mirror changes the sign of the <b>{axis === 'y' ? 'x' : 'y'}-coordinate</b>. The lengths stay the same.
        </p>
      </div>
    </Widget>
  )
}

/** Midpoint and points of division. */
export function MidpointLab() {
  const [pts, move] = usePts({ S: [-5, 1], T: [3, 5] })
  const [n, setN] = useState(2)
  const { S, T } = pts
  const at = (k: number): Pt => [(S[0] * (n - k) + T[0] * k) / n, (S[1] * (n - k) + T[1] * k) / n]
  const ps = Array.from({ length: n - 1 }, (_, i) => at(i + 1))
  const names = n === 2 ? ['M'] : n === 3 ? ['P', 'Q'] : ['P', 'M', 'Q']
  return (
    <Widget title="Divide a segment into equal parts">
      <div className="grid2">
        <Plane box={[-7, 7, -6, 7]} u={24} drag={pts} onMove={move} title="Drag S and T" segs={[{ a: S, b: T, c: BLUE, w: 3.5 }]} marks={ps.map((p, i) => ({ at: p, t: names[i], c: RED, d: 'nw' as const }))} />
        <div>
          <div className="row" role="group" aria-label="Number of parts">
            {[2, 3, 4].map((k) => (
              <button key={k} className={`btn small ${n === k ? 'on' : ''}`} aria-pressed={n === k} onClick={() => setN(k)}>
                {k} parts
              </button>
            ))}
          </div>
          <div aria-live="polite">
            <p>
              <b>{ps.map((p, i) => `${names[i]} ${co(p)}`).join(', ')}</b>
            </p>
            {n === 2 && (
              <>
                <p>
                  x: <M tex={`\\frac{${S[0]} + ${par(T[0])}}{2} = ${+ps[0][0].toFixed(2)}`} />, y: <M tex={`\\frac{${S[1]} + ${par(T[1])}}{2} = ${+ps[0][1].toFixed(2)}`} />
                </p>
                <p className="muted">The midpoint is the average of the two ends, for x and for y.</p>
              </>
            )}
            {n === 3 && <p className="muted">From S to T, x changes by {nice(T[0] - S[0])}. Each part takes one third of it. The same is true for y. Also: P is the midpoint of SQ, and Q is the midpoint of PT.</p>}
            {n === 4 && <p className="muted">Find M first. Then P is the midpoint of SM, and Q is the midpoint of MT.</p>}
          </div>
        </div>
      </div>
    </Widget>
  )
}

const LINE_SETS: Record<string, Pts> = { 'Question 6': { M: [-3, -4], A: [0, 0], G: [6, 8] }, 'Question 7': { R: [-5, -1], B: [-2, -5], C: [4, -12] } }
/** Are three points on one line? */
export function LineTest() {
  const [name, setName] = useState('Question 7')
  const [pts, move, set] = usePts(LINE_SETS['Question 7'])
  const [[a, p], [b, q], [c, r]] = Object.entries(pts)
  const d = [[a + b, p, q], [b + c, q, r], [a + c, p, r]].map(([t, u, v]) => ({ t: t as string, n: dist2(u as Pt, v as Pt) })).sort((u, v) => u.n - v.n)
  const on = turn(p, q, r) === 0
  const sum = Math.sqrt(d[0].n) + Math.sqrt(d[1].n)
  return (
    <Widget title="On one line, or nearly?">
      <div className="row" role="group" aria-label="Choose the points">
        {Object.keys(LINE_SETS).map((k) => (
          <button key={k} className={`btn small ${name === k ? 'on' : ''}`} aria-pressed={name === k} onClick={() => { setName(k); set(LINE_SETS[k]) }}>
            {k}
          </button>
        ))}
      </div>
      <div className="grid2">
        <Plane box={[-7, 8, -13, 9]} u={18} drag={pts} onMove={move} title="Three points that can be dragged" segs={[{ a: p, b: q, c: BLUE }, { a: q, b: r, c: ORANGE }, { a: p, b: r, c: DEEP, dash: true }]} />
        <div aria-live="polite">
          <ul>
            {d.map((x) => (
              <li key={x.t}>
                {x.t} = <M tex={rootTex(x.n)} /> ≈ {Math.sqrt(x.n).toFixed(4)}
              </li>
            ))}
          </ul>
          <p>
            {d[0].t} + {d[1].t} ≈ <b>{sum.toFixed(4)}</b>, and {d[2].t} ≈ <b>{Math.sqrt(d[2].n).toFixed(4)}</b>
          </p>
          <p style={on ? good : { color: 'var(--bad)' }}>
            <b>{on ? 'Exactly equal: the points lie on one line.' : 'Not equal: the points do not lie on one line.'}</b>
          </p>
          {!on && sum - Math.sqrt(d[2].n) < 0.05 && <p className="muted">The difference is tiny. In a drawing you would not see it. Here, only the calculation can decide!</p>}
        </div>
      </div>
    </Widget>
  )
}

/** Question 15. */
export function ScreenCircles() {
  const [pts, move] = usePts({ A: [100, 150], B: [250, 230] })
  const [ra, setRa] = useState(80)
  const [rb, setRb] = useState(100)
  const d = dist(pts.A, pts.B)
  const out = (p: Pt, r: number) => p[0] - r < 0 || p[1] - r < 0 || p[0] + r > 800 || p[1] + r > 600
  const [lo, hi] = [Math.abs(ra - rb), ra + rb]
  const say = d > hi ? 'The circles lie apart.' : d === hi ? 'The circles touch at one point.' : d > lo ? 'The circles cut each other at two points.' : d === 0 && lo === 0 ? 'The circles are the same.' : d === lo ? 'The circles touch from inside.' : 'The small circle lies completely inside the large one. They do not meet.'
  return (
    <Widget title="Icons on a screen">
      <Screen a={pts.A} b={pts.B} ra={ra} rb={rb} drag onMove={move} />
      <div className="grid2">
        <div>
          <Slider label="radius of A" value={ra} min={20} max={200} step={10} onChange={setRa} />
          <Slider label="radius of B" value={rb} min={20} max={200} step={10} onChange={setRb} />
        </div>
        <div aria-live="polite">
          <p>
            A {co(pts.A)}, B {co(pts.B)}. Distance AB ≈ <b>{nice(d, 1)}</b>. Sum of the radii: <b>{hi}</b>. Difference: <b>{lo}</b>.
          </p>
          <p>
            <b>{say}</b> {[out(pts.A, ra) && 'A', out(pts.B, rb) && 'B'].filter(Boolean).map((k) => `Circle ${k} leaves the screen.`).join(' ')}
          </p>
        </div>
      </div>
    </Widget>
  )
}

/** Question 14. */
export function CityGrid() {
  const [n, setN] = useState(4)
  const [m, setM] = useState(3)
  const [centre, setCentre] = useState(false)
  const k = centre ? 5 : 10
  const [a, b] = [Math.min(n, k), Math.min(m, k)]
  const lines = centre ? [-5, -4, -3, -2, -1, 1, 2, 3, 4, 5] : Array.from({ length: 10 }, (_, i) => i + 1)
  const [lo, hi] = centre ? [-6, 6] : [0, 11]
  const hits: Pt[] = centre ? [[a, b], [-a, b], [-a, -b], [a, -b]] : [[a, b]]
  return (
    <Widget title="Street crossings">
      <div className="row" role="group" aria-label="How to count">
        {[false, true].map((c) => (
          <button key={String(c)} className={`btn small ${centre === c ? 'on' : ''}`} aria-pressed={centre === c} onClick={() => setCentre(c)}>
            {c ? 'Count from the centre, without signs' : 'Count from one corner'}
          </button>
        ))}
      </div>
      <div className="grid2">
        <Plane
          box={[lo, hi, lo, hi]}
          u={centre ? 26 : 28}
          title="City map with streets"
          segs={[
            ...lines.flatMap((v): Seg[] => [{ a: [v, lo], b: [v, hi], c: '#94a3b8' }, { a: [lo, v], b: [hi, v], c: '#94a3b8' }]),
            ...(centre ? [{ a: [0, lo] as Pt, b: [0, hi] as Pt, c: VIOLET, w: 6 }, { a: [lo, 0] as Pt, b: [hi, 0] as Pt, c: VIOLET, w: 6 }] : []),
            ...(centre ? [a, -a] : [a]).map((v): Seg => ({ a: [v, lo], b: [v, hi], c: BLUE, w: 4 })),
            ...(centre ? [b, -b] : [b]).map((v): Seg => ({ a: [lo, v], b: [hi, v], c: ORANGE, w: 4 })),
          ]}
          marks={hits.map((p) => ({ at: p, c: RED, t: `(${a}, ${b})`, d: 'ne' as const }))}
        />
        <div>
          <Slider label="N–S street" value={a} min={1} max={k} onChange={setN} />
          <Slider label="E–W street" value={b} min={1} max={k} onChange={setM} />
          <div aria-live="polite">
            <p>
              <b>
                {hits.length === 1 ? 'Exactly one crossing has' : 'Four crossings have'} the name ({a}, {b}).
              </b>
            </p>
            <p className="muted">{centre ? 'The name does not say left or right, up or down. Negative numbers repair this: this is why the coordinate plane needs them!' : 'One N–S street and one E–W street meet at only one place.'}</p>
          </div>
        </div>
      </div>
    </Widget>
  )
}

/** Question 13. */
export function MidTriangle() {
  const [pts, move] = usePts({ D: [5, 1], E: [6, 5], F: [0, 3] })
  const { D, E, F } = pts
  const f = (p: Pt, q: Pt, r: Pt): Pt => [p[0] + q[0] - r[0], p[1] + q[1] - r[1]]
  const [A, B, C] = [f(E, F, D), f(F, D, E), f(D, E, F)]
  const flat = turn(D, E, F) === 0
  return (
    <Widget title="From the midpoints back to the triangle">
      <div className="grid2">
        <Plane box={[-5, 13, -5, 10]} u={20} drag={pts} onMove={move} title="Drag the midpoints D, E and F" areas={flat ? [] : [{ p: [A, B, C], c: BLUE }, { p: [D, E, F], c: ORANGE, o: 0.3 }]} marks={([['A', A, 'n'], ['B', B, 'sw'], ['C', C, 'se']] as const).map(([t, at, d]) => ({ at, t, d, c: BLUE })).filter((m) => m.at[0] >= -5 && m.at[0] <= 13 && m.at[1] >= -5 && m.at[1] <= 10)} />
        <div aria-live="polite">
          {flat ? (
            <p>D, E and F lie on one line. Then there is no triangle.</p>
          ) : (
            <>
              <p>
                <b>
                  A {co(A)}, B {co(B)}, C {co(C)}
                </b>
              </p>
              <p>A = E + F − D, B = F + D − E, C = D + E − F, for x and for y.</p>
              <p className="muted">Each corner together with D, E and F makes a parallelogram. You will meet this picture again in Chapter 12, with the midpoint theorem.</p>
            </>
          )}
        </div>
      </div>
    </Widget>
  )
}

