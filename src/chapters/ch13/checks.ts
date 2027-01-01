import { parseEq, sameLine, type Eq } from '../../lib/linear'
import { parseNum } from '../../lib/math'

type Result = { ok: boolean; msg?: string }
const no = (msg: string): Result => ({ ok: false, msg })

const readEq = (raw: string, v: string, w: string) => parseEq(raw, v, w)
const CANT = (v: string, w: string) => `I couldn’t read that equation. Write it like 2${v} + 3${w} = 10.`

/** An equation with the same solutions as the expected one; any multiple is fine. */
export function eqIs(expected: Eq, v = 'x', w = 'y', msg = 'That is not the right equation. Read the sentence again, and check every number.') {
  return (raw: string): Result => {
    const e = readEq(raw, v, w)
    if (!e) return no(CANT(v, w))
    return sameLine(e, expected) ? { ok: true } : no(msg)
  }
}

/** An equation whose line crosses, is parallel to, or coincides with the given line. */
export function eqRelated(to: Eq, want: 'cross' | 'parallel' | 'same') {
  return (raw: string): Result => {
    const e = readEq(raw, 'x', 'y')
    if (!e || (e[0] === 0 && e[1] === 0)) return no(CANT('x', 'y'))
    const d = Math.abs(e[0] * to[1] - e[1] * to[0]) > 1e-9
    const is = d ? 'cross' : sameLine(e, to) ? 'same' : 'parallel'
    return is === want ? { ok: true } : no({ cross: 'That line crosses the given line.', parallel: 'That line is parallel to the given line.', same: 'That is the same line as the given one.' }[is])
  }
}

/** An ordered pair such as "(3, 0)" or "1/2, 5". */
export function readPair(raw: string): [number, number] | null {
  const p = raw.replace(/[()\s]/g, '').split(',')
  if (p.length !== 2) return null
  const [x, y] = p.map(parseNum)
  return isNaN(x) || isNaN(y) ? null : [x, y]
}

const QUAD = (x: number, y: number) => (x === 0 || y === 0 ? 0 : x > 0 ? (y > 0 ? 1 : 4) : y > 0 ? 2 : 3)

/** A solution of ax + by = c, if wanted in a certain quadrant. */
export function solves([a, b, c]: Eq, quadrant?: 1 | 2 | 3 | 4) {
  return (raw: string): Result => {
    const p = readPair(raw)
    if (!p) return no('Type a pair like (3, 0).')
    const left = a * p[0] + b * p[1]
    if (Math.abs(left - c) > 1e-6) return no(`For (${p[0]}, ${p[1]}) the left side is ${+left.toFixed(3)}, not ${c}.`)
    if (quadrant && QUAD(...p) !== quadrant) return no(`That is a solution, but it lies ${QUAD(...p) ? `in quadrant ${['I', 'II', 'III', 'IV'][QUAD(...p) - 1]}` : 'on an axis'}. Find one in quadrant ${['I', 'II', 'III', 'IV'][quadrant - 1]}.`)
    return { ok: true }
  }
}

/** Exactly this pair. */
export function pairIs(x: number, y: number) {
  return (raw: string): Result => {
    const p = readPair(raw)
    if (!p) return no('Type a pair like (3, 7).')
    if (Math.abs(p[0] - x) < 1e-3 && Math.abs(p[1] - y) < 1e-3) return { ok: true }
    return no(Math.abs(p[0] - y) < 1e-3 && Math.abs(p[1] - x) < 1e-3 ? 'The numbers are right, but the order is wrong: x comes first.' : 'Check your working.')
  }
}
