import type { ReactNode } from 'react'
import type { Check, QuestionData } from '../../components/Question'
import { Rich } from '../../components/Rich'
import { pick, rand } from '../../lib/math'
import { ap, gp } from '../../lib/sequence'
import { listIs, ruleIs } from './checks'
import { Plot, points } from './figures'

export type Topic = 'explicit' | 'recursive' | 'ap' | 'place' | 'sum' | 'gp'

let counter = 0
const m = (x: number) => String(x).replace('-', '−')
const list = (t: number[]) => t.map(m).join(', ')
const num = (label: string, v: number): Check => ({ kind: 'num', answers: [{ label, value: v }] })
const terms = (v: number[]): Check => ({ kind: 'custom', fields: [{ label: 'Terms:', placeholder: 'with commas: 1, 2, …', check: listIs(v) }] })
const rule = (f: (n: number) => number, ph: string): Check => ({ kind: 'custom', fields: [{ label: 'tₙ =', placeholder: ph, check: ruleIs(f) }] })
const lin = (d: number, c: number) => `${d === 1 ? '' : d === -1 ? '−' : m(d)}n${c ? (c > 0 ? ` + ${c}` : ` − ${-c}`) : ''}`
const nz = (lo: number, hi: number): number => rand(lo, hi) || nz(lo, hi)
const ord = (n: number) => `${n}${n % 100 > 10 && n % 100 < 14 ? 'th' : (['th', 'st', 'nd', 'rd'][n % 10] ?? 'th')}`

/** A fresh practice question on the topic. */
export function generate(topic: Topic): QuestionData {
  const base = { id: `gen8-${topic}-${counter++}`, noTrack: true }
  const q = (text: string, check: Check, hints: string[], steps: string[], after?: ReactNode): QuestionData => ({ ...base, text: <Rich>{text}</Rich>, check, hints, steps: [...steps.map((t, i) => <Rich key={i}>{t}</Rich>), ...(after ? [after] : [])] })
  const d = nz(-9, 9)
  const a = rand(-20, 30)
  const c = a - d
  switch (topic) {
    case 'explicit': {
      if (rand(0, 2) === 0) { const k = rand(-5, 8); const v = [1, 2, 3, 4].map((n) => n * n + k); return q(`Find the first four terms of the sequence $t_n = n^2 ${k < 0 ? '-' : '+'} ${Math.abs(k)}$.`, terms(v), ['Put in n = 1, 2, 3, 4.'], [`1, 4, 9, 16, and each time ${k < 0 ? 'subtract' : 'add'} ${Math.abs(k)}: ${list(v)}`]) }
      if (rand(0, 1)) return q(`Find the first five terms of the sequence tₙ = ${lin(d, c)}.`, terms(ap(a, d, 5)), ['Put in n = 1, 2, 3, 4, 5.'], [`n = 1: ${m(a)}. Each next term is ${Math.abs(d)} ${d > 0 ? 'more' : 'less'}: ${list(ap(a, d, 5))}`])
      const n = rand(20, 200)
      return q(`A sequence has the rule tₙ = ${lin(d, c)}. Find its ${ord(n)} term.`, num('Term:', d * n + c), [`Put in n = ${n}.`], [`${m(d)} × ${n} ${c < 0 ? '−' : '+'} ${Math.abs(c)} = ${m(d * n + c)}`])
    }
    case 'recursive': {
      if (rand(0, 2) === 0) {
        const [x, y] = [rand(1, 6), rand(1, 6)]
        const t = [x, y]
        while (t.length < 7) t.push(t[t.length - 1] + t[t.length - 2])
        return q(`A sequence begins with $t_1 = ${x}$ and $t_2 = ${y}$. Then $t_n = t_{n-1} + t_{n-2}$. Find the terms $t_3$ to $t_7$.`, terms(t.slice(2)), ['Add the last two terms.'], [`${x} + ${y} = ${x + y}, and so on: ${list(t)}`])
      }
      const k = pick([2, 3, -2, 4])
      const e = nz(-6, 6)
      const t = [rand(1, 5)]
      while (t.length < 5) t.push(k * t[t.length - 1] + e)
      return q(`A sequence has the recursive rule $t_1 = ${t[0]}$, $t_n = ${k}t_{n-1} ${e < 0 ? '-' : '+'} ${Math.abs(e)}$ for $n \\ge 2$. Find its first five terms.`, terms(t), [`Multiply the last term by ${m(k)}. Then ${e < 0 ? 'subtract' : 'add'} ${Math.abs(e)}.`], t.slice(1).map((x, i) => `${m(k)} × ${t[i] < 0 ? `(${m(t[i])})` : t[i]} ${e < 0 ? '−' : '+'} ${Math.abs(e)} = ${m(x)}`))
    }
    case 'ap': {
      if (rand(0, 1)) return q(`Find the explicit rule of the AP ${list(ap(a, d, 4))}, ….`, rule((n) => d * n + c, 'like 3n − 1'), ['What is the common difference?', 'tₙ = a + (n − 1) × d'], [`a = ${m(a)}, d = ${m(d)}`, `tₙ = ${m(a)} + (n − 1) × ${d < 0 ? `(${m(d)})` : d} = ${lin(d, c)}`], <Plot key="p" title={`Points of the AP ${list(ap(a, d, 5))}`} sets={[{ pts: points(ap(a, d, 5)), line: true }]} w={360} h={220} />)
      const i = rand(2, 9)
      const j = i + rand(2, 9)
      const n = j + rand(5, 30)
      return q(`In an AP, the ${ord(i)} term is ${m(a + (i - 1) * d)} and the ${ord(j)} term is ${m(a + (j - 1) * d)}. Find the ${ord(n)} term.`, num('Term:', a + (n - 1) * d), [`There are ${j - i} steps from the ${ord(i)} to the ${ord(j)} term.`], [`${j - i} steps change the term by ${m((j - i) * d)}. So d = ${m(d)}.`, `From the ${ord(j)} to the ${ord(n)} term there are ${n - j} steps: ${m(a + (j - 1) * d)} + ${n - j} × ${d < 0 ? `(${m(d)})` : d} = ${m(a + (n - 1) * d)}`])
    }
    case 'place': {
      const n = rand(15, 120)
      const D = Math.abs(d) === 1 ? 3 : d
      const x = a + (n - 1) * D
      if (rand(0, 1)) return q(`Which term of the AP ${list(ap(a, D, 3))}, … is ${m(x)}?`, num('n =', n), [`How many steps of ${m(D)} lead from ${m(a)} to ${m(x)}?`], [`${m(x)} − ${a < 0 ? `(${m(a)})` : a} = ${m(x - a)}, and ${m(x - a)} ÷ ${D < 0 ? `(${m(D)})` : D} = ${n - 1} steps`, `So it is the ${ord(n)} term.`])
      const off = rand(0, Math.abs(D) - 1)
      const y = x + off
      return q(`Is ${m(y)} a term of the AP ${list(ap(a, D, 4))}, …?`, { kind: 'mcq', options: ['Yes', 'No'], correct: off === 0 ? 0 : 1 }, [`Is the difference ${m(y)} − ${a < 0 ? `(${m(a)})` : a} a multiple of ${Math.abs(D)}?`], [`The difference is ${m(y - a)}.`, off === 0 ? `${m(y - a)} ÷ ${D < 0 ? `(${m(D)})` : D} = ${n - 1}. Yes, it is the ${ord(n)} term.` : `It is not a multiple of ${Math.abs(D)}. So the answer is no.`])
    }
    case 'sum': {
      if (rand(0, 1)) { const n = rand(12, 200); return q(`Find the sum 1 + 2 + 3 + … + ${n}.`, num('Sum:', (n * (n + 1)) / 2), ['n(n + 1) ÷ 2'], [`${n} × ${n + 1} ÷ 2 = ${(n * (n + 1)) / 2}`]) }
      const [b, e, n] = [rand(1, 20), rand(2, 9), rand(8, 40)]
      const l = b + (n - 1) * e
      return q(`Find the sum ${b} + ${b + e} + ${b + 2 * e} + … + ${l}.`, num('Sum:', (n * (b + l)) / 2), ['How many terms are there?', 'number of terms × (first + last) ÷ 2'], [`Steps: (${l} − ${b}) ÷ ${e} = ${n - 1}. So there are ${n} terms.`, `${n} × (${b} + ${l}) ÷ 2 = ${(n * (b + l)) / 2}`])
    }
    case 'gp': {
      const [b, k] = [rand(1, 7), pick([2, 3, 4, 5, 10, -2, -3])]
      const t = gp(b, k, 4)
      const K = k < 0 ? `(${k})` : `${k}`
      if (rand(0, 2) === 0) return q(`Find the explicit rule of the GP ${list(t)}, ….`, rule((n) => b * k ** (n - 1), 'like 2·5^(n−1)'), ['Divide the second term by the first one.', 'The exponent is n − 1. Put it in brackets.'], [`a = ${b}, r = ${m(k)}`, `$t_n = ${b} \\times ${K}^{n-1}$`])
      const n = rand(5, 8)
      if (rand(0, 1)) return q(`Find the ${ord(n)} term of the GP ${list(t.slice(0, 3))}, ….`, num('Term:', b * k ** (n - 1)), [`The common ratio is ${m(k)}.`, `There are ${n - 1} steps from the first term.`], [`$${b} \\times ${K}^{${n - 1}} = ${b * k ** (n - 1)}$`])
      return q(`Which term of the GP ${list(t.slice(0, 3))}, … is ${m(b * k ** (n - 1))}?`, num('n =', n), [`Multiply by ${m(k)} again and again, and count.`], [list(gp(b, k, n)), `It is the ${ord(n)} term.`])
    }
  }
}
