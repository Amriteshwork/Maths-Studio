import type { Pt } from '../lib/geo'
import { Fig, type FigCircle, type FigNote } from './Fig'

interface Props {
  pts: Record<string, Pt>
  /** Segments by name: "AB BC CD2 AC1-". A digit picks a colour and "-" draws a dashed line. */
  lines: string
  /** Angle arcs by name, with an optional colour: "ABC DCB2". A "+" draws the reflex angle. */
  arcs?: string
  /** Right angles by name: "ABC" is the right angle at B. */
  rights?: string
  /** Coloured areas by name: "ABC1 BCD2". */
  areas?: string
  hide?: string[]
  circles?: FigCircle[]
  notes?: FigNote[]
  w?: number
  h?: number
  title: string
}

const COLORS = ['#334155', '#257de0', '#e11d48', '#008a17', '#d97706', '#6a4ce2', '#ee7fac']
const words = (s = '') => s.split(/\s+/).filter(Boolean)
/** "AB'C2-" → names A, B', C; colour 2; dashed. */
function read(token: string) {
  const names: string[] = [...(token.match(/[A-Z]′?/g) ?? [])]
  const n = token.match(/\d/)
  return { names, color: n ? COLORS[Number(n[0])] : undefined, dash: token.endsWith('-'), big: token.endsWith('+'), bold: !!n }
}

/** A geometry figure written the way we talk about it. */
export function G({ pts, lines, arcs, rights, areas, hide, circles, notes, w, h, title }: Props) {
  return (
    <Fig
      title={title}
      pts={pts}
      hide={hide}
      circles={circles}
      notes={notes}
      w={w}
      h={h}
      polys={words(areas).map(read).map((x) => ({ at: x.names, color: x.color ?? COLORS[1] }))}
      segs={words(lines).map(read).map((x) => ({ from: x.names[0], to: x.names[1], color: x.color, dash: x.dash, width: x.bold && !x.dash ? 3.5 : 2.2 }))}
      arcs={words(arcs).map(read).map((x) => ({ p: x.names[0], at: x.names[1], q: x.names[2], color: x.color, big: x.big }))}
      rights={words(rights).map(read).map((x) => ({ p: x.names[0], at: x.names[1], q: x.names[2] }))}
    />
  )
}
