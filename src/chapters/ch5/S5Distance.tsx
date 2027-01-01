import { QuestionList } from '../../components/Question'
import { M } from '../../components/Tex'
import { Callout, Objectives, Reveal } from '../../components/ui'
import { TwoDistances, Unequal } from './figures'
import { ex54, ex55 } from './questions'
import { DistanceLab } from './Widgets'

export default function S5Distance() {
  return (
    <article>
      <span className="pill">Section 5.6</span>
      <h1>Distance from the centre</h1>
      <p className="lead">Equal chords are equally far from the centre. Longer chords are closer.</p>
      <Objectives items={['say what the distance of a chord means', 'prove that equal chords have equal distances, and the converse', 'compare two chords of different length', 'use the formula for the length of a chord']} />

      <h2>What is the distance?</h2>
      <Callout kind="first" title="From first principles: the shortest way">
        The distance from a point to a line is the length of the shortest way. This is the way along the perpendicular. So the distance of a chord from O is OM, where OM is perpendicular to the chord. We know that M is then the midpoint.
      </Callout>

      <h2>Equal chords</h2>
      <TwoDistances />
      <Callout kind="key" title="Theorem 6">Chords of equal length have the same distance from the centre.</Callout>
      <p><b>Why?</b> The half chords AE and FH are equal. The hypotenuses OA and OF are radii. Both triangles have a right angle. So they are congruent by RHS, and OE = OH.</p>
      <Callout kind="key" title="Theorem 7">Chords with the same distance from the centre have equal length.</Callout>
      <p><b>Why?</b> Now OE = OH is given. Again RHS: the triangles are congruent, so AE = FH. The chords are double of these, so AB = GF.</p>

      <h2>Exercise Set 5.4</h2>
      <QuestionList qs={ex54} />

      <h2>Longer or shorter?</h2>
      <DistanceLab />
      <Callout kind="key" title="Theorem 8">The longer chord is closer to the centre. And the closer chord is the longer one.</Callout>
      <div className="grid2">
        <Unequal />
        <p><b>Why?</b> For each chord, (distance)² + (half chord)² = r². This sum is always the same. If the half chord is greater, the distance must be smaller.</p>
      </div>
      <Callout kind="key" title="Length of a chord">
        <M block tex="\text{chord} = 2\sqrt{r^2 - d^2}" />
      </Callout>
      <Callout kind="think">
        Which chord is the longest?
        <Reveal>The one with the distance 0. It goes through the centre. So the diameter is the longest chord.</Reveal>
      </Callout>
      <Callout kind="warn">Half the distance does not mean double the length. Distances and lengths are connected by squares, and not by a simple factor. See Question 3.</Callout>
      <Callout kind="life">Cut a round watermelon or a lemon into slices. The slices near the middle are the largest. Near the end they become smaller and smaller.</Callout>
      <Callout kind="teacher">Let each group measure five chords in the same circle, and collect all results in one table on the board. Small errors of measurement are a good reason to ask for a proof.</Callout>

      <h2>Exercise Set 5.5</h2>
      <QuestionList qs={ex55} />
    </article>
  )
}
