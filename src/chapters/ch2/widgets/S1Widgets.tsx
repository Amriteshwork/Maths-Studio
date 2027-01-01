import { useEffect, useState } from 'react'
import { Slider, Widget } from '../../../components/ui'
import { M } from '../../../components/Tex'
import { Graph } from '../../../components/Graph'

/* ---------------- Raju's shop: what 4x + 5y + 3 really means ---------------- */

function PenBox({ x, y, kind, glow }: { x: number; y: number; kind: 'pen' | 'pencil'; glow: boolean }) {
  const n = kind === 'pen' ? 4 : 5
  const color = kind === 'pen' ? '#dc2626' : '#2563eb'
  const stickW = 6
  const gap = 46 / n
  return (
    <g transform={`translate(${x},${y})`}>
      <g className="pop">
      {Array.from({ length: n }).map((_, i) => (
        <g key={i}>
          <rect x={4 + i * gap} y={-18} width={stickW} height={28} rx={2} fill={kind === 'pen' ? '#1f2937' : '#facc15'} />
          {kind === 'pencil' && <polygon points={`${4 + i * gap},-18 ${4 + i * gap + stickW},-18 ${4 + i * gap + stickW / 2},-25`} fill="#78350f" />}
          {kind === 'pen' && <rect x={4 + i * gap} y={-22} width={stickW} height={5} rx={2} fill="#6b7280" />}
        </g>
      ))}
      <rect x={0} y={0} width={52} height={34} rx={5} fill={color} stroke={glow ? '#fbbf24' : 'none'} strokeWidth={4} />
      <text x={26} y={22} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={700}>
        {n} {kind === 'pen' ? 'pens' : 'pencils'}
      </text>
      </g>
    </g>
  )
}

export function RajuShop() {
  const [x, setX] = useState(3)
  const [y, setY] = useState(2)
  const [free, setFree] = useState(true)
  const [counting, setCounting] = useState(-1)

  const items: { kind: 'pen' | 'pencil' }[] = [...Array(x).fill({ kind: 'pen' }), ...Array(y).fill({ kind: 'pencil' })]
  useEffect(() => {
    if (counting < 0) return
    if (counting >= items.length + (free ? 1 : 0)) {
      const t = setTimeout(() => setCounting(-1), 1600)
      return () => clearTimeout(t)
    }
    const t = setTimeout(() => setCounting(counting + 1), 650)
    return () => clearTimeout(t)
  }, [counting, items.length, free])

  let running = 0
  for (let i = 0; i < Math.min(Math.max(counting, 0), items.length); i++) running += items[i].kind === 'pen' ? 4 : 5
  if (free && counting > items.length) running += 3

  const total = 4 * x + 5 * y + (free ? 3 : 0)
  const perRow = 5
  return (
    <Widget title="Raju's shop: build the expression yourself">
      <div className="grid2">
        <div>
          <Slider label={<span className="c2">x</span>} value={x} min={0} max={8} onChange={(v) => { setX(v); setCounting(-1) }} display={`${x} red`} />
          <Slider label={<span className="c1">y</span>} value={y} min={0} max={8} onChange={(v) => { setY(v); setCounting(-1) }} display={`${y} blue`} />
          <label className="toggle">
            <input type="checkbox" checked={free} onChange={(e) => setFree(e.target.checked)} /> Shopkeeper gives 3 free pens
          </label>
          <div className="card" style={{ marginTop: 12 }}>
            <div className="eq-big">
              <M tex={`\\color{#dc2626}{4x} + \\color{#2563eb}{5y}${free ? ' + \\color{#059669}{3}' : ''}`} />
            </div>
            <div>
              <M tex={`= \\color{#dc2626}{4 \\times ${x}} + \\color{#2563eb}{5 \\times ${y}}${free ? ' + \\color{#059669}{3}' : ''} = \\mathbf{${total}}`} />
            </div>
            <p className="small muted" style={{ marginBottom: 0 }}>
              <b className="c2">4x</b> means "x boxes with 4 in each" = 4 + 4 + … (x times).
            </p>
          </div>
          <button className="btn primary" style={{ marginTop: 10 }} onClick={() => setCounting(0)} disabled={counting >= 0}>
            ▶ Count them one box at a time
          </button>
          {counting >= 0 && (
            <div className="big-number fadein" style={{ marginTop: 8 }}>
              {running} <span className="small muted">items so far</span>
            </div>
          )}
        </div>
        <svg viewBox={`0 0 ${perRow * 62 + 10} ${Math.ceil((items.length + 1) / perRow) * 72 + 40}`} className="svgbox">
          {items.map((it, i) => (
            <PenBox
              key={it.kind === 'pen' ? `pen-${i}` : `pencil-${i - x}`}
              kind={it.kind}
              x={8 + (i % perRow) * 62}
              y={34 + Math.floor(i / perRow) * 72}
              glow={counting === i + 1 || (counting > 0 && i < counting)}
            />
          ))}
          {free && (
            <g transform={`translate(${8 + (items.length % perRow) * 62},${34 + Math.floor(items.length / perRow) * 72})`}>
              {[0, 1, 2].map((k) => (
                <rect key={k} x={6 + k * 14} y={-8} width={7} height={36} rx={2} fill="#1f2937" transform={`rotate(${-12 + k * 12} ${10 + k * 14} 10)`} />
              ))}
              <text x={26} y={46} textAnchor="middle" fontSize={11} fill="#059669" fontWeight={700}>
                +3 free
              </text>
            </g>
          )}
        </svg>
      </div>
    </Widget>
  )
}

/* ---------------- Term anatomy: click a term to see its parts ---------------- */

type Term = { tex: string; coef: string; vars: string; power?: string; constant?: boolean }
const EXPRS: { name: string; terms: Term[] }[] = [
  {
    name: 'Raju: 4x + 5y + 3',
    terms: [
      { tex: '4x', coef: '4', vars: 'x' },
      { tex: '+5y', coef: '5', vars: 'y' },
      { tex: '+3', coef: '3', vars: '', constant: true },
    ],
  },
  {
    name: 'Garden: 200l + 160w + 50lw',
    terms: [
      { tex: '200l', coef: '200', vars: 'l' },
      { tex: '+160w', coef: '160', vars: 'w' },
      { tex: '+50lw', coef: '50', vars: 'l and w (multiplied)' },
    ],
  },
  {
    name: 'Wire: 10x − x²',
    terms: [
      { tex: '10x', coef: '10', vars: 'x', power: '1' },
      { tex: '-x^2', coef: '−1', vars: 'x', power: '2' },
    ],
  },
  {
    name: '5y³ + y² + 2y − 1',
    terms: [
      { tex: '5y^3', coef: '5', vars: 'y', power: '3' },
      { tex: '+y^2', coef: '1', vars: 'y', power: '2' },
      { tex: '+2y', coef: '2', vars: 'y', power: '1' },
      { tex: '-1', coef: '−1', vars: '', constant: true, power: '0' },
    ],
  },
]

export function TermAnatomy() {
  const [ei, setEi] = useState(0)
  const [ti, setTi] = useState(0)
  const e = EXPRS[ei]
  const t = e.terms[Math.min(ti, e.terms.length - 1)]
  return (
    <Widget title="Take an expression apart: tap any term">
      <div className="row">
        {EXPRS.map((x, i) => (
          <button key={i} className={`btn small ${i === ei ? 'on' : ''}`} onClick={() => { setEi(i); setTi(0) }}>
            {x.name}
          </button>
        ))}
      </div>
      <div style={{ margin: '18px 0', fontSize: '1.4em' }}>
        {e.terms.map((term, i) => (
          <span key={i} className={`term-chip ${i === ti ? 'sel' : ''}`} onClick={() => setTi(i)}>
            <M tex={term.tex} />
          </span>
        ))}
      </div>
      <div className="grid2 fadein" key={`${ei}-${ti}`}>
        <div className="card" style={{ margin: 0 }}>
          <div>
            <b>Term:</b> <M tex={t.tex.replace(/^\+/, '')} />
          </div>
          {t.constant ? (
            <>
              <div>
                <b>Type:</b> <span className="pill warn">constant</span>
              </div>
              <div className="small muted">It has no variable, so its value never changes.</div>
            </>
          ) : (
            <>
              <div>
                <b>Coefficient:</b> <span className="pill">{t.coef}</span> <span className="small muted">(the number multiplying the variable)</span>
              </div>
              <div>
                <b>Variable:</b> <span className="pill good">{t.vars}</span>
              </div>
              {t.power && (
                <div>
                  <b>Power of the variable:</b> {t.power}
                </div>
              )}
            </>
          )}
        </div>
        <div className="small">
          {t.coef === '1' && !t.constant && (
            <p>
              💡 <M tex="y^2" /> has an invisible coefficient 1, because <M tex="y^2 = 1 \times y^2" />.
            </p>
          )}
          {t.coef === '−1' && !t.constant && (
            <p>
              💡 <M tex="-x^2" /> means <M tex="-1 \times x^2" />, so the coefficient is −1. The sign belongs to the term.
            </p>
          )}
          {t.tex.includes('lw') && <p>💡 This term has two variables multiplied together. That's why the garden expression is different from Raju's.</p>}
          <p className="muted">
            A <b>term</b> is a piece joined to the others by + or −. Each term = (coefficient) × (variable part).
          </p>
        </div>
      </div>
    </Widget>
  )
}

/* ---------------- Garden fencing ---------------- */

export function GardenCost() {
  const [l, setL] = useState(8)
  const [w, setW] = useState(5)
  const wire = 200 * l
  const wood = 160 * w
  const seed = 50 * l * w
  const S = 26
  return (
    <Widget title="The garden: watch each part of the cost change">
      <div className="grid2">
        <div>
          <Slider label="l" value={l} min={2} max={12} onChange={setL} display={`${l} m`} />
          <Slider label="w" value={w} min={2} max={8} onChange={setW} display={`${w} m`} />
          <table className="data">
            <tbody>
              <tr>
                <th style={{ color: '#dc2626' }}>Wire (2l × ₹100)</th>
                <td>
                  <M tex={`2 \\times ${l} \\times 100`} />
                </td>
                <td>₹{wire}</td>
              </tr>
              <tr>
                <th style={{ color: '#92400e' }}>Wood (2w × ₹80)</th>
                <td>
                  <M tex={`2 \\times ${w} \\times 80`} />
                </td>
                <td>₹{wood}</td>
              </tr>
              <tr>
                <th style={{ color: '#15803d' }}>Seeds (l × w × ₹50)</th>
                <td>
                  <M tex={`50 \\times ${l} \\times ${w}`} />
                </td>
                <td>₹{seed}</td>
              </tr>
              <tr>
                <th>Total</th>
                <td>
                  <M tex="200l + 160w + 50lw" />
                </td>
                <td>
                  <b>₹{wire + wood + seed}</b>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <svg viewBox={`0 0 ${12 * S + 60} ${8 * S + 60}`} className="svgbox">
          <defs>
            <pattern id="seeds" width="12" height="12" patternUnits="userSpaceOnUse">
              <rect width="12" height="12" fill="#bbf7d0" />
              <circle cx="4" cy="4" r="1.6" fill="#15803d" />
              <circle cx="10" cy="9" r="1.3" fill="#166534" />
            </pattern>
          </defs>
          <g transform="translate(30,30)">
            <rect width={l * S} height={w * S} fill="url(#seeds)" style={{ transition: 'all .3s' }} />
            {Array.from({ length: l }).map((_, i) =>
              Array.from({ length: w }).map((_, j) => (
                <rect key={`${i}-${j}`} x={i * S} y={j * S} width={S} height={S} fill="none" stroke="#86efac" strokeWidth={0.6} />
              )),
            )}
            <line x1={0} y1={0} x2={l * S} y2={0} stroke="#dc2626" strokeWidth={4} strokeDasharray="2 4" />
            <line x1={0} y1={w * S} x2={l * S} y2={w * S} stroke="#dc2626" strokeWidth={4} strokeDasharray="2 4" />
            <line x1={0} y1={0} x2={0} y2={w * S} stroke="#92400e" strokeWidth={7} />
            <line x1={l * S} y1={0} x2={l * S} y2={w * S} stroke="#92400e" strokeWidth={7} />
            <text x={(l * S) / 2} y={-10} textAnchor="middle" fill="#dc2626" fontWeight={700} fontSize={13}>
              l = {l} m (wire)
            </text>
            <text x={-12} y={(w * S) / 2} textAnchor="middle" fill="#92400e" fontWeight={700} fontSize={13} transform={`rotate(-90 -12 ${(w * S) / 2})`}>
              w = {w} m (wood)
            </text>
            <text x={(l * S) / 2} y={(w * S) / 2 + 5} textAnchor="middle" fill="#14532d" fontWeight={800} fontSize={14} paintOrder="stroke" stroke="#bbf7d0" strokeWidth={4}>
              {l * w} squares of 1 m²
            </text>
          </g>
        </svg>
      </div>
    </Widget>
  )
}

/* ---------------- Wire bent into rectangles (a curve, not a line) ---------------- */

export function WireRectangle() {
  const [x, setX] = useState(7)
  const S = 24
  const area = x * (10 - x)
  return (
    <Widget title="Bend a 20 cm wire into rectangles">
      <Slider label="x" value={x} min={0.5} max={9.5} step={0.5} onChange={setX} display={`${x} cm`} />
      <div className="grid2">
        <div>
          <svg viewBox={`0 0 ${10 * S + 40} ${10 * S + 40}`} className="svgbox" style={{ maxWidth: 300 }}>
            <g transform="translate(20,20)">
              <rect width={x * S} height={(10 - x) * S} fill="#fef3c7" stroke="#b45309" strokeWidth={4} rx={2} style={{ transition: 'all .3s' }} />
              <text x={(x * S) / 2} y={-6} textAnchor="middle" fontSize={12} fontWeight={700} fill="#b45309">
                {x} cm
              </text>
              <text x={x * S + 6} y={((10 - x) * S) / 2} fontSize={12} fontWeight={700} fill="#b45309">
                {10 - x} cm
              </text>
            </g>
          </svg>
          <p>
            Length + width = half the wire = 10 cm, so width = <M tex="10 - x" />.
            <br />
            Area = <M tex={`x(10 - x) = ${x} \\times ${10 - x} = \\mathbf{${area}}`} /> cm²
          </p>
        </div>
        <div>
          <Graph
            xMin={0}
            xMax={10}
            yMin={0}
            yMax={28}
            width={360}
            height={300}
            xStep={1}
            yStep={4}
            xLabel="x (cm)"
            yLabel="area"
            curves={[{ f: (t) => t * (10 - t), color: '#d97706' }]}
            points={[{ x, y: area, label: `(${x}, ${area})`, guides: true }]}
          />
          <p className="small muted">
            The graph of <M tex="10x - x^2" /> bends: it is a <b>curve</b>, not a straight line. That's because of the <M tex="x^2" /> term. Linear
            expressions (power 1 only) give straight lines.
          </p>
        </div>
      </div>
    </Widget>
  )
}

/* ---------------- Degree builder ---------------- */

const NAMES: Record<number, string> = { 0: 'constant', 1: 'linear', 2: 'quadratic', 3: 'cubic' }

export function DegreeBuilder() {
  const [c, setC] = useState([2, 0, 3, 0]) // const, x, x², x³
  const terms: string[] = []
  for (let p = 3; p >= 0; p--) {
    const k = c[p]
    if (k === 0) continue
    const vp = p === 0 ? '' : p === 1 ? 'x' : `x^${p}`
    const mag = Math.abs(k) === 1 && p > 0 ? '' : String(Math.abs(k))
    terms.push((k < 0 ? '-' : terms.length ? '+' : '') + mag + vp)
  }
  const deg = [3, 2, 1, 0].find((p) => c[p] !== 0)
  const tex = terms.length ? terms.join(' ') : '0'
  return (
    <Widget title="Polynomial builder: what decides the degree?">
      <div className="grid2">
        <div>
          {[3, 2, 1, 0].map((p) => (
            <Slider
              key={p}
              label={<M tex={p === 0 ? '\\text{const}' : p === 1 ? 'x' : `x^${p}`} />}
              value={c[p]}
              min={-5}
              max={5}
              onChange={(v) => {
                const n = [...c]
                n[p] = v
                setC(n)
              }}
              display={c[p]}
            />
          ))}
          <p className="small muted">Slide the coefficient of a power to 0 to remove that term.</p>
        </div>
        <div className="card fadein" key={tex} style={{ margin: 0 }}>
          <div className="eq-big">
            <M tex={tex} />
          </div>
          {deg === undefined ? (
            <p>All coefficients are zero: this is the zero polynomial.</p>
          ) : (
            <>
              <p>
                Highest power of <M>x</M>: <span className="big-number">{deg}</span>
              </p>
              <p>
                Degree {deg} → <span className="pill">{NAMES[deg]} polynomial</span>
              </p>
              {deg === 0 && (
                <p className="small">
                  A constant like <M tex={String(c[0])} /> is <M tex={`${c[0]}x^0`} />, because <M tex="x^0 = 1" />.
                </p>
              )}
            </>
          )}
        </div>
      </div>
    </Widget>
  )
}

/* ---------------- Why is x^0 = 1? ---------------- */

export function PowerZero() {
  const [k, setK] = useState(4)
  const rows = [4, 3, 2, 1, 0]
  return (
    <Widget title="Why is 2⁰ = 1? Follow the pattern" tag="First principles">
      <p>Every step down in the power, we divide by 2. Press the button and watch what happens when the power reaches 0.</p>
      <div className="row" style={{ alignItems: 'flex-end', gap: 18, minHeight: 190 }}>
        {rows
          .filter((p) => p >= k)
          .map((p) => (
            <div key={p} className="pop" style={{ textAlign: 'center' }}>
              <div
                style={{
                  width: 46,
                  height: 2 ** p * 10,
                  background: p === 0 ? '#f59e0b' : '#6366f1',
                  borderRadius: 6,
                  margin: '0 auto',
                  transition: 'height .3s',
                }}
              />
              <div style={{ marginTop: 6 }}>
                <M tex={`2^${p} = ${2 ** p}`} />
              </div>
            </div>
          ))}
      </div>
      <div className="row" style={{ marginTop: 12 }}>
        <button className="btn primary" disabled={k === 0} onClick={() => setK(k - 1)}>
          Divide by 2 (power goes down by 1)
        </button>
        <button className="btn small ghost" onClick={() => setK(4)}>
          Reset
        </button>
      </div>
      {k === 0 && (
        <p className="fadein">
          <b>
            <M tex="2^1 \div 2 = 1" />, so <M tex="2^0 = 1" />.
          </b>{' '}
          The same works for any non-zero number. That's why a constant like 8 can be written as <M tex="8x^0" />, and its degree is 0.
        </p>
      )}
    </Widget>
  )
}
