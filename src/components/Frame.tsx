import type { ReactNode } from 'react'

const INK = '#1e2235'

/** A white card for a hand-written SVG figure, in its own pixel units. */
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
