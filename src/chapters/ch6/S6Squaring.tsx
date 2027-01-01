import { QuestionList } from '../../components/Question'
import { M } from '../../components/Tex'
import { Callout, Objectives, Reveal } from '../../components/ui'
import { ex62 } from './questions'
import { SquaringSteps } from './Widgets'

export default function S6Squaring() {
  return (
    <article>
      <span className="pill">Section 6.9</span>
      <h1>Squaring a rectangle</h1>
      <p className="lead">Can you draw a square with exactly the same area as a given rectangle, only with a rope and pegs? Baudhāyana could, around 800 BCE.</p>
      <Objectives items={['say what “squaring a shape” means', 'follow Baudhāyana’s construction', 'explain why it works']} />

      <h2>The task</h2>
      <Callout kind="first" title="From first principles: which side do we need?">
        The rectangle has the area ab. The square needs the same area. So its side x has x² = ab, or <M tex="x = \sqrt{ab}" />. We do not want to calculate this root. We want to <b>draw</b> it.
      </Callout>
      <p>The idea: in a right-angled triangle, (one leg)² = (hypotenuse)² − (other leg)². And we know an identity:</p>
      <M block tex="\left(\frac{a + b}{2}\right)^2 - \left(\frac{a - b}{2}\right)^2 = ab" />
      <p>So take the hypotenuse (a + b) ÷ 2 and the leg (a − b) ÷ 2. The other leg is the side of our square.</p>

      <h2>The construction</h2>
      <SquaringSteps />
      <Callout kind="key" title="Squaring a rectangle">The square on HP has the same area as the rectangle with the sides a and b.</Callout>
      <Callout kind="warn">The square does not have the same <b>perimeter</b> as the rectangle. It is always shorter around, as you saw in the lesson before: the square has the most area for its perimeter.</Callout>
      <Callout kind="think">
        How can you square a <b>triangle</b>?
        <Reveal>First change it into a rectangle: the base b stays, and the height is halved. The rectangle with the sides b and h/2 has the same area as the triangle. Then square this rectangle.</Reveal>
      </Callout>
      <Callout kind="life">The Śulbasūtras are rules for building fire altars. Altars of different shapes had to have exactly the same area. So the priests needed constructions like this one.</Callout>
      <Callout kind="teacher">Do the construction on squared paper with a = 9 and b = 4. Then the square has the side 6, and everyone can check the area by counting: 36.</Callout>

      <h2>Exercise Set 6.2</h2>
      <p className="muted">This set belongs to the sections 6.6 to 6.9. You may type roots like 8√30, or decimals.</p>
      <QuestionList qs={ex62} />
    </article>
  )
}
