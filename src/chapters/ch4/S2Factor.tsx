import { QuestionList } from '../../components/Question'
import { M } from '../../components/Tex'
import { Callout, Objectives, Reveal } from '../../components/ui'
import { HowToType } from './HowToType'
import { ex42 } from './questions'
import { DifferenceModel, MiddleTermTest } from './Widgets'

export default function S2Factor() {
  return (
    <article>
      <span className="pill">Section 4.3</span>
      <h1>Factorising with identities</h1>
      <p className="lead">We can read an identity in both directions: from the product to the sum, and back.</p>
      <Objectives items={['recognise a perfect square', 'take out a common factor first', 'explain and use (a − b)²', 'prove the pattern with three squares']} />

      <h2>What does factorising mean?</h2>
      <Callout kind="first" title="From first principles: numbers first">
        We can write 15 as the product 3 × 5. The numbers 3 and 5 are factors of 15. In the same way we can write <M tex="x^2 + 4x + 4" /> as <M tex="(x + 2)(x + 2)" />. So x + 2 is a factor.
      </Callout>
      <p>Look at <M tex="36x^2 + 12x + 1" />.</p>
      <ol>
        <li>The first term is a square: <M tex="(6x)^2" />. The last one too: <M tex="1^2" />.</li>
        <li>Test the middle term: <M tex="2 \times 6x \times 1 = 12x" />. It fits.</li>
        <li>So <M tex="36x^2 + 12x + 1 = (6x + 1)^2" />.</li>
      </ol>
      <MiddleTermTest />
      <Callout kind="warn">Do not forget the test of the middle term. <M tex="x^2 + 5x + 4" /> begins and ends with squares. But <M tex="2 \times x \times 2 = 4x" />, and not 5x. So it is not <M tex="(x + 2)^2" />.</Callout>

      <h2>First a common factor</h2>
      <p>In <M tex="50p^2 + 60pq + 18q^2" />, the numbers 50 and 18 are not squares. But 2 is a common factor:</p>
      <M block tex="2(25p^2 + 30pq + 9q^2) = 2(5p + 3q)^2" />
      <Callout kind="think">
        What can you take out of <M tex="3a^2 + 4ab + \frac{4}{3}b^2" />?
        <Reveal>Take out <M tex="\frac{1}{3}" />. Then the bracket has whole numbers: <M tex="\frac{1}{3}(9a^2 + 12ab + 4b^2) = \frac{1}{3}(3a + 2b)^2" />. A common factor can also be a fraction.</Reveal>
      </Callout>

      <h2>The square of a difference</h2>
      <p>An identity is true for all numbers. So we may put −b in place of b:</p>
      <M block tex="(a + (-b))^2 = a^2 + 2a(-b) + (-b)^2" />
      <Callout kind="key" title="Square of a difference">
        <M block tex="(a - b)^2 = a^2 - 2ab + b^2" />
      </Callout>
      <DifferenceModel />
      <p>With this we can calculate <M tex="29^2 = (30 - 1)^2 = 900 - 60 + 1 = 841" />.</p>

      <h2>Now the pattern is proved</h2>
      <p>Call the middle number n. Then the three squares are <M tex="(n - 1)^2" />, <M tex="n^2" /> and <M tex="(n + 1)^2" />.</p>
      <M block tex="(n - 1)^2 + (n + 1)^2 = n^2 - 2n + 1 + n^2 + 2n + 1 = 2n^2 + 2" />
      <p>Subtract <M tex="2n^2" />. Always 2 is left!</p>
      <Callout kind="life">A shopkeeper sells 49 boxes for ₹49 each. Fast: <M tex="49^2 = (50 - 1)^2 = 2500 - 100 + 1 = 2401" /> rupees.</Callout>
      <Callout kind="teacher">Ask after each factorisation: “How can you check it?” Multiplying out takes only a few seconds, and it makes the students independent.</Callout>

      <h2>Exercise Set 4.2</h2>
      <HowToType />
      <QuestionList qs={ex42} />
    </article>
  )
}
