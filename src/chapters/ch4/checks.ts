import { evalExpr, factorCount, hasVarBelow, parseExpr, sameExpr, termCount, varsOf, type Env, type Expr } from '../../lib/expr'

type Result = { ok: boolean; msg?: string }
const no = (msg: string): Result => ({ ok: false, msg })
const must = (s: string): Expr => {
  const e = parseExpr(s)
  if (!e) throw new Error(`Cannot read ${s}`)
  return e
}
const READ = 'I cannot read that. Type it like 9x^2 + 24xy + 16y^2, and fractions like (2/3)q or 1/(4y).'

/** Read the answer and compare its value. */
function compare(raw: string, want: Expr): Expr | Result {
  const e = parseExpr(raw)
  if (!e) return no(READ)
  const extra = varsOf(e).filter((v) => !varsOf(want).includes(v))
  if (extra.length) return no(`The letter ${extra[0]} does not belong here.`)
  if (sameExpr(e, want)) return e
  return no(sameExpr({ k: 'neg', a: e }, want) ? 'Almost! All the signs are the wrong way round.' : 'Not equal to the given expression. Put in small numbers and compare.')
}
const isResult = (x: Expr | Result): x is Result => 'ok' in x

/** Equal to `want`, without brackets and with like terms put together. */
export const expanded = (want: string) => (raw: string): Result => {
  const w = must(want)
  const e = compare(raw, w)
  if (isResult(e)) return e
  const n = termCount(e)
  if (n === null) return no('The value is right, but multiply out all the brackets.')
  return n > termCount(w)! ? no('The value is right. Now put like terms together.') : { ok: true }
}

/** Equal to `want`, and written as a product with at least as many factors. */
export const factored = (want: string) => (raw: string): Result => {
  const w = must(want)
  const e = compare(raw, w)
  if (isResult(e)) return e
  if (hasVarBelow(e) && !hasVarBelow(w)) return no('Do not divide by a letter. All factors should be polynomials.')
  const n = factorCount(e)
  return n < factorCount(w) ? no(n < 2 ? 'The value is right, but this is still a sum. Write it as a product.' : 'The value is right, but you can factorise further.') : { ok: true }
}

/** Equal to `want`, with the common factors cancelled. At each point in `at` one of the cancelled factors is 0, so an answer that still has it gives 0/0 there. */
export const simplified = (want: string, ...at: Env[]) => (raw: string): Result => {
  const e = compare(raw, must(want))
  if (isResult(e)) return e
  const w = must(want)
  return at.some((p) => { const v = evalExpr(e, p); return isNaN(v) || (!isFinite(v) && isFinite(evalExpr(w, p))) }) ? no('The value is right, but there is still a common factor. Factorise the top and the bottom, and cancel.') : { ok: true }
}

/** Equal to `want`, in any form. */
export const exprIs = (want: string) => (raw: string): Result => {
  const e = compare(raw, must(want))
  return isResult(e) ? e : { ok: true }
}

/** The lengths of sides in any order, separated by commas. Number factors may stand with any side. */
export const sides = (...want: string[]) => (raw: string): Result => {
  const got = raw.split(/[,;]|\band\b/).map((x) => x.trim()).filter(Boolean)
  if (got.length !== want.length) return no(`Type ${want.length} expressions with commas between them.`)
  const es = got.map(parseExpr)
  if (es.some((e) => !e)) return no(READ)
  const product = (es as Expr[]).reduce((l, r) => ({ k: 'mul', l, r }))
  if (!sameExpr(product, must(want.map((w) => `(${w})`).join('*')))) return no('The product of your sides is not the given expression.')
  const need = want.map(must).filter((w) => varsOf(w).length)
  return factorCount(product) < need.reduce((n, w) => n + factorCount(w), 0) ? no('Factorise further, so that every side is as simple as possible.') : { ok: true }
}

/** These whole numbers or fractions, in any order. */
export const numbersAre = (...want: number[]) => (raw: string): Result => {
  const got = raw.split(/[,;]|\band\b/).map((x) => parseExpr(x.trim()))
  if (got.some((e) => !e || varsOf(e).length)) return no('Type numbers with commas between them.')
  const v = (got as Expr[]).map((e) => evalExpr(e, {}))
  if (v.length !== want.length) return no(`Type ${want.length} ${want.length === 1 ? 'number' : 'numbers'}.`)
  const sort = (a: number[]) => [...a].sort((x, y) => x - y)
  return sort(v).every((x, i) => Math.abs(x - sort(want)[i]) < 1e-9) ? { ok: true } : no('Not quite. Check your working.')
}
