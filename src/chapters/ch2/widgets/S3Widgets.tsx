import { useState } from 'react'
import { Slider, Widget } from '../../../components/ui'
import { M } from '../../../components/Tex'
import { Graph } from '../../../components/Graph'
import { fmt, linTex, parseNum } from '../../../lib/math'

/* ---------------- Growing L-shaped tile pattern ---------------- */

export function TilePattern() {
  const [n, setN] = useState(4)
  const [why, setWhy] = useState(false)
  const T = 26
  const maxN = 10
  const tiles: { col: number; row: number; kind: 'row' | 'col' | 'corner' }[] = []
  for (let i = 0; i < n; i++) tiles.push({ col: i, row: 0, kind: i === n - 1 ? 'corner' : 'row' })
  for (let j = 1; j < n; j++) tiles.push({ col: n - 1, row: j, kind: 'col' })
  const fill = (k: string, isNew: boolean) => {
    if (why) return k === 'row' ? '#93c5fd' : k === 'col' ? '#86efac' : 'url(#overlap)'
    return isNew ? '#fb923c' : '#fed7aa'
  }
  return (
    <Widget title="Growing tile pattern: build any stage">
      <div className="row">
        <button className="btn" disabled={n <= 1} onClick={() => setN(n - 1)}>
          −
        </button>
        <span className="big-number">Stage {n}</span>
        <button className="btn primary" disabled={n >= maxN} onClick={() => setN(n + 1)}>
          + Next stage
        </button>
        <label className="toggle" style={{ marginLeft: 12 }}>
          <input type="checkbox" checked={why} onChange={(e) => setWhy(e.target.checked)} /> Show me why it's 2n − 1
        </label>
      </div>
      <div className="grid2" style={{ marginTop: 10 }}>
        <svg viewBox={`0 0 ${maxN * T + 20} ${maxN * T + 20}`} className="svgbox" style={{ maxWidth: 400 }}>
          <defs>
            <pattern id="overlap" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <rect width="8" height="8" fill="#93c5fd" />
              <rect width="4" height="8" fill="#86efac" />
            </pattern>
          </defs>
          {tiles.map((t) => {
            // new tiles at this stage: the column grew by one at the top and the row grew by one
            const fresh = n > 1 && ((t.kind === 'col' && t.row === n - 1) || t.kind === 'corner')
            return (
              <rect
                key={`${t.col}-${t.row}-${n}`}
                x={10 + t.col * T}
                y={10 + (maxN - 1 - t.row) * T}
                width={T - 2}
                height={T - 2}
                rx={3}
                fill={fill(t.kind, fresh)}
                stroke="#c2410c"
                strokeWidth={1}
                className={fresh ? 'pop' : ''}
              />
            )
          })}
        </svg>
        <div>
          {why ? (
            <div className="fadein">
              <p>
                <span style={{ color: '#2563eb', fontWeight: 700 }}>Blue row</span>: n tiles. <span style={{ color: '#16a34a', fontWeight: 700 }}>Green column</span>:
                n tiles.
              </p>
              <p>But the striped corner tile is counted in both, so we subtract it once:</p>
              <p className="eq-big">
                <M tex={`n + n - 1 = 2n - 1 = 2(${n}) - 1 = \\mathbf{${2 * n - 1}}`} />
              </p>
            </div>
          ) : (
            <>
              <p className="eq-big">
                Tiles at stage {n}: <b>{2 * n - 1}</b>
              </p>
              <p className="muted">Each new stage adds 2 tiles (shown in dark orange): one more in the row and one more in the column.</p>
            </>
          )}
          <table className="data">
            <tbody>
              <tr>
                <th>Stage</th>
                {Array.from({ length: 7 }).map((_, i) => (
                  <td key={i} className={i + 1 === n ? 'hl' : ''}>
                    {i + 1}
                  </td>
                ))}
              </tr>
              <tr>
                <th>Tiles</th>
                {Array.from({ length: 7 }).map((_, i) => (
                  <td key={i} className={i + 1 === n ? 'hl' : ''}>
                    {2 * (i + 1) - 1}
                  </td>
                ))}
              </tr>
              <tr className="diff-row">
                <th style={{ background: 'none', border: 'none' }}>change</th>
                {Array.from({ length: 7 }).map((_, i) => (
                  <td key={i}>{i ? '+2' : ''}</td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </Widget>
  )
}

/* ---------------- Bela's pocket money ---------------- */

export function BelaMoney() {
  const [day, setDay] = useState(0)
  const left = 100 - 5 * day
  return (
    <Widget title="Bela's pocket money: ₹100, spends ₹5 a day">
      <Slider label="Day n" value={day} min={0} max={20} onChange={setDay} display={`day ${day}`} />
      <div className="grid2">
        <div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(10, 1fr)', gap: 6, maxWidth: 360 }}>
            {Array.from({ length: 20 }).map((_, i) => {
              const spent = i >= 20 - day
              return (
                <div
                  key={i}
                  style={{
                    aspectRatio: '1',
                    borderRadius: '50%',
                    background: spent ? '#f1f5f9' : 'radial-gradient(circle at 35% 35%, #fde68a, #d97706)',
                    border: spent ? '2px dashed #cbd5e1' : '2px solid #b45309',
                    display: 'grid',
                    placeItems: 'center',
                    fontSize: 11,
                    fontWeight: 800,
                    color: spent ? '#cbd5e1' : '#78350f',
                    transition: 'all .3s',
                  }}
                >
                  ₹5
                </div>
              )
            })}
          </div>
          <p className="eq-big">
            <M tex={`100 - 5 \\times ${day} = \\mathbf{${left}}`} />
          </p>
          {left === 40 && <p className="pill good pop">This is the day she has ₹40 left: day 12!</p>}
          {left === 0 && <p className="pill bad pop">All the money is spent after 20 days.</p>}
        </div>
        <Graph
          xMin={0}
          xMax={21}
          yMin={0}
          yMax={110}
          width={360}
          height={280}
          xStep={2}
          yStep={20}
          xLabel="day"
          yLabel="₹ left"
          lines={[{ a: -5, b: 100, from: 0, to: 20, color: '#d97706', opacity: 0.35 }]}
          points={Array.from({ length: day + 1 }).map((_, i) => ({ x: i, y: 100 - 5 * i, r: i === day ? 6 : 3.5, color: '#d97706', label: i === day ? `(${i}, ${100 - 5 * i})` : undefined }))}
        />
      </div>
    </Widget>
  )
}

/* ---------------- Auto-rickshaw fare ---------------- */

const fare = (n: number) => (n <= 2 ? 25 : 25 + 15 * (n - 2))

export function AutoFare() {
  const [km, setKm] = useState(5)
  const W = 560
  const per = (W - 60) / 12
  return (
    <Widget title="Auto-rickshaw fare meter">
      <Slider label="km" value={km} min={1} max={12} onChange={setKm} display={`${km} km`} />
      <svg viewBox={`0 0 ${W} 120`} className="svgbox">
        <rect x={0} y={78} width={W} height={26} fill="#475569" />
        {Array.from({ length: 13 }).map((_, i) => (
          <g key={i}>
            <rect x={30 + i * per - 8} y={89} width={16} height={4} fill="#fff" />
            <text x={30 + i * per} y={118} textAnchor="middle" fontSize={10} fill="#334155">
              {i}
            </text>
          </g>
        ))}
        <rect x={30} y={72} width={2 * per} height={6} fill="#22c55e" />
        <text x={30 + per} y={68} textAnchor="middle" fontSize={10} fill="#16a34a" fontWeight={700}>
          first 2 km: ₹25 flat
        </text>
        <g style={{ transform: `translateX(${30 + km * per - 34}px)`, transition: 'transform .5s ease' }}>
          <path d="M0,70 L6,40 Q10,30 26,30 L44,30 Q56,30 60,44 L64,70 Z" fill="#facc15" stroke="#1f2937" strokeWidth={2} />
          <rect x={10} y={36} width={20} height={16} fill="#bae6fd" />
          <rect x={0} y={60} width={66} height={10} fill="#16a34a" />
          <circle cx={14} cy={74} r={7} fill="#111827" />
          <circle cx={54} cy={74} r={7} fill="#111827" />
        </g>
        <g transform={`translate(${W - 120},8)`}>
          <rect width={110} height={44} rx={8} fill="#111827" />
          <text x={55} y={30} textAnchor="middle" fill="#4ade80" fontFamily="monospace" fontSize={22} fontWeight={700}>
            ₹{fare(km)}
          </text>
        </g>
      </svg>
      <div className="grid2">
        <div>
          {km <= 2 ? (
            <p>
              Within the first 2 km, the fare is fixed: <b>₹25</b>.
            </p>
          ) : (
            <p>
              <M tex={`25 + 15 \\times (${km} - 2) = 25 + 15 \\times ${km - 2} = \\mathbf{${fare(km)}}`} />
            </p>
          )}
          <p>
            For <M>n \ge 2</M>: fare <M>= 25 + 15(n - 2) = 15n - 5</M>
          </p>
          <p className="small muted">The flat start is why the formula works only from 2 km onwards. After that, every km adds the same ₹15.</p>
        </div>
        <Graph
          xMin={0}
          xMax={12.5}
          yMin={0}
          yMax={180}
          width={360}
          height={260}
          xStep={1}
          yStep={20}
          xLabel="km"
          yLabel="₹"
          curves={[{ f: fare, from: 0, to: 12, color: '#ca8a04' }]}
          points={[{ x: km, y: fare(km), guides: true, label: `(${km}, ${fare(km)})`, color: '#ca8a04' }]}
        />
      </div>
    </Widget>
  )
}

/* ---------------- Pattern detective ---------------- */

const PRESETS = ['1, 3, 5, 7, 9', '100, 95, 90, 85', '250, 300, 350, 400', '6, 11, 16, 21', '1, 4, 9, 16, 25', '120, 111, 102, 93']

export function PatternDetective() {
  const [raw, setRaw] = useState(PRESETS[0])
  const nums = raw
    .split(/[,\s]+/)
    .filter(Boolean)
    .map(parseNum)
  const valid = nums.length >= 3 && nums.every((v) => isFinite(v))
  const diffs = valid ? nums.slice(1).map((v, i) => v - nums[i]) : []
  const constant = valid && diffs.every((d) => Math.abs(d - diffs[0]) < 1e-9)
  const d = diffs[0]
  const first = nums[0]
  return (
    <Widget title="Pattern detective: is a sequence linear?" tag="Tool">
      <div className="row">
        <input className="textin wide" value={raw} onChange={(e) => setRaw(e.target.value)} placeholder="type numbers separated by commas" />
        {PRESETS.map((p) => (
          <button key={p} className="btn small" onClick={() => setRaw(p)}>
            {p.split(',').slice(0, 3).join(',')}…
          </button>
        ))}
      </div>
      {!valid ? (
        <p className="muted">Type at least 3 numbers.</p>
      ) : (
        <div className="fadein" key={raw}>
          <svg viewBox={`0 0 ${nums.length * 80 + 20} 110`} className="svgbox" style={{ maxWidth: nums.length * 80 + 20 }}>
            {nums.map((v, i) => (
              <g key={i}>
                <rect x={10 + i * 80} y={10} width={60} height={38} rx={8} fill="#eef0ff" stroke="#4f46e5" />
                <text x={40 + i * 80} y={35} textAnchor="middle" fontWeight={800} fill="#312e81">
                  {fmt(v)}
                </text>
                {i > 0 && (
                  <g>
                    <path d={`M${40 + (i - 1) * 80},52 Q${80 + (i - 1) * 80},86 ${40 + i * 80},52`} fill="none" stroke={constant ? '#16a34a' : '#e11d48'} strokeWidth={2} />
                    <text x={80 + (i - 1) * 80} y={96} textAnchor="middle" fontWeight={800} fontSize={13} fill={constant ? '#16a34a' : '#e11d48'}>
                      {diffs[i - 1] >= 0 ? '+' : ''}
                      {fmt(diffs[i - 1])}
                    </text>
                  </g>
                )}
              </g>
            ))}
          </svg>
          {constant ? (
            <div className="card" style={{ margin: '6px 0' }}>
              <span className="pill good">Linear pattern ✓</span> The difference is always <b>{fmt(d)}</b>.
              <ol>
                <li>
                  Term 1 is {fmt(first)}. To reach term <M>n</M> we add the difference <M>(n - 1)</M> times.
                </li>
                <li>
                  <M tex={`n\\text{th term} = ${fmt(first)} + ${d < 0 ? `(${fmt(d)})` : fmt(d)}(n - 1) = ${linTex(d, first - d, 'n')}`} />
                </li>
                <li>
                  Check with <M>n = 2</M>: <M tex={`${linTex(d, first - d, 'n').replace(/n/g, '(2)')} = ${fmt(first + d)}`} /> ✓
                </li>
              </ol>
            </div>
          ) : (
            <p>
              <span className="pill bad">Not linear</span> The differences are not all the same, so there is no rule of the form <M>an + b</M>.
            </p>
          )}
        </div>
      )}
    </Widget>
  )
}
