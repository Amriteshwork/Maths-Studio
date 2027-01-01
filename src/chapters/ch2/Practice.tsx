import { M } from '../../components/Tex'
import { PracticeRunner } from '../../components/PracticeRunner'
import type { QuestionData } from '../../components/Question'
import { polyEquals } from '../../lib/checkers'
import { fmt, fracTex, linTex, pick, rand } from '../../lib/math'
import { LineSetGraph } from './widgets/ExerciseVisuals'

type Topic = 'degree' | 'evaluate' | 'solve' | 'pattern' | 'slope' | 'findab' | 'word'

const TOPICS: { id: Topic; label: string }[] = [
  { id: 'degree', label: 'Degree & coefficients' },
  { id: 'evaluate', label: 'Find the value' },
  { id: 'solve', label: 'Solve an equation' },
  { id: 'word', label: 'Word problems' },
  { id: 'pattern', label: 'nth term of a pattern' },
  { id: 'findab', label: 'Find a and b' },
  { id: 'slope', label: 'Slope & intercept' },
]

const nz = (lo: number, hi: number) => {
  let v = 0
  while (v === 0) v = rand(lo, hi)
  return v
}

function polyTex(coefs: number[], v = 'x') {
  // coefs[p] = coefficient of v^p
  const parts: string[] = []
  for (let p = coefs.length - 1; p >= 0; p--) {
    const c = coefs[p]
    if (!c) continue
    const vp = p === 0 ? '' : p === 1 ? v : `${v}^${p}`
    const mag = Math.abs(c) === 1 && p > 0 ? '' : String(Math.abs(c))
    parts.push((c < 0 ? '-' : parts.length ? '+' : '') + mag + vp)
  }
  return parts.join(' ') || '0'
}

let counter = 0

function generate(topic: Topic): QuestionData {
  const id = `gen-${topic}-${counter++}`
  switch (topic) {
    case 'degree': {
      const v = pick(['x', 'y', 'z', 't'])
      const deg = rand(0, 4)
      const coefs = Array.from({ length: deg + 1 }, (_, p) => (p === deg ? nz(-9, 9) : Math.random() < 0.6 ? rand(-9, 9) : 0))
      // shuffle the written order sometimes so the degree is not always first
      const ask = rand(0, deg)
      const askNode =
        ask === 0 ? (
          <>the constant term</>
        ) : (
          <>
            the coefficient of <M tex={ask === 1 ? v : `${v}^${ask}`} />
          </>
        )
      return {
        id,
        noTrack: true,
        text: (
          <>
            For <M>{polyTex(coefs, v)}</M>, find (a) its degree and (b) {askNode}.
          </>
        ),
        check: {
          kind: 'num',
          answers: [
            { label: '(a) degree', value: deg },
            { label: '(b)', value: coefs[ask] },
          ],
        },
        hints: ['Degree = highest power. A missing term has coefficient 0. The sign belongs to the coefficient.'],
        steps: [
          <>
            The highest power of <M>{v}</M> is {deg}, so the degree is <b>{deg}</b>.
          </>,
          <>
            The answer to (b), {askNode}, is <b>{coefs[ask]}</b>
            {coefs[ask] === 0 ? ' (that term is missing)' : ''}.
          </>,
        ],
      }
    }
    case 'evaluate': {
      const a = nz(-6, 9)
      const b = rand(-10, 10)
      const x = rand(-5, 6)
      const quad = Math.random() < 0.3
      const c2 = quad ? nz(-3, 4) : 0
      const val = c2 * x * x + a * x + b
      const tex = polyTex([b, a, c2])
      const xs = x < 0 ? `(${x})` : String(x)
      return {
        id,
        noTrack: true,
        text: (
          <>
            Find the value of <M>{tex}</M> when <M tex={`x = ${x}`} />.
          </>
        ),
        check: { kind: 'num', answers: [{ value: val }] },
        hints: ['Replace every x by the number, in brackets. Powers first, then multiply, then add.'],
        steps: [
          <M tex={`${quad ? `${c2}${xs}^2 + ` : ''}${a} \\times ${xs} + ${b < 0 ? `(${b})` : b}`} />,
          <M tex={`= ${quad ? `${c2 * x * x} + ` : ''}${a * x} + ${b < 0 ? `(${b})` : b} = ${val}`} />,
        ],
      }
    }
    case 'solve': {
      const x = rand(-8, 12)
      const a = nz(2, 9)
      const b = rand(-20, 20)
      const c = a * x + b
      return {
        id,
        noTrack: true,
        text: (
          <>
            Solve: <M tex={`${linTex(a, b)} = ${c}`} />
          </>
        ),
        check: { kind: 'num', answers: [{ label: 'x =', value: x }] },
        hints: [b ? `First ${b > 0 ? 'subtract' : 'add'} ${Math.abs(b)} on both sides.` : `Divide both sides by ${a}.`],
        steps: [
          ...(b ? [<M tex={`${a}x = ${c} ${b > 0 ? '-' : '+'} ${Math.abs(b)} = ${c - b}`} />] : []),
          <M tex={`x = \\frac{${c - b}}{${a}} = ${x}`} />,
          <>
            Check: <M tex={`${a} \\times ${x < 0 ? `(${x})` : x} ${b < 0 ? '-' : '+'} ${Math.abs(b)} = ${c}`} /> ✓
          </>,
        ],
      }
    }
    case 'word': {
      const kind = rand(0, 3)
      if (kind === 0) {
        const small = rand(5, 60)
        const diff = rand(2, 30)
        const sum = 2 * small + diff
        return {
          id,
          noTrack: true,
          text: `The sum of two numbers is ${sum}. One number is ${diff} more than the other. Find the numbers.`,
          check: { kind: 'num', answers: [{ label: 'Smaller:', value: small }, { label: 'Larger:', value: small + diff }] },
          hints: [`Let the smaller be x. The larger is x + ${diff}.`],
          steps: [<M tex={`x + (x + ${diff}) = ${sum}`} />, <M tex={`2x = ${sum - diff},\\; x = ${small}`} />, <>The numbers are {small} and {small + diff}.</>],
        }
      }
      if (kind === 1) {
        const fee = pick([100, 150, 200, 250, 300])
        const per = pick([20, 25, 40, 50, 60, 75])
        const n = rand(3, 15)
        return {
          id,
          noTrack: true,
          text: `A sports club charges ₹${fee} to join plus ₹${per} per session. Priya paid ₹${fee + per * n} in total. How many sessions did she attend?`,
          check: { kind: 'num', answers: [{ label: 'Sessions:', value: n }] },
          hints: [`Amount = ${fee} + ${per}n.`],
          steps: [<M tex={`${fee} + ${per}n = ${fee + per * n}`} />, <M tex={`${per}n = ${per * n},\\; n = ${n}`} />],
        }
      }
      if (kind === 2) {
        const k = rand(2, 6)
        const kid = rand(5, 15)
        const yrs = rand(2, 10)
        const total = kid + yrs + k * kid + yrs
        return {
          id,
          noTrack: true,
          text: `A father is ${k} times as old as his son. After ${yrs} years, their ages will add up to ${total} years. Find their present ages.`,
          check: { kind: 'num', answers: [{ label: 'Son:', value: kid }, { label: 'Father:', value: k * kid }] },
          hints: [`Son = x, father = ${k}x. After ${yrs} years both are ${yrs} years older.`],
          steps: [<M tex={`(x + ${yrs}) + (${k}x + ${yrs}) = ${total}`} />, <M tex={`${k + 1}x = ${total - 2 * yrs},\\; x = ${kid}`} />, <>Son {kid}, father {k * kid}.</>],
        }
      }
      const w = rand(2, 12)
      const extra = rand(1, 6)
      const m = pick([2, 3])
      const per = 2 * (w + m * w + extra)
      return {
        id,
        noTrack: true,
        text: `The length of a rectangle is ${extra} more than ${m === 2 ? 'twice' : 'three times'} its width. Its perimeter is ${per} cm. Find the width and length.`,
        check: { kind: 'num', answers: [{ label: 'Width:', value: w, unit: 'cm' }, { label: 'Length:', value: m * w + extra, unit: 'cm' }] },
        hints: [`Width = w, length = ${m}w + ${extra}. Perimeter = 2(length + width).`],
        steps: [<M tex={`2(w + ${m}w + ${extra}) = ${per}`} />, <M tex={`${2 * (m + 1)}w + ${2 * extra} = ${per},\\; w = ${w}`} />, <>Length = {m * w + extra} cm.</>],
      }
    }
    case 'pattern': {
      const first = rand(-5, 30)
      const d = nz(-9, 9)
      const seq = Array.from({ length: 5 }, (_, i) => first + d * i)
      const target = rand(10, 40)
      return {
        id,
        noTrack: true,
        text: (
          <>
            The pattern <b>{seq.join(', ')}, …</b> is linear. Find (a) the rule for the <M>n</M>th term and (b) term number {target}.
          </>
        ),
        check: {
          kind: 'custom',
          fields: [
            { label: '(a) nth term =', placeholder: 'expression in n', check: polyEquals({ 1: d, 0: first - d }, 'n') },
            {
              label: `(b) term ${target} =`,
              check: (s: string) => (Number(s.trim().replace('−', '-')) === first + d * (target - 1) ? { ok: true } : { ok: false, msg: 'Check part (b): put n = ' + target + ' into your rule.' }),
            },
          ],
        },
        hints: [`The difference is ${d}. Term n = first + (n − 1) × difference.`],
        steps: [
          <>Difference = {d}.</>,
          <M tex={`${first} + ${d < 0 ? `(${d})` : d}(n - 1) = ${linTex(d, first - d, 'n')}`} />,
          <M tex={`n = ${target}: ${linTex(d, first - d, 'n').replace(/n/g, `(${target})`)} = ${first + d * (target - 1)}`} />,
        ],
      }
    }
    case 'findab': {
      const a = pick([5, 10, 12, 15, 20, 25, 30, 40, 50])
      const b = pick([50, 100, 120, 150, 200, 250, 300])
      const x1 = rand(2, 10)
      const x2 = x1 + rand(2, 8)
      return {
        id,
        noTrack: true,
        text: (
          <>
            A taxi charges a fixed amount plus a cost per km: <M tex={`y = ax + b`} />. A {x1} km ride costs ₹{a * x1 + b} and a {x2} km ride costs ₹{a * x2 + b}. Find{' '}
            <M>a</M> and <M>b</M>.
          </>
        ),
        check: { kind: 'num', answers: [{ label: 'a =', value: a }, { label: 'b =', value: b }] },
        hints: [`${x2 - x1} extra km cost ₹${a * (x2 - x1)} extra.`],
        steps: [
          <M tex={`a = \\frac{${a * x2 + b} - ${a * x1 + b}}{${x2} - ${x1}} = \\frac{${a * (x2 - x1)}}{${x2 - x1}} = ${a}`} />,
          <M tex={`b = ${a * x1 + b} - ${a} \\times ${x1} = ${b}`} />,
          <M tex={`y = ${a}x + ${b}`} />,
        ],
      }
    }
    case 'slope': {
      const k = pick([1, 1, 2, 3, 4, 5])
      const a = nz(-12, 12)
      const b = rand(-12, 12)
      const A = a / k
      const B = b / k
      const lhs = k === 1 ? 'y' : `${k}y`
      return {
        id,
        noTrack: true,
        text: (
          <>
            Find the slope and y-intercept of <M tex={`${lhs} = ${linTex(a, b)}`} />. (Fractions like 3/2 are fine.)
          </>
        ),
        check: { kind: 'num', answers: [{ label: 'slope =', value: A }, { label: 'y-intercept =', value: B }] },
        hints: k === 1 ? ['Compare with y = ax + b.'] : [`Divide every term by ${k} to get y on its own.`],
        steps: [
          ...(k > 1 ? [<M tex={`y = ${linTex(A, B)}`} />] : []),
          <>
            Slope <M tex={`a = ${fracTex(A)}`} />, y-intercept <M tex={`b = ${fracTex(B)}`} /> (cuts the y-axis at (0, {fmt(B)})).
          </>,
          <LineSetGraph lines={[{ a: A, b: B }]} />,
        ],
      }
    }
  }
}

export default function Practice() {
  return <PracticeRunner topics={TOPICS} first="solve" generate={generate} />
}
