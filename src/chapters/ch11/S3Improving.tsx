import { Callout, Objectives } from '../../components/ui'
import { QuestionList } from '../../components/Question'
import { ex113 } from './questions'
import { ScanRunner } from './Widgets'

export default function S3Improving() {
  return (
    <article>
      <span className="pill">Sections 11.3.1 and 11.3.2</span>
      <h1>Making an algorithm better</h1>
      <p className="lead">A correct algorithm can still waste a lot of work. We improve ours step by step, and make sure that it stays correct.</p>
      <Objectives items={['improve an algorithm without changing its answer', 'count the work that an algorithm does', 'decide whether the work grows with the value or with the number of digits']} />

      <h2>Four improvements</h2>
      <p>Let us count how many numbers we must check for gcd(375, 825).</p>
      <table className="data">
        <thead>
          <tr>
            <th>Idea</th>
            <th>Numbers to check</th>
            <th>For 375 and 825</th>
          </tr>
        </thead>
        <tbody>
          {[
            ['Start: find the divisors of m, then those of n', 'm + n', '1200'],
            ['1. Look for both kinds of divisors in one scan', 'max(m, n)', '825'],
            ['2. Write down only the common divisors', 'max(m, n)', '825'],
            ['3. Stop at the smaller number', 'min(m, n)', '375'],
            ['4. Do away with the list', 'min(m, n)', '375, and nothing to store'],
          ].map(([a, b, c]) => (
            <tr key={a}>
              <td style={{ textAlign: 'left', whiteSpace: 'normal' }}>{a}</td>
              <td>{b}</td>
              <td>{c}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <Callout kind="first" title="Why are these changes allowed?">
        <ul style={{ margin: 0 }}>
          <li>
            <b>Idea 3:</b> a common divisor must divide the smaller number, so it cannot be larger than it.
          </li>
          <li>
            <b>Idea 4:</b> when we find a new common divisor, it is larger than all the earlier ones. We can forget those, and remember one number: <i>most-recent-common-divisor</i>.
          </li>
        </ul>
      </Callout>
      <ScanRunner />

      <h2>How good is it now?</h2>
      <p>
        Every version gives the same answer, because each one still checks for the same thing: common divisors. But even the last version examines every number up to the smaller one. If that number has one more digit, the work becomes about 10 times as much. This is just like adding by counting dots!
      </p>
      <Callout kind="key" title="Two questions about every algorithm">
        <ol style={{ margin: 0 }}>
          <li><b>Is it correct?</b> Give a reason why it always gives the right answer.</li>
          <li><b>Is it efficient?</b> How does the number of steps grow when the input grows?</li>
        </ol>
      </Callout>
      <Callout kind="life">
        Looking for a friend’s house, you could knock on every door in the city. This is correct, but not efficient. Asking for the street first is correct and much faster.
      </Callout>
      <Callout kind="warn">Testing an algorithm on a few examples does not prove that it is correct. But one wrong answer, a counterexample, proves that it is not.</Callout>
      <Callout kind="teacher">
        Let pairs of students race by hand on gcd(12, 18): one scans forwards, the other backwards. Then try gcd(15, 16). The class sees that the backward scan is not always faster.
      </Callout>

      <h2>Exercise Set 11.3</h2>
      <QuestionList qs={ex113} />
    </article>
  )
}
