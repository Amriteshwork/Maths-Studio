import { QuestionList } from '../../components/Question'
import { Callout, Objectives, Reveal } from '../../components/ui'
import { EqualChords } from './figures'
import { ex52 } from './questions'
import { EqualChordLab } from './Widgets'

export default function S3Chords() {
  return (
    <article>
      <span className="pill">Section 5.4</span>
      <h1>Chords and their angles</h1>
      <p className="lead">Equal chords have equal angles at the centre, and the other way round.</p>
      <Objectives items={['say what “a chord subtends an angle at the centre” means', 'prove that equal chords have equal angles', 'prove the converse']} />

      <h2>A thread on a wheel</h2>
      <Callout kind="first" title="From first principles: what does “subtend” mean?">
        Join both ends of the chord AB to the centre O. You get the angle AOB. We say: the chord AB <b>subtends</b> the angle AOB at the centre. You can think: under this angle, O sees the chord.
      </Callout>
      <EqualChordLab />

      <h2>Two theorems</h2>
      <EqualChords />
      <Callout kind="key" title="Theorem 2">Equal chords of a circle subtend equal angles at the centre.</Callout>
      <p><b>Why?</b> Look at ∆OAB and ∆ODE. All the sides from O are radii, so they are equal. And AB = DE is given. So the triangles are congruent by <b>SSS</b>, and ∠AOB = ∠DOE.</p>
      <Callout kind="key" title="Theorem 3">Chords that subtend equal angles at the centre are equal.</Callout>
      <p><b>Why?</b> Again the sides from O are equal. Now the angles between them are given as equal. So the triangles are congruent by <b>SAS</b>, and AB = DE.</p>
      <Callout kind="think">
        What is the difference between the two theorems?
        <Reveal>What is given and what we show are exchanged. Each theorem is the converse of the other one. Both are true, but each needs its own proof.</Reveal>
      </Callout>
      <Callout kind="warn">Double the angle does <b>not</b> give double the chord. With the radius 5, the angle 60° gives a chord of 5. But the angle 120° gives about 8.66, and not 10.</Callout>
      <Callout kind="life">The spokes of a bicycle wheel make equal angles at the axle. So the distances between neighbouring ends on the rim are all equal.</Callout>
      <Callout kind="teacher">Ask the students to stand in the middle, stretch out both arms, and turn around. The angle between the arms and the distance between the hands stay the same. This is Theorem 3 with your own body.</Callout>

      <h2>Exercise Set 5.2</h2>
      <QuestionList qs={ex52} />
    </article>
  )
}
