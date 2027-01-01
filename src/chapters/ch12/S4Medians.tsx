import { Callout, Objectives, Reveal } from '../../components/ui'
import { QuestionList } from '../../components/Question'
import { VarignonFigure } from './figures'
import { ex123 } from './questions'
import { CentroidProof, MedianLab, VarignonLab } from './Widgets'

export default function S4Medians() {
  return (
    <article>
      <span className="pill">Section 12.3.2</span>
      <h1>Medians and a hidden parallelogram</h1>
      <p className="lead">Two surprising facts that follow from the Midpoint Theorem.</p>
      <Objectives items={['state and use the Centroid Theorem', 'explain why the medians divide each other in the ratio 2 : 1', 'show that the midpoints of any quadrilateral form a parallelogram']} />

      <h2>Medians of a triangle</h2>
      <p>
        A <b>median</b> joins a corner of a triangle to the midpoint of the opposite side. Every triangle has three. Drag the corners and watch the point M.
      </p>
      <MedianLab />
      <Callout kind="key" title="Theorem 8: the Centroid Theorem">
        The three medians of a triangle pass through one point, the <b>centroid</b>. It divides each median in the ratio <b>2 : 1</b>. The longer part is next to the corner.
      </Callout>
      <CentroidProof />
      <Callout kind="warn">
        The short part is <b>one third</b> of the median, not one half. If a median is 12 cm long, the centroid is 8 cm from the corner and 4 cm from the side.
      </Callout>

      <h2>Midpoints of a quadrilateral</h2>
      <p>What do we get if we join the midpoints of the four sides of a quadrilateral? Make it as irregular as you like.</p>
      <VarignonLab />
      <Callout kind="key" title="Theorem 9: Varignon’s theorem">
        The midpoints of the four sides of a quadrilateral are the vertices of a <b>parallelogram</b>.
      </Callout>
      <div className="grid2">
        <VarignonFigure />
        <Callout kind="first" title="Why?">
          Draw the diagonal AC. In ∆ABC, PQ joins two midpoints, so PQ ∥ AC. In ∆ADC, SR joins two midpoints, so SR ∥ AC. So PQ ∥ SR. With the other diagonal BD we get QR ∥ PS.
        </Callout>
      </div>
      <Callout kind="think">
        When is PQRS a rhombus? When is it a rectangle?
        <Reveal>PQ is half of AC and QR is half of BD. So it is a rhombus if AC = BD. It is a rectangle if AC ⊥ BD. It is a square if both are true.</Reveal>
      </Callout>
      <Callout kind="teacher">
        Let every student draw a different quadrilateral and join the midpoints. Then hold them all up: 30 different shapes, 30 parallelograms. Ask for the one thing that all the drawings have in common before naming the theorem.
      </Callout>

      <h2>Exercise Set 12.3</h2>
      <QuestionList qs={ex123} />
    </article>
  )
}
