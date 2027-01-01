import { parseNum } from '../../lib/math'

type Result = { ok: boolean; msg?: string }

/** One exact whole number. */
export function whole(value: number, msg = 'Go through the steps again.') {
  return (raw: string): Result => {
    const n = parseNum(raw)
    if (isNaN(n)) return { ok: false, msg: 'Type a whole number.' }
    return n === value ? { ok: true } : { ok: false, msg }
  }
}

/** Numbers in a list such as "[1, 2, 3]" or "1 2 3". */
export function readList(raw: string): number[] | null {
  const parts = raw.replace(/[[\]()]/g, ' ').split(/[,\s]+/).filter(Boolean)
  const ns = parts.map(Number)
  return ns.every((n) => Number.isInteger(n)) ? ns : null
}

/** The expected list, in any order. Says what is missing or extra. */
export function listIs(expected: number[]) {
  return (raw: string): Result => {
    const got = readList(raw)
    if (!got || !got.length) return { ok: false, msg: 'Type the numbers with commas between them, like 1, 2, 3.' }
    const left = [...expected]
    for (const g of got) {
      const i = left.indexOf(g)
      if (i < 0) return { ok: false, msg: `${g} should not be in the list${expected.includes(g) ? ' so many times' : ''}.` }
      left.splice(i, 1)
    }
    return left.length ? { ok: false, msg: `Your list is not complete: ${left.length} ${left.length === 1 ? 'number is' : 'numbers are'} missing.` } : { ok: true }
  }
}

/** Two numbers whose sum does (or does not) need Step 5 of the addition algorithm. */
export function needsStep5(needs: boolean) {
  return (raw: string): Result => {
    const ns = readList(raw.replace(/\+|and/g, ' '))
    if (!ns || ns.length !== 2 || ns.some((n) => n < 1 || n > 1e9)) return { ok: false, msg: 'Type two whole numbers, like 12 + 34.' }
    const [a, b] = ns
    const longer = String(a + b).length > Math.max(String(a).length, String(b).length)
    if (longer === needs) return { ok: true }
    return { ok: false, msg: needs ? `${a} + ${b} = ${a + b} leaves no carry at the end, so it works even without Step 5.` : `${a} + ${b} = ${a + b} leaves a carry at the end, so it fails without Step 5.` }
  }
}
