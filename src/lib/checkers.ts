import { degree, near, parsePoly, type Poly } from './math'

type Result = { ok: boolean; msg?: string }

/** Strip a leading "y =", "b(x) =", "h=" so learners can type full equations. */
function stripLhs(s: string): string {
  const i = s.indexOf('=')
  return i >= 0 ? s.slice(i + 1) : s
}

/** Check a polynomial against expected coefficients (power -> coefficient) in variable v. */
export function polyEquals(expected: Record<number, number>, v: string) {
  return (raw: string): Result => {
    const r = parsePoly(stripLhs(raw))
    if (!r) return { ok: false, msg: `I couldn't read that. Write it like 3${v} + 2 (use ^ for powers, e.g. ${v}^2).` }
    if (r.v && r.v !== v) return { ok: false, msg: `Use the letter ${v} for the variable.` }
    const keys = new Set([...Object.keys(expected).map(Number), ...r.p.keys()])
    for (const k of keys) {
      if (!near(r.p.get(k) ?? 0, expected[k] ?? 0, 1e-4)) {
        if (k === 0) return { ok: false, msg: 'Close: check the constant term (the number with no variable).' }
        if (k === 1) return { ok: false, msg: `Close: check the number multiplying ${v}. How much does it change each time?` }
        return { ok: false, msg: `Check the coefficient of ${v}^${k}.` }
      }
    }
    return { ok: true }
  }
}

/** Learner must write any polynomial of the given degree. Optional extra condition on the coefficients. */
export function polyOfDegree(d: number, extra?: (p: Poly) => Result) {
  return (raw: string): Result => {
    const r = parsePoly(stripLhs(raw))
    if (!r) return { ok: false, msg: 'I couldn\'t read that. Example of how to type: 2x^3 + x - 5' }
    const got = degree(r.p)
    if (got !== d) return { ok: false, msg: `That polynomial has degree ${got}, not ${d}. The degree is the highest power of the variable.` }
    if (extra) return extra(r.p)
    return { ok: true, msg: `Yes! Its highest power is ${d}, so its degree is ${d}.` }
  }
}

/** Exact number check usable inside custom fields. */
export function numIs(value: number, tol = 1e-3) {
  return (raw: string): Result => {
    const s = raw.trim().replace(/[−–]/g, '-')
    const m = s.match(/^(-?\d*\.?\d+)(?:\/(\d+))?$/)
    if (!m) return { ok: false, msg: 'Type a number.' }
    const n = m[2] ? Number(m[1]) / Number(m[2]) : Number(m[1])
    return near(n, value, tol) ? { ok: true } : { ok: false, msg: 'Not quite. Check your working.' }
  }
}
