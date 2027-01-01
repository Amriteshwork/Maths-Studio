import { QuestionList } from '../../components/Question'
import { Callout } from '../../components/ui'
import { exEnd } from './questions'

export default function EndExercises() {
  return (
    <article>
      <span className="pill">Chapter test</span>
      <h1>End-of-chapter exercises</h1>
      <p className="lead">
        Questions marked <b style={{ color: 'var(--accent)' }}>*</b> are challenge questions. Make a small sketch for every question.
      </p>
      <Callout kind="key" title="Checklist">
        <ol style={{ margin: 0 }}>
          <li>Is the x-coordinate first? Are the signs right?</li>
          <li>Distance: subtract, square, add, take the root.</li>
          <li>Midpoint: add, and divide by 2.</li>
          <li>Keep roots such as √85 as long as possible. Round only at the end.</li>
        </ol>
      </Callout>
      <p className="muted">Type points like (3, -4) and fractions like 1/2. For roots you may type √85, sqrt(85), or a number with two decimals.</p>
      <QuestionList qs={exEnd} />
    </article>
  )
}
