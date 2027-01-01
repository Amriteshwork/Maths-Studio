import { useState } from 'react'
import { Slider, StepStrip, Widget } from '../../../components/ui'
import { M } from '../../../components/Tex'
import { Graph } from '../../../components/Graph'
import { fmt, fracTex, linTex } from '../../../lib/math'

interface Preset {
  name: string
  x1: number
  y1: number
  x2: number
  y2: number
  xName: string
  yName: string
  aMeans: string
  bMeans: string
}

const PRESETS: Preset[] = [
  { name: 'Internet bill (Ex. 11)', x1: 10, y1: 350, x2: 20, y2: 550, xName: 'GB used', yName: 'bill ₹', aMeans: 'cost per GB (₹)', bMeans: 'fixed monthly fee (₹)' },
  { name: 'Learning modules', x1: 10, y1: 400, x2: 14, y2: 500, xName: 'modules', yName: 'bill ₹', aMeans: 'cost per module (₹)', bMeans: 'fixed monthly fee (₹)' },
  { name: 'Badminton court', x1: 10, y1: 800, x2: 15, y2: 1100, xName: 'hours', yName: 'bill ₹', aMeans: 'cost per hour (₹)', bMeans: 'fixed monthly fee (₹)' },
]

export function FindAB() {
  const [pi, setPi] = useState(0)
  const [step, setStep] = useState(0)
  const [method, setMethod] = useState<'diff' | 'sub'>('diff')
  const p = PRESETS[pi]
  const dx = p.x2 - p.x1
  const dy = p.y2 - p.y1
  const a = dy / dx
  const b = p.y1 - a * p.x1

  const stepsDiff = [
    <>
      We know two facts: <M tex={`x = ${p.x1} \\Rightarrow y = ${p.y1}`} /> and <M tex={`x = ${p.x2} \\Rightarrow y = ${p.y2}`} />.
    </>,
    <>
      Going from {p.x1} to {p.x2} {p.xName} is <b>{dx} more</b>. The bill went from ₹{p.y1} to ₹{p.y2}: <b>₹{dy} more</b>.
    </>,
    <>
      So each 1 extra costs <M tex={`${dy} \\div ${dx} = ${fmt(a)}`} />. That is <M tex={`a = ${fmt(a)}`} /> ({p.aMeans}).
    </>,
    <>
      For {p.x1} {p.xName}, the "per-unit" part is <M tex={`${fmt(a)} \\times ${p.x1} = ${fmt(a * p.x1)}`} />. The rest of the bill is fixed:{' '}
      <M tex={`b = ${p.y1} - ${fmt(a * p.x1)} = ${fmt(b)}`} /> ({p.bMeans}).
    </>,
    <>
      <M tex={`y = ${linTex(a, b)}`} />. Check with the second fact: <M tex={`${fmt(a)} \\times ${p.x2} + ${fmt(b)} = ${p.y2}`} /> ✓
    </>,
  ]
  const stepsSub = [
    <>
      Put each pair into <M>y = ax + b</M>: <M tex={`${p.y1} = ${p.x1}a + b`} /> and <M tex={`${p.y2} = ${p.x2}a + b`} />.
    </>,
    <>
      From the first: <M tex={`b = ${p.y1} - ${p.x1}a`} />.
    </>,
    <>
      Substitute into the second: <M tex={`${p.y2} = ${p.x2}a + (${p.y1} - ${p.x1}a) = ${dx}a + ${p.y1}`} />.
    </>,
    <>
      <M tex={`${dx}a = ${dy}`} /> so <M tex={`a = ${fmt(a)}`} />, and <M tex={`b = ${p.y1} - ${p.x1} \\times ${fmt(a)} = ${fmt(b)}`} />.
    </>,
    <>
      <M tex={`y = ${linTex(a, b)}`} />
    </>,
  ]
  const steps = method === 'diff' ? stepsDiff : stepsSub
  const yMax = Math.ceil((p.y2 * 1.3) / 100) * 100
  const xMax = Math.ceil(p.x2 * 1.3)
  return (
    <Widget title="Find a and b from two facts">
      <div className="row">
        {PRESETS.map((pp, i) => (
          <button key={i} className={`btn small ${i === pi ? 'on' : ''}`} onClick={() => { setPi(i); setStep(0) }}>
            {pp.name}
          </button>
        ))}
      </div>
      <div className="row" style={{ marginTop: 8 }}>
        <span className="small muted">Method:</span>
        <button className={`btn small ${method === 'diff' ? 'on' : ''}`} onClick={() => { setMethod('diff'); setStep(0) }}>
          🧠 Think with differences
        </button>
        <button className={`btn small ${method === 'sub' ? 'on' : ''}`} onClick={() => { setMethod('sub'); setStep(0) }}>
          ✍️ Textbook (substitution)
        </button>
      </div>
      <div className="grid2" style={{ marginTop: 10 }}>
        <div>
          <StepStrip steps={steps.map((_, i) => `Step ${i + 1}`)} current={step} />
          <ol>
            {steps.slice(0, step + 1).map((s, i) => (
              <li key={`${method}-${pi}-${i}`} className="fadein" style={{ margin: '8px 0' }}>
                {s}
              </li>
            ))}
          </ol>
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
          xMin={0}
          xMax={xMax}
          yMin={0}
          yMax={yMax}
          width={380}
          height={320}
          xLabel={p.xName}
          yLabel={p.yName}
          lines={step >= steps.length - 1 ? [{ a, b, from: 0, color: '#4f46e5' }] : []}
          points={[
            { x: p.x1, y: p.y1, label: `(${p.x1}, ${p.y1})`, guides: true },
            { x: p.x2, y: p.y2, label: `(${p.x2}, ${p.y2})`, guides: true },
            ...(step >= 3 ? [{ x: 0, y: b, label: `b = ${fmt(b)}`, color: '#059669' }] : []),
          ]}
        >
          {(s) =>
            step >= 1 && method === 'diff' ? (
              <g className="fadein">
                <line x1={s.X(p.x1)} y1={s.Y(p.y1)} x2={s.X(p.x2)} y2={s.Y(p.y1)} stroke="#d97706" strokeWidth={3} />
                <line x1={s.X(p.x2)} y1={s.Y(p.y1)} x2={s.X(p.x2)} y2={s.Y(p.y2)} stroke="#d97706" strokeWidth={3} />
                <text x={(s.X(p.x1) + s.X(p.x2)) / 2} y={s.Y(p.y1) + 16} textAnchor="middle" fontSize={12} fontWeight={700} fill="#d97706">
                  +{dx}
                </text>
                <text x={s.X(p.x2) + 6} y={(s.Y(p.y1) + s.Y(p.y2)) / 2} fontSize={12} fontWeight={700} fill="#d97706">
                  +{dy}
                </text>
              </g>
            ) : null
          }
        </Graph>
      </div>
    </Widget>
  )
}

/* ---------------- Celsius / Fahrenheit thermometer ---------------- */

export function Thermometer() {
  const [f, setF] = useState(98.6)
  const c = (5 / 9) * (f - 32)
  const top = 20
  const bottom = 300
  const yOf = (F: number) => bottom - ((F + 40) / (230 + 40)) * (bottom - top)
  return (
    <Widget title="Two scales, one temperature" tag="Real life">
      <div className="grid2">
        <div>
          <Slider label="°F" value={f} min={-40} max={230} step={0.2} onChange={setF} display={`${fmt(f, 1)} °F`} />
          <div className="row">
            {[
              ['Ice melts', 32],
              ['Body', 98.6],
              ['Water boils', 212],
              ['Same on both!', -40],
            ].map(([n, v]) => (
              <button key={n} className="btn small" onClick={() => setF(v as number)}>
                {n}
              </button>
            ))}
          </div>
          <p className="eq-big">
            <M tex={`C = ${fracTex(5 / 9)}F - ${fracTex(160 / 9)} = ${fmt(c, 1)}\\,^\\circ C`} />
          </p>
          <p className="small muted">
            Celsius and Fahrenheit are linked by a linear relationship. From the two facts (0 °C = 32 °F and 100 °C = 212 °F) we can find it exactly: you'll do
            this in Exercise 2.5, Q3.
          </p>
        </div>
        <svg viewBox="0 0 220 340" className="svgbox" style={{ maxWidth: 220, margin: '0 auto' }}>
          <rect x={90} y={top - 10} width={40} height={bottom - top + 20} rx={20} fill="#f1f5f9" stroke="#94a3b8" strokeWidth={2} />
          <circle cx={110} cy={bottom + 18} r={24} fill="#ef4444" />
          <rect x={102} y={yOf(f)} width={16} height={bottom + 10 - yOf(f)} fill="#ef4444" style={{ transition: 'all .2s' }} />
          {[-40, 0, 32, 50, 100, 150, 212].map((F) => (
            <g key={'f' + F}>
              <line x1={130} x2={140} y1={yOf(F)} y2={yOf(F)} stroke="#475569" />
              <text x={144} y={yOf(F) + 4} fontSize={10} fill="#475569">
                {F}°F
              </text>
            </g>
          ))}
          {[-40, 0, 20, 37, 60, 100].map((C) => {
            const F = (9 / 5) * C + 32
            return (
              <g key={'c' + C}>
                <line x1={80} x2={90} y1={yOf(F)} y2={yOf(F)} stroke="#2563eb" />
                <text x={76} y={yOf(F) + 4} fontSize={10} fill="#2563eb" textAnchor="end">
                  {C}°C
                </text>
              </g>
            )
          })}
        </svg>
      </div>
    </Widget>
  )
}
