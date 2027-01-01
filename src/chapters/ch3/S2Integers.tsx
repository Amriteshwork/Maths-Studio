import { QuestionList } from '../../components/Question'
import { Table } from '../../components/Table'
import { M } from '../../components/Tex'
import { Callout, Objectives, Reveal } from '../../components/ui'
import { ex32 } from './questions'
import { FortuneLine, SignPattern } from './Widgets'

export default function S2Integers() {
  return (
    <article>
      <span className="pill">Sections 3.2 and 3.3</span>
      <h1>Zero, fortunes and debts</h1>
      <p className="lead">First nothing became a number. Then there were even numbers that are less than nothing.</p>
      <Objectives items={['use the rules for zero', 'add and subtract integers on the number line', 'explain why debt times debt is a fortune', 'say why we cannot divide by zero']} />

      <h2>When nothing became something</h2>
      <p>You have five apples and give all five away. How many do you have? For a long time there was no number for this. Babylonians and Mayans used a sign for an empty place in a number. But they did not calculate with it.</p>
      <p>In India, <i>śhūnya</i> (emptiness) was an important idea in philosophy. The Bakhśhālī manuscript shows a dot for zero. In 628 CE Brahmagupta explained zero as a number: it is what you get when you subtract a number from itself.</p>
      <Callout kind="key" title="Brahmagupta’s rules for zero">
        <M block tex="a - a = 0 \qquad a + 0 = a \qquad a - 0 = a \qquad a \times 0 = 0" />
      </Callout>
      <Callout kind="think">
        These rules do not speak about ÷. What is 5 ÷ 0?
        <Reveal>It has no meaning. 5 ÷ 0 = x would mean x × 0 = 5. But every number times 0 is 0. And 0 ÷ 0 could be any number, so it has no meaning either.</Reveal>
      </Callout>

      <h2>Integers</h2>
      <Callout kind="first" title="From first principles: why negative numbers?">
        5 − 3 = 2, 5 − 5 = 0. But what is 3 − 5? With natural numbers the calculation stops. In real life it does not: if you have ₹3 and must pay ₹5, you owe ₹2. So we go on to the left of 0, and we call this number −2.
      </Callout>
      <p>Brahmagupta called positive numbers <b>fortunes</b> (dhana) and negative numbers <b>debts</b> (ṛiṇa). Together with zero they are the integers: <M tex="\mathbb{Z} = \{\dots, -3, -2, -1, 0, 1, 2, 3, \dots\}" />.</p>
      <FortuneLine />
      <Callout kind="key" title="Adding and subtracting">
        <ul style={{ margin: 0 }}>
          <li>Plus a fortune: go to the right. Plus a debt: go to the left.</li>
          <li>To subtract a number, add its opposite: a − b = a + (−b).</li>
          <li>So a − (−b) = a + b. A debt that is taken away makes you richer.</li>
        </ul>
      </Callout>

      <h2>Multiplying debts</h2>
      <SignPattern />
      <Table head={['×', 'fortune (+)', 'debt (−)']} rows={[[<b key="a">fortune (+)</b>, 'fortune (+)', 'debt (−)'], [<b key="b">debt (−)</b>, 'debt (−)', 'fortune (+)']]} />
      <p>The same signs are right for ÷, because division is the reverse of multiplication: (−20) ÷ 4 = −5, because (−5) × 4 = −20.</p>
      <Callout kind="warn">“Minus and minus gives plus” is true for × and ÷, and for a − (−b). It is <b>not</b> true for a sum: (−5) + (−4) = −9. Two debts together are a larger debt.</Callout>
      <Callout kind="life">Temperatures below 0 °C, floors below the ground, a bank account with a debt, and heights below sea level: all of them need negative numbers.</Callout>
      <Callout kind="teacher">Play “fortune and debt” with red and black cards. Students draw cards, say their balance, and then take a card away from a neighbour. They soon discover that it is nice to lose a red card.</Callout>

      <h2>Exercise Set 3.2</h2>
      <QuestionList qs={ex32} />
    </article>
  )
}
