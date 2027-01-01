import { QuestionList } from '../../components/Question'
import { Callout } from '../../components/ui'
import { exEnd } from './questions'

export default function EndExercises() {
  return (
    <article>
      <span className="pill">Chapter test</span>
      <h1>End-of-chapter exercises</h1>
      <p className="lead">
        Questions marked <b style={{ color: 'var(--accent)' }}>*</b> are challenge questions.
      </p>
      <Callout kind="key" title="Checklist">
        <ol style={{ margin: 0 }}>
          <li>Draw a figure. Mark the centre and the radii.</li>
          <li>Lengths: use the right-angled triangle with radius, distance and half chord.</li>
          <li>Angles: is the point at the centre or on the circle? Which arc does the angle look at?</li>
          <li>Proofs: look for equal radii. They give isosceles or congruent triangles.</li>
        </ol>
      </Callout>
      <p className="muted">For proof questions, first write the proof on paper. Then answer the short questions, and compare with the full solution. For roots you may type √29 or 5.39.</p>
      <QuestionList qs={exEnd} />
    </article>
  )
}
