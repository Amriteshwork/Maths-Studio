import { QuestionList } from '../../components/Question'
import { Callout, Objectives, Reveal } from '../../components/ui'
import { Fig519, SameArc, Semi } from './figures'
import { ex56 } from './questions'
import { ArcLab, CentralProof, CentralProof2 } from './Widgets'

export default function S6Arcs() {
  return (
    <article>
      <span className="pill">Section 5.7</span>
      <h1>Angles subtended by an arc</h1>
      <p className="lead">The most surprising fact of this chapter: the angle on the circle is always half of the angle at the centre.</p>
      <Objectives items={['tell a minor arc from a major arc', 'use the theorem about the angle at the centre', 'explain why an angle on a diameter is 90°', 'prove the theorem in both cases']} />

      <h2>Arcs</h2>
      <p>Two points A and B cut a circle into two <b>arcs</b>. The smaller one is the <b>minor arc</b>, and the larger one is the <b>major arc</b>. If both are equal, each is a half circle.</p>
      <Callout kind="first" title="From first principles: the angle of an arc">
        Stand at the centre O. Point your arm at A. Now follow the arc to B with your arm. The angle that your arm sweeps is the angle of the arc at the centre. For a major arc it is more than 180°.
      </Callout>
      <div className="grid2">
        <Fig519 />
        <div>
          <p>Measure the blue arc AKB and the red arc CLD. Which one is a major arc?</p>
          <Reveal>AKB has about 100°: a minor arc. CLD goes the long way over L: about 204°. So it is a major arc.</Reveal>
        </div>
      </div>

      <h2>An experiment</h2>
      <ArcLab />
      <Callout kind="key" title="Theorem 9">
        The angle of an arc at the centre is <b>double</b> the angle of this arc at any point of the circle outside the arc.
      </Callout>
      <SameArc />
      <p>D, E and F are all outside the orange arc. So their angles are all half of the same angle. This means: <b>they are all equal</b>.</p>

      <h2>Why is it true?</h2>
      <p>The idea: draw the line from D through the centre. Then there are two isosceles triangles.</p>
      <CentralProof />
      <CentralProof2 />
      <p>And if the line goes exactly through A or B? Then there is only one triangle, and the result follows at once. You find all three cases in the solutions.</p>

      <h2>The angle on a diameter</h2>
      <div className="grid2">
        <Semi />
        <div>
          <Callout kind="key" title="Corollary">The angle on a diameter is always 90°.</Callout>
          <p>The angle at the centre is a straight angle: 180°. Half of it is 90°.</p>
          <p className="muted">A corollary is a fact that follows at once from a theorem.</p>
        </div>
      </div>
      <Callout kind="warn">The point must be <b>outside</b> the arc. For a point on the arc itself, the angle is 180° minus the other one. In the experiment you see the jump when D goes past A or B.</Callout>
      <Callout kind="life">Carpenters find the centre of a round table with a set square. Put the corner with 90° on the edge. The two sides cut the edge at the ends of a diameter. Do it two times: the centre is where the two diameters cross.</Callout>
      <Callout kind="teacher">In the experiment, first move only D and keep A and B. The number does not change. Collect guesses for the reason before you show the proof.</Callout>

      <h2>Exercise Set 5.6</h2>
      <QuestionList qs={ex56} />
    </article>
  )
}
