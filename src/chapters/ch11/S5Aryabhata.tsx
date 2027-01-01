import { Callout, Objectives, Reveal } from '../../components/ui'
import { Question } from '../../components/Question'
import { whole } from './checks'
import { EuclidRunner, GcdRace } from './Widgets'

export default function S5Aryabhata() {
  return (
    <article>
      <span className="pill">Section 11.3.4</span>
      <h1>Āryabhaṭa’s division algorithm</h1>
      <p className="lead">One small change turns a slow algorithm into one of the fastest in mathematics.</p>
      <Objectives items={['find m mod n', 'compute a gcd by repeated division', 'compare the efficiency of the gcd algorithms']} />

      <h2>From subtraction to division</h2>
      <p>
        For gcd(99, 2) we subtracted 2 forty-nine times, until only 1 was left. But 1 is just the <b>remainder</b> when 99 is divided by 2. One division does the work of 49 subtractions.
      </p>
      <Callout kind="key" title="m mod n">
        <b>m mod n</b> is the remainder when m is divided by n. For example, 17 = 3 × 5 + 2, so 17 mod 5 = 2. And 33 = 4 × 7 + 5, so 33 mod 7 = 5.
      </Callout>
      <p>
        So we reduce gcd(m, n) to gcd(n, m mod n). This method of “long division” is given in the Āryabhaṭīya, written by Āryabhaṭa in 499 CE.
      </p>
      <EuclidRunner mode="divide" />
      <Callout kind="first" title="Why is the answer still correct?">
        Dividing is the same as subtracting n many times. Each subtraction keeps all the common divisors, so the division keeps them too. That is why gcd(m, n) = gcd(n, m mod n).
      </Callout>
      <Callout kind="warn" title="A slip in the textbook">
        Page 48 says that d “tiles” m and n if and only if it tiles <i>m</i> and m mod n. It should say <i>n</i> and m mod n, as in the algorithm. A counterexample to the printed version: m = 6, n = 3, d = 2. Here 2 divides 6 and 6 mod 3 = 0, but it does not divide 3.
      </Callout>
      <Callout kind="think">
        Does gcd(2k + 1, 2) always need only two reductions?
        <Reveal>Yes. An odd number divided by 2 leaves 1, so we get gcd(2, 1). Then 2 mod 1 = 0, and we get gcd(1, 0) = 1.</Reveal>
      </Callout>

      <h2>Compare them all</h2>
      <GcdRace />
      <p>
        For Āryabhaṭa’s algorithm, the number of reductions grows with the <b>number of digits</b>, not with the value. This is what we wanted. The reason is short: every two reductions at least halve the first number. The full proof is in the solutions, under “Gaps filled”.
      </p>

      <h2>Where does the word “algorithm” come from?</h2>
      <Callout kind="life" title="A pinch of history">
        <p>
          The Persian scholar <b>Al-Khwārizmī</b> (780–850 CE) worked at the House of Wisdom in Baghdad. Around 820 CE he wrote a book that explained the Indian place-value system and the Indian methods for adding, subtracting, multiplying and dividing.
        </p>
        <p style={{ marginBottom: 0 }}>
          A Latin translation carried these methods through Europe. His name in Latin, <i>Algoritmi</i>, became the word for them: first <i>algorismus</i>, then <i>algorithm</i>. Today it means any clear step-by-step procedure.
        </p>
      </Callout>

      <h3>Quick check</h3>
      <Question
        q={{
          id: 'ch11-qc-5',
          text: 'Use repeated division for gcd(84, 30).',
          check: {
            kind: 'parts',
            parts: [
              { type: 'text', label: '84 mod 30 =', check: whole(24, '84 = 2 × 30 + ?') },
              { type: 'text', label: '30 mod 24 =', check: whole(6) },
              { type: 'text', label: 'gcd(84, 30) =', check: whole(6, 'Divide once more: 24 by 6.') },
            ],
          },
          hints: ['84 = 2 × 30 + 24'],
          steps: ['84 = 2 × 30 + 24, so we get gcd(30, 24).', '30 = 1 × 24 + 6, so we get gcd(24, 6).', '24 = 4 × 6 + 0, so we get gcd(6, 0) = 6.'],
        }}
      />
      <Callout kind="teacher">
        Let the class guess the number of divisions for gcd(1789287, 237656) before running it. Most students expect hundreds. It takes 13. Then show the row “One scan up to min(m, n)” in the race for comparison: 237,656 checks.
      </Callout>
    </article>
  )
}
