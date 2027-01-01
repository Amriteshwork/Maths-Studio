import { useEffect, useState } from 'react'
import { Slider, Widget } from '../../../components/ui'
import { M } from '../../../components/Tex'
import { Graph } from '../../../components/Graph'
import { fmt, linTex } from '../../../lib/math'

function usePlayer(max: number, ms = 700) {
  const [t, setT] = useState(0)
  const [playing, setPlaying] = useState(false)
  useEffect(() => {
    if (!playing) return
    if (t >= max) {
      setPlaying(false)
      return
    }
    const id = setTimeout(() => setT(t + 1), ms)
    return () => clearTimeout(id)
  }, [playing, t, max, ms])
  return { t, setT, playing, play: () => { if (t >= max) setT(0); setPlaying(true) }, pause: () => setPlaying(false) }
}

/* ---------------- Example 9: cost of a journey (growth) ---------------- */

export function JourneyCost() {
  const { t: d, setT, playing, play, pause } = usePlayer(10)
  const C = (x: number) => 100 + 60 * x
  return (
    <Widget title="Linear growth: C(d) = 100 + 60d">
      <div className="row">
        <button className="btn primary" onClick={playing ? pause : play}>
          {playing ? '⏸ Pause' : '▶ Drive'}
        </button>
        <button className="btn small ghost" onClick={() => { pause(); setT(0) }}>
          Reset
        </button>
        <span className="pill">d = {d} km</span>
        <span className="pill good">C = ₹{C(d)}</span>
      </div>
      <svg viewBox="0 0 560 70" className="svgbox" style={{ marginTop: 10 }}>
        <rect x={0} y={44} width={560} height={14} fill="#cbd5e1" rx={7} />
        {Array.from({ length: 11 }).map((_, i) => (
          <text key={i} x={20 + i * 50} y={68} fontSize={10} textAnchor="middle" fill="#475569">
            {i}
          </text>
        ))}
        <g style={{ transform: `translateX(${d * 50}px)`, transition: 'transform .6s linear' }}>
          <rect x={2} y={22} width={40} height={20} rx={6} fill="#0ea5e9" />
          <rect x={10} y={12} width={22} height={14} rx={4} fill="#7dd3fc" />
          <circle cx={12} cy={44} r={5} fill="#0f172a" />
          <circle cx={34} cy={44} r={5} fill="#0f172a" />
        </g>
      </svg>
      <div className="grid2">
        <div>
          <table className="data">
            <tbody>
              <tr>
                <th>d (km)</th>
                {Array.from({ length: d + 1 }).map((_, i) => (
                  <td key={i} className={i === d ? 'new hl' : ''}>
                    {i}
                  </td>
                ))}
              </tr>
              <tr>
                <th>C (₹)</th>
                {Array.from({ length: d + 1 }).map((_, i) => (
                  <td key={i} className={i === d ? 'new hl' : ''}>
                    {C(i)}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
          <p>
            Every extra km adds the <b>same ₹60</b>. Starting cost (d = 0) is ₹100.
          </p>
        </div>
        <Graph
          xMin={0}
          xMax={10.5}
          yMin={0}
          yMax={760}
          width={360}
          height={280}
          xStep={1}
          yStep={100}
          xLabel="d"
          yLabel="C"
          lines={[{ a: 60, b: 100, from: 0, to: d, color: '#16a34a' }]}
          points={Array.from({ length: d + 1 }).map((_, i) => ({ x: i, y: C(i), r: 4, color: '#16a34a' }))}
        />
      </div>
    </Widget>
  )
}

/* ---------------- Example 10: water tank (decay) ---------------- */

export function WaterTank() {
  const { t, setT, playing, play, pause } = usePlayer(6, 900)
  const h = (m: number) => 3 - 0.5 * m
  const H = 60 // px per metre
  return (
    <Widget title="Linear decay: h(t) = 3 − 0.5t">
      <div className="row">
        <button className="btn primary" onClick={playing ? pause : play}>
          {playing ? '⏸ Pause' : '▶ Let summer pass'}
        </button>
        <button className="btn small ghost" onClick={() => { pause(); setT(0) }}>
          Reset
        </button>
        <span className="pill">month t = {t}</span>
        <span className="pill warn">h = {fmt(h(t))} m</span>
      </div>
      <div className="grid2" style={{ marginTop: 10 }}>
        <svg viewBox="0 0 240 240" className="svgbox" style={{ maxWidth: 260 }}>
          <g transform="translate(40,20)">
            <rect x={0} y={0} width={140} height={3 * H + 10} fill="#f8fafc" stroke="#64748b" strokeWidth={3} rx={8} />
            <rect
              x={3}
              y={3 * H + 10 - h(t) * H - 2}
              width={134}
              height={h(t) * H}
              fill="#38bdf8"
              opacity={0.8}
              style={{ transition: 'all .8s ease' }}
            />
            {[0, 0.5, 1, 1.5, 2, 2.5, 3].map((m) => (
              <g key={m}>
                <line x1={140} x2={150} y1={3 * H + 8 - m * H} y2={3 * H + 8 - m * H} stroke="#64748b" />
                <text x={154} y={3 * H + 12 - m * H} fontSize={10} fill="#475569">
                  {m} m
                </text>
              </g>
            ))}
            <text x={70} y={3 * H + 32} textAnchor="middle" fontSize={12} fill="#334155">
              ☀️ month {t}
            </text>
          </g>
        </svg>
        <Graph
          xMin={0}
          xMax={6.5}
          yMin={0}
          yMax={3.5}
          width={360}
          height={280}
          xStep={1}
          yStep={0.5}
          xLabel="t"
          yLabel="h"
          lines={[{ a: -0.5, b: 3, from: 0, to: t, color: '#0284c7' }]}
          points={Array.from({ length: t + 1 }).map((_, i) => ({ x: i, y: h(i), r: 4, color: '#0284c7' }))}
        />
      </div>
      <p>
        Every month the water level drops by the <b>same 0.5 m</b>. After 6 months the tank is empty: <M>3 - 0.5 \times 6 = 0</M>.
      </p>
    </Widget>
  )
}

/* ---------------- Make your own growth/decay ---------------- */

export function GrowthLab() {
  const [start, setStart] = useState(20)
  const [rate, setRate] = useState(5)
  const vals = Array.from({ length: 9 }).map((_, i) => start + rate * i)
  const kind = rate > 0 ? 'growth' : rate < 0 ? 'decay' : 'none'
  return (
    <Widget title="Growth & decay lab: make your own" tag="Explore">
      <div className="grid2">
        <div>
          <Slider label="start" value={start} min={0} max={50} onChange={setStart} />
          <Slider label="change" value={rate} min={-6} max={6} onChange={setRate} display={(rate > 0 ? '+' : '') + rate + ' per step'} />
          <p className="eq-big">
            <M tex={`y = ${linTex(rate, start, 't')}`} />
          </p>
          <p>
            {kind === 'growth' && <span className="pill good">Linear growth: goes up by {rate} each step</span>}
            {kind === 'decay' && <span className="pill bad">Linear decay: goes down by {-rate} each step</span>}
            {kind === 'none' && <span className="pill">No change: a flat line</span>}
          </p>
          <table className="data">
            <tbody>
              <tr>
                <th>t</th>
                {vals.map((_, i) => (
                  <td key={i}>{i}</td>
                ))}
              </tr>
              <tr>
                <th>y</th>
                {vals.map((v, i) => (
                  <td key={i}>{v}</td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
        <Graph
          xMin={0}
          xMax={8.5}
          yMin={-10}
          yMax={100}
          width={360}
          height={300}
          xStep={1}
          yStep={10}
          xLabel="t"
          yLabel="y"
          lines={[{ a: rate, b: start, from: 0, color: kind === 'decay' ? '#dc2626' : '#16a34a' }]}
          points={vals.map((v, i) => ({ x: i, y: v, r: 4, color: kind === 'decay' ? '#dc2626' : '#16a34a' }))}
        />
      </div>
    </Widget>
  )
}
