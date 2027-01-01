import { QuestionList } from '../../components/Question'
import { M } from '../../components/Tex'
import { Callout, Objectives, Reveal } from '../../components/ui'
import { Tiles } from './figures'
import { HowToType } from './HowToType'
import { ex45 } from './questions'
import { CancelLab } from './Widgets'

export default function S7Rational() {
  return (
    <article>
      <span className="pill">Section 4.8</span>
      <h1>Simplifying rational expressions</h1>
      <p className="lead">Fractions with letters follow the same rules as fractions with numbers.</p>
      <Objectives items={['simplify a fraction with algebraic expressions', 'say why we can cancel only factors', 'say for which numbers a fraction is not defined', 'solve a problem with x² by factorising']} />

      <h2>Cancelling</h2>
      <Callout kind="first" title="From first principles: a fraction with numbers">
        <M block tex="\frac{15}{20} = \frac{3 \times 5}{4 \times 5} = \frac{3}{4}" />
        First we write the top and the bottom as products. Then we cancel the common factor 5. With letters we do the same.
      </Callout>
      <CancelLab />
      <Callout kind="key" title="Simplify in three steps">
        <ol style={{ margin: 0 }}>
          <li>Factorise the top and the bottom completely.</li>
          <li>Cancel common factors. They must not be 0.</li>
          <li>Remember which numbers are not allowed: those that make the <b>first</b> denominator 0.</li>
        </ol>
      </Callout>
      <Callout kind="warn"><M tex="\dfrac{x + 3}{x + 5}" /> is not <M tex="\frac{3}{5}" />. Here x is a term of a sum, and not a factor. Test with x = 1: <M tex="\frac{4}{6}" /> is not <M tex="\frac{3}{5}" />.</Callout>
      <Callout kind="think">
        Simplify <M tex="\dfrac{a - b}{b - a}" />.
        <Reveal><M tex="b - a = -(a - b)" />. So the fraction is −1, if a and b are different.</Reveal>
      </Callout>

      <h2>Two problems</h2>
      <h3>Saira’s rectangle</h3>
      <div className="grid2">
        <div>
          <p>Saira has one square of side x, 8 strips of x by 1, and 15 small squares. She makes one big rectangle. What are its sides?</p>
          <p>The area is <M tex="x^2 + 8x + 15" />. The sum 8 and the product 15 give 3 and 5. So the sides are x + 3 and x + 5.</p>
        </div>
        <Tiles a={3} b={5} w={220} />
      </div>
      <h3>The swimming pool</h3>
      <p>A pool is 4 m less broad than long. Its area is 96 m². How long and how broad is it?</p>
      <ol>
        <li>Length x, breadth x − 4: <M tex="x(x - 4) = 96" />, or <M tex="x^2 - 4x - 96 = 0" />.</li>
        <li>Sum −4 and product −96: −12 and 8. So <M tex="(x - 12)(x + 8) = 0" />.</li>
        <li>A product is 0 only if one of its factors is 0. So x = 12 or x = −8.</li>
        <li>A length is not negative. So the pool is 12 m long and 8 m broad. Check: <M tex="12 \times 8 = 96" />.</li>
      </ol>
      <Callout kind="key" title="Zero product">
        If <M tex="uv = 0" />, then <M tex="u = 0" /> or <M tex="v = 0" />. This works only for 0. That is why we first bring everything to one side.
      </Callout>
      <Callout kind="life">Suppose a car needs <M tex="x^2 - 9" /> minutes for x + 3 rounds. For one round it needs <M tex="\dfrac{(x + 3)(x - 3)}{x + 3} = x - 3" /> minutes. Simplifying makes the formula short.</Callout>
      <Callout kind="teacher">In Question 1 (i) nothing can be cancelled, although it looks like it. Probably there is a misprint in the book. Let the students find this out, and ask them which sign they would change.</Callout>

      <h2>Exercise Set 4.5</h2>
      <HowToType />
      <QuestionList qs={ex45} />
    </article>
  )
}
