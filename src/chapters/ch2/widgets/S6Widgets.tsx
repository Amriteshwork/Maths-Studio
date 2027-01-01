import { useState } from 'react'
import { Slider, StepStrip, Widget } from '../../../components/ui'
import { M } from '../../../components/Tex'
import { Graph, type GLine } from '../../../components/Graph'
import { fmt, fracTex, linTex, parseNum, pick, rand } from '../../../lib/math'
import { PALETTE } from './ExerciseVisuals'

/* ---------------- Coordinates: click to read, and a find-the-point game ---------------- */

export function CoordinateGame() {
  const [pt, setPt] = useState<{ x: number; y: number } | null>({ x: 3, y: 2 })
  const [mode, setMode] = useState<'explore' | 'game'>('explore')
  const [target, setTarget] = useState({ x: -2, y: 4 })
  const [score, setScore] = useState(0)
  const [msg, setMsg] = useState<string | null>(null)

  function click(x: number, y: number) {
    const p = { x: Math.round(x), y: Math.round(y) }
    setPt(p)
    if (mode === 'game') {
      if (p.x === target.x && p.y === target.y) {
        setMsg(`✓ Yes! (${p.x}, ${p.y}) found.`)
        setScore(score + 1)
        setTimeout(() => {
          setTarget({ x: rand(-5, 5), y: rand(-5, 5) })
          setMsg(null)
          setPt(null)
        }, 1000)
      } else if (p.x === target.y && p.y === target.x) {
        setMsg(`You swapped them! x comes first (go across), then y (go up or down).`)
      } else {
        setMsg(`That's (${p.x}, ${p.y}). From the origin, go ${target.x >= 0 ? 'right' : 'left'} ${Math.abs(target.x)}, then ${target.y >= 0 ? 'up' : 'down'} ${Math.abs(target.y)}.`)
      }
    }
  }

  return (
    <Widget title="The coordinate plane: every point has an address">
      <div className="row">
        <button className={`btn small ${mode === 'explore' ? 'on' : ''}`} onClick={() => { setMode('explore'); setMsg(null) }}>
          🔍 Explore
        </button>
        <button className={`btn small ${mode === 'game' ? 'on' : ''}`} onClick={() => { setMode('game'); setPt(null); setMsg(null) }}>
          🎯 Find the point game
        </button>
        {mode === 'game' && <span className="pill good">Score: {score}</span>}
      </div>
      <div className="grid2" style={{ marginTop: 10 }}>
        <Graph
          xMin={-6}
          xMax={6}
          yMin={-6}
          yMax={6}
          width={420}
          height={420}
          xStep={1}
          yStep={1}
          onPointerDown={click}
          points={pt ? [{ ...pt, guides: true, label: `(${pt.x}, ${pt.y})`, color: mode === 'game' && msg?.startsWith('✓') ? '#16a34a' : '#e11d48' }] : []}
        />
        <div>
          {mode === 'explore' ? (
            <>
              <p>Tap anywhere on the grid.</p>
              {pt && (
                <div className="card fadein" key={`${pt.x},${pt.y}`}>
                  <div className="eq-big">
                    ({pt.x}, {pt.y})
                  </div>
                  <p>
                    <b>x-coordinate {pt.x}</b>: go {pt.x >= 0 ? 'right' : 'left'} {Math.abs(pt.x)} from the origin.
                    <br />
                    <b>y-coordinate {pt.y}</b>: then go {pt.y >= 0 ? 'up' : 'down'} {Math.abs(pt.y)}.
                  </p>
                </div>
              )}
              <p className="small muted">
                The point (0, 0) where the axes cross is the <b>origin</b>. Always write x first: "across the corridor, then up the stairs".
              </p>
            </>
          ) : (
            <>
              <p>Tap the point:</p>
              <div className="big-number">
                ({target.x}, {target.y})
              </div>
              {msg && <div className={`feedback ${msg.startsWith('✓') ? 'ok' : 'no'} fadein`}>{msg}</div>}
            </>
          )}
        </div>
      </div>
    </Widget>
  )
}

/* ---------------- Plot y = ax + b from two points, step by step ---------------- */

export function PlotTwoPoints() {
  const [step, setStep] = useState(0)
  const a = 2
  const b = 1
  const steps = ['Pick x = 0', 'Pick x = 3', 'Plot A and B', 'Join and extend', 'Check more points']
  const extra = [
    { x: 1, y: 3 },
    { x: 2, y: 5 },
    { x: 5, y: 11 },
    { x: 7, y: 15 },
  ]
  return (
    <Widget title="Plotting y = 2x + 1, one step at a time">
      <StepStrip steps={steps} current={step} />
      <div className="grid2">
        <div>
          {step >= 0 && (
            <p className="fadein">
              <b>A:</b> when <M>x = 0</M>, <M>y = 2(0) + 1 = 1</M>. So A = (0, 1).
            </p>
          )}
          {step >= 1 && (
            <p className="fadein">
              <b>B:</b> when <M>x = 3</M>, <M>y = 2(3) + 1 = 7</M>. So B = (3, 7).
            </p>
          )}
          {step >= 2 && <p className="fadein">Mark A and B on the grid. (Go across by x, then up by y.)</p>}
          {step >= 3 && <p className="fadein">Use a ruler to join A and B, and extend the line in both directions. Every point of this line fits the rule.</p>}
          {step >= 4 && (
            <div className="fadein">
              <p>
                Check: (1, 3), (2, 5), (5, 11), (7, 15) all satisfy <M>y = 2x + 1</M>, and they all lie on the line!
              </p>
              <table className="data">
                <tbody>
                  <tr>
                    <th>x</th>
                    {[1, 2, 5, 7].map((x) => (
                      <td key={x}>{x}</td>
                    ))}
                  </tr>
                  <tr>
                    <th>y = 2x + 1</th>
                    {[1, 2, 5, 7].map((x) => (
                      <td key={x}>{2 * x + 1}</td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          )}
          <div className="row">
            <button className="btn" disabled={step === 0} onClick={() => setStep(step - 1)}>
              ← Back
            </button>
            <button className="btn primary" disabled={step === steps.length - 1} onClick={() => setStep(step + 1)}>
              Next step →
            </button>
          </div>
        </div>
        <Graph
          xMin={-3}
          xMax={8}
          yMin={-3}
          yMax={16}
          width={380}
          height={440}
          xStep={1}
          yStep={1}
          lines={step >= 3 ? [{ a, b, color: '#4f46e5' }] : []}
          points={[
            ...(step >= 2
              ? [
                  { x: 0, y: 1, label: 'A (0, 1)', guides: true },
                  { x: 3, y: 7, label: 'B (3, 7)', guides: true },
                ]
              : []),
            ...(step >= 4 ? extra.map((p) => ({ ...p, color: '#059669', r: 5, label: `(${p.x}, ${p.y})` })) : []),
          ]}
        />
      </div>
    </Widget>
  )
}

/* ---------------- Does a point lie on a line? ---------------- */

export function PointChecker() {
  const [a, setA] = useState('2')
  const [b, setB] = useState('1')
  const [px, setPx] = useState('7')
  const [py, setPy] = useState('15')
  const A = parseNum(a)
  const B = parseNum(b)
  const X = parseNum(px)
  const Y = parseNum(py)
  const ok = [A, B, X, Y].every(isFinite)
  const rhs = A * X + B
  const on = ok && Math.abs(rhs - Y) < 1e-9
  const span = ok ? Math.max(6, Math.abs(X) + 2, Math.abs(Y) + 2) : 6
  return (
    <Widget title="Is the point on the line? Substitute and see" tag="Tool">
      <div className="row">
        y = <input className="textin" style={{ width: 70 }} value={a} onChange={(e) => setA(e.target.value)} /> x +{' '}
        <input className="textin" style={{ width: 70 }} value={b} onChange={(e) => setB(e.target.value)} />
        <span style={{ marginLeft: 16 }}>point (</span>
        <input className="textin" style={{ width: 70 }} value={px} onChange={(e) => setPx(e.target.value)} />,
        <input className="textin" style={{ width: 70 }} value={py} onChange={(e) => setPy(e.target.value)} />)
      </div>
      {ok && (
        <div className="grid2" style={{ marginTop: 12 }}>
          <div className="fadein" key={`${a}${b}${px}${py}`}>
            <p>
              Put <M tex={`x = ${fmt(X)}`} /> into the right side: <M tex={`${fmt(A)} \\times ${X < 0 ? `(${fmt(X)})` : fmt(X)} + ${B < 0 ? `(${fmt(B)})` : fmt(B)} = ${fmt(rhs)}`} />
            </p>
            <p>
              Left side is <M tex={`y = ${fmt(Y)}`} />.
            </p>
            {on ? (
              <p className="feedback ok">
                {fmt(rhs)} = {fmt(Y)}, so the point <b>lies on</b> the line.
              </p>
            ) : (
              <p className="feedback no">
                {fmt(rhs)} <M tex="\neq" /> {fmt(Y)}, so the point is <b>not</b> on the line.
              </p>
            )}
          </div>
          <Graph
            xMin={-span}
            xMax={span}
            yMin={-span}
            yMax={span}
            width={340}
            height={340}
            lines={[{ a: A, b: B }]}
            points={[{ x: X, y: Y, color: on ? '#16a34a' : '#e11d48', label: `(${fmt(X)}, ${fmt(Y)})`, guides: true }]}
          />
        </div>
      )}
    </Widget>
  )
}

/* ---------------- Slope & intercept explorer ---------------- */

export function SlopeExplorer() {
  const [a, setA] = useState(2)
  const [b, setB] = useState(1)
  const [ghost, setGhost] = useState(true)
  const [tri, setTri] = useState(true)
  const steepness =
    a === 0
      ? 'flat (horizontal): y stays the same'
      : Math.abs(a) === 1
        ? 'equally inclined to both axes'
        : Math.abs(a) > 1
          ? `steeper than y = ${a > 0 ? '' : '−'}x`
          : `less steep than y = ${a > 0 ? '' : '−'}x`
  return (
    <Widget title="Slope and intercept explorer: y = ax + b">
      <div className="grid2">
        <div>
          <Slider label={<span className="c1">a</span>} value={a} min={-4} max={4} step={0.25} onChange={setA} display={fmt(a)} />
          <Slider label={<span className="c3">b</span>} value={b} min={-5} max={5} step={0.5} onChange={setB} display={fmt(b)} />
          <div className="eq-big">
            <M tex={`y = ${linTex(a, b)}`} />
          </div>
          <div className="row small">
            <label className="toggle">
              <input type="checkbox" checked={ghost} onChange={(e) => setGhost(e.target.checked)} /> show y = x for comparison
            </label>
            <label className="toggle">
              <input type="checkbox" checked={tri} onChange={(e) => setTri(e.target.checked)} /> show the step triangle
            </label>
          </div>
          <ul>
            <li>
              Slope <b className="c1">a = {fmt(a)}</b>: the line {a > 0 ? 'rises 📈 (growth)' : a < 0 ? 'falls 📉 (decay)' : 'is flat'}, {steepness}.
            </li>
            <li>
              Each step of 1 to the right, y changes by <b className="c1">{fmt(a)}</b>.
            </li>
            <li>
              y-intercept <b className="c3">b = {fmt(b)}</b>: cuts the y-axis at <b>(0, {fmt(b)})</b>
              {b === 0 && ', so the line passes through the origin'}.
            </li>
          </ul>
          <div className="row">
            <span className="small muted">Try:</span>
            {[
              [1, 0],
              [0.5, 0],
              [3, 0],
              [-1, 0],
              [2, -1],
              [2, 5],
              [-3, 1],
            ].map(([pa, pb]) => (
              <button key={`${pa},${pb}`} className="btn small" onClick={() => { setA(pa); setB(pb) }}>
                <M tex={`y = ${linTex(pa, pb)}`} />
              </button>
            ))}
          </div>
        </div>
        <Graph
          xMin={-6}
          xMax={6}
          yMin={-6}
          yMax={6}
          width={420}
          height={420}
          xStep={1}
          yStep={1}
          lines={[...(ghost ? [{ a: 1, b: 0, color: '#94a3b8', dashed: true, width: 2, label: 'y = x' }] : []), { a, b, color: '#4f46e5' }]}
          points={[{ x: 0, y: b, color: '#059669', label: `(0, ${fmt(b)})` }]}
        >
          {(s) => {
            if (!tri || a === 0) return null
            // step triangle from x0 = 1 (or -2 if off screen)
            let x0 = 1
            if (Math.abs(a * x0 + b) > 5.5 || Math.abs(a * (x0 + 1) + b) > 5.5) x0 = -1
            const y0 = a * x0 + b
            const y1 = y0 + a
            if (Math.abs(y0) > 6 || Math.abs(y1) > 6) return null
            return (
              <g className="fadein">
                <line x1={s.X(x0)} y1={s.Y(y0)} x2={s.X(x0 + 1)} y2={s.Y(y0)} stroke="#d97706" strokeWidth={3} />
                <line x1={s.X(x0 + 1)} y1={s.Y(y0)} x2={s.X(x0 + 1)} y2={s.Y(y1)} stroke="#e11d48" strokeWidth={3} />
                <text x={(s.X(x0) + s.X(x0 + 1)) / 2} y={s.Y(y0) + (a > 0 ? 16 : -6)} textAnchor="middle" fontSize={12} fontWeight={700} fill="#d97706">
                  1
                </text>
                <text x={s.X(x0 + 1) + 6} y={(s.Y(y0) + s.Y(y1)) / 2 + 4} fontSize={12} fontWeight={700} fill="#e11d48">
                  {a > 0 ? '+' : ''}
                  {fmt(a)}
                </text>
              </g>
            )
          }}
        </Graph>
      </div>
    </Widget>
  )
}

/* ---------------- Families of lines (Figs 2.9, 2.11, 2.13, 2.14) ---------------- */

const FAMILIES: { name: string; lines: { a: number; b: number }[]; lesson: string }[] = [
  { name: 'y = ax, a > 0 (Fig 2.9)', lines: [{ a: 0.5, b: 0 }, { a: 1, b: 0 }, { a: 2, b: 0 }, { a: 3, b: 0 }], lesson: 'All pass through the origin. a > 1: steeper than y = x. a < 1: less steep.' },
  { name: 'y = −ax (Fig 2.11)', lines: [{ a: -1 / 3, b: 0 }, { a: -1, b: 0 }, { a: -3, b: 0 }], lesson: 'Negative slope: the lines fall from left to right. The bigger the number, the steeper the fall.' },
  { name: 'Same a, different b (Fig 2.13)', lines: [{ a: 2, b: -1 }, { a: 2, b: 1 }, { a: 2, b: 5 }], lesson: 'Same slope → parallel lines. b just slides the line up or down.' },
  { name: 'Where do they cut the y-axis? (Fig 2.14)', lines: [{ a: 1, b: 3 }, { a: 2, b: 5 }, { a: 3, b: -2 }], lesson: 'y = ax + b cuts the y-axis at (0, b): here at 3, 5 and −2.' },
  { name: '3x + 1 vs −3x + 1', lines: [{ a: 3, b: 1 }, { a: -3, b: 1 }], lesson: 'Same y-intercept (1), same steepness, but one rises and one falls: mirror images in the y-axis.' },
]

export function Families() {
  const [fi, setFi] = useState(0)
  const [shown, setShown] = useState(1)
  const f = FAMILIES[fi]
  const lines: GLine[] = f.lines.slice(0, shown).map((l, i) => ({ ...l, color: PALETTE[i], label: `y = ${linTex(l.a, l.b).replace(/\\frac\{(\d+)\}\{(\d+)\}/g, '$1/$2')}` }))
  return (
    <Widget title="Families of lines: add them one at a time">
      <div className="row">
        {FAMILIES.map((ff, i) => (
          <button key={i} className={`btn small ${i === fi ? 'on' : ''}`} onClick={() => { setFi(i); setShown(1) }}>
            {ff.name}
          </button>
        ))}
      </div>
      <div className="grid2" style={{ marginTop: 10 }}>
        <Graph xMin={-6} xMax={6} yMin={-6} yMax={6} width={420} height={420} xStep={1} yStep={1} lines={lines} points={lines.map((l) => ({ x: 0, y: l.b, r: 5, color: l.color }))} />
        <div>
          {f.lines.slice(0, shown).map((l, i) => (
            <div key={i} className="fadein" style={{ color: PALETTE[i], fontWeight: 700, margin: '6px 0' }}>
              ━━ <M tex={`y = ${linTex(l.a, l.b)}`} /> <span className="small muted">
                slope <M tex={fracTex(l.a)} />, intercept {fmt(l.b)}
              </span>
            </div>
          ))}
          {shown < f.lines.length ? (
            <button className="btn primary" onClick={() => setShown(shown + 1)}>
              + Add next line
            </button>
          ) : (
            <div className="callout key fadein">
              <div className="title">🔑 What do you notice?</div>
              {f.lesson}
            </div>
          )}
        </div>
      </div>
    </Widget>
  )
}

/* ---------------- Match the line game ---------------- */

function newRound() {
  const a = pick([-3, -2, -1, -0.5, 0.5, 1, 2, 3])
  const b = rand(-4, 4)
  const opts = new Map<string, { a: number; b: number }>()
  opts.set(`${a},${b}`, { a, b })
  const tweaks = [
    { a: -a, b },
    { a, b: -b || b + 2 },
    { a: a * 2 > 4 ? a / 2 : a * 2, b },
    { a: b === 0 ? 1 : b, b: a },
    { a, b: b + 3 },
  ]
  for (const t of tweaks) {
    if (opts.size >= 4) break
    opts.set(`${t.a},${t.b}`, t)
  }
  const list = [...opts.values()].sort(() => Math.random() - 0.5)
  return { a, b, list }
}

export function MatchLine() {
  const [round, setRound] = useState(newRound)
  const [picked, setPicked] = useState<number | null>(null)
  const [score, setScore] = useState({ right: 0, total: 0 })
  return (
    <Widget title="Match the line to its equation" tag="Game">
      <div className="grid2">
        <Graph xMin={-6} xMax={6} yMin={-6} yMax={6} width={380} height={380} xStep={1} yStep={1} lines={[{ a: round.a, b: round.b, color: '#e11d48' }]} />
        <div>
          <p>
            Which equation is this line? <span className="pill good">Score {score.right} / {score.total}</span>
          </p>
          <div className="mcq">
            {round.list.map((o, i) => {
              const correct = o.a === round.a && o.b === round.b
              const cls = picked === null ? '' : correct ? 'right' : picked === i ? 'wrong' : ''
              return (
                <button
                  key={i}
                  className={cls}
                  disabled={picked !== null}
                  onClick={() => {
                    setPicked(i)
                    setScore({ right: score.right + (correct ? 1 : 0), total: score.total + 1 })
                  }}
                >
                  <M tex={`y = ${linTex(o.a, o.b)}`} />
                </button>
              )
            })}
          </div>
          {picked !== null && (
            <div className="fadein" style={{ marginTop: 10 }}>
              <p className="small">
                Tip: first look where it cuts the y-axis (that's <M tex={`b = ${round.b}`} />). Then check: does it rise or fall, and by how much per step? (
                <M tex={`a = ${fracTex(round.a)}`} />)
              </p>
              <button
                className="btn primary"
                onClick={() => {
                  setRound(newRound())
                  setPicked(null)
                }}
              >
                Next line →
              </button>
            </div>
          )}
        </div>
      </div>
    </Widget>
  )
}
