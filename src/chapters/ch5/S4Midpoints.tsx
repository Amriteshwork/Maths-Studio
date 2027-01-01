import { QuestionList } from '../../components/Question'
import { M } from '../../components/Tex'
import { Callout, Objectives, Reveal } from '../../components/ui'
import { ChordTriangle } from './figures'
import { ex53 } from './questions'
import { MidpointProof, ParallelLab } from './Widgets'

export default function S4Midpoints() {
  return (
    <article>
      <span className="pill">Section 5.5</span>
      <h1>The midpoint of a chord</h1>
      <p className="lead">One small right-angled triangle helps you with almost every question about chords.</p>
      <Objectives items={['prove that the line from the centre to the midpoint is perpendicular to the chord', 'use the converse', 'calculate with radius, distance and half chord']} />

      <h2>Centre, midpoint, right angle</h2>
      <MidpointProof />
      <Callout kind="key" title="Theorem 4">The line from the centre to the midpoint of a chord is perpendicular to the chord. (The chord is not a diameter.)</Callout>
      <Callout kind="key" title="Theorem 5">The perpendicular from the centre to a chord bisects the chord.</Callout>
      <p><b>Why is Theorem 5 true?</b> Now the right angles at M are given. OA = OB are the hypotenuses, and OM is common. So the two triangles are congruent by <b>RHS</b>, and AM = BM.</p>
      <Callout kind="think">
        Why does Theorem 4 not work for a diameter?
        <Reveal>The midpoint of a diameter is the centre itself. So M = O, and there is no line from O to M.</Reveal>
      </Callout>

      <h2>The magic triangle</h2>
      <div className="grid2">
        <ChordTriangle r="r" d="d" x="h" />
        <div>
          <p>The radius r is the hypotenuse. The two other sides are the distance d and the half chord h.</p>
          <M block tex="r^2 = d^2 + h^2" />
          <p>If you know two of them, you can find the third one.</p>
        </div>
      </div>
      <p><b>Example:</b> radius 5 cm, chord 6 cm. Half chord: 3 cm. Distance: <M tex="\sqrt{5^2 - 3^2} = \sqrt{16} = 4" /> cm.</p>
      <Callout kind="warn">Use <b>half</b> of the chord, and the <b>radius</b>, not the diameter. These are the two most common mistakes.</Callout>

      <h2>Two parallel chords</h2>
      <ParallelLab />
      <Callout kind="life">A round tunnel is 10 m wide at its widest place. The road is a chord, 8 m wide. So the road is 3 m below the centre, and the highest point is 3 + 5 = 8 m above the road.</Callout>
      <Callout kind="teacher">Let the students draw the triangle with r, d and h in each question before they calculate. Then ask: “Which side is the hypotenuse?”</Callout>

      <h2>Exercise Set 5.3</h2>
      <QuestionList qs={ex53} />
    </article>
  )
}
