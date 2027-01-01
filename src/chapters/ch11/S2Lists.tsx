import { Callout, Objectives, Reveal } from '../../components/ui'
import { QuestionList } from '../../components/Question'
import { ex112 } from './questions'
import { CommonDivisorRunner, DivisorRunner, StepOrder } from './Widgets'

export default function S2Lists() {
  return (
    <article>
      <span className="pill">Section 11.2</span>
      <h1>Greatest common divisor, using lists</h1>
      <p className="lead">We turn the definition of the gcd directly into an algorithm.</p>
      <Objectives items={['break a problem into smaller problems', 'use names and lists to keep track of values', 'execute divisors(n) and the first gcd algorithm']} />

      <Callout kind="first" title="From first principles: what is the gcd?">
        <p>
          A <b>divisor</b> of 12 is a number that divides 12 without a remainder: 1, 2, 3, 4, 6, 12. The divisors of 18 are 1, 2, 3, 6, 9, 18.
        </p>
        <p style={{ marginBottom: 0 }}>
          The <b>common</b> divisors are in both lists: 1, 2, 3, 6. The <b>greatest</b> common divisor is 6. The gcd is also called the highest common factor (hcf).
        </p>
      </Callout>
      <p>This definition already gives us a plan with two smaller problems:</p>
      <ol>
        <li>Find all the divisors of each number.</li>
        <li>Compare the two lists and pick the largest number that is in both.</li>
      </ol>

      <h2>Finding the divisors of a number</h2>
      <p>
        We check every number from 1 to n. We call the number being checked <b>j</b>, and we collect the divisors in a <b>list</b>. At the start the list is empty: [ ].
      </p>
      <DivisorRunner />
      <Callout kind="think">
        How does the amount of work grow for 15, 135 and 775?
        <Reveal>It needs 15, 135 and 775 checks. The work is equal to the value of n. It does not matter how many divisors n has.</Reveal>
      </Callout>

      <h2>Finding the greatest common divisor</h2>
      <p>We go through the first list. Each number that is also in the second list goes into a new list, common-divisors.</p>
      <CommonDivisorRunner />
      <Callout kind="think">
        Why is the <b>rightmost</b> common divisor always the greatest?
        <Reveal>We checked the divisors from small to large, so every list is in increasing order. The last number is the largest.</Reveal>
      </Callout>

      <h2>Names and data structures</h2>
      <Callout kind="key" title="Data structure">
        An algorithm must remember values while it runs. We give them <b>names</b>, such as <i>divisors-of-m</i>. A <b>list</b> keeps many values together in order. It is an example of a <b>data structure</b>: a way of organising information so that the algorithm can use it easily.
      </Callout>
      <Callout kind="life">
        The contacts on a phone are a list in alphabetical order. Because of the order, you can find a name quickly. In an unordered list you would have to look at every name.
      </Callout>
      <StepOrder
        title="Build an algorithm for the lcm"
        lines={['Set candidate to m, the first multiple of m.', 'Check whether n divides candidate.', 'If it does, report candidate as lcm(m, n) and stop.', 'If it does not, add m to candidate and check again.']}
        shuffled={[2, 3, 0, 1]}
      />
      <Callout kind="warn">
        <ul style={{ margin: 0 }}>
          <li>Start with an <b>empty</b> list. If you forget to say so, nobody knows what is in it.</li>
          <li>1 divides every number. So the list of common divisors is never empty.</li>
        </ul>
      </Callout>
      <Callout kind="teacher">
        Give each student a number card from 1 to 24 and call out n = 24. Each student decides “I divide it” or “I do not”, and the divisors line up in order. Then repeat with n = 18, and ask who would stand in both lines.
      </Callout>

      <h2>Exercise Set 11.2</h2>
      <QuestionList qs={ex112} />
    </article>
  )
}
