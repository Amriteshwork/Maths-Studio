import { etex, frac, ftex, ftext, minus, mul, solve, type Eq, type Frac } from '../../lib/linear'

export interface SolveStep {
  say: string
  tex: string[]
}

const t = (f: Frac) => ftex(f)
const paren = (f: Frac) => (f.n < 0 || f.d !== 1 ? `\\left(${t(f)}\\right)` : t(f))

const k = (n: number, v: string) => (n === 1 ? v : n === -1 ? `-${v}` : `${n}${v}`)
const g = (a: number, b: number): number => (b === 0 ? Math.abs(a) : g(b, a % b))

function ending(e1: Eq, e2: Eq): SolveStep[] {
  const o = solve(e1, e2)
  if (o.kind === 'many') return [{ say: 'Both variables are gone, and what is left is true. The two equations have the same solutions: there are infinitely many.', tex: ['0 = 0'] }]
  return [{ say: 'Both variables are gone, and what is left is false. No pair (x, y) can satisfy both equations: there is no solution.', tex: [] }]
}

const verify = ([a, b, c]: Eq, x: Frac, y: Frac) => `${[a !== 0 ? `${a} \\times ${paren(x)}` : '', b !== 0 ? `${b < 0 ? `(${b})` : b} \\times ${paren(y)}` : ''].filter(Boolean).join(' + ')} = ${c}`

/** Elimination, in the order of the textbook. Coefficients must be whole numbers. */
export function eliminate(e1: Eq, e2: Eq): SolveStep[] {
  const out: SolveStep[] = [{ say: 'Write the two equations.', tex: [`${etex(e1)} \\quad (1)`, `${etex(e2)} \\quad (2)`] }]
  const [a, b] = e1
  const [d, e] = e2
  // one variable may already be missing in one equation
  const useY = b !== 0 && e !== 0
  const v = useY ? 1 : 0
  const other = useY ? 'x' : 'y'
  const gone = useY ? 'y' : 'x'
  if (!useY && (a === 0 || d === 0)) {
    return [...out, ...substitute(e1, e2).slice(1)]
  }
  const [p, q] = [e1[v], e2[v]]
  const L = Math.abs(p * q) / g(p, q)
  const [m, n] = [L / Math.abs(p), L / Math.abs(q)]
  const E1 = e1.map((z) => z * m) as Eq
  const E2 = e2.map((z) => z * n) as Eq
  if (m !== 1 || n !== 1)
    out.push({ say: `Make the coefficients of ${gone} equal in size: multiply ${[m !== 1 ? `(1) by ${m}` : '', n !== 1 ? `(2) by ${n}` : ''].filter(Boolean).join(' and ')}.`, tex: [`${etex(E1)} \\quad (3)`, `${etex(E2)} \\quad (4)`] })
  const names = m !== 1 || n !== 1 ? ['(3)', '(4)'] : ['(1)', '(2)']
  const same = E1[v] === E2[v]
  const R = E1.map((z, i) => (same ? z - E2[i] : z + E2[i])) as Eq
  const left = R[1 - v]
  out.push({ say: same ? `The coefficients of ${gone} are equal. Subtract ${names[1]} from ${names[0]}.` : `The coefficients of ${gone} are opposite. Add ${names[0]} and ${names[1]}.`, tex: [left === 0 ? `0 = ${R[2]}` : `${k(left, other)} = ${R[2]}`] })
  const o = solve(e1, e2)
  if (o.kind !== 'one') return [...out, ...ending(e1, e2)]
  const first = useY ? o.x : o.y
  const second = useY ? o.y : o.x
  if (left !== 1) out.push({ say: `Divide by ${left}.`, tex: [`${other} = ${t(first)}`] })
  const src = e1
  const co = src[1 - v]
  const rest = minus(frac(src[2]), mul(frac(co), first))
  out.push({
    say: `Put ${other} = ${ftext(first)} into equation (1), and solve for ${gone}.`,
    tex: [`${co === 0 ? '' : `${co} \\times ${paren(first)} ${src[v] < 0 ? '-' : '+'} `}${k(co === 0 ? src[v] : Math.abs(src[v]), gone)} = ${src[2]}`, `${k(src[v], gone)} = ${t(rest)}`, `${gone} = ${t(second)}`],
  })
  out.push({ say: 'Check both equations.', tex: [verify(e1, o.x, o.y), verify(e2, o.x, o.y)] })
  return out
}

/** Substitution: solve one equation for a variable (with coefficient 1 or −1 if possible). */
export function substitute(e1: Eq, e2: Eq): SolveStep[] {
  const out: SolveStep[] = [{ say: 'Write the two equations.', tex: [`${etex(e1)} \\quad (1)`, `${etex(e2)} \\quad (2)`] }]
  const spots = ([[0, 0], [0, 1], [1, 0], [1, 1]] as [0 | 1, 0 | 1][]).filter(([i, j]) => [e1, e2][i][j] !== 0)
  const [i, j] = spots.find(([p, q]) => Math.abs([e1, e2][p][q]) === 1) ?? spots[0]
  const from = [e1, e2][i]
  const into = [e1, e2][1 - i]
  const v = ['x', 'y'][j]
  const w = ['x', 'y'][1 - j]
  const c = from[j]
  const r = from[1 - j]
  // v = (from[2] − r·w) / c = A + B·w
  const A = frac(from[2], c)
  const B = frac(-r, c)
  const expr = (() => {
    if (B.n === 0) return t(A)
    const bw = (f: Frac) => (f.d === 1 && f.n === 1 ? w : `${t(f)}${w}`)
    if (A.n === 0) return B.d === 1 && B.n === -1 ? `-${w}` : bw(B)
    return `${t(A)} ${B.n < 0 ? '-' : '+'} ${bw(frac(Math.abs(B.n), B.d))}`
  })()
  out.push({ say: `Solve equation (${i + 1}) for ${v}.${Math.abs(c) === 1 ? ` This is easy, because the coefficient of ${v} is ${c}.` : ''}`, tex: [`${v} = ${expr}`] })
  const p = into[j]
  const q = into[1 - j]
  const qs = q === 0 ? '' : ` ${q < 0 ? '-' : '+'} ${k(Math.abs(q), w)}`
  const o = solve(e1, e2)
  const coef = minus(mul(frac(p), B), frac(-q))
  const con = mul(frac(p), A)
  const rhs = minus(frac(into[2]), con)
  const linear = coef.n === 0 ? t(con) : `${con.n === 0 ? '' : `${t(con)} ${coef.n < 0 ? '-' : '+'} `}${con.n === 0 && coef.n < 0 ? '-' : ''}${Math.abs(coef.n) === 1 && coef.d === 1 ? w : `${t(frac(Math.abs(coef.n), coef.d))}${w}`}`
  out.push({ say: `Put this into equation (${2 - i}). Now only ${coef.n === 0 && q === 0 ? 'numbers are' : `${w} is`} left.`, tex: [p === 0 ? `${etex(into)}` : `${p === 1 ? '' : p === -1 ? '-' : p}\\left(${expr}\\right)${qs} = ${into[2]}`, `${linear} = ${into[2]}`] })
  if (o.kind !== 'one') return [...out, ...ending(e1, e2)]
  const W = j === 0 ? o.y : o.x
  const V = j === 0 ? o.x : o.y
  out.push({ say: `Solve for ${w}.`, tex: [`${coef.d === 1 ? k(coef.n, w) : `${t(coef)}${w}`} = ${t(rhs)}`, `${w} = ${t(W)}`] })
  const size = frac(Math.abs(B.n), B.d)
  const product = size.n === size.d ? paren(W) : `${t(size)} \\times ${paren(W)}`
  const back = B.n === 0 ? t(A) : `${A.n === 0 ? '' : `${t(A)} `}${B.n < 0 ? '-' : A.n === 0 ? '' : '+'} ${product}`
  out.push({ say: `Put this back to find ${v}.`, tex: [B.n === 0 ? `${v} = ${t(V)}` : `${v} = ${back} = ${t(V)}`] })
  out.push({ say: 'Check both equations.', tex: [verify(e1, o.x, o.y), verify(e2, o.x, o.y)] })
  return out
}

export const pairTex = (e1: Eq, e2: Eq) => `${etex(e1)}, \\quad ${etex(e2)}`

