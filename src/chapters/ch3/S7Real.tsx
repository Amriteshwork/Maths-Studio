import { QuestionList } from '../../components/Question'
import { Table } from '../../components/Table'
import { M } from '../../components/Tex'
import { Callout, Objectives, Reveal } from '../../components/ui'
import { Families } from './figures'
import { ex35 } from './questions'
import { CyclicWheel, NumberSorter } from './Widgets'

export default function S7Real() {
  return (
    <article>
      <span className="pill">Sections 3.6.2 to 3.7</span>
      <h1>Cyclic numbers and the real line</h1>
      <p className="lead">First a number that runs in a circle. Then all our numbers come together on one line.</p>
      <Objectives items={['explain why 142857 is a cyclic number', 'recognise irrational numbers by their decimals', 'sort numbers into the families ℕ, ℤ, ℚ and ℝ']} />

      <h2>The magic of 142857</h2>
      <p><M tex="\frac{1}{7} = 0.\overline{142857}" />. Now multiply the block by 1, 2, 3, 4, 5 and 6.</p>
      <CyclicWheel />
      <Callout kind="first" title="From first principles: where does the ring come from?">
        The remainders of 1 ÷ 7 are 1, 3, 2, 6, 4, 5. When we divide 3 by 7, we start with the remainder 3. We had this remainder before, so the same digits follow. Each numerator only starts at another place.
      </Callout>
      <Callout kind="think">
        What is 142857 × 7?
        <Reveal>999999. This fits: 7 × 1/7 = 0.999999… = 1.</Reveal>
      </Callout>

      <h2>Decimals without a loop</h2>
      <p>If the decimal of a number ends or repeats, the number is rational. So the decimals of irrational numbers never end and never repeat:</p>
      <M block tex="\sqrt{2} = 1.4142135623730950488\dots" />
      <M block tex="\pi = 3.1415926535897932384\dots" />
      <Callout kind="warn">A pattern is not the same as a loop. In 1.01001000100001… we know all the digits. But there is always one more zero than before, so no block repeats. The number is irrational.</Callout>

      <h2>The families of numbers</h2>
      <Families />
      <Table
        head={['New numbers', 'because we could not solve', 'Example']}
        rows={[
          ['zero and negative numbers', '3 − 5', '−2'],
          ['fractions', '2 ÷ 3', <M key="a" tex="\frac{2}{3}" />],
          ['irrational numbers', 'the diagonal of a square', <M key="b" tex="\sqrt{2}" />],
          ['imaginary numbers', 'x² = −1', 'i'],
        ]}
      />
      <NumberSorter />
      <Callout kind="key" title="Real numbers">The rational and the irrational numbers together are the real numbers <M tex="\mathbb{R}" />. They fill the number line without a gap: each point is a real number, and each real number is a point.</Callout>
      <Callout kind="think">
        Is the journey over? Which number has the square −1?
        <Reveal>No real number: squares are never negative. So mathematicians invented a new number i with i² = −1. It does not lie on the number line. Engineers use it every day, for example for electric currents.</Reveal>
      </Callout>
      <Callout kind="life">Everything that we measure, such as a length, a mass, a temperature or a time, is a real number. Our instruments show only some of its digits.</Callout>
      <Callout kind="teacher">Write numbers on cards: 0, −4, 3/5, √16, √7, 0.25, π, 22/7. Draw the families on the floor with chalk. Each student stands in the right place and gives a reason. 22/7 and π next to each other make a good discussion.</Callout>

      <h2>Exercise Set 3.5</h2>
      <QuestionList qs={ex35} />
    </article>
  )
}
