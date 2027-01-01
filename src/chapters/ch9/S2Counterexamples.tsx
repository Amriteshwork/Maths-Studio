import { Callout, Objectives, Reveal } from '../../components/ui'
import { M } from '../../components/Tex'
import { Question } from '../../components/Question'
import { counterN } from './checks'
import { CounterexampleHunt, PrimeClaims, SameArea } from './widgets/Widgets'

export default function S2Counterexamples() {
  return (
    <article>
      <span className="pill">Lesson 2</span>
      <h1>Counterexamples</h1>
      <p className="lead">To show that a statement is false, you do not need a long argument. One good example is enough.</p>
      <Objectives items={['say what makes something a counterexample', 'find counterexamples to false statements about numbers and shapes', 'explain why many examples do not prove a statement']} />

      <Callout kind="key" title="Counterexample">
        A <b>counterexample</b> to “if X then Y” is a case where <b>X is true but Y is false</b>. A single one shows that the statement is false.
      </Callout>
      <Callout kind="first" title="From first principles: why is one enough?">
        “If X then Y” claims something about <b>every</b> case in which X is true. If someone says “all the bulbs in this box work”, you need to find just one broken bulb to show they are wrong. To show they are right, you would
        have to check every bulb.
      </Callout>

      <h2>Example 2: multiples of 6 and 3</h2>
      <p>
        P: If a number is a multiple of 6, then it is a multiple of 3. Its converse Q: If a number is a multiple of 3, then it is a multiple of 6. Try to break each one.
      </p>
      <CounterexampleHunt />
      <p>
        <b>P is true.</b> Every multiple of 6 can be written as <M tex="6k = 3 \times 2k" />, so it is a multiple of 3. That covers all of them at once. <b>Q is false.</b> The number 9 is a multiple of 3 but not of 6.
      </p>
      <Callout kind="warn">
        <ul style={{ margin: 0 }}>
          <li>
            A counterexample must make the “if” part <b>true</b>. For Q, the number 10 is not a counterexample: it is not a multiple of 3 at all.
          </li>
          <li>12 and 18 agree with Q, but that does not make Q true. One 9 is enough to break it.</li>
        </ul>
      </Callout>

      <h2>A famous mistake</h2>
      <p>
        The great mathematician Fermat claimed that all numbers of the form <M tex="2^{2^n} + 1" /> are prime, for <M tex="n = 0, 1, 2, 3, \ldots" /> Later, Euler showed that he was wrong.
      </p>
      <PrimeClaims />
      <Callout kind="key" title="Examples can disprove, but not prove">
        A formula can work 40 times in a row and still fail the next time. Checking examples never proves a statement about <b>all</b> numbers. For that we need a reason that covers every case.
      </Callout>

      <h2>Example 4: area and congruence</h2>
      <p>
        P: If two triangles have the same area, then they are congruent. Q: If two triangles are congruent, then they have the same area. Move the corner to test P.
      </p>
      <SameArea />
      <p>
        <b>P is false</b>, as the figure shows. <b>Q is true</b>: congruent triangles fit exactly on top of each other, so they cover the same area. Here the converse is true although the statement is false.
      </p>
      <Callout kind="think">
        Give an example from geometry and one from numbers in which a proposition is true but its converse is not.
        <Reveal>
          Geometry: “If a quadrilateral is a rhombus, then its diagonals are perpendicular.” Converse false: a kite. Numbers: “If a number is a multiple of 4, then it is even.” Converse false: 6.
        </Reveal>
      </Callout>

      <h3>Quick check</h3>
      <Question
        q={{
          id: 'ch9-qc-2',
          text: 'Find a counterexample to: “If a number is a multiple of 5, then its last digit is 5.”',
          check: { kind: 'custom', fields: [{ label: 'Number:', check: counterN((n) => n % 5 === 0, (n) => n % 10 === 5, 'the number is a multiple of 5', 'the last digit is 5') }] },
          hints: ['Count in fives. What are the last digits?'],
          steps: ['Multiples of 5 are 5, 10, 15, 20, …', '10 is a multiple of 5, but its last digit is 0. So 10 is a counterexample.'],
        }}
      />
      <Callout kind="teacher">
        When a student offers a counterexample, always ask two questions: “Is the ‘if’ part true?” and “Is the ‘then’ part false?” Both answers must be yes. In the prime widget, take a class vote after n = 4 before showing n = 5.
      </Callout>
    </article>
  )
}
