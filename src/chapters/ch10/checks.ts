import { near, parseNum } from '../../lib/math'

type Result = { ok: boolean; msg?: string }

const isShort = (v: number) => Math.abs(v * 100 - Math.round(v * 100)) < 1e-9

const read = (raw: string) => parseNum(raw.replace(/%|ml|l$|litres?|kg|mm|hastas?|varṇa|varna|shares?/gi, ''))

/**
 * A number. Answers that do not end after two decimals may be rounded.
 * The margin is small on purpose: 74 must not pass for 73.82, because 74 is the typical "average of averages" mistake.
 */
export function num(value: number, msg = 'Check your working. Give two decimal places if the answer does not end.') {
  const margin = Math.min(0.035, Math.abs(value) * 0.01)
  return (raw: string): Result => {
    const n = read(raw)
    if (isNaN(n)) return { ok: false, msg: 'Type a number (a fraction like 3/4 is fine).' }
    return near(n, value, 0) || (!isShort(value) && Math.abs(n - value) <= margin) ? { ok: true } : { ok: false, msg }
  }
}

/** A value read from a graph: anything in the range is accepted. */
export function between(lo: number, hi: number, msg = 'Read the graph again.') {
  return (raw: string): Result => {
    const n = read(raw)
    if (isNaN(n)) return { ok: false, msg: 'Type a number.' }
    return n >= lo && n <= hi ? { ok: true } : { ok: false, msg }
  }
}
