import { useEffect, useRef, useState } from 'react'
import { Slider, StepStrip, Widget } from '../../../components/ui'
import { M } from '../../../components/Tex'
import { fmt, parseNum } from '../../../lib/math'

/* ---------------- Perimeter of a square: an ant walks around ---------------- */

export function SquarePerimeter() {
  const [side, setSide] = useState(1.5)
  const [t, setT] = useState(0) // 0..1 around the square
  const raf = useRef(0)
  const [walking, setWalking] = useState(false)

  useEffect(() => {
    if (!walking) return
    const start = performance.now()
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / 3000)
      setT(p)
      if (p < 1) raf.current = requestAnimationFrame(tick)
      else setWalking(false)
    }
    raf.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf.current)
  }, [walking])

  const S = 60
  const L = side * S
  // ant position along perimeter
  const d = t * 4
  const seg = Math.min(3, Math.floor(d))
  const f = d - seg
  const pos = [
    [f * L, 0],
    [L, f * L],
    [L - f * L, L],
    [0, L - f * L],
  ][seg]
  const sides = [1, 1.5, 2, 2.5, 3]
  return (
    <Widget title="Perimeter of a square: walk around it">
      <div className="grid2">
        <div>
          <Slider label="side" value={side} min={1} max={3} step={0.5} onChange={(v) => { setSide(v); setT(0) }} display={`${side} cm`} />
          <button className="btn primary" onClick={() => { setT(0); setWalking(true) }} disabled={walking}>
            🐜 Walk the ant around
          </button>
          <p className="eq-big">
            Distance walked: <b>{fmt(t * 4 * side)}</b> cm
          </p>
          <p>
            4 sides of {side} cm: <M tex={`4 \\times ${side} = ${4 * side}`} /> cm. In general, perimeter = <M>4x</M>.
          </p>
        </div>
        <svg viewBox="0 0 230 230" className="svgbox" style={{ maxWidth: 340, margin: '0 auto' }}>
          <g transform="translate(25,25)">
            <rect width={L} height={L} fill="#eef0ff" stroke="#c7d2fe" strokeWidth={2} style={{ transition: 'all .3s' }} />
            <path
              d={`M0,0 H${L} V${L} H0 Z`}
              fill="none"
              stroke="#4f46e5"
              strokeWidth={5}
              strokeDasharray={4 * L}
              strokeDashoffset={4 * L * (1 - t)}
              strokeLinecap="round"
            />
            <text x={L / 2} y={-8} textAnchor="middle" fontSize={12} fontWeight={700} fill="#4f46e5">
              {side} cm
            </text>
            <circle cx={pos[0]} cy={pos[1]} r={7} fill="#7c2d12" />
            <circle cx={pos[0]} cy={pos[1]} r={3} fill="#fbbf24" />
          </g>
        </svg>
      </div>
      <table className="data">
        <tbody>
          <tr>
            <th>Side (cm)</th>
            {sides.map((s) => (
              <td key={s} className={s === side ? 'hl' : ''}>
                {s}
              </td>
            ))}
          </tr>
          <tr>
            <th>Perimeter (cm)</th>
            {sides.map((s) => (
              <td key={s} className={s === side ? 'hl' : ''}>
                {4 * s}
              </td>
            ))}
          </tr>
          <tr className="diff-row">
            <th style={{ background: 'none', border: 'none' }}>change</th>
            {sides.map((s, i) => (
              <td key={s}>{i === 0 ? '' : '+2'}</td>
            ))}
          </tr>
        </tbody>
      </table>
      <p className="small muted">Each time the side grows by 0.5 cm, the perimeter grows by the same 2 cm. A constant change like this is the signature of a linear polynomial.</p>
    </Widget>
  )
}

/* ---------------- Chess club fees ---------------- */

export function ChessClub() {
  const [m, setM] = useState(3)
  const [paid, setPaid] = useState('750')
  const max = 10
  const H = 16 // px per ₹50
  const paidN = parseNum(paid)
  const back = (paidN - 200) / 50
  return (
    <Widget title="Chess club: ₹200 to join + ₹50 per match">
      <div className="grid2">
        <div>
          <div className="row">
            <button className="btn" onClick={() => setM(Math.max(0, m - 1))}>
              −
            </button>
            <span className="big-number">{m}</span>
            <span>matches</span>
            <button className="btn primary" onClick={() => setM(Math.min(max, m + 1))}>
              + Play a match
            </button>
          </div>
          <p className="eq-big">
            <M tex={`200 + 50 \\times ${m} = \\mathbf{${200 + 50 * m}}`} />
          </p>
          <p>
            Amount for <M>m</M> matches: <M>200 + 50m</M>
          </p>
          <div className="card" style={{ marginTop: 14 }}>
            <b>Work backwards:</b> a player paid ₹{' '}
            <input className="textin" style={{ width: 90 }} value={paid} onChange={(e) => setPaid(e.target.value)} />
            {isFinite(paidN) && paidN >= 200 && (
              <div className="fadein" style={{ marginTop: 8 }}>
                <M tex={`200 + 50m = ${paidN}`} /> → <M tex={`50m = ${paidN - 200}`} /> → <M tex={`m = ${fmt(back)}`} />
                {Number.isInteger(back) ? (
                  <span className="pill good" style={{ marginLeft: 8 }}>
                    {back} matches
                  </span>
                ) : (
                  <span className="pill bad" style={{ marginLeft: 8 }}>
                    not a whole number: impossible!
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
        <svg viewBox={`0 0 160 ${(4 + max) * H + 40}`} className="svgbox" style={{ maxWidth: 260, margin: '0 auto' }}>
          <g transform={`translate(40, ${(4 + max) * H + 20})`}>
            <rect x={0} y={-4 * H} width={70} height={4 * H} fill="#94a3b8" rx={3} />
            <text x={35} y={-2 * H + 4} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={700}>
              ₹200 joining
            </text>
            {Array.from({ length: m }).map((_, i) => (
              <g key={i} className="pop">
                <rect x={0} y={-4 * H - (i + 1) * H} width={70} height={H - 1.5} fill="#4f46e5" rx={2} />
                <text x={35} y={-4 * H - i * H - 3} textAnchor="middle" fill="#fff" fontSize={9}>
                  +₹50
                </text>
              </g>
            ))}
            <text x={78} y={-4 * H - m * H + 4} fontSize={12} fontWeight={800} fill="#4f46e5">
              ₹{200 + 50 * m}
            </text>
          </g>
        </svg>
      </div>
    </Widget>
  )
}

/* ---------------- Input-output machine ---------------- */

type Op1 = (x: number) => readonly [string, number]
type Op2 = (x: number, v: number) => readonly [string, number]
const MACHINES: { name: string; tex: string; ops: [Op1, Op2]; linear: boolean }[] = [
  { name: '2x + 3', tex: '2x + 3', ops: [(x: number) => ['\\times 2', 2 * x] as const, (_x: number, v: number) => ['+ 3', v + 3] as const], linear: true },
  { name: '5x − 3', tex: '5x - 3', ops: [(x: number) => ['\\times 5', 5 * x] as const, (_x: number, v: number) => ['- 3', v - 3] as const], linear: true },
  { name: '10x − x²', tex: '10x - x^2', ops: [(x: number) => ['10 - x', 10 - x] as const, (x: number, v: number) => ['\\times x', x * v] as const], linear: false },
]

export function IOMachine() {
  const [mi, setMi] = useState(0)
  const [input, setInput] = useState('4')
  const [phase, setPhase] = useState(0) // 0 idle, 1 in, 2 op1, 3 op2, 4 out
  const [history, setHistory] = useState<[number, number][]>([])
  const m = MACHINES[mi]
  const x = parseNum(input)

  useEffect(() => {
    if (phase === 0 || phase === 4) return
    const t = setTimeout(() => setPhase(phase + 1), 900)
    return () => clearTimeout(t)
  }, [phase])

  const [l1, v1] = m.ops[0](x)
  const [l2, v2] = m.ops[1](x, v1)

  useEffect(() => {
    if (phase === 4 && isFinite(x)) setHistory((h) => [[x, v2] as [number, number], ...h.filter(([a]) => a !== x)].slice(0, 6))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase])

  const ballX = phase <= 0 ? 40 : phase === 1 ? 190 : phase <= 3 ? 300 : 520
  return (
    <Widget title="The input–output machine">
      <div className="row">
        {MACHINES.map((mm, i) => (
          <button key={i} className={`btn small ${i === mi ? 'on' : ''}`} onClick={() => { setMi(i); setPhase(0); setHistory([]) }}>
            {mm.name}
          </button>
        ))}
      </div>
      <div className="row" style={{ marginTop: 12 }}>
        <span>Input x =</span>
        <input className="textin" style={{ width: 90 }} value={input} onChange={(e) => { setInput(e.target.value); setPhase(0) }} />
        <button className="btn primary" disabled={!isFinite(x) || (phase > 0 && phase < 4)} onClick={() => setPhase(1)}>
          ▶ Run
        </button>
        {[-6, 0, 1, 2, 5].map((v) => (
          <button key={v} className="btn small" onClick={() => { setInput(String(v)); setPhase(1) }}>
            x = {v}
          </button>
        ))}
      </div>
      <svg viewBox="0 0 600 200" className="svgbox" style={{ marginTop: 10 }}>
        <rect x={20} y={95} width={560} height={10} fill="#e2e8f0" rx={5} />
        <g>
          <rect x={200} y={30} width={200} height={140} rx={18} fill="#4f46e5" />
          <rect x={215} y={45} width={170} height={50} rx={10} fill="#eef2ff" />
          <foreignObject x={215} y={50} width={170} height={44}>
            <div style={{ textAlign: 'center', fontSize: 20 }}>
              <M tex={m.tex} />
            </div>
          </foreignObject>
          <g transform="translate(250,135)">
            <circle r={16} fill="none" stroke="#c7d2fe" strokeWidth={6} strokeDasharray="6 4" className={phase >= 2 && phase <= 3 ? 'gear-spin' : ''} />
          </g>
          <g transform="translate(350,135)">
            <circle r={16} fill="none" stroke="#c7d2fe" strokeWidth={6} strokeDasharray="6 4" className={phase >= 2 && phase <= 3 ? 'gear-spin' : ''} />
          </g>
          <text x={300} y={140} textAnchor="middle" fill="#fff" fontSize={12} fontWeight={700}>
            {phase === 2 || phase === 3 ? 'working…' : 'machine'}
          </text>
        </g>
        <text x={60} y={40} textAnchor="middle" fontSize={13} fill="#64748b">
          INPUT
        </text>
        <text x={540} y={40} textAnchor="middle" fontSize={13} fill="#64748b">
          OUTPUT
        </text>
        {isFinite(x) && (
          <g style={{ transform: `translateX(${ballX}px)`, transition: 'transform .8s ease-in-out' }} opacity={phase >= 2 && phase <= 3 ? 0 : 1}>
            <circle cx={20} cy={100} r={26} fill={phase === 4 ? '#16a34a' : '#f59e0b'} />
            <text x={20} y={106} textAnchor="middle" fill="#fff" fontWeight={800} fontSize={16}>
              {phase === 4 ? fmt(v2) : fmt(x)}
            </text>
          </g>
        )}
      </svg>
      <StepStrip steps={['Put x in', 'Do step 1', 'Do step 2', 'Answer comes out']} current={Math.max(0, phase - 1)} />
      {isFinite(x) && phase >= 2 && (
        <div className="card fadein" style={{ margin: '8px 0' }}>
          {mi < 2 ? (
            <>
              <div>
                Step 1: <M tex={`${fmt(x)} \\;${l1} = ${fmt(v1)}`} />
              </div>
              {phase >= 3 && (
                <div className="fadein">
                  Step 2: <M tex={`${fmt(v1)} \\;${l2} = ${fmt(v2)}`} />
                </div>
              )}
            </>
          ) : (
            <>
              <div>
                Step 1: <M tex={`10 - ${fmt(x)} = ${fmt(v1)}`} />
              </div>
              {phase >= 3 && (
                <div className="fadein">
                  Step 2: <M tex={`${fmt(v1)} \\times ${fmt(x)} = ${fmt(v2)}`} />
                </div>
              )}
            </>
          )}
        </div>
      )}
      {history.length > 0 && (
        <table className="data">
          <tbody>
            <tr>
              <th>x</th>
              {history.map(([a]) => (
                <td key={a}>{fmt(a)}</td>
              ))}
            </tr>
            <tr>
              <th>
                <M tex={m.tex} />
              </th>
              {history.map(([a, b]) => (
                <td key={a}>{fmt(b)}</td>
              ))}
            </tr>
          </tbody>
        </table>
      )}
      <p className="small muted">For every input there is exactly one output. A rule like this is called a <b>function</b> of x.</p>
    </Widget>
  )
}

/* ---------------- Balance scale equation solver ---------------- */

interface Puzzle {
  name: string
  setup: string
  a: number
  b: number
  c: number
  /** TeX of the first, un-simplified equation */
  start: string
}

const PUZZLES: Puzzle[] = [
  { name: 'Two numbers (Ex. 6)', setup: 'Sum of two numbers is 64; one is 10 more than the other.', a: 2, b: 10, c: 64, start: 'x + (x + 10) = 64' },
  { name: "Salil's age", setup: 'Ages after 5 years add to 70; mother is 3 times as old.', a: 4, b: 10, c: 70, start: '(x + 5) + (3x + 5) = 70' },
  { name: 'Fence pieces', setup: 'A 300 ft fence cut so one piece is 4 times the other.', a: 5, b: 0, c: 300, start: 'x + 4x = 300' },
  { name: 'Chess club', setup: 'A player paid ₹750.', a: 50, b: 200, c: 750, start: '200 + 50m = 750' },
]

function Bag({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x},${y})`}>
      <g className="pop">
      <path d="M-14,0 Q-18,-26 0,-30 Q18,-26 14,0 Z" fill="#7c3aed" />
      <rect x={-6} y={-36} width={12} height={8} rx={2} fill="#5b21b6" />
      <text x={0} y={-9} textAnchor="middle" fill="#fff" fontWeight={800} fontSize={13}>
        x
      </text>
      </g>
    </g>
  )
}

function Weight({ x, y, v, fade }: { x: number; y: number; v: number; fade?: boolean }) {
  const w = Math.max(30, 10 + String(v).length * 10)
  return (
    <g transform={`translate(${x},${y})`} opacity={fade ? 0.25 : 1} style={{ transition: 'opacity .6s' }}>
      <g className="pop">
        <rect x={-w / 2} y={-26} width={w} height={26} rx={4} fill="#f59e0b" />
        <text x={0} y={-8} textAnchor="middle" fill="#fff" fontWeight={800} fontSize={13}>
          {v}
        </text>
      </g>
    </g>
  )
}

export function BalanceScale() {
  const [pi, setPi] = useState(0)
  const [step, setStep] = useState(0)
  const [oops, setOops] = useState(false)
  const p = PUZZLES[pi]
  const v = p.name === 'Chess club' ? 'm' : 'x'
  const ans = (p.c - p.b) / p.a
  const showBags = p.a <= 6
  const steps = p.b !== 0 ? ['Write the equation', 'Tidy it up', `Take ${p.b} off both sides`, `Share into ${p.a} equal parts`] : ['Write the equation', 'Tidy it up', `Share into ${p.a} equal parts`]
  const last = steps.length - 1

  // what's on each pan at this step
  const leftBags = step === last ? 1 : p.a
  const leftConst = p.b !== 0 && step < 2 ? p.b : 0
  const rightVal = step === last ? ans : p.b !== 0 && step >= 2 ? p.c - p.b : p.c
  const fadingB = p.b !== 0 && step === 2

  const tilt = oops ? -8 : 0
  const eqTex = [
    p.start,
    p.b ? `${p.a}${v} + ${p.b} = ${p.c}` : `${p.a}${v} = ${p.c}`,
    ...(p.b ? [`${p.a}${v} + ${p.b} \\color{#e11d48}{- ${p.b}} = ${p.c} \\color{#e11d48}{- ${p.b}} \\;\\Rightarrow\\; ${p.a}${v} = ${p.c - p.b}`] : []),
    `${v} = \\frac{${p.c - p.b}}{${p.a}} = \\mathbf{${fmt(ans)}}`,
  ]

  return (
    <Widget title="Balance scale: solving an equation means keeping it balanced">
      <div className="row">
        {PUZZLES.map((pp, i) => (
          <button key={i} className={`btn small ${i === pi ? 'on' : ''}`} onClick={() => { setPi(i); setStep(0); setOops(false) }}>
            {pp.name}
          </button>
        ))}
      </div>
      <p className="muted small" style={{ marginTop: 8 }}>
        {p.setup}
      </p>
      <StepStrip steps={steps} current={step} />
      <svg viewBox="0 0 600 270" className="svgbox">
        <polygon points="300,90 270,250 330,250" fill="#cbd5e1" />
        <rect x={230} y={248} width={140} height={12} rx={4} fill="#94a3b8" />
        <g style={{ transform: `rotate(${tilt}deg)`, transformOrigin: '300px 90px', transition: 'transform .6s' }}>
          <rect x={80} y={85} width={440} height={10} rx={5} fill="#475569" />
          <circle cx={300} cy={90} r={9} fill="#334155" />
          {[100, 500].map((cx, side) => (
            <g key={cx}>
              <line x1={cx} y1={90} x2={cx - 60} y2={190} stroke="#64748b" strokeWidth={2} />
              <line x1={cx} y1={90} x2={cx + 60} y2={190} stroke="#64748b" strokeWidth={2} />
              <path d={`M${cx - 75},190 Q${cx},215 ${cx + 75},190 Z`} fill="#e2e8f0" stroke="#64748b" strokeWidth={2} />
              {side === 0 ? (
                <g key={`L${step}${pi}`}>
                  {showBags ? (
                    Array.from({ length: leftBags }).map((_, i) => <Bag key={i} x={cx - (leftConst || fadingB ? 22 : 0) - (leftBags - 1) * 15 + i * 30} y={190} />)
                  ) : (
                    <g>
                      <Bag x={cx - 30} y={190} />
                      {leftBags > 1 && (
                        <text x={cx - 8} y={178} fontWeight={800} fill="#7c3aed">
                          ×{leftBags}
                        </text>
                      )}
                    </g>
                  )}
                  {(leftConst > 0 || fadingB) && <Weight x={cx + 22 + (showBags ? leftBags * 15 : 20)} y={190} v={p.b} fade={fadingB} />}
                </g>
              ) : (
                <g key={`R${step}${pi}`}>
                  <Weight x={cx} y={190} v={+fmt(rightVal)} />
                  {fadingB && <Weight x={cx + 55} y={190} v={p.b} fade />}
                </g>
              )}
            </g>
          ))}
        </g>
        {oops && (
          <text x={300} y={30} textAnchor="middle" fill="#dc2626" fontWeight={800} fontSize={16}>
            Took {p.b || p.c} off one side only: the scale tips! The two sides are no longer equal.
          </text>
        )}
      </svg>
      <div className="eq-big fadein" key={step + '-' + pi} style={{ textAlign: 'center' }}>
        <M tex={eqTex[step]} />
      </div>
      <div className="row" style={{ justifyContent: 'center' }}>
        <button className="btn" disabled={step === 0} onClick={() => { setStep(step - 1); setOops(false) }}>
          ← Back
        </button>
        <button className="btn primary" disabled={step === last} onClick={() => { setStep(step + 1); setOops(false) }}>
          Next step →
        </button>
        <button className="btn small ghost" onClick={() => setOops(!oops)}>
          {oops ? 'Fix it' : '🙈 What if I change only one side?'}
        </button>
      </div>
      {step === last && (
        <p className="fadein" style={{ textAlign: 'center' }}>
          <b>Check:</b> put {v} = {fmt(ans)} back: <M tex={`${p.a} \\times ${fmt(ans)}${p.b ? ' + ' + p.b : ''} = ${p.a * ans + p.b}`} /> ✓
        </p>
      )}
    </Widget>
  )
}
