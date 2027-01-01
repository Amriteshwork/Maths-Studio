import { QuestionList } from '../../components/Question'
import { Callout, Objectives, Reveal } from '../../components/ui'
import { ThreeTriangles } from './figures'
import { ex51 } from './questions'
import { CircumLab, OneCircleProof, TwoPoints } from './Widgets'

export default function S2Through() {
  return (
    <article>
      <span className="pill">Section 5.3</span>
      <h1>How many circles?</h1>
      <p className="lead">Through two points go infinitely many circles. Through three points goes only one, if they are not on a line.</p>
      <Objectives items={['find the centres of all circles through two points', 'construct the circle through three points', 'say where the centre of this circle is']} />

      <h2>Two points</h2>
      <Callout kind="first" title="From first principles: where can the centre be?">
        A circle goes through A and B. Then its centre O has the same distance from A and from B: OA = OB. Which points have this property? Exactly the points on the <b>perpendicular bisector</b> of AB.
      </Callout>
      <TwoPoints />
      <Callout kind="key" title="Circles through A and B">
        <ul style={{ margin: 0 }}>
          <li>Each point of the perpendicular bisector is the centre of one circle. So there are infinitely many.</li>
          <li>The smallest circle has AB as its diameter. Its radius is half of AB.</li>
          <li>There is no largest circle.</li>
        </ul>
      </Callout>
      <Callout kind="think">
        How many squares have A and B as corners?
        <Reveal>Three. AB can be a side: then there is one square on each side of AB. Or AB is a diagonal: then there is one more.</Reveal>
      </Callout>

      <h2>Three points</h2>
      <CircumLab />
      <OneCircleProof />
      <Callout kind="key" title="Theorem 1">
        Through three points that are not on one line goes <b>exactly one</b> circle. For a triangle it is called the <b>circumcircle</b>. Its centre is the <b>circumcentre</b>.
      </Callout>
      <h3>Where is the circumcentre?</h3>
      <ThreeTriangles />
      <p>The book shows this only with pictures. You find the proof under “Gaps filled” in the solutions. It uses a theorem from lesson 5.7.</p>

      <h2>Three points on a line</h2>
      <p>The perpendicular bisectors of AB and BC are both perpendicular to the same line. So they are parallel, and never meet. There is no centre, and no circle.</p>
      <Callout kind="warn">Two perpendicular bisectors are enough to find the centre. The third one goes through the same point. Draw it only to check your work.</Callout>
      <Callout kind="life">Archaeologists often find only a piece of a round plate. They mark three points on the edge and draw two perpendicular bisectors. So they find the centre and the size of the whole plate.</Callout>
      <Callout kind="teacher">Do the constructions of this set really with ruler and compass. If the circle misses the third corner, the bisectors were not exact. The students can see and correct this alone.</Callout>

      <h2>Exercise Set 5.1</h2>
      <QuestionList qs={ex51} />
    </article>
  )
}
