import { useState, type ReactNode } from 'react'
import { fmt } from '../lib/math'
import { SERIES } from '../lib/palette'

const inr = (n: number) => (Number.isInteger(n) ? n.toLocaleString('en-IN') : fmt(n, 1))
const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0)

/** White text on dark fills, near-black on light ones. */
function ink(hex: string): string {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.42 ? '#0b0b0b' : '#fff'
}

/** Round tick values from 0 to at least `top`. */
function ticksTo(top: number): number[] {
  const raw = top / 5
  const pow = 10 ** Math.floor(Math.log10(raw))
  const step = [1, 2, 2.5, 5, 10].map((m) => m * pow).find((m) => m >= raw)!
  return Array.from({ length: Math.ceil(top / step - 1e-9) + 1 }, (_, i) => +(i * step).toFixed(6))
}

function Legend({ series, colors }: { series: string[]; colors: string[] }) {
  return (
    <div className="chart-legend">
      {series.map((s, i) => (
        <span key={s}>
          <i style={{ background: colors[i] }} />
          {s}
        </span>
      ))}
    </div>
  )
}

function DataTable({ corner, rows, series, data, unit, percent }: { corner: string; rows: string[]; series: string[]; data: number[][]; unit: string; percent?: boolean }) {
  return (
    <details className="chart-table">
      <summary>Show the numbers as a table</summary>
      <table className="data">
        <thead>
          <tr>
            <th>{corner}</th>
            {series.map((s) => (
              <th key={s}>{s}</th>
            ))}
            <th>Total</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => {
            const t = sum(data[i])
            return (
              <tr key={r}>
                <th>{r}</th>
                {data[i].map((v, k) => (
                  <td key={k}>{percent ? `${fmt((100 * v) / t, 1)}%` : inr(v) + unit}</td>
                ))}
                <td>{percent ? '100%' : inr(t) + unit}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </details>
  )
}

interface StackProps {
  title: string
  /** One bar per row. */
  rows: string[]
  series: string[]
  /** data[row][series] */
  data: number[][]
  /** 100% stacked: every bar has the same length and shows shares. */
  percent?: boolean
  vertical?: boolean
  unit?: string
  colors?: string[]
  note?: ReactNode
  /** Vertical charts: label only every n-th column. */
  every?: number
  /** Fixed end of the scale, so that the axis does not jump while values change. */
  max?: number
  noTable?: boolean
  corner?: string
}

/** Stacked and 100% stacked bar (or column) chart. Point at or tap a part to read its value. */
export function StackedChart({ title, rows, series, data, percent, vertical, unit = '', colors = SERIES, note, every = 1, max, noTable, corner = '' }: StackProps) {
  const [on, setOn] = useState<[number, number] | null>(null)
  const totals = data.map(sum)
  const ticks = percent ? [0, 25, 50, 75, 100] : ticksTo(max ?? Math.max(...totals) * 1.1)
  const top = ticks[ticks.length - 1]
  const pos = (v: number) => `${(100 * v) / top}%`
  const tickText = (t: number) => (percent ? `${t}%` : inr(t))

  const bar = (i: number) => {
    let start = 0
    return data[i].map((v, k) => {
      const size = percent ? (100 * v) / totals[i] : v
      const from = start
      start += size
      if (v === 0) return null
      const label = percent ? `${fmt(size, 0)}%` : inr(v)
      const active = on?.[0] === i && on[1] === k
      const box = vertical ? { bottom: pos(from), height: `calc(${pos(size)} - 2px)`, left: 0, right: 0 } : { left: pos(from), width: `calc(${pos(size)} - 2px)`, top: 0, bottom: 0 }
      return (
        <div
          key={k}
          className={`seg ${active ? 'active' : ''}`}
          style={{ ...box, background: colors[k], color: ink(colors[k]) }}
          onPointerEnter={() => setOn([i, k])}
          onPointerLeave={() => setOn(null)}
          onClick={() => setOn([i, k])}
        >
          <span>{label}</span>
        </div>
      )
    })
  }

  let read = 'Point at or tap a part of a bar to read its value.'
  if (on && data[on[0]]) {
    const [i, k] = on
    const share = `${fmt((100 * data[i][k]) / totals[i], 1)}% of this bar`
    read = `${rows[i]}, ${series[k]}: ${percent ? share : `${inr(data[i][k])}${unit} (${share})`}`
  }

  return (
    <figure className="chart" aria-label={title}>
      <figcaption>{title}</figcaption>
      <Legend series={series} colors={colors} />
      {vertical ? (
        <div className="vstack">
          <div className="vplot">
            {ticks.map((t) => (
              <div key={t} className="vtick" style={{ bottom: pos(t) }}>
                <span>{tickText(t)}</span>
              </div>
            ))}
            <div className="vcols" style={{ gap: rows.length > 12 ? 2 : 14 }}>
              {rows.map((r, i) => (
                <div key={r} className="vcol">
                  {bar(i)}
                  {!percent && rows.length <= 12 && (
                    <div className="vtotal" style={{ bottom: pos(totals[i]) }}>
                      {inr(totals[i])}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
          <div className="vcols vnames" style={{ gap: rows.length > 12 ? 2 : 14 }}>
            {rows.map((r, i) => (
              <div key={r}>{i % every === 0 ? <span>{r}</span> : null}</div>
            ))}
          </div>
        </div>
      ) : (
        <div className="hstack">
          {rows.map((r, i) => (
            <div key={r} className="hrow">
              <div className="hname">{r}</div>
              <div className="htrack">
                {ticks.map((t) => (
                  <i key={t} className="hgrid" style={{ left: pos(t) }} />
                ))}
                <div className="hbar">{bar(i)}</div>
                {!percent && (
                  <div className="htotal" style={{ left: pos(totals[i]) }}>
                    {inr(totals[i])}
                  </div>
                )}
              </div>
            </div>
          ))}
          <div className="hrow">
            <div />
            <div className="haxis">
              {ticks.map((t, i) => (
                <span key={t} className={ticks.length > 6 && i % 2 ? 'odd' : ''} style={{ left: pos(t) }}>
                  {tickText(t)}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
      <div className="chart-read" aria-live="polite">
        {read}
      </div>
      {note && <div className="small muted">{note}</div>}
      {!noTable && <DataTable corner={corner} rows={rows} series={series} data={data} unit={unit} percent={percent} />}
    </figure>
  )
}

/** Cluster-column chart: one group of columns per cluster. */
export function ClusterChart({ title, clusters, series, data, colors = SERIES }: { title: string; clusters: string[]; series: string[]; data: number[][]; colors?: string[] }) {
  const [on, setOn] = useState<[number, number] | null>(null)
  const ticks = ticksTo(Math.max(...data.flat()))
  const top = ticks[ticks.length - 1]
  return (
    <figure className="chart" aria-label={title}>
      <figcaption>{title}</figcaption>
      <Legend series={series} colors={colors} />
      <div className="vstack">
        <div className="vplot">
          {ticks.map((t) => (
            <div key={t} className="vtick" style={{ bottom: `${(100 * t) / top}%` }}>
              <span>{inr(t)}</span>
            </div>
          ))}
          <div className="vcols" style={{ gap: 14 }}>
            {clusters.map((c, i) => (
              <div key={c} className="vcluster">
                {data[i].map((v, k) => (
                  <div key={k} className={`ccol ${on?.[0] === i && on[1] === k ? 'active' : ''}`} style={{ height: `${(100 * v) / top}%`, background: colors[k] }} onPointerEnter={() => setOn([i, k])} onPointerLeave={() => setOn(null)} onClick={() => setOn([i, k])} />
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="vcols vnames" style={{ gap: 14 }}>
          {clusters.map((c) => (
            <div key={c}>
              <span>{c}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="chart-read" aria-live="polite">
        {on ? `${clusters[on[0]]}, ${series[on[1]]}: ${inr(data[on[0]][on[1]])}` : 'Point at or tap a column to read its value.'}
      </div>
    </figure>
  )
}

/**
 * Values on a number line, drawn as discs whose area shows their weight.
 * The triangle marks the weighted mean, where the line would balance.
 */
export function MeanLine({ items, min, max, unit = '', plain, title }: { items: { label: string; x: number; w: number }[]; min: number; max: number; unit?: string; plain?: boolean; title: string }) {
  const W = items.reduce((t, i) => t + i.w, 0)
  const mean = W ? items.reduce((t, i) => t + i.w * i.x, 0) / W : NaN
  const simple = sum(items.map((i) => i.x)) / items.length
  const X = (v: number) => 40 + ((v - min) / (max - min)) * 400
  const big = Math.max(...items.map((i) => i.w), 1e-9)
  const ticks = ticksTo(max - min).map((t) => t + min).filter((t) => t <= max + 1e-9)
  return (
    <svg viewBox="0 0 480 190" className="svgbox" role="img" aria-label={`${title}. Weighted mean ${fmt(mean)}${unit}`} style={{ maxWidth: 560 }}>
      {items.map((it, i) => {
        const rad = it.w ? 6 + 24 * Math.sqrt(it.w / big) : 0
        return (
          <g key={i} style={{ transition: 'all .3s' }}>
            <circle cx={X(it.x)} cy={100 - rad} r={rad} fill={SERIES[i]} stroke="#fff" strokeWidth={2} />
            <text x={X(it.x)} y={92 - 2 * rad} textAnchor="middle" fontSize={14} fontWeight={700} fill="#1e2235" paintOrder="stroke" stroke="#fff" strokeWidth={4}>
              {it.label}
            </text>
          </g>
        )
      })}
      <line x1={30} x2={450} y1={101} y2={101} stroke="#475569" strokeWidth={2.5} strokeLinecap="round" />
      {ticks.map((t) => (
        <g key={t}>
          <line x1={X(t)} x2={X(t)} y1={101} y2={107} stroke="#475569" strokeWidth={1.5} />
          <text x={X(t)} y={122} textAnchor="middle" fontSize={14} fill="#545a75">
            {fmt(t)}
          </text>
        </g>
      ))}
      {plain && (
        <g>
          <line x1={X(simple)} x2={X(simple)} y1={60} y2={140} stroke="#94a3b8" strokeWidth={2} strokeDasharray="4 4" />
          <text x={X(simple)} y={182} textAnchor="middle" fontSize={12} fill="#545a75">
            simple average {fmt(simple)}
          </text>
        </g>
      )}
      {W > 0 && (
        <g>
          <path d={`M${X(mean)},126 l-11,18 h22 z`} fill="#1e2235" />
          <text x={Math.min(Math.max(X(mean), 90), 390)} y={162} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e2235">
            weighted mean {fmt(mean)}
            {unit}
          </text>
        </g>
      )}
    </svg>
  )
}
