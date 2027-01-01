import { Callout, Objectives } from '../../components/ui'
import { M } from '../../components/Tex'
import { Question } from '../../components/Question'
import { whole } from './checks'
import { EuclidRunner, SquareCutter, TileLab } from './Widgets'

export default function S4Euclid() {
  return (
    <article>
      <span className="pill">Section 11.3.3</span>
      <h1>Euclid’s subtraction algorithm</h1>
      <p className="lead">A clever idea from more than 2000 years ago: do not search for the answer. Make the problem smaller.</p>
      <Objectives items={['explain why gcd(m, n) = gcd(n, m − n)', 'execute Euclid’s algorithm', 'say when it is slow']} />

      <h2>The key observation</h2>
      <p>
        Take two bars of lengths m and n. A common divisor d is a block length that covers both bars exactly. Try different blocks.
      </p>
      <TileLab />
      <Callout kind="key" title="Euclid’s observation">
        If <M>m</M> is at least as large as <M>n</M>, then gcd(m, n) = gcd(n, m − n).
      </Callout>
      <Callout kind="first" title="From first principles: why is it true?">
        <p>We need both directions, a statement and its converse.</p>
        <ul style={{ margin: 0 }}>
          <li>
            If <M>d</M> divides <M>m</M> and <M>n</M>, then <M>m = ad</M> and <M>n = bd</M>. So <M>m - n = (a - b)d</M>, and <M>d</M> divides <M>m - n</M>.
          </li>
          <li>
            If <M>d</M> divides <M>n</M> and <M>m - n</M>, then <M>n = xd</M> and <M>m - n = yd</M>. So <M>m = (x + y)d</M>, and <M>d</M> divides <M>m</M>.
          </li>
        </ul>
        The two pairs have exactly the same common divisors, so they have the same greatest one.
      </Callout>

      <h2>The algorithm</h2>
      <p>
        We replace the problem by a smaller one, again and again. When one number becomes 0, we stop: gcd(m, 0) = m, because every number divides 0.
      </p>
      <EuclidRunner mode="subtract" />

      <h2>See it as a picture</h2>
      <p>Draw a rectangle with sides m and n. Each subtraction cuts off the largest possible square. The last squares have the side gcd(m, n), and squares of this size would cover the whole rectangle.</p>
      <SquareCutter />

      <h2>Is it always fast?</h2>
      <p>
        Try gcd(99, 2) above. We subtract 2 again and again: 97, 95, 93, … It takes 51 reductions. So in a bad case the work still grows with the <b>value</b> of the number, not with its number of digits. We can do better.
      </p>

      <h3>Quick check</h3>
      <Question
        q={{
          id: 'ch11-qc-4',
          text: 'Use Euclid’s subtraction algorithm for gcd(48, 36).',
          check: {
            kind: 'parts',
            parts: [
              { type: 'text', label: 'After the first reduction we have gcd(36, ?):', check: whole(12, '48 − 36 = ?') },
              { type: 'text', label: 'gcd(48, 36) =', check: whole(12) },
            ],
          },
          hints: ['48 − 36 = 12. Now continue with 36 and 12.'],
          steps: ['gcd(48, 36) → gcd(36, 12) → gcd(24, 12) → gcd(12, 12) → gcd(12, 0)', 'n = 0, so the answer is 12.'],
        }}
      />
      <Callout kind="teacher">
        Cut a 30 cm by 18 cm sheet of paper into the largest squares, step by step. Students are surprised that the last square fits exactly into all the others. Ask them why.
      </Callout>
    </article>
  )
}
