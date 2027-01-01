import type { ReactNode } from 'react'
import { Frame, T } from '../../components/Frame'
import { Pic } from '../../components/Pic'
import { ring } from '../../lib/curve'
import type { Pt } from '../../lib/geo'

export const BLUE = '#1d6fd1'
export const GREEN = '#15803d'
export const RED = '#dc2626'
export const ORANGE = '#ea8a1f'
const GREY = '#94a3b8'
const INK = '#1e2235'
const range = (n: number) => Array.from({ length: n }, (_, i) => i)

/** Fig. 8.1: triangular numbers. The last row is orange. */
export const TriDots = ({ n = 5, all = true }: { n?: number; all?: boolean }) => {
  const list = all ? range(n).map((i) => i + 1) : [n]
  const u = all ? 15 : Math.min(26, 220 / n)
  const starts = list.map((_, i) => 22 + list.slice(0, i).reduce((t, k) => t + k * u + 26, 0))
  const width = list.reduce((t, k) => t + k * u + 26, 30)
  const H = n * u + 20
  return (
    <Frame title={`Triangular numbers ${list.map((k) => (k * (k + 1)) / 2).join(', ')}`} w={Math.max(width, 120)} h={H + 30}>
      {list.map((k, i) => { const x0 = starts[i]; return <g key={k}>{range(k).flatMap((r) => range(r + 1).map((c) => <circle key={`${r}-${c}`} cx={x0 + ((k - r - 1) * u) / 2 + c * u + u / 2} cy={H - (k - r) * u + u / 2} r={u * 0.4} fill={r === k - 1 ? ORANGE : GREEN} />))}<T x={x0 + (k * u) / 2} y={H + 18}>{(k * (k + 1)) / 2}</T></g> })}
    </Frame>
  )
}

/** Fig. 8.2: a square of dots, cut into L-shapes with 1, 3, 5, … dots. */
export const Ells = ({ n = 7 }: { n?: number }) => {
  const u = Math.min(30, 230 / n)
  return (
    <Frame title={`Square of ${n * n} dots in ${n} L-shapes: ${range(n).map((i) => 2 * i + 1).join(' + ')}`} w={n * u + 70} h={n * u + 36}>
      {range(n).flatMap((x) => range(n).map((y) => <circle key={`${x}-${y}`} cx={18 + x * u + u / 2} cy={16 + (n - 1 - y) * u + u / 2} r={u * 0.36} fill={Math.max(x, y) % 2 ? ORANGE : BLUE} />))}
      {range(n).map((k) => <T key={k} x={18 + k * u + u / 2} y={n * u + 31} size={12}>{2 * k + 1}</T>)}
    </Frame>
  )
}

/** Fig. 8.3: one square in the middle, and four arms. */
export const Cross = ({ stage }: { stage: number }) => {
  const u = Math.min(22, 210 / (2 * stage - 1))
  const c = ((2 * stage - 1) * u) / 2 + 12
  const cell = (x: number, y: number) => <rect key={`${x},${y}`} x={c + (x - 0.5) * u} y={c + (y - 0.5) * u} width={u} height={u} fill={x === 0 ? RED : Math.abs(x) === stage - 1 ? ORANGE : GREEN} fillOpacity={0.8} stroke="#fff" />
  return (
    <Frame title={`Stage ${stage}: ${4 * stage - 3} squares`} w={2 * c} h={2 * c}>
      {cell(0, 0)}
      {range(stage - 1).flatMap((i) => [[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([a, b]) => cell(a * (i + 1), b * (i + 1))))}
    </Frame>
  )
}
export const Row = ({ children, min = 120 }: { children: ReactNode; min?: number }) => <div style={{ display: 'grid', gridTemplateColumns: `repeat(auto-fit, minmax(${min}px, max-content))`, gap: 10, alignItems: 'end' }}>{children}</div>
export const Crosses = () => <Row>{[1, 2, 3, 4].map((s) => <div key={s} style={{ textAlign: 'center' }}><Cross stage={s} /><b className="small">Stage {s}: {4 * s - 3}</b></div>)}</Row>

/** Fig. 8.6: 3 squares in a row, and the number of rows doubles. */
export const Doubling = ({ stages = 4 }: { stages?: number }) => {
  const u = Math.min(20, 190 / 2 ** (stages - 1))
  const h = 2 ** (stages - 1) * u
  return (
    <Frame title={`Stages 1 to ${stages}: ${range(stages).map((i) => 3 * 2 ** i).join(', ')} squares`} w={stages * (3 * u + 34) + 10} h={h + 44}>
      {range(stages).map((s) => { const x0 = 20 + s * (3 * u + 34); return <g key={s}>{range(2 ** s).flatMap((r) => range(3).map((c) => <rect key={`${r}-${c}`} x={x0 + c * u} y={12 + h - (r + 1) * u} width={u} height={u} fill={r >= 2 ** s / 2 && s > 0 ? ORANGE : GREEN} fillOpacity={0.7} stroke="#fff" />))}<T x={x0 + 1.5 * u} y={h + 32}>{3 * 2 ** s}</T></g> })}
    </Frame>
  )
}

/** Fig. 8.5: two equal staircases make a rectangle n by n + 1. */
export const Stairs = ({ n = 6 }: { n?: number }) => {
  const u = Math.min(26, 250 / (n + 1))
  const line = range(n + 1).flatMap((i): Pt[] => [[24 + i * u, 12 + i * u], [24 + i * u, 12 + (i + 1) * u]]).map((p) => p.join(',')).join(' ')
  return (
    <Frame title={`${n} columns and ${n + 1} rows of dots, cut into two equal staircases`} w={n * u + 48} h={(n + 1) * u + 46}>
      {range(n + 1).flatMap((r) => range(n).map((c) => <circle key={`${r}-${c}`} cx={24 + (c + 0.5) * u} cy={12 + (r + 0.5) * u} r={u * 0.35} fill={r > c ? RED : GREEN} fillOpacity={0.8} />))}
      <polyline points={line} fill="none" stroke={BLUE} strokeWidth={2} />
      <T x={24 + (n * u) / 2} y={(n + 1) * u + 34}>{`2 × ${(n * (n + 1)) / 2} = ${n} × ${n + 1}`}</T>
    </Frame>
  )
}

/** The same picture for any AP: two copies of the sum make a rectangle. */
export const APStairs = ({ a = 2, d = 3, n = 5 }: { a?: number; d?: number; n?: number }) => {
  const l = a + (n - 1) * d
  const u = Math.min(20, 330 / (a + l))
  return (
    <Frame title={`Rows of ${range(n).map((i) => a + i * d).join(', ')} squares, two times, in a rectangle ${n} by ${a + l}`} w={(a + l) * u + 50} h={n * u + 46}>
      {range(n).flatMap((r) => range(a + l).map((c) => <rect key={`${r}-${c}`} x={24 + c * u} y={12 + r * u} width={u} height={u} fill={c < a + r * d ? BLUE : ORANGE} fillOpacity={0.6} stroke="#fff" />))}
      <T x={24 + ((a + l) * u) / 2} y={n * u + 34}>{`${n} rows, each ${a} + ${l} = ${a + l}`}</T>
    </Frame>
  )
}

export interface Dots { pts: [number, number][]; color?: string; line?: boolean; name?: string }
/** Points (n, t) in a coordinate system that fits them. */
export function Plot({ sets, title, w = 440, h = 260, labels = true, x0 = 0, bars = false }: { sets: Dots[]; title: string; w?: number; h?: number; labels?: boolean; x0?: number; bars?: boolean }) {
  const all = sets.flatMap((s) => s.pts)
  const nMax = Math.max(...all.map((p) => p[0])) + 0.5
  const [lo, hi] = [Math.min(0, ...all.map((p) => p[1])), Math.max(0, ...all.map((p) => p[1]))]
  const span = hi - lo || 1
  const raw = span / 5
  const mag = 10 ** Math.floor(Math.log10(raw))
  const step = [1, 2, 5, 10].map((k) => k * mag).find((k) => k >= raw) ?? raw
  const top = hi + span * 0.1
  const bot = lo < 0 ? lo - span * 0.1 : 0
  const X = (n: number) => 56 + ((n - x0) / (nMax - x0)) * (w - 76)
  const Y = (t: number) => 14 + ((top - t) / (top - bot)) * (h - 48)
  const show = (t: number) => (Math.abs(t) >= 1e5 ? t.toExponential(0).replace('e+', '·10^') : String(+t.toFixed(3)).replace('-', '−'))
  const ticks: number[] = []
  for (let k = Math.ceil(bot / step); k * step <= top; k++) ticks.push(k * step)
  return (
    <Frame title={title} w={w} h={h}>
      {ticks.map((t) => <g key={t}><line x1={X(x0)} x2={w - 14} y1={Y(t)} y2={Y(t)} stroke={Math.abs(t) < 1e-9 ? INK : '#e2e8f0'} /><T x={50} y={Y(t) + 4} size={11} anchor="end" bold={false}>{show(t)}</T></g>)}
      <line x1={X(x0)} x2={X(x0)} y1={10} y2={Y(bot)} stroke={INK} />
      {[...new Set(all.map((p) => p[0]))].map((n) => <T key={n} x={X(n)} y={h - 14} size={12}>{n}</T>)}
      {sets.map((s, i) => <g key={i}>
        {bars && s.pts.map(([n, t]) => <line key={n} x1={X(n)} x2={X(n)} y1={Y(0)} y2={Y(t)} stroke={s.color ?? BLUE} strokeDasharray="4 4" strokeWidth={1.5} />)}
        {s.line && <polyline points={s.pts.map(([n, t]) => `${X(n)},${Y(t)}`).join(' ')} fill="none" stroke={s.color ?? BLUE} strokeWidth={1.6} strokeDasharray="6 4" />}
        {s.pts.map(([n, t]) => <g key={n}><circle cx={X(n)} cy={Y(t)} r={4.5} fill={s.color ?? BLUE} />{labels && <T x={X(n)} y={Y(t) + (t < 0 ? 19 : -9)} size={12} fill={s.color ?? BLUE}>{show(t)}</T>}</g>)}
      </g>)}
    </Frame>
  )
}
export const points = (t: number[], from = 1): [number, number][] => t.map((x, i) => [i + from, x])

/** Sierpiński triangle or square carpet, drawn as one path. */
export function Fractal({ kind, stage, size = 200 }: { kind: 'triangle' | 'carpet'; stage: number; size?: number }) {
  const out: string[] = []
  const H = Math.sqrt(3) / 2
  const go = (x: number, y: number, s: number, k: number) => {
    const f = (v: number) => v.toFixed(2)
    if (kind === 'triangle') {
      if (k === 0) out.push(`M${f(x)},${f(y)}h${f(s)}L${f(x + s / 2)},${f(y - s * H)}z`)
      else { go(x, y, s / 2, k - 1); go(x + s / 2, y, s / 2, k - 1); go(x + s / 4, y - (s / 2) * H, s / 2, k - 1) }
    } else if (k === 0) out.push(`M${f(x)},${f(y)}h${f(s)}v${f(-s)}h${f(-s)}z`)
    else for (const i of [0, 1, 2]) for (const j of [0, 1, 2]) if (i !== 1 || j !== 1) go(x + (i * s) / 3, y - (j * s) / 3, s / 3, k - 1)
  }
  const h = kind === 'triangle' ? size * H : size
  go(8, h + 8, size, stage)
  return <Frame title={`Sierpiński ${kind}, stage ${stage}`} w={size + 16} h={h + 16}><path d={out.join('')} fill={kind === 'triangle' ? INK : RED} /></Frame>
}
export const Fractals = ({ kind }: { kind: 'triangle' | 'carpet' }) => <Row>{[0, 1, 2, 3].map((k) => <div key={k} style={{ textAlign: 'center' }}><Fractal kind={kind} stage={k} size={120} /><b className="small">Stage {k}</b></div>)}</Row>

const SPOTS = [10, 62, 118, 171, 229, 283, 338]
/** n points on a circle, all joined. No three chords meet in one point. */
export const Chords = ({ n }: { n: number }) => {
  const p = SPOTS.slice(0, n).map((t): Pt => [Math.cos((t * Math.PI) / 180), Math.sin((t * Math.PI) / 180)])
  return <Pic title={`${n} points on a circle, all joined`} areas={[[range(72).map((i): Pt => [Math.cos(i * 5 * Math.PI / 180), Math.sin(i * 5 * Math.PI / 180)]), ORANGE, 0.15]]} lines={[[ring(range(72).map((i): Pt => [Math.cos(i * 5 * Math.PI / 180), Math.sin(i * 5 * Math.PI / 180)])), INK], ...p.flatMap((a, i) => p.slice(i + 1).map((b): [Pt[], string, boolean, number] => [[a, b], BLUE, false, 1.5]))]} dots={p} w={220} h={220} pad={12} />
}

/** Rhythms: short syllables have 1 beat, long ones 2 beats. */
export const Rhythms = ({ list, n }: { list: number[][]; n: number }) => {
  const u = 24
  const cols = Math.max(1, Math.floor(520 / (n * u + 18)))
  const rows = Math.ceil(list.length / cols)
  return (
    <Frame title={`${list.length} rhythms with ${n} beats`} w={Math.min(cols, list.length) * (n * u + 18) + 14} h={rows * 26 + 14}>
      {list.map((r, i) => { let x = 12 + (i % cols) * (n * u + 18); const y = 10 + Math.floor(i / cols) * 26; return <g key={i}>{r.map((k, j) => { const a = x; x += k * u; return <rect key={j} x={a + 1} y={y} width={k * u - 2} height={17} rx={4} fill={k === 1 ? BLUE : ORANGE} fillOpacity={0.8} /> })}</g> })}
    </Frame>
  )
}

/** The path of a bouncing ball, drawn from left to right. */
export const Bounces = ({ heights, unit }: { heights: number[]; unit: string }) => {
  const W = 480
  const k = 170 / heights[0]
  const step = (W - 60) / (heights.length - 0.5)
  const Y = (t: number) => 200 - t * k
  const path = heights.map((t, i) => (i === 0 ? `M30,${Y(t)}Q${30 + step / 2},${Y(t)} ${30 + step / 2},200` : `Q${30 + step * i},${200 - 2 * t * k} ${30 + step * (i + 0.5)},200`)).join('')
  return (
    <Frame title={`Heights of the ball: ${heights.map((t) => +t.toFixed(2)).join(', ')} ${unit}`} w={W} h={232}>
      <line x1={10} x2={W - 10} y1={200} y2={200} stroke={INK} strokeWidth={2} />
      <path d={path} fill="none" stroke={BLUE} strokeWidth={2.2} />
      {heights.map((t, i) => <g key={i}><line x1={30 + step * i} x2={30 + step * i} y1={Y(t)} y2={200} stroke={GREY} strokeDasharray="4 4" /><circle cx={30 + step * i} cy={Y(t)} r={5} fill={ORANGE} /><T x={30 + step * i} y={Y(t) - 9} size={12}>{+t.toFixed(2)}</T><T x={30 + step * i} y={218} size={12} bold={false}>{i}</T></g>)}
    </Frame>
  )
}
