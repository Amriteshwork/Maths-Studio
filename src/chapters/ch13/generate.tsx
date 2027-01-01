import type { QuestionData } from '../../components/Question'
import { M } from '../../components/Tex'
import { numIs } from '../../lib/checkers'
import { etex, frac, ftex, lhs, type Eq } from '../../lib/linear'
import { pick, rand } from '../../lib/math'
import { eqIs, solves } from './checks'
import { eliminate, pairTex } from './steps'

export type Topic = 'check' | 'slope' | 'solve' | 'count' | 'word' | 'frame'

let counter = 0
const nz = (lo: number, hi: number): number => rand(lo, hi) || nz(lo, hi)

/** A fresh practice question on the topic. */
export function generate(topic: Topic): QuestionData {
  const base = { id: `gen13-${topic}-${counter++}`, noTrack: true }
  switch (topic) {
    case 'check': {
      const [a, b] = [nz(-6, 7), nz(-6, 7)]
      const [x, y] = [rand(-4, 5), rand(-4, 5)]
      const e: Eq = [a, b, a * x + b * y]
      return {
        ...base,
        text: (
          <>
            Find any two different solutions of <M tex={etex(e)} />. (Fractions are allowed.)
          </>
        ),
        check: {
          kind: 'custom',
          fields: [
            { label: 'First solution:', placeholder: 'like (1, 2)', check: solves(e) },
            { label: 'Second solution:', placeholder: 'another pair', check: solves(e) },
          ],
        },
        hints: ['Choose a value for x, and solve for y.', 'Try x = 0, and then y = 0.'],
        steps: [`One solution is (${x}, ${y}).`, `If x grows by ${Math.abs(b)}, y must change by ${b > 0 ? -a : a} to keep the left side the same. So (${x + Math.abs(b)}, ${y + (b > 0 ? -a : a)}) is another one.`],
      }
    }
    case 'slope': {
      const [x1, y1] = [rand(-6, 6), rand(-6, 6)]
      const run = nz(-6, 6)
      const rise = rand(-8, 8)
      const m = frac(rise, run)
      return {
        ...base,
        text: `Find the slope of the line through (${x1}, ${y1}) and (${x1 + run}, ${y1 + rise}).`,
        check: { kind: 'custom', fields: [{ label: 'Slope:', placeholder: 'a number or fraction', check: numIs(rise / run) }] },
        hints: ['Slope = rise ÷ run. Keep the same order above and below.'],
        steps: [<M key="1" tex={`\\frac{${y1 + rise} - (${y1})}{${x1 + run} - (${x1})} = \\frac{${rise}}{${run}} = ${ftex(m)}`} />],
      }
    }
    case 'solve': {
      const [x, y] = [rand(-6, 8), rand(-6, 8)]
      const [a, b, d, e] = [nz(-5, 7), nz(-5, 7), nz(-5, 7), nz(-5, 7)]
      if (a * e - b * d === 0) return generate('solve')
      const p: Eq = [a, b, a * x + b * y]
      const q: Eq = [d, e, d * x + e * y]
      return {
        ...base,
        text: (
          <>
            Solve: <M tex={pairTex(p, q)} />
          </>
        ),
        check: { kind: 'custom', fields: [{ label: 'x =', check: numIs(x) }, { label: 'y =', check: numIs(y) }] },
        hints: ['Make the coefficients of one variable equal in size. Then add or subtract.'],
        steps: eliminate(p, q).map((s, i) => (
          <div key={i}>
            {s.say}
            {s.tex.map((t, j) => (
              <div key={j} style={{ overflowX: 'auto', overflowY: 'hidden', padding: '2px 0' }}>
                <M tex={t} />
              </div>
            ))}
          </div>
        )),
      }
    }
    case 'count': {
      const e: Eq = [nz(-5, 6), nz(-5, 6), nz(-9, 9)]
      const k = pick([2, 3, -1, -2, 4])
      const kind = rand(0, 2)
      const f: Eq = kind === 0 ? [e[0] * k, e[1] * k, e[2] * k] : kind === 1 ? [e[0] * k, e[1] * k, e[2] * k + nz(-4, 4)] : [e[0] * k, e[1] * k + nz(-3, 3), rand(-9, 9)]
      const std = (q: Eq) => `${lhs(q[0], q[1])} ${q[2] === 0 ? '' : q[2] > 0 ? `- ${q[2]}` : `+ ${-q[2]}`} = 0`
      if (f[1] === 0) return generate('count')
      return {
        ...base,
        text: (
          <>
            How many solutions does this pair have? <M tex={`${std(e)}, \\quad ${std(f)}`} />
          </>
        ),
        check: {
          kind: 'mcq',
          options: ['Exactly one', 'None', 'Infinitely many'],
          correct: [2, 1, 0][kind],
          why: ['The ratios of the coefficients of x and y must be different for this.', 'The first two ratios must be equal, and the third different for this.', 'All three ratios must be equal for this.'].map((w, i) => (i === [2, 1, 0][kind] ? 'Correct! Compare the three ratios to see why.' : w)),
        },
        hints: ['Compare a₁/a₂ with b₁/b₂ first. If they are equal, look at c₁/c₂.'],
        steps: [
          <M key="1" tex={`\\frac{a_1}{a_2} = \\frac{${e[0]}}{${f[0]}}, \\quad \\frac{b_1}{b_2} = \\frac{${e[1]}}{${f[1]}}${kind === 2 || f[2] === 0 ? '' : `, \\quad \\frac{c_1}{c_2} = \\frac{${-e[2]}}{${-f[2]}}`}`} />,
          kind === 0 ? 'All three ratios are equal: the lines coincide, and there are infinitely many solutions.' : kind === 1 ? `The first equation times ${k} has the same left side as the second, but another constant. The lines are parallel: no solution.` : 'The first two ratios are different: the lines cross in exactly one point.',
        ],
      }
    }
    case 'word': {
      const t = rand(0, 2)
      if (t === 0) {
        const [s, l] = [rand(3, 30), rand(31, 70)]
        return {
          ...base,
          text: `The sum of two numbers is ${s + l} and their difference is ${l - s}. Find the numbers.`,
          check: { kind: 'custom', fields: [{ label: 'Larger number:', check: numIs(l) }, { label: 'Smaller number:', check: numIs(s) }] },
          hints: ['x + y = sum and x − y = difference. Add the equations.'],
          steps: [`x + y = ${s + l} and x − y = ${l - s}.`, `Add: 2x = ${2 * l}, so x = ${l}. Then y = ${s + l} − ${l} = ${s}.`],
        }
      }
      if (t === 1) {
        const [pen, book] = [rand(5, 15), rand(20, 45)]
        const [a, b, c, d] = [rand(2, 5), rand(1, 4), rand(1, 4), rand(2, 5)]
        if (a * d - b * c === 0) return generate('word')
        return {
          ...base,
          text: `${a} pens and ${b} notebook${b > 1 ? 's' : ''} cost ₹${a * pen + b * book}. ${c} pen${c > 1 ? 's' : ''} and ${d} notebooks cost ₹${c * pen + d * book}. Find the cost of one pen and one notebook.`,
          check: { kind: 'custom', fields: [{ label: 'Pen, in ₹:', check: numIs(pen) }, { label: 'Notebook, in ₹:', check: numIs(book) }] },
          hints: [`Let a pen cost ₹x and a notebook ₹y. Then ${a}x + ${b}y = ${a * pen + b * book}.`],
          steps: eliminate([a, b, a * pen + b * book], [c, d, c * pen + d * book]).map((s, i) => (
            <div key={i}>
              {s.say}
              {s.tex.map((z, j) => (
                <div key={j}>
                  <M tex={z} />
                </div>
              ))}
            </div>
          )),
        }
      }
      const five = rand(4, 20)
      const two = rand(4, 20)
      return {
        ...base,
        text: `A box has ${five + two} coins, some of ₹5 and some of ₹2. They are worth ₹${5 * five + 2 * two}. How many coins of each kind are there?`,
        check: { kind: 'custom', fields: [{ label: '₹5 coins:', check: numIs(five) }, { label: '₹2 coins:', check: numIs(two) }] },
        hints: ['One equation counts the coins, and the other counts the rupees.'],
        steps: [`x + y = ${five + two} and 5x + 2y = ${5 * five + 2 * two}.`, `Two times the first: 2x + 2y = ${2 * (five + two)}. Subtract: 3x = ${3 * five}, so x = ${five} and y = ${two}.`],
      }
    }
    case 'frame': {
      const [f, k] = [rand(2, 9) * 10, rand(8, 20)]
      const [p, q] = [rand(3, 9), rand(10, 20)]
      return {
        ...base,
        text: `A taxi has a fixed charge of ₹x and costs ₹y for each km. ${p} km cost ₹${f + p * k}, and ${q} km cost ₹${f + q * k}. Write the two equations, and find the charge for one km.`,
        check: {
          kind: 'custom',
          fields: [
            { label: 'First trip:', placeholder: 'an equation in x and y', check: eqIs([1, p, f + p * k]) },
            { label: 'Second trip:', placeholder: 'an equation in x and y', check: eqIs([1, q, f + q * k]) },
            { label: 'Charge for one km, in ₹:', check: numIs(k) },
          ],
        },
        hints: ['Fare = fixed charge + km × charge per km.'],
        steps: [`x + ${p}y = ${f + p * k} and x + ${q}y = ${f + q * k}.`, `Subtract: ${q - p}y = ${(q - p) * k}, so y = ${k}. (The fixed charge is ₹${f}.)`],
      }
    }
  }
}
