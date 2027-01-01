import type { ReactNode } from 'react'
import { paths, type Twig } from '../../lib/chance'
import { plain } from '../../lib/rational'

export const PURPLE = '#7c3aed'
export const GREEN = '#15803d'
export const BLUE = '#1d6fd1'
export const RED = '#dc2626'
export const ORANGE = '#c2570c'
const INK = '#1e2235'
const GREY = '#94a3b8'

export const Frame = ({ title, w, h, children }: { title: string; w: number; h: number; children: ReactNode }) => (
  <svg viewBox={`0 0 ${w} ${h}`} className="svgbox" role="img" aria-label={title} style={{ maxWidth: w, background: '#fff', borderRadius: 12, border: '1px solid var(--line)', margin: '8px 0' }}>
    {children}
  </svg>
)
export const T = ({ x, y, children, size = 13, fill = INK, anchor = 'middle', bold = true }: { x: number; y: number; children: ReactNode; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; bold?: boolean }) => (
  <text x={x} y={y} fontSize={size} fontWeight={bold ? 700 : 500} fill={fill} textAnchor={anchor}>
    {children}
  </text>
)

/** The scale from 0 to 1, with pointers. */
export function ChanceScale({ marks = [] }: { marks?: { p: number; label: string; color?: string; row?: number }[] }) {
  const X = (p: number) => 50 + 440 * p
  const rows = Math.max(0, ...marks.map((m) => m.row ?? 0))
  const y = 48 + 22 * rows
  return (
    <Frame title={`Probability scale${marks.length ? ' with ' + marks.map((m) => `${m.label} at ${+m.p.toFixed(3)}`).join(', ') : ''}`} w={540} h={y + 60}>
      <defs>
        <linearGradient id="chance">
          <stop offset="0" stopColor="#fca5a5" />
          <stop offset="0.5" stopColor="#fde68a" />
          <stop offset="1" stopColor="#86efac" />
        </linearGradient>
      </defs>
      <rect x={X(0)} y={y} width={440} height={12} rx={6} fill="url(#chance)" />
      {[0, 0.25, 0.5, 0.75, 1].map((p) => <g key={p}><line x1={X(p)} x2={X(p)} y1={y - 3} y2={y + 17} stroke={INK} strokeWidth={p % 0.5 ? 1 : 2} /><T x={X(p)} y={y + 32}>{p}</T></g>)}
      {([[0, 'impossible'], [0.25, 'less likely'], [0.5, 'even chance'], [0.75, 'more likely'], [1, 'certain']] as const).map(([p, t]) => <T key={t} x={X(p)} y={y + 50} size={12} bold={false}>{t}</T>)}
      {marks.map((m, i) => { const top = y - 14 - 22 * (m.row ?? 0); return <g key={i}><line x1={X(m.p)} x2={X(m.p)} y1={top} y2={y - 2} stroke={m.color ?? BLUE} strokeWidth={2} /><path d={`M${X(m.p) - 5},${y - 8} h10 l-5,8 z`} fill={m.color ?? BLUE} /><T x={X(m.p)} y={top - 5} fill={m.color ?? BLUE}>{m.label}</T></g> })}
    </Frame>
  )
}

/** Six cards, n of them purple. */
export const Deck = ({ n, all = 6 }: { n: number; all?: number }) => (
  <Frame title={`${n} purple and ${all - n} green cards`} w={54 * all + 20} h={92}>
    {Array.from({ length: all }, (_, i) => <g key={i}><rect x={14 + 54 * i} y={10} width={44} height={70} rx={6} fill={i < n ? PURPLE : GREEN} /><rect x={20 + 54 * i} y={16} width={32} height={58} rx={4} fill="none" stroke="#fff" strokeWidth={1.5} strokeOpacity={0.8} />{i < n ? <circle cx={36 + 54 * i} cy={45} r={8} fill="#fff" fillOpacity={0.85} /> : <path d={`M${36 + 54 * i},35 l9,18 h-18 z`} fill="#fff" fillOpacity={0.85} />}</g>)}
  </Frame>
)

const DOTS: Record<number, [number, number][]> = { 1: [[1, 1]], 2: [[0, 0], [2, 2]], 3: [[0, 0], [1, 1], [2, 2]], 4: [[0, 0], [2, 0], [0, 2], [2, 2]], 5: [[0, 0], [2, 0], [1, 1], [0, 2], [2, 2]], 6: [[0, 0], [2, 0], [0, 1], [2, 1], [0, 2], [2, 2]] }
/** All six faces of a die; the chosen ones are coloured. */
export const Dice = ({ on = [] }: { on?: number[] }) => (
  <Frame title={`Faces of a die${on.length ? ', marked: ' + on.join(', ') : ''}`} w={340} h={66}>
    {[1, 2, 3, 4, 5, 6].map((n, i) => <g key={n}><rect x={12 + 54 * i} y={11} width={44} height={44} rx={8} fill={on.includes(n) ? '#bfdbfe' : '#fff'} stroke={on.includes(n) ? BLUE : GREY} strokeWidth={2.2} />{DOTS[n].map(([a, b], k) => <circle key={k} cx={22 + 54 * i + 12 * a} cy={21 + 12 * b} r={4} fill={INK} />)}</g>)}
  </Frame>
)

/** Small cards with words or letters; the chosen ones are coloured. */
export function Cards({ items, on = [], title = 'Outcomes' }: { items: string[]; on?: number[]; title?: string }) {
  const w = Math.max(38, 16 + 11 * Math.max(...items.map((t) => t.length)))
  const rows = Math.ceil(items.length / Math.floor(500 / (w + 8)))
  const cols = Math.ceil(items.length / rows)
  return (
    <Frame title={`${title}: ${items.join(', ')}${on.length ? `. Marked: ${on.map((i) => items[i]).join(', ')}` : ''}`} w={cols * (w + 8) + 16} h={rows * 42 + 14}>
      {items.map((t, i) => { const [x, y] = [12 + (i % cols) * (w + 8), 10 + Math.floor(i / cols) * 42]; const s = on.includes(i); return <g key={i}><rect x={x} y={y} width={w} height={34} rx={6} fill={s ? '#bfdbfe' : '#f8fafc'} stroke={s ? BLUE : GREY} strokeWidth={s ? 2.2 : 1.3} /><T x={x + w / 2} y={y + 22} size={14}>{t}</T></g> })}
    </Frame>
  )
}

/** The 36 results of two dice. */
export const Grid36 = ({ on }: { on: (a: number, b: number) => boolean }) => {
  const N = [1, 2, 3, 4, 5, 6]
  return (
    <Frame title={`Sums of two dice. Marked: ${N.flatMap((a) => N.filter((b) => on(a, b))).length} of 36`} w={330} h={262}>
      <T x={180} y={16} size={12}>second die</T>
      <text x={16} y={148} fontSize={12} fontWeight={700} fill={INK} textAnchor="middle" transform="rotate(-90 16 148)">first die</text>
      {N.map((n) => <g key={n}><T x={42 + 44 * n} y={34} fill={BLUE}>{n}</T><T x={40} y={26 + 36 * n} fill={RED}>{n}</T></g>)}
      {N.flatMap((a) => N.map((b) => { const s = on(a, b); return <g key={`${a}${b}`}><rect x={22 + 44 * b} y={6 + 36 * a} width={40} height={32} rx={5} fill={s ? '#bfdbfe' : '#f8fafc'} stroke={s ? BLUE : '#cbd5e1'} strokeWidth={s ? 2 : 1} /><T x={42 + 44 * b} y={27 + 36 * a} bold={s}>{a + b}</T></g> }))}
    </Frame>
  )
}

/** The wheel of Fig. 7.7. */
export const Wheel = ({ on = [], turn = 22 }: { on?: number[]; turn?: number }) => {
  const at = (deg: number, r: number) => `${110 + r * Math.sin((deg * Math.PI) / 180)},${110 - r * Math.cos((deg * Math.PI) / 180)}`
  return (
    <Frame title={`Wheel with the numbers 1 to 8${on.length ? ', marked: ' + on.join(', ') : ''}`} w={220} h={220}>
      {Array.from({ length: 8 }, (_, i) => <g key={i}><path d={`M110,110 L${at(45 * i, 96)} A96,96 0 0 1 ${at(45 * i + 45, 96)} Z`} fill={on.includes(i + 1) ? '#93c5fd' : i % 2 ? '#fef3c7' : '#fff7ed'} stroke="#fff" strokeWidth={2} /><T x={Number(at(45 * i + 22.5, 74).split(',')[0])} y={Number(at(45 * i + 22.5, 74).split(',')[1]) + 6} size={17}>{i + 1}</T></g>)}
      <circle cx={110} cy={110} r={97} fill="none" stroke="#7c4a1e" strokeWidth={5} />
      <g transform={`rotate(${turn} 110 110)`}><line x1={110} y1={128} x2={110} y2={60} stroke={INK} strokeWidth={4} /><path d="M102,62 h16 l-8,-14 z" fill={INK} /></g>
      <circle cx={110} cy={110} r={7} fill={INK} />
    </Frame>
  )
}

/** Fig. 7.8: a circle with the diameter 1 m in a rectangle of 3 m by 2 m, with drops. */
export const Dart = ({ drops = [] }: { drops?: [number, number][] }) => (
  <Frame title={`Rectangle 3 m by 2 m with a circle of diameter 1 m, and ${drops.length} drops`} w={370} h={256}>
    <rect x={14} y={28} width={312} height={208} fill="#ede9fe" stroke={PURPLE} strokeWidth={2} />
    <circle cx={170} cy={132} r={52} fill="#fde68a" stroke={ORANGE} strokeWidth={2} />
    {drops.map(([x, y], i) => <circle key={i} cx={14 + 104 * x} cy={28 + 104 * y} r={drops.length > 400 ? 1.3 : 2.4} fill={(x - 1.5) ** 2 + (y - 1) ** 2 < 0.25 ? RED : '#475569'} />)}
    <T x={170} y={19}>3 m</T>
    <T x={347} y={137}>2 m</T>
    {!drops.length && <><line x1={118} x2={222} y1={132} y2={132} stroke={ORANGE} strokeWidth={2} /><T x={170} y={124}>1 m</T></>}
  </Frame>
)

const HUE: Record<string, string> = { red: RED, blue: BLUE, green: GREEN, black: '#111827', H: ORANGE, T: '#475569', yes: GREEN, no: RED, right: GREEN, wrong: RED }

/** A tree diagram. The paths of an event are drawn thick. */
export function Tree({ tree, heads, on, p = true, product = true }: { tree: Twig[]; heads: string[]; on?: (names: string[]) => boolean; p?: boolean; product?: boolean }) {
  const all = paths(tree)
  const depth = all[0].names.length
  const len = Math.max(...all.flatMap((q) => q.names.map((t) => t.length)))
  const box = Math.max(30, 14 + 8 * len)
  const gap = box + 84
  const row = Math.max(30, Math.min(40, 240 / all.length))
  const out = (names: string[]) => (len === 1 ? names.join('') : names.join(', '))
  const wide = Math.max(70, 16 + 7.6 * Math.max(...all.map((q) => out(q.names).length)))
  const w = 24 + depth * gap + wide + (product ? 66 : 0)
  const h = all.length * row + 44
  const lines: ReactNode[] = []
  const nodes: ReactNode[] = []
  let leaf = 0
  const walk = (t: Twig[], level: number, before: string[]): number[] =>
    t.map((b) => {
      const names = [...before, b.name]
      const kids = b.next?.length ? walk(b.next, level + 1, names) : []
      const y = kids.length ? (kids[0] + kids[kids.length - 1]) / 2 : 40 + row * (leaf++ + 0.5)
      const hot = !!on && all.some((q) => names.every((n, i) => q.names[i] === n) && on(q.names))
      const x = 16 + level * gap + 78
      kids.forEach((k, i) => lines.push(link(x + box, y, x + box + 84 - 6, k, b.next![i], [...names, b.next![i].name])))
      nodes.push(<g key={names.join()}><rect x={x} y={y - 12} width={box} height={24} rx={12} fill={hot ? '#dbeafe' : '#fff'} stroke={HUE[b.name] ?? GREY} strokeWidth={hot ? 2.6 : 1.6} /><T x={x + box / 2} y={y + 5} fill={HUE[b.name] ?? INK}>{b.name}</T></g>)
      return y
    })
  const link = (x1: number, y1: number, x2: number, y2: number, b: Twig, names: string[]) => {
    const hot = !!on && all.some((q) => names.every((n, i) => q.names[i] === n) && on(q.names))
    return <g key={'l' + names.join()}><line x1={x1} y1={y1} x2={x2 + 6} y2={y2} stroke={hot ? BLUE : GREY} strokeWidth={hot ? 3 : 1.5} />{p && <text x={x1 + (x2 - x1) * 0.62} y={y1 + (y2 - y1) * 0.62 + 4} fontSize={12} fontWeight={700} fill={INK} textAnchor="middle" paintOrder="stroke" stroke="#fff" strokeWidth={5}>{`${b.p[0]}/${b.p[1]}`}</text>}</g>
  }
  const top = walk(tree, 0, [])
  const root = (top[0] + top[top.length - 1]) / 2
  top.forEach((y, i) => lines.push(link(16, root, 88, y, tree[i], [tree[i].name])))
  const right = 24 + depth * gap
  return (
    <div style={{ overflowX: 'auto' }}>
      <Frame title={`Tree diagram with ${all.length} paths${on ? `, ${all.filter((q) => on(q.names)).length} marked` : ''}`} w={w} h={h}>
        {heads.map((t, i) => <T key={t + i} x={16 + i * gap + 78 + box / 2} y={20} size={12}>{t}</T>)}
        <T x={right + wide / 2} y={20} size={12}>outcome</T>
        {product && <T x={right + wide + 28} y={20} size={12}>product</T>}
        {lines}
        <circle cx={16} cy={root} r={4} fill={INK} />
        {nodes}
        {all.map((q, i) => { const y = 40 + row * (i + 0.5) + 5; const hot = !!on?.(q.names); return <g key={i}><T x={right + wide / 2} y={y} fill={hot ? BLUE : INK} bold={hot || !on}>{out(q.names)}</T>{product && <T x={right + wide + 28} y={y} fill={hot ? BLUE : INK} bold={hot || !on}>{plain(q.p)}</T>}</g> })}
      </Frame>
    </div>
  )
}

/** Bars with the relative frequencies, and a dashed line for the theoretical probability. */
export function FreqBars({ names, counts, theory, colors }: { names: string[]; counts: number[]; theory?: number[]; colors?: string[] }) {
  const n = counts.reduce((a, b) => a + b, 0)
  const top = Math.max(0.3, ...counts.map((c) => (n ? c / n : 0)), ...(theory ?? [0])) * 1.12
  const W = Math.min(70, 400 / names.length)
  const Y = (p: number) => 170 - (140 * p) / top
  return (
    <Frame title={`Relative frequencies: ${names.map((t, i) => `${t} ${n ? (counts[i] / n).toFixed(3) : 0}`).join(', ')}`} w={names.length * W + 50} h={212}>
      <line x1={22} x2={names.length * W + 30} y1={170} y2={170} stroke={INK} />
      {names.map((t, i) => { const q = n ? counts[i] / n : 0; return <g key={t}><rect x={28 + i * W + W * 0.14} y={Y(q)} width={W * 0.66} height={170 - Y(q)} fill={colors?.[i] ?? BLUE} fillOpacity={0.75} rx={3} /><T x={28 + i * W + W * 0.47} y={Y(Math.max(q, theory?.[i] ?? 0)) - 6} size={12}>{n ? q.toFixed(3) : ''}</T>{theory && <line x1={28 + i * W + 2} x2={28 + i * W + W * 0.94} y1={Y(theory[i])} y2={Y(theory[i])} stroke={RED} strokeWidth={2} strokeDasharray="5 4" />}<T x={28 + i * W + W * 0.47} y={187}>{t}</T><T x={28 + i * W + W * 0.47} y={203} size={11} bold={false}>{counts[i]}×</T></g> })}
    </Frame>
  )
}

/** Fig. 7.5 with simple shapes: bottom, top, side. */
export const Cups = () => (
  <Frame title="A paper cup on its bottom, on its top, and on its side" w={330} h={112}>
    <path d="M28,26 h50 l-9,52 h-32 z" fill="#fca5a5" stroke={RED} strokeWidth={2} />
    <path d="M140,78 h50 l-9,-52 h-32 z" fill="#fca5a5" stroke={RED} strokeWidth={2} />
    <path d="M250,78 v-50 l52,16 v32 z" fill="#fca5a5" stroke={RED} strokeWidth={2} transform="rotate(-4 276 60)" />
    <line x1={12} x2={318} y1={80} y2={80} stroke="#7c4a1e" strokeWidth={4} />
    <T x={53} y={101}>bottom</T><T x={165} y={101}>top</T><T x={277} y={101}>side</T>
  </Frame>
)
