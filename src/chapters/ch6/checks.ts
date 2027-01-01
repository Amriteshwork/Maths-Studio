import { parseNum } from '../../lib/math'

/**
 * A measured or rounded value. It accepts 22/7, 3.14 and 3.1416 for π, sensible rounding,
 * and exact forms such as 20π, 77/3 or 8√30.
 */
export const about = (v: number, tol = 0.0025) => (raw: string): { ok: boolean; msg?: string } => {
  const s = raw.trim().replace(/\s|\*|cm²?|m²?/g, '')
  const m = s.match(/^(\d*\.?\d*)(?:(?:√|sqrt)\(?(\d+)\)?)?(π|pi)?(?:\/(\d+))?$/i)
  const n = m && s && (m[1] || m[2] || m[3]) ? (Number(m[1] || 1) * Math.sqrt(Number(m[2] ?? 1)) * (m[3] ? Math.PI : 1)) / Number(m[4] ?? 1) : parseNum(raw)
  if (isNaN(n)) return { ok: false, msg: 'Type a number. You may also type 20π or 8√30.' }
  if (Math.abs(n - v) <= Math.max(Math.abs(v) * tol, 0.0051)) return { ok: true }
  return { ok: false, msg: Math.abs(n - v) < Math.abs(v) * 0.02 ? 'Very close. Round later, or keep two decimals.' : 'Not quite. Check your working.' }
}
