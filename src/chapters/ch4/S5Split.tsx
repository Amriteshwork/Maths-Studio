import { QuestionList } from '../../components/Question'
import { M } from '../../components/Tex'
import { Table } from '../../components/Table'
import { Callout, Objectives, Reveal } from '../../components/ui'
import { HowToType } from './HowToType'
import { ex44 } from './questions'
import { PairFinder } from './Widgets'

export default function S5Split() {
  return (
    <article>
      <span className="pill">Section 4.6</span>
      <h1>Splitting the middle term</h1>
      <p className="lead">Two numbers with a given sum and a given product: this is all we need.</p>
      <Objectives items={['factorise x² + Sx + P', 'use the signs to find the numbers faster', 'factorise when there is a number before x²', 'choose the best identity for a calculation']} />

      <h2>The idea</h2>
      <Callout kind="first" title="From first principles: compare">
        We know <M tex="(x + a)(x + b) = x^2 + (a + b)x + ab" />. Compare this with <M tex="x^2 + 7x + 12" />. We need a + b = 7 and ab = 12. So a and b are 3 and 4.
      </Callout>
      <p>A good way: list all pairs with the right <b>product</b>, and then look at the sums. For <M tex="x^2 + 11x + 30" />:</p>
      <Table head={['pair', 'product', 'sum']} rows={[['1 and 30', 30, 31], ['2 and 15', 30, 17], ['3 and 10', 30, 13], [<b key="a">5 and 6</b>, 30, <b key="b">11 ✓</b>]]} />
      <M block tex="x^2 + 11x + 30 = x^2 + 5x + 6x + 30 = x(x + 5) + 6(x + 5) = (x + 5)(x + 6)" />

      <h2>What do the signs tell us?</h2>
      <PairFinder />
      <Callout kind="key" title="Signs">
        <ul style={{ margin: 0 }}>
          <li>Product positive: both numbers have the sign of the sum. <M tex="x^2 - 5x + 6 = (x - 2)(x - 3)" /></li>
          <li>Product negative: the signs are different. The number with the larger size has the sign of the sum. <M tex="x^2 - x - 42 = (x - 7)(x + 6)" /></li>
        </ul>
      </Callout>

      <h2>A number before x²</h2>
      <p>The book asks for <M tex="6x^2 + 7x + 2" />, but does not show the method. Look at the general product:</p>
      <M block tex="(px + a)(qx + b) = pqx^2 + (pb + aq)x + ab" />
      <p>The two parts of the middle term are pb and aq. Their product is <M tex="pq \times ab" />: the first number times the last number.</p>
      <ol>
        <li>First times last: <M tex="6 \times 2 = 12" />.</li>
        <li>Product 12 and sum 7: 3 and 4.</li>
        <li>Split: <M tex="6x^2 + 3x + 4x + 2" />.</li>
        <li>Group: <M tex="3x(2x + 1) + 2(2x + 1) = (3x + 2)(2x + 1)" />.</li>
      </ol>
      <Callout kind="think">
        What happens if you split 7x as 4x + 3x?
        <Reveal><M tex="6x^2 + 4x + 3x + 2 = 2x(3x + 2) + 1(3x + 2) = (2x + 1)(3x + 2)" />. It is the same product in another order.</Reveal>
      </Callout>
      <Callout kind="warn">After you group, both brackets must be the same. If they are different, check the signs. For example <M tex="-3x + 6 = -3(x - 2)" />, and not <M tex="-3(x + 2)" />.</Callout>

      <h2>Products of two near numbers</h2>
      <p>18 × 29 is not a square. But both numbers are near 20: <M tex="(20 - 2)(20 + 9) = 400 + 7 \times 20 - 18 = 522" />.</p>
      <Callout kind="life">Your friend thinks of two numbers and tells you only the sum 15 and the product 56. Now you can find them: 7 and 8.</Callout>
      <Callout kind="teacher">Play “sum and product” as a warm-up. One student says a sum and a product, and the class looks for the two numbers.</Callout>

      <h2>Exercise Set 4.4</h2>
      <HowToType />
      <QuestionList qs={ex44} />
    </article>
  )
}
