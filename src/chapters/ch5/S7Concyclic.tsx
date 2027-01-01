import { Link } from 'react-router-dom'
import { Callout, Objectives, Reveal } from '../../components/ui'
import { CyclicBackFigure, ExteriorFigure } from './figures'
import { ConcyclicProof, CyclicProof, InsideOutside, QuadLab } from './Widgets'

export default function S7Concyclic() {
  return (
    <article>
      <span className="pill">Section 5.8</span>
      <h1>Four points on one circle</h1>
      <p className="lead">Three points always have a circle, if they are not on a line. When does a fourth point lie on it too?</p>
      <Objectives items={['say what concyclic points and cyclic quadrilaterals are', 'test with angles whether four points lie on a circle', 'use the rule for opposite angles']} />

      <h2>Inside, outside, or on the circle?</h2>
      <Callout kind="first" title="From first principles: come closer">
        Look at a wide gate from far away. You see it under a small angle. Walk towards it, and the angle grows. So the angle tells you something about your place.
      </Callout>
      <InsideOutside />
      <p>Points that lie on the same circle are called <b>concyclic</b>.</p>
      <Callout kind="key" title="Theorem 10">
        C and D are on the same side of AB. If ∠ACB = ∠ADB, then A, B, C and D lie on one circle.
      </Callout>
      <ConcyclicProof />
      <p>The proof in the book uses the line AD. But this line does not always meet the circle again. With the midpoint M of AB there is no such problem.</p>

      <h2>Cyclic quadrilaterals</h2>
      <p>A quadrilateral with all four corners on one circle is called <b>cyclic</b>.</p>
      <QuadLab />
      <CyclicProof />
      <Callout kind="key" title="Theorem 11">Opposite angles of a cyclic quadrilateral add up to 180°.</Callout>
      <Callout kind="key" title="Theorem 12: the converse">If two opposite angles of a quadrilateral add up to 180°, then the quadrilateral is cyclic.</Callout>
      <div className="grid2">
        <CyclicBackFigure />
        <p><b>Why is the converse true?</b> Draw the circle through A, B and D. If C were outside, its angle would be too small. If C were inside, its angle would be too large. So C is on the circle. You find the full proof in the solutions.</p>
      </div>
      <Callout kind="think">
        A quadrilateral has the angles ∠A = 80°, ∠B = 110°, ∠C = 100° and ∠D = 70°. Can it be cyclic?
        <Reveal>Yes: 80° + 100° = 180° and 110° + 70° = 180°.</Reveal>
      </Callout>
      <Callout kind="warn">The rule is for <b>opposite</b> angles. Neighbouring angles of a cyclic quadrilateral usually do not add up to 180°.</Callout>

      <h2>The exterior angle</h2>
      <div className="grid2">
        <ExteriorFigure />
        <p>∠ADE and ∠ADC make 180° together. ∠ABC and ∠ADC make 180° too. So ∠ADE = ∠ABC: the exterior angle is equal to the interior angle at the opposite corner.</p>
      </div>
      <Callout kind="life">In a theatre, all seats on one arc of a circle through both ends of the stage see the stage under the same angle.</Callout>
      <Callout kind="teacher">Ask which special quadrilaterals are always cyclic. Rectangles and isosceles trapeziums are. Other parallelograms are not.</Callout>
      <p>There is no exercise set for this section in the book. The questions are in the <Link to="../exercises" relative="path">end-of-chapter exercises</Link>.</p>
    </article>
  )
}
