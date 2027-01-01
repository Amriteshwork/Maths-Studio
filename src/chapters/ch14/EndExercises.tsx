import { QuestionList } from '../../components/Question'
import { Callout } from '../../components/ui'
import { exEnd } from './questions'

export default function EndExercises() {
  return (
    <article>
      <span className="pill">Chapter test</span>
      <h1>End-of-chapter exercises</h1>
      <p className="lead">
        Questions marked <b style={{ color: 'var(--accent)' }}>*</b> are challenge questions. For the guesstimates, make a guess first!
      </p>
      <Callout kind="key" title="Checklist">
        <ol style={{ margin: 0 }}>
          <li>Which solid is it? Make a sketch.</li>
          <li>Do we need a surface area (covering, painting) or a volume (filling, melting)?</li>
          <li>Which parts of the surface are really there? Is there a lid?</li>
          <li>Are all the lengths in the same unit?</li>
        </ol>
      </Callout>
      <p className="muted">For answers with π you may type a multiple such as 16π, or a number. We accept 22/7, 3.14 and the calculator value.</p>
      <QuestionList qs={exEnd} />
    </article>
  )
}
