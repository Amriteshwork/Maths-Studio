import { QuestionList } from '../../components/Question'
import { M } from '../../components/Tex'
import { Callout, Objectives, Reveal } from '../../components/ui'
import { HowToType } from './HowToType'
import { ex41 } from './questions'
import { AreaModel, ExpandLab, IdentityTest, SquarePattern, WhichGreater } from './Widgets'

export default function S1Squares() {
  return (
    <article>
      <span className="pill">Sections 4.1 and 4.2</span>
      <h1>Patterns and the square of a sum</h1>
      <p className="lead">Some patterns with numbers never fail. Algebra tells us why.</p>
      <Objectives items={['find a pattern in square numbers', 'explain (a + b)² with a picture and with the distributive law', 'say what an identity is', 'expand squares, and calculate squares fast']} />

      <h2>A pattern</h2>
      <p>Take three consecutive square numbers, for example 16, 25, 36. Add the smallest and the largest: 16 + 36 = 52. Subtract two times the middle one: 52 − 50 = 2.</p>
      <SquarePattern />
      <p>We will prove this pattern in the next lesson. First we need a tool.</p>

      <h2>The square of a sum</h2>
      <Callout kind="first" title="From first principles: area">
        A square of side 5 has the area 5 × 5 = 25. In the same way, a square of side a + b has the area <M tex="(a + b)(a + b) = (a + b)^2" />. Cut each side into a part a and a part b. Then you see four pieces.
      </Callout>
      <AreaModel />
      <Callout kind="key" title="Square of a sum">
        <M block tex="(a + b)^2 = a^2 + 2ab + b^2" />
        In words: first squared, plus twice the product, plus second squared.
      </Callout>
      <p>The picture works for lengths. For negative numbers and for zero we use the distributive law:</p>
      <M block tex="(a + b)(a + b) = a(a + b) + b(a + b) = a^2 + ab + ba + b^2 = a^2 + 2ab + b^2" />
      <p>Each step is true for all numbers. So the result is true for all numbers. Test it with a = −3 and b = 5: <M tex="2^2 = 4" />, and <M tex="9 - 30 + 25 = 4" />.</p>

      <h2>Equation or identity?</h2>
      <Callout kind="key" title="Identity">
        An equation that is true for <b>all</b> values of its letters is called an identity. <M tex="x^2 - 1 = 24" /> is true only for 5 and −5. So it is an equation, but not an identity.
      </Callout>
      <IdentityTest />

      <h2>(a + b)² is not a² + b²</h2>
      <WhichGreater />
      <Callout kind="think">
        When is <M tex="(a + b)^2" /> smaller than <M tex="a^2 + b^2" />? When are they equal?
        <Reveal>The difference is 2ab. It is negative if a and b have different signs. Then <M tex="(a + b)^2" /> is smaller. It is 0 if a or b is 0. Then they are equal.</Reveal>
      </Callout>
      <Callout kind="warn">Many students write <M tex="(x + 3)^2 = x^2 + 9" />. The middle term 6x is missing. Test with x = 1: <M tex="4^2 = 16" />, and not 10.</Callout>

      <h2>Using the identity</h2>
      <ExpandLab />
      <p>It also helps with numbers: <M tex="43^2 = (40 + 3)^2 = 1600 + 240 + 9 = 1849" />.</p>
      <Callout kind="life">A square room has sides of 4 m. You make each side 1 m longer. How much more floor is there? Not 1 m², but <M tex="2 \times 4 \times 1 + 1 = 9" /> m²: two strips and one small corner.</Callout>
      <Callout kind="teacher">Let the students cut the four pieces from coloured paper and put the square together. Then take away the two rectangles, and ask what (a + b)² = a² + b² would mean.</Callout>

      <h2>Exercise Set 4.1</h2>
      <HowToType />
      <QuestionList qs={ex41} />
    </article>
  )
}
