import { add, decTex, div, gcd, mul, pq, rat, sub, tex, texIn, type Rat } from '../../lib/rational'

export const OPS = ['+', '−', '×', '÷'] as const
export type Op = (typeof OPS)[number]
/** The steps for a op b, as TeX lines. */
export function opSteps(a: Rat, b: Rat, op: Op): { lines: string[]; res: Rat } {
  const lowest = (p: number, q: number, res: Rat) => (pq(p, q) === tex(res) ? [] : [`= ${tex(res)}`])
  if (op === '+' || op === '−') {
    const l = (a[1] / gcd(a[1], b[1])) * b[1]
    const [x, y] = [(a[0] * l) / a[1], (b[0] * l) / b[1]]
    const res = op === '+' ? add(a, b) : sub(a, b)
    const sign = op === '+' ? '+' : '-'
    const z = op === '+' ? x + y : x - y
    return { res, lines: [`${tex(a)} ${sign} ${texIn(b)}`, `= ${pq(x, l)} ${sign} ${y < 0 ? `\\left(${pq(y, l)}\\right)` : pq(y, l)}`, `= \\frac{${x} ${sign} ${y < 0 ? `(${y})` : y}}{${l}} = ${z === 0 ? 0 : pq(z, l)}`, ...(z === 0 ? [] : lowest(z, l, res))] }
  }
  const f: Rat = op === '×' ? b : rat(b[1], b[0])
  const res = op === '×' ? mul(a, b) : div(a, b)
  const [p, q] = [a[0] * f[0], a[1] * f[1]]
  return { res, lines: [`${tex(a)} ${op === '×' ? '\\times' : '\\div'} ${texIn(b)}`, ...(op === '÷' ? [`= ${tex(a)} \\times ${texIn(f)}`] : []), `= \\frac{${a[0]} \\times ${f[0] < 0 ? `(${f[0]})` : f[0]}}{${a[1]} \\times ${f[1]}} = ${p === 0 ? 0 : pq(p, q)}`, ...(p === 0 ? [] : lowest(p, q, res))] }
}

/** Steps from a repeating decimal to a fraction, as TeX lines with a short reason. */
export function repeatSteps(int: string, pre: string, rep: string): { lines: [string, string][]; res: Rat } {
  const [m, n] = [pre.length, rep.length]
  const A = 10 ** m
  const B = 10 ** (m + n)
  const top = Number(int + pre + rep)
  const low = Number(int + pre)
  const res = rat(top - low, B - A)
  const x = A === 1 ? 'x' : `${A}x`
  return {
    res,
    lines: [
      [`x = ${decTex({ int, pre, rep })}`, 'Give the number a name.'],
      ...(m ? ([[`${x} = ${low}.\\overline{${rep}}`, `${m} ${m === 1 ? 'digit does' : 'digits do'} not repeat. Multiply by ${A}, so the block starts right after the decimal point.`]] as [string, string][]) : []),
      [`${B}x = ${top}.\\overline{${rep}}`, `The block has ${n} ${n === 1 ? 'digit' : 'digits'}. Move the decimal point by one block: multiply by ${10 ** n}.`],
      [`${B}x - ${x} = ${top} - ${low}, \\quad ${B - A}x = ${top - low}`, 'Subtract. The endless parts are the same and cancel.'],
      [`x = ${pq(top - low, B - A)}${pq(top - low, B - A) === tex(res) ? '' : ` = ${tex(res)}`}`, 'Divide, and reduce the fraction.'],
    ],
  }
}
