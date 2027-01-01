type Result = { ok: boolean; msg?: string }
const no = (msg: string): Result => ({ ok: false, msg })

/** Read a number, with or without ₹, commas and a unit such as cm² or litres. Fractions are allowed. */
export function read(raw: string): number {
  const s = raw
    .replace(/[₹,\s≈]/g, '')
    .replace(/[−–]/g, '-')
    .replace(/(?:cm|mm|km|m|litres?|liters?|l)(?:\^?[23]|[²³])?$/i, '')
  const m = s.match(/^(-?\d*\.?\d+)(?:\/(\d*\.?\d+))?$/)
  return m ? Number(m[1]) / (m[2] ? Number(m[2]) : 1) : NaN
}

/** The value v; `tol` is the allowed difference for rounded answers. */
export const valueIs = (v: number, tol = 1e-9) => (raw: string): Result => {
  const n = read(raw)
  if (isNaN(n)) return no('Type a number.')
  return Math.abs(n - v) <= tol + 1e-9 ? { ok: true } : no('Not quite. Check your working.')
}

/** k × π: as “240π”, or as a number worked out with 22/7, 3.14 or a calculator. */
export const piIs = (k: number) => (raw: string): Result => {
  const m = raw.replace(/[\s,]/g, '').match(/^(.*?)\*?(?:π|pi)(?:cm|m|km)?(?:\^?[23]|[²³])?$/i)
  if (m) {
    const n = m[1] === '' ? 1 : read(m[1])
    return Math.abs(n - k) < 0.006 * Math.max(1, k / 100) ? { ok: true } : no('The number in front of π is not right.')
  }
  const n = read(raw)
  if (isNaN(n)) return no('Type a number, or a multiple of π like 12π.')
  const v = k * Math.PI
  if (Math.abs(n - v) <= Math.max(0.0012 * v, 0.06)) return { ok: true }
  return no(Math.abs(n - v) < 0.02 * v ? 'Very close. Check how you rounded, and which value of π you used.' : 'Not quite. Check your working.')
}

/** A ratio such as 1 : 4; any equal ratio is fine. */
export const ratioIs = (a: number, b: number) => (raw: string): Result => {
  const m = raw.replace(/\s/g, '').match(/^(\d*\.?\d+)[:/](\d*\.?\d+)$/)
  if (!m) return no('Type a ratio like 2:3.')
  const [x, y] = [Number(m[1]), Number(m[2])]
  if (Math.abs(x * b - y * a) < 1e-9 && y > 0) return { ok: true }
  return no(Math.abs(x * a - y * b) < 1e-9 ? 'The numbers are right, but the order is wrong.' : 'Not quite. Check your working.')
}

/** An estimate: every sensible value is accepted. */
export const estimate = (lo: number, hi: number, unit = '') => (raw: string): Result => {
  const n = read(raw)
  if (isNaN(n)) return no('Type a number.')
  if (n < lo) return no('That seems too small. Check your assumptions and your units.')
  if (n > hi) return no('That seems too large. Check your assumptions and your units.')
  return { ok: true, msg: `A sensible estimate! Anything from ${lo.toLocaleString('en-IN')} to ${hi.toLocaleString('en-IN')}${unit} is reasonable here.` }
}

/** Three edges in any order that match one of the given cuboids. */
export const cuboidIn = (list: number[][], msg: string) => (raw: string): Result => {
  const n = (raw.match(/\d*\.?\d+/g) ?? []).map(Number).sort((a, b) => a - b)
  if (n.length !== 3) return no('Type three edges, like 2, 3, 4.')
  return list.some((c) => c.every((v, i) => v === n[i])) ? { ok: true } : no(msg)
}
