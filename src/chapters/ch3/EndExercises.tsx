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
          <li>Adding or subtracting: is there a common denominator?</li>
          <li>Ends or repeats: reduce first, then look for prime factors other than 2 and 5.</li>
          <li>Repeating decimal: two equations with the same endless part, then subtract.</li>
          <li>A proof needs letters. Examples are not enough.</li>
        </ol>
      </Callout>
      <p className="muted">Type fractions like -3/4 and mixed numbers like 1 1/2. Put commas between several numbers. For roots you may type √11 or sqrt(11).</p>
      <QuestionList qs={exEnd} />
    </article>
  )
}
