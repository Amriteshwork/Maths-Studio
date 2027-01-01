import { StackedChart } from '../../components/Charts'
import type { QuestionData } from '../../components/Question'
import { M } from '../../components/Tex'
import { fmt, pick, rand } from '../../lib/math'
import { num } from './checks'

export type Topic = 'combine' | 'mix' | 'weights' | 'update' | 'share' | 'infer'

let counter = 0

/** A fresh practice question on the topic. */
export function generate(topic: Topic): QuestionData {
  const base = { id: `gen10-${topic}-${counter++}`, noTrack: true }
  const ask = (label: string, v: number) => ({ kind: 'custom' as const, fields: [{ label, check: num(v) }] })
  switch (topic) {
    case 'combine': {
      const [n, m] = [rand(5, 40), rand(5, 40)]
      const a = rand(40, 80)
      const b = a + rand(3, 15)
      const v = (a * n + b * m) / (n + m)
      return {
        ...base,
        text: `Group A has ${n} students with an average score of ${a}. Group B has ${m} students with an average score of ${b}. Find the combined average.`,
        check: ask('Average:', v),
        hints: ['Average × number of students = total score.'],
        steps: [`Totals: ${a} × ${n} = ${a * n} and ${b} × ${m} = ${b * m}.`, <M key="2" tex={`\\frac{${a * n} + ${b * m}}{${n} + ${m}} = \\frac{${a * n + b * m}}{${n + m}} ${eq(v)} ${fmt(v)}`} />],
      }
    }
    case 'mix': {
      const [q1, q2] = [rand(1, 9) * 100, rand(1, 9) * 100]
      const c1 = rand(0, 20)
      const c2 = c1 + rand(2, 20)
      const v = (q1 * c1 + q2 * c2) / (q1 + q2)
      return {
        ...base,
        text: `${q1} mL of ${c1 ? `a ${c1}% sugar solution` : 'plain water'} is mixed with ${q2} mL of a ${c2}% sugar solution. What is the concentration of the mixture?`,
        check: ask('In %:', v),
        hints: ['Find the quantity of sugar in each part.', `The answer must lie between ${c1}% and ${c2}%.`],
        steps: [`Sugar: ${fmt((q1 * c1) / 100)} + ${fmt((q2 * c2) / 100)} = ${fmt((q1 * c1 + q2 * c2) / 100)} mL, in ${q1 + q2} mL.`, `Concentration: ${fmt((q1 * c1 + q2 * c2) / 100)} ÷ ${q1 + q2} × 100 ${eq(v) === '=' ? '=' : '≈'} ${fmt(v)}%.`],
      }
    }
    case 'weights': {
      const w = [rand(1, 5), rand(1, 5), rand(2, 6)]
      const x = [rand(50, 95), rand(50, 95), rand(50, 95)]
      const W = w[0] + w[1] + w[2]
      const top = x.reduce((t, xi, i) => t + xi * w[i], 0)
      return {
        ...base,
        text: `Marks: ${x[0]}% in tests, ${x[1]}% in the project and ${x[2]}% in the exam. They are combined in the ratio ${w.join(' : ')}. Find the final percentage.`,
        check: ask('In %:', top / W),
        hints: [`Divide by the sum of the weights: ${w.join(' + ')} = ${W}.`],
        steps: [<M key="1" tex={`\\frac{${x.map((xi, i) => `${xi} \\times ${w[i]}`).join(' + ')}}{${W}} = \\frac{${top}}{${W}} ${eq(top / W)} ${fmt(top / W)}`} />],
      }
    }
    case 'update': {
      const n = rand(4, 24)
      const a = rand(20, 60)
      const d = nz(-3, 3)
      // choose the new value so that the new average is a whole number
      const x = a + d * (n + 1)
      if (x < 1) return generate('update')
      return {
        ...base,
        text: `The average of ${n} numbers is ${a}. One more number, ${x}, is added. What is the new average?`,
        check: ask('New average:', a + d),
        hints: ['First find the sum of the old numbers.'],
        steps: [`Old sum: ${a} × ${n} = ${a * n}.`, `New sum: ${a * n} + ${x} = ${a * n + x}.`, `New average: ${a * n + x} ÷ ${n + 1} = ${a + d}.`],
      }
    }
    case 'share': {
      const parts = [rand(2, 12), rand(2, 12), rand(2, 12)].map((v) => v * 50)
      const t = parts[0] + parts[1] + parts[2]
      const names = ['Food', 'Travel', 'Books']
      const k = rand(0, 2)
      const v = (100 * parts[k]) / t
      return {
        ...base,
        text: `A family spent this much on three things. What percentage was spent on ${names[k].toLowerCase()}?`,
        visual: <StackedChart title="Spending (₹)" rows={['Family']} series={names} data={[parts]} />,
        check: ask('In %:', v),
        hints: ['Share = part ÷ total × 100.'],
        steps: [`Total: ${parts.join(' + ')} = ${t}.`, <M key="2" tex={`\\frac{${parts[k]}}{${t}} \\times 100 ${eq(v)} ${fmt(v)}`} />],
      }
    }
    case 'infer': {
      const p = [pick([30, 35, 40, 45]), 0]
      p[1] = p[0] + pick([5, 10, 15])
      const other = (v: number) => [v, 100 - v]
      const kind = rand(0, 3)
      const s = [
        { t: `School B has a larger share of students who walk than School A.`, ok: true, why: 'This compares shares, and shares are exactly what the chart shows.' },
        { t: `More students walk in School B than in School A.`, ok: false, why: 'We do not know how many students each school has. School A may be much larger.' },
        { t: `In School A, more students do not walk than walk.`, ok: true, why: 'Both parts belong to the same bar, so the larger share is also the larger number.' },
        { t: `The two schools have the same number of students.`, ok: false, why: 'The bars are equally long only because each shows 100%.' },
      ][kind]
      return {
        ...base,
        text: `Can this statement be inferred from the chart? “${s.t}”`,
        visual: <StackedChart percent noTable title="How students come to school" rows={['School A', 'School B']} series={['Walk', 'Do not walk']} data={p.map(other)} />,
        check: { kind: 'mcq', options: ['Yes, we can be sure', 'No, we cannot be sure'], correct: s.ok ? 0 : 1, why: [s.why, s.why] },
        hints: ['Is the statement about shares or about numbers? Is it within one bar or between two bars?'],
        steps: [s.why],
      }
    }
  }
}

/** "=" when two decimals are exact, otherwise "approximately". */
function eq(v: number) {
  return Math.abs(v * 100 - Math.round(v * 100)) < 1e-9 ? '=' : '\\approx'
}

function nz(lo: number, hi: number) {
  return rand(lo, hi) || 1
}
