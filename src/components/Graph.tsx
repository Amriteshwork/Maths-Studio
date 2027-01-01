import { useRef, type ReactNode, type PointerEvent as RPE } from 'react'
import { fmt } from '../lib/math'

export interface Scale {
  X: (x: number) => number
  Y: (y: number) => number
  invX: (px: number) => number
  invY: (py: number) => number
  xMin: number
  xMax: number
  yMin: number
  yMax: number
  width: number
  height: number
}

export interface GLine {
  a: number
  b: number
  color?: string
  label?: string
  dashed?: boolean
  width?: number
  opacity?: number
  /** Only draw between these x values (e.g. for real-life data that starts at 0). */
  from?: number
  to?: number
}

export interface GPoint {
  x: number
  y: number
  label?: string
  color?: string
  r?: number
  /** Draw dashed guides to both axes. */
  guides?: boolean
}

export interface GCurve {
  f: (x: number) => number
  color?: string
  from?: number
  to?: number
  width?: number
  dashed?: boolean
}

interface Props {
  xMin?: number
  xMax?: number
  yMin?: number
  yMax?: number
  width?: number
  height?: number
  xStep?: number
  yStep?: number
  xLabel?: string
  yLabel?: string
  lines?: GLine[]
  points?: GPoint[]
  curves?: GCurve[]
  /** Extra SVG drawn on top, given the scale. */
  children?: (s: Scale) => ReactNode
  onPointerDown?: (x: number, y: number) => void
  onPointerMove?: (x: number, y: number, dragging: boolean) => void
  onPointerUp?: () => void
  /** Hide grid lines. */
  noGrid?: boolean
  /** Space around the plot, in px. Increase it when axis numbers are long. */
  pad?: number
  ariaLabel?: string
  /** Set when the graph contains things to operate, such as points that can be dragged. */
  interactive?: boolean
}

function niceStep(range: number, px: number): number {
  const target = range / (px / 40)
  const pow = 10 ** Math.floor(Math.log10(target))
  for (const m of [1, 2, 5, 10]) if (m * pow >= target) return m * pow
  return 10 * pow
}

export function makeScale(xMin: number, xMax: number, yMin: number, yMax: number, width: number, height: number, pad = 34): Scale {
  const X = (x: number) => pad + ((x - xMin) / (xMax - xMin)) * (width - 2 * pad)
  const Y = (y: number) => height - pad - ((y - yMin) / (yMax - yMin)) * (height - 2 * pad)
  const invX = (px: number) => xMin + ((px - pad) / (width - 2 * pad)) * (xMax - xMin)
  const invY = (py: number) => yMin + ((height - pad - py) / (height - 2 * pad)) * (yMax - yMin)
  return { X, Y, invX, invY, xMin, xMax, yMin, yMax, width, height }
}

/** Clip the line y = ax + b to the visible box, returning its two end points. */
export function clipLine(a: number, b: number, s: Scale, from = -Infinity, to = Infinity): [number, number, number, number] | null {
  const x0 = Math.max(s.xMin, from)
  const x1 = Math.min(s.xMax, to)
  if (x0 >= x1) return null
  const pts: [number, number][] = []
  const inY = (y: number) => y >= s.yMin - 1e-9 && y <= s.yMax + 1e-9
  for (const x of [x0, x1]) if (inY(a * x + b)) pts.push([x, a * x + b])
  if (a !== 0) {
    for (const y of [s.yMin, s.yMax]) {
      const x = (y - b) / a
      if (x > x0 && x < x1) pts.push([x, y])
    }
  }
  if (pts.length < 2) return null
  pts.sort((p, q) => p[0] - q[0])
  const p = pts[0]
  const q = pts[pts.length - 1]
  return [s.X(p[0]), s.Y(p[1]), s.X(q[0]), s.Y(q[1])]
}

export function Graph({
  xMin = -6,
  xMax = 6,
  yMin = -6,
  yMax = 6,
  width = 520,
  height = 420,
  xStep,
  yStep,
  xLabel = 'x',
  yLabel = 'y',
  lines = [],
  points = [],
  curves = [],
  children,
  onPointerDown,
  onPointerMove,
  onPointerUp,
  noGrid,
  pad,
  ariaLabel = 'Coordinate graph',
  interactive = false,
}: Props) {
  const s = makeScale(xMin, xMax, yMin, yMax, width, height, pad)
  const svgRef = useRef<SVGSVGElement>(null)
  const dragging = useRef(false)
  const xs = xStep ?? niceStep(xMax - xMin, width)
  const ys = yStep ?? niceStep(yMax - yMin, height)

  const toWorld = (e: RPE<SVGSVGElement>) => {
    const svg = svgRef.current!
    const r = svg.getBoundingClientRect()
    const px = ((e.clientX - r.left) / r.width) * width
    const py = ((e.clientY - r.top) / r.height) * height
    return [s.invX(px), s.invY(py)] as const
  }

  const gridX: number[] = []
  for (let v = Math.ceil(xMin / xs) * xs; v <= xMax + 1e-9; v += xs) gridX.push(Math.round(v * 1e6) / 1e6)
  const gridY: number[] = []
  for (let v = Math.ceil(yMin / ys) * ys; v <= yMax + 1e-9; v += ys) gridY.push(Math.round(v * 1e6) / 1e6)

  const axisY = yMin <= 0 && yMax >= 0 ? s.Y(0) : s.Y(yMin)
  const axisX = xMin <= 0 && xMax >= 0 ? s.X(0) : s.X(xMin)

  return (
    <svg
      ref={svgRef}
      viewBox={`0 0 ${width} ${height}`}
      className="svgbox"
      role={interactive ? 'group' : 'img'}
      aria-label={ariaLabel}
      style={{ maxWidth: width, background: '#fff', borderRadius: 12, border: '1px solid var(--line)' }}
      onPointerDown={(e) => {
        if (!onPointerDown && !onPointerMove) return
        dragging.current = true
        ;(e.target as Element).setPointerCapture?.(e.pointerId)
        const [x, y] = toWorld(e)
        onPointerDown?.(x, y)
      }}
      onPointerMove={(e) => {
        if (!onPointerMove) return
        const [x, y] = toWorld(e)
        onPointerMove(x, y, dragging.current)
      }}
      onPointerUp={() => {
        dragging.current = false
        onPointerUp?.()
      }}
      onPointerLeave={() => {
        if (dragging.current) {
          dragging.current = false
          onPointerUp?.()
        }
      }}
    >
      <defs>
        <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="#475569" />
        </marker>
      </defs>
      {!noGrid && (
        <g stroke="#eef0f6" strokeWidth={1}>
          {gridX.map((v) => (
            <line key={'gx' + v} x1={s.X(v)} x2={s.X(v)} y1={s.Y(yMin)} y2={s.Y(yMax)} />
          ))}
          {gridY.map((v) => (
            <line key={'gy' + v} y1={s.Y(v)} y2={s.Y(v)} x1={s.X(xMin)} x2={s.X(xMax)} />
          ))}
        </g>
      )}
      {/* axes */}
      <g stroke="#475569" strokeWidth={1.6}>
        <line x1={s.X(xMin) - 6} x2={s.X(xMax) + 10} y1={axisY} y2={axisY} markerEnd="url(#arrow)" markerStart={xMin < 0 ? 'url(#arrow)' : undefined} />
        <line y1={s.Y(yMin) + 6} y2={s.Y(yMax) - 10} x1={axisX} x2={axisX} markerEnd="url(#arrow)" markerStart={yMin < 0 ? 'url(#arrow)' : undefined} />
      </g>
      <g fontSize={11} fill="#64748b" fontFamily="var(--font)">
        {gridX.map((v) =>
          v === 0 && (xMin < 0 || yMin <= 0) ? null : (
            <text key={'tx' + v} x={s.X(v)} y={axisY + 15} textAnchor="middle">
              {fmt(v)}
            </text>
          ),
        )}
        {gridY.map((v) =>
          v === 0 ? null : (
            <text key={'ty' + v} x={axisX - 6} y={s.Y(v) + 4} textAnchor="end">
              {fmt(v)}
            </text>
          ),
        )}
        {xMin <= 0 && yMin <= 0 && (
          <text x={axisX - 6} y={axisY + 15} textAnchor="end">
            0
          </text>
        )}
        <text x={s.X(xMax) + 4} y={axisY - 8} textAnchor="end" fontWeight={700} fill="#334155" fontSize={13}>
          {xLabel}
        </text>
        <text x={axisX + 8} y={s.Y(yMax) - 2} fontWeight={700} fill="#334155" fontSize={13}>
          {yLabel}
        </text>
      </g>

      {curves.map((c, i) => {
        const a = Math.max(xMin, c.from ?? xMin)
        const b = Math.min(xMax, c.to ?? xMax)
        const n = 160
        let d = ''
        for (let k = 0; k <= n; k++) {
          const x = a + ((b - a) * k) / n
          const y = c.f(x)
          if (!isFinite(y) || y < yMin - (yMax - yMin) || y > yMax + (yMax - yMin)) continue
          d += (d === '' ? 'M' : 'L') + s.X(x).toFixed(1) + ',' + s.Y(Math.max(yMin, Math.min(yMax, y))).toFixed(1)
        }
        return (
          <path key={'c' + i} d={d} fill="none" stroke={c.color ?? 'var(--c2)'} strokeWidth={c.width ?? 3} strokeDasharray={c.dashed ? '6 5' : undefined} strokeLinecap="round" />
        )
      })}

      {lines.map((l, i) => {
        const seg = clipLine(l.a, l.b, s, l.from, l.to)
        if (!seg) return null
        const [x1, y1, x2, y2] = seg
        const color = l.color ?? 'var(--c1)'
        // place label near the right end, nudged inside
        const lx = x1 + (x2 - x1) * 0.86
        const ly = y1 + (y2 - y1) * 0.86
        return (
          <g key={'l' + i} opacity={l.opacity ?? 1}>
            <line
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={color}
              strokeWidth={l.width ?? 3}
              strokeLinecap="round"
              strokeDasharray={l.dashed ? '7 6' : undefined}
              style={{ transition: 'all 0.35s ease' }}
            />
            {l.label && (
              <text x={lx + 6} y={ly - 8} fill={color} fontWeight={700} fontSize={13} paintOrder="stroke" stroke="#fff" strokeWidth={4}>
                {l.label}
              </text>
            )}
          </g>
        )
      })}

      {points.map((p, i) => {
        const inside = p.x >= xMin && p.x <= xMax && p.y >= yMin && p.y <= yMax
        if (!inside) return null
        const color = p.color ?? 'var(--c2)'
        return (
          <g key={'p' + i} className="fadein">
            {p.guides && (
              <g stroke={color} strokeDasharray="4 4" strokeWidth={1.3} opacity={0.7}>
                <line x1={s.X(p.x)} y1={s.Y(p.y)} x2={s.X(p.x)} y2={axisY} />
                <line x1={s.X(p.x)} y1={s.Y(p.y)} x2={axisX} y2={s.Y(p.y)} />
              </g>
            )}
            <circle cx={s.X(p.x)} cy={s.Y(p.y)} r={p.r ?? 6} fill={color} stroke="#fff" strokeWidth={2} />
            {p.label && (
              <text
                x={s.X(p.x) + 9}
                y={s.Y(p.y) - 9}
                fontSize={13}
                fontWeight={700}
                fill={color}
                paintOrder="stroke"
                stroke="#fff"
                strokeWidth={4}
              >
                {p.label}
              </text>
            )}
          </g>
        )
      })}

      {children?.(s)}
    </svg>
  )
}
