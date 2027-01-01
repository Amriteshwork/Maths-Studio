import { Graph, type GPoint } from '../../components/Graph'
import { M } from '../../components/Tex'
import { etex, type Eq } from '../../lib/linear'
import { SERIES } from '../../lib/palette'

const COLORS = [SERIES[0], SERIES[1], SERIES[5], SERIES[6]]

interface Props {
  eqs: Eq[]
  pts?: GPoint[]
  box?: [number, number, number, number]
  step?: number
  w?: number
  h?: number
  labels?: [string, string]
  /** Draw the second line dashed, so that coincident lines can be seen. */
  dashSecond?: boolean
  legend?: boolean
}

/** Graph of equations ax + by = c, vertical lines included. */
export function Plot({ eqs, pts = [], box = [-6, 8, -6, 8], step, w = 440, h = 400, labels = ['x', 'y'], dashSecond = eqs.length === 2, legend = true }: Props) {
  const [x0, x1, y0, y1] = box
  const style = (i: number) => ({ color: COLORS[i % COLORS.length], dashed: dashSecond && i === 1, width: dashSecond && i === 0 ? 5 : 3 })
  return (
    <div style={{ margin: '8px 0' }}>
      {legend && (
        <div className="row small" style={{ marginBottom: 6 }}>
          {eqs.map((e, i) => (
            <span key={i}>
              <b style={{ color: style(i).color }}>{dashSecond && i === 1 ? '╍' : '━'}</b> <M tex={etex(e, ...labels)} />
            </span>
          ))}
        </div>
      )}
      <Graph
        xMin={x0}
        xMax={x1}
        yMin={y0}
        yMax={y1}
        width={w}
        height={h}
        xStep={step}
        yStep={step}
        xLabel={labels[0]}
        yLabel={labels[1]}
        lines={eqs.flatMap(([a, b, c], i) => (b === 0 ? [] : [{ a: -a / b, b: c / b, ...style(i) }]))}
        points={pts.map((p) => ({ color: '#1e2235', r: 5, label: `(${+p.x.toFixed(2)}, ${+p.y.toFixed(2)})`, ...p }))}
        ariaLabel={`Graph of ${eqs.map((e) => etex(e, ...labels)).join(' and ')}`}
      >
        {(s) => eqs.map(([a, b, c], i) => (b === 0 && c / a >= x0 && c / a <= x1 ? <line key={i} x1={s.X(c / a)} x2={s.X(c / a)} y1={s.Y(y0)} y2={s.Y(y1)} stroke={style(i).color} strokeWidth={3} strokeDasharray={style(i).dashed ? '7 6' : undefined} /> : null))}
      </Graph>
    </div>
  )
}
