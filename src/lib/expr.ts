/** Algebraic expressions typed by a learner: 9x^2 + 24xy + 16y², (3x+4y)^2, 1/(4r^2) … */
type Node =
  | { k: 'num'; v: number }
  | { k: 'var'; n: string }
  | { k: 'add'; l: Node; r: Node; sub: boolean }
  | { k: 'mul' | 'div'; l: Node; r: Node }
  | { k: 'pow'; b: Node; e: number }
  | { k: 'neg'; a: Node }
export type Expr = Node
export type Env = Record<string, number>

const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹'

/** Null if the text cannot be read. A product sign may be left out; 1/2r means (1/2)·r. */
export function parseExpr(raw: string): Expr | null {
  let s = raw.toLowerCase().replace(/[−–—]/g, '-').replace(/[×·]/g, '*').replace(/÷/g, '/').replace(/\*\*/g, '^').replace(/[[{]/g, '(').replace(/[\]}]/g, ')')
  s = s.replace(new RegExp(`[${SUP}]+`, 'g'), (m) => '^' + [...m].map((c) => SUP.indexOf(c)).join('')).replace(/½/g, '(1/2)').replace(/\s+/g, '')
  const t = s.match(/\d+\.?\d*|\.\d+|[a-z]|[-+*/^()]/g) ?? []
  if (!t.length || t.join('') !== s) return null
  let i = 0
  const sum = (): Node => {
    let l = product()
    while (t[i] === '+' || t[i] === '-') { const sub = t[i++] === '-'; l = { k: 'add', l, r: product(), sub } }
    return l
  }
  const product = (): Node => {
    if (t[i] === '-') { i++; return { k: 'neg', a: product() } }
    if (t[i] === '+') { i++; return product() }
    let l = power()
    for (;;) {
      if (t[i] === '*' || t[i] === '/') { const k = t[i++] === '*' ? 'mul' : 'div'; l = { k, l, r: t[i] === '-' ? (i++, { k: 'neg', a: power() }) : power() } }
      else if (i < t.length && /^[\d.a-z(]/.test(t[i])) l = { k: 'mul', l, r: power() }
      else return l
    }
  }
  const power = (): Node => {
    const b = atom()
    if (t[i] !== '^') return b
    i++
    if (!/^\d+$/.test(t[i] ?? '') || Number(t[i]) > 12) throw new Error('exponent')
    return { k: 'pow', b, e: Number(t[i++]) }
  }
  const atom = (): Node => {
    const x = t[i++]
    if (x === '(') { const e = sum(); if (t[i++] !== ')') throw new Error('bracket'); return e }
    if (x && /^[a-z]$/.test(x)) return { k: 'var', n: x }
    if (x && /^[\d.]/.test(x)) return { k: 'num', v: Number(x) }
    throw new Error('unexpected')
  }
  try {
    const e = sum()
    return i === t.length ? e : null
  } catch {
    return null
  }
}

export function evalExpr(e: Expr, env: Env): number {
  switch (e.k) {
    case 'num': return e.v
    case 'var': return env[e.n] ?? NaN
    case 'neg': return -evalExpr(e.a, env)
    case 'pow': return evalExpr(e.b, env) ** e.e
    case 'mul': return evalExpr(e.l, env) * evalExpr(e.r, env)
    case 'div': return evalExpr(e.l, env) / evalExpr(e.r, env)
    case 'add': return evalExpr(e.l, env) + (e.sub ? -1 : 1) * evalExpr(e.r, env)
  }
}
export const varsOf = (e: Expr): string[] => {
  switch (e.k) {
    case 'num': return []
    case 'var': return [e.n]
    case 'neg': return varsOf(e.a)
    case 'pow': return varsOf(e.b)
    default: return [...new Set([...varsOf(e.l), ...varsOf(e.r)])]
  }
}

/** Equal for all values? Tested at several points that satisfy no simple relation. */
const POINTS = [[1.37, 2.71, -0.83, 1.91, 0.59], [-2.13, 0.77, 1.49, -0.61, 2.39], [0.43, -1.57, 2.03, 1.13, -1.79], [3.11, 1.23, 0.37, -2.47, 0.91]]
export function sameExpr(a: Expr, b: Expr): boolean {
  const names = [...new Set([...varsOf(a), ...varsOf(b)])].sort()
  return POINTS.every((p) => {
    const env = Object.fromEntries(names.map((n, i) => [n, p[i % 5] + Math.floor(i / 5) * 0.31]))
    const [x, y] = [evalExpr(a, env), evalExpr(b, env)]
    return Math.abs(x - y) <= 1e-8 * Math.max(1, Math.abs(x), Math.abs(y))
  })
}

/** The number of terms after all brackets are multiplied out by the learner; null if brackets with a sum remain inside a product or power. */
export function termCount(e: Expr): number | null {
  const flat = (x: Expr): boolean => (x.k === 'add' ? false : x.k === 'neg' ? flat(x.a) : x.k === 'pow' ? flat(x.b) : x.k === 'mul' || x.k === 'div' ? flat(x.l) && flat(x.r) : true)
  if (e.k === 'neg') return termCount(e.a)
  if (e.k !== 'add') return flat(e) ? 1 : null
  const [l, r] = [termCount(e.l), termCount(e.r)]
  return l === null || r === null ? null : l + r
}

/** How many factors contain a variable, counted with their powers. A sum counts as one factor. */
export function factorCount(e: Expr): number {
  if (!varsOf(e).length) return 0
  switch (e.k) {
    case 'neg': return factorCount(e.a)
    case 'mul': return factorCount(e.l) + factorCount(e.r)
    case 'div': return varsOf(e.r).length ? 1 : factorCount(e.l)
    case 'pow': return e.e * factorCount(e.b)
    default: return 1
  }
}
/** Is something divided by an expression with a variable? */
export function hasVarBelow(e: Expr): boolean {
  switch (e.k) {
    case 'num': case 'var': return false
    case 'neg': return hasVarBelow(e.a)
    case 'pow': return hasVarBelow(e.b)
    case 'div': return varsOf(e.r).length > 0 || hasVarBelow(e.l)
    default: return hasVarBelow(e.l) || hasVarBelow(e.r)
  }
}
