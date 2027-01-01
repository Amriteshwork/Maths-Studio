import { useState } from 'react'
import { ClusterChart, MeanLine, StackedChart } from '../../components/Charts'
import { M } from '../../components/Tex'
import { Slider, Widget } from '../../components/ui'
import { fmt } from '../../lib/math'
import { SERIES } from '../../lib/palette'
import { ACTIVITIES, CATEGORIES, DAY_ALL, FAMILIES, SPEND } from './data'
import { DayByAge, FamilyStack } from './figures'

/* ---------------- 10.1.1 Average of averages ---------------- */

export function GroupMeans() {
  const [n, setN] = useState(8)
  const [m, setM] = useState(3)
  const [a, b] = [165.5, 448 / 3]
  const mean = (a * n + b * m) / (n + m)
  return (
    <Widget title="Where does the combined average lie?">
      <MeanLine plain title="Seniors and juniors" min={145} max={170} unit=" cm" items={[{ label: `${n} seniors`, x: a, w: n }, { label: `${m} juniors`, x: b, w: m }]} />
      <Slider label="Seniors (average 165.5 cm)" min={1} max={20} value={n} onChange={setN} />
      <Slider label="Juniors (average 149.33 cm)" min={1} max={20} value={m} onChange={setM} />
      <M block tex={`\\frac{165.5 \\times ${n} + 149.33 \\times ${m}}{${n} + ${m}} \\approx ${fmt(mean)}`} />
      <p style={{ fontWeight: 600 }}>
        {n === m ? 'Equal groups: the weighted mean is the same as the simple average.' : `There are more ${n > m ? 'seniors' : 'juniors'}, so the combined average is pulled towards them.`}
      </p>
      <div className="row">
        <button className="btn small" onClick={() => { setN(8); setM(3) }}>The academy: 8 and 3</button>
        <button className="btn small" onClick={() => { setN(10); setM(10) }}>Equal groups</button>
        <button className="btn small" onClick={() => { setN(1); setM(20) }}>1 and 20</button>
      </div>
    </Widget>
  )
}

/* ---------------- 10.1.2 Mixtures ---------------- */

function Glass({ x, ml, pct, name, h }: { x: number; ml: number; pct: number; name: string; h: number }) {
  return (
    <g>
      <rect x={x} y={150 - h} width={80} height={h} fill="#b45309" opacity={0.08 + Math.min(pct, 50) / 55} rx={3} style={{ transition: 'all .3s' }} />
      <path d={`M${x - 3} 15 V153 H${x + 83} V15`} fill="none" stroke="#64748b" strokeWidth={3} strokeLinejoin="round" />
      <text x={x + 40} y={172} textAnchor="middle" fontSize={13} fontWeight={700} fill="#1e2235">
        {name}
      </text>
      <text x={x + 40} y={189} textAnchor="middle" fontSize={12} fill="#545a75">
        {ml} mL, {fmt(pct, 1)}%
      </text>
    </g>
  )
}

export function Mixer() {
  const [q1, setQ1] = useState(500)
  const [q2, setQ2] = useState(200)
  const [c1, setC1] = useState(10)
  const [c2, setC2] = useState(20)
  const mix = (q1 * c1 + q2 * c2) / (q1 + q2)
  const H = (q: number) => (q / 1000) * 130
  return (
    <Widget title="Mix two glasses of lemonade">
      <svg viewBox="0 0 480 196" className="svgbox" role="img" aria-label={`${q1} mL at ${c1} percent mixed with ${q2} mL at ${c2} percent gives ${fmt(mix, 1)} percent`} style={{ maxWidth: 560 }}>
        <Glass x={30} ml={q1} pct={c1} name="Bowl" h={H(q1)} />
        <text x={147} y={95} fontSize={26} textAnchor="middle" fill="#545a75">+</text>
        <Glass x={185} ml={q2} pct={c2} name="Glass" h={H(q2)} />
        <text x={307} y={95} fontSize={26} textAnchor="middle" fill="#545a75">=</text>
        <Glass x={350} ml={q1 + q2} pct={mix} name="Mixture" h={H(q1 + q2)} />
      </svg>
      <div className="grid2">
        <div>
          <Slider label="Bowl: mL" min={100} max={500} step={50} value={q1} onChange={setQ1} />
          <Slider label="Bowl: jaggery" min={0} max={50} step={5} value={c1} onChange={setC1} display={`${c1}%`} />
        </div>
        <div>
          <Slider label="Glass: mL" min={100} max={500} step={50} value={q2} onChange={setQ2} />
          <Slider label="Glass: jaggery" min={0} max={50} step={5} value={c2} onChange={setC2} display={`${c2}%`} />
        </div>
      </div>
      <p>
        Jaggery: {fmt((q1 * c1) / 100)} mL + {fmt((q2 * c2) / 100)} mL = <b>{fmt((q1 * c1 + q2 * c2) / 100)} mL</b> in {q1 + q2} mL. Concentration: <b>{fmt(mix, 1)}%</b>.
      </p>
      <p className="muted small">Try to make a mixture that is stronger than both glasses. Is it possible?</p>
    </Widget>
  )
}

export function BrassBatch() {
  const [y, setY] = useState(40)
  const copper = 200 + 0.45 * y
  const pct = (100 * copper) / (320 + y)
  const hit = Math.abs(pct - 55) < 1e-9
  return (
    <Widget title="How heavy must Batch C be?">
      <StackedChart noTable title="Copper and zinc in the melted brass (kg)" rows={['Batch A', 'Batch B', 'Batch C', 'Mixture']} series={['Copper', 'Zinc']} max={800} data={[[140, 60], [60, 60], [0.45 * y, 0.55 * y], [copper, 320 + y - copper]]} />
      <Slider label="Weight of Batch C" min={0} max={400} step={20} value={y} onChange={setY} display={`${y} kg`} />
      <p style={{ fontWeight: 600, color: hit ? 'var(--good)' : undefined }}>
        The mixture is {fmt(pct, 1)}% copper. {hit ? 'That is exactly 55%.' : pct > 55 ? 'We want 55%: add more of Batch C, which has only 45%.' : 'That is too low now.'}
      </p>
    </Widget>
  )
}

/* ---------------- 10.1.3 Custom weights ---------------- */

export function WeightLab({ title, items, presets, min, max, unit }: { title: string; items: { name: string; value: number }[]; presets: { name: string; w: number[] }[]; min: number; max: number; unit: string }) {
  const [w, setW] = useState(presets[0].w)
  const W = w.reduce((a, b) => a + b, 0)
  const top = items.reduce((t, it, i) => t + it.value * w[i], 0)
  return (
    <Widget title={title}>
      <MeanLine title={title} min={min} max={max} unit={unit} items={items.map((it, i) => ({ label: it.name, x: it.value, w: w[i] }))} />
      {items.map((it, i) => (
        <Slider key={it.name} label={`${it.name} (${it.value}${unit}): weight`} min={0} max={10} value={w[i]} onChange={(v) => setW(w.map((o, k) => (k === i ? v : o)))} />
      ))}
      {W > 0 ? <M block tex={`\\frac{${items.map((it, i) => `${it.value} \\times ${w[i]}`).join(' + ')}}{${w.join(' + ')}} = \\frac{${top}}{${W}} \\approx ${fmt(top / W)}`} /> : <p>All the weights are 0. At least one part must count.</p>}
      <div className="row">
        {presets.map((p) => (
          <button key={p.name} className={`btn small ${p.w.join() === w.join() ? 'on' : ''}`} onClick={() => setW(p.w)}>
            {p.name}
          </button>
        ))}
      </div>
    </Widget>
  )
}

/* ---------------- 10.2.1 Choosing a chart ---------------- */

const VIEWS = ['Clusters by category', 'Clusters by family', 'Stacked bars']
const ASK: { q: string; options: string[]; right: number; best: string }[] = [
  { q: 'Which family spent the least on housing?', options: FAMILIES, right: 2, best: 'Easiest with clusters by category: the three housing columns stand side by side.' },
  { q: 'Which category did Family B spend most on?', options: CATEGORIES, right: 0, best: 'Easiest with clusters by family: all of Family B’s columns stand together.' },
  { q: 'Which family spent the least overall?', options: FAMILIES, right: 2, best: 'Easiest with stacked bars: the full length of a bar is the total.' },
  { q: 'About how much did Family C spend overall?', options: ['₹5000', '₹7000', '₹9000'], right: 1, best: 'Easiest with stacked bars: read the end of the bar.' },
]

export function ChartSwitch() {
  const [v, setV] = useState(0)
  const [k, setK] = useState(0)
  const [pick, setPick] = useState<number | null>(null)
  const a = ASK[k]
  return (
    <Widget title="One set of data, three charts">
      <div className="row">
        {VIEWS.map((x, i) => (
          <button key={x} className={`btn small ${v === i ? 'on' : ''}`} onClick={() => setV(i)}>
            {x}
          </button>
        ))}
      </div>
      {v === 0 && <ClusterChart title="Spending in each category (₹)" clusters={CATEGORIES} series={FAMILIES} data={CATEGORIES.map((_, c) => SPEND.map((f) => f[c]))} colors={FAMILY_COLORS} />}
      {v === 1 && <ClusterChart title="Spending of each family (₹)" clusters={FAMILIES} series={CATEGORIES} data={SPEND} />}
      {v === 2 && <FamilyStack />}
      <div className="card" style={{ margin: 0 }}>
        <b>
          Question {k + 1}: {a.q}
        </b>
        <p className="small muted" style={{ margin: '4px 0 8px' }}>Try to answer it with each chart. Which one makes it easiest?</p>
        <div className="row">
          {a.options.map((o, i) => (
            <button key={o} className="btn small" style={pick === i ? { borderColor: i === a.right ? 'var(--good)' : 'var(--bad)', color: i === a.right ? 'var(--good)' : 'var(--bad)' } : undefined} onClick={() => setPick(i)}>
              {o}
            </button>
          ))}
        </div>
        {pick !== null && (
          <p className="fadein" aria-live="polite">
            {pick === a.right ? `✓ Correct. ${a.best}` : '✗ Not quite. Try another chart.'}
          </p>
        )}
        {k < ASK.length - 1 && (
          <button className="btn small ghost" onClick={() => { setK(k + 1); setPick(null) }}>
            Next question →
          </button>
        )}
      </div>
    </Widget>
  )
}
/** The families use colours that do not repeat the first category colours. */
const FAMILY_COLORS = [SERIES[6], SERIES[3], SERIES[5]]

/* ---------------- 10.2.2 Stacked or 100% stacked ---------------- */

const SHARES = [
  [0.5, 0.3, 0.2],
  [0.4, 0.25, 0.35],
]

export function Blooms() {
  const [f, setF] = useState(200)
  const [n, setN] = useState(200)
  const [pct, setPct] = useState(true)
  const data = [SHARES[0].map((s) => s * f), SHARES[1].map((s) => s * n)]
  const say = (ok: boolean) => <b style={{ color: ok ? 'var(--good)' : 'var(--bad)' }}>{ok ? 'true now' : 'false now'}</b>
  return (
    <Widget title="Same shares, different numbers">
      <div className="row">
        <button className={`btn small ${pct ? 'on' : ''}`} onClick={() => setPct(true)}>100% stacked</button>
        <button className={`btn small ${pct ? '' : 'on'}`} onClick={() => setPct(false)}>Stacked</button>
      </div>
      <StackedChart title={pct ? 'Share of flowers that bloomed' : 'Number of flowers that bloomed'} rows={['Fatima', 'Naveen']} series={['Summer', 'Monsoon', 'Winter']} data={data} percent={pct} max={440} noTable />
      <Slider label="Fatima’s flowers in the year" min={100} max={400} step={20} value={f} onChange={setF} />
      <Slider label="Naveen’s flowers in the year" min={100} max={400} step={20} value={n} onChange={setN} />
      <ul>
        <li>Fatima had more blooms in summer than in monsoon: {say(data[0][0] > data[0][1])}</li>
        <li>In summer, Fatima had more blooms than Naveen: {say(data[0][0] > data[1][0])}</li>
        <li>In winter, Fatima had fewer blooms than Naveen: {say(data[0][2] < data[1][2])}</li>
        <li>Both gardens had the same total: {say(f === n)}</li>
      </ul>
      <p style={{ marginBottom: 0 }}>Move the sliders. The 100% chart never changes, but some statements do. Only a statement that stays true can be inferred from the 100% chart.</p>
    </Widget>
  )
}

/* ---------------- Time use ---------------- */

export function TimeUse() {
  const [split, setSplit] = useState(false)
  return (
    <Widget title="A day in India: average, and by age">
      <div className="row">
        <button className={`btn small ${split ? '' : 'on'}`} onClick={() => setSplit(false)}>The average Indian</button>
        <button className={`btn small ${split ? 'on' : ''}`} onClick={() => setSplit(true)}>By age group</button>
      </div>
      {split ? <DayByAge /> : <StackedChart percent title="How the average Indian spends 24 hours" rows={['Everyone']} series={ACTIVITIES} data={[DAY_ALL]} note="Values are rounded. Source: National Time Use Survey 2024." />}
      <p className="muted small">1% of a day is about 14 minutes.</p>
    </Widget>
  )
}

export function MyDay() {
  const [lie, setLie] = useState(9)
  const [sit, setSit] = useState(9)
  const stand = 24 - lie - sit
  return (
    <Widget title="Your own day">
      <StackedChart percent noTable title="Share of the day in each body state" rows={['You', 'Raghu (nurse)', 'Julie']} series={['Lying down', 'Sitting', 'Standing or moving']} data={[[lie, sit, stand], [7, 4, 13], [8, 10, 6]]} />
      <Slider label="Lying down" min={4} max={14} value={lie} onChange={(v) => { setLie(v); setSit(Math.min(sit, 24 - v)) }} display={`${lie} h`} />
      <Slider label="Sitting" min={0} max={24 - lie} value={sit} onChange={setSit} display={`${sit} h`} />
      <p>
        Standing or moving: <b>{stand} h</b>, because the three parts must add up to 24 hours.
      </p>
    </Widget>
  )
}
