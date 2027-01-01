import { Callout, Objectives, Reveal } from '../../components/ui'
import { M } from '../../components/Tex'
import { Question } from '../../components/Question'
import { FactorPairs, FourWays } from './widgets/Widgets'

export default function S3BothWays() {
  return (
    <article>
      <span className="pill">Lesson 3</span>
      <h1>When both directions are true</h1>
      <p className="lead">Sometimes a statement and its converse are both true. But each direction needs its own proof.</p>
      <Objectives items={['use factor partners to decide which numbers have an odd number of factors', 'see which direction an argument proves', 'sort statements by whether they, their converses, both or neither are true']} />

      <h2>Example 3: perfect squares and factors</h2>
      <ul>
        <li>
          <b>P:</b> If <M>n</M> is a perfect square, then it has an odd number of factors.
        </li>
        <li>
          <b>Q:</b> If <M>n</M> has an odd number of factors, then it is a perfect square.
        </li>
      </ul>
      <p>
        Every factor has a <b>partner</b>: multiply the two and you get <M>n</M>. For 35, the partner of 5 is 7, because <M tex="5 \times 7 = 35" />.
      </p>
      <FactorPairs />

      <h2>Read the argument carefully</h2>
      <div className="card">
        <ol style={{ margin: 0 }}>
          <li>
            <M>n</M> has an odd number of factors.
          </li>
          <li>
            So some factor is its own partner: there is a pair <M>(f, f)</M>. (Otherwise the factors would all come in twos.)
          </li>
          <li>
            So <M tex="n = f \times f" /> is a perfect square.
          </li>
        </ol>
      </div>
      <Question
        q={{
          id: 'ch9-qc-3',
          text: 'What does this argument prove?',
          check: {
            kind: 'mcq',
            options: ['P: If n is a perfect square, then it has an odd number of factors.', 'Q: If n has an odd number of factors, then it is a perfect square.', 'Both P and Q'],
            correct: 1,
            why: ['Look at where the argument starts. It starts with “n has an odd number of factors”.', 'Yes! It starts from an odd number of factors and ends at a perfect square.', 'It only goes one way, from an odd number of factors to a perfect square.'],
          },
          steps: ['The starting point of an argument is the “if” part. The end point is the “then” part.', 'It starts with “odd number of factors” and ends with “perfect square”. So it proves Q.'],
        }}
      />
      <h3>Now prove P</h3>
      <p>
        Start from the other end. Let <M tex="n = f \times f" />. The pair <M>(f, f)</M> gives one factor. Could there be a second pair like this, <M>(g, g)</M>? If so, the number of factors would be even!
      </p>
      <p>
        But if <M tex="g \times g = f \times f" /> and both are positive, then <M>g = f</M>. So there is exactly one such pair. All the other factors come in twos. The total is an even number plus 1, which is <b>odd</b>. So P is true as well.
      </p>
      <Callout kind="key">
        When “if X then Y” and “if Y then X” are both true, X and Y <b>imply each other</b>. A chain of steps that works forwards does not always work backwards, so check each direction.
      </Callout>

      <h2>All four possibilities</h2>
      <table className="data">
        <thead>
          <tr>
            <th>Statement</th>
            <th>Converse</th>
            <th>Example</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>True</td>
            <td>True</td>
            <td style={{ whiteSpace: 'normal', textAlign: 'left' }}>If n is a perfect square, then it has an odd number of factors.</td>
          </tr>
          <tr>
            <td>True</td>
            <td>False</td>
            <td style={{ whiteSpace: 'normal', textAlign: 'left' }}>If a number is a multiple of 6, then it is a multiple of 3.</td>
          </tr>
          <tr>
            <td>False</td>
            <td>True</td>
            <td style={{ whiteSpace: 'normal', textAlign: 'left' }}>If two triangles have the same area, then they are congruent.</td>
          </tr>
          <tr>
            <td>False</td>
            <td>False</td>
            <td>?</td>
          </tr>
        </tbody>
      </table>
      <Callout kind="think">
        Can you give an example in which both the proposition and its converse are false?
        <Reveal>
          “If a number is prime, then it is odd.” This is false, because 2 is prime and even. The converse, “if a number is odd, then it is prime”, is also false, because 9 is odd and not prime.
        </Reveal>
      </Callout>
      <FourWays />
      <Callout kind="teacher">
        Before showing the proof of P, ask: “The argument proves Q. Why is that not enough for P?” Students often believe that proving one direction proves both. The factor widget with n = 36 and n = 12 makes the pairing visible.
      </Callout>
    </article>
  )
}
