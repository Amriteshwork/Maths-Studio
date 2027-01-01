import { Callout } from '../../components/ui'
import { QuestionList } from '../../components/Question'
import { exEnd } from './questions'

export default function EndExercises() {
  return (
    <article>
      <span className="pill">Chapter test</span>
      <h1>End-of-chapter exercises</h1>
      <p className="lead">
        Questions marked <b style={{ color: 'var(--accent)' }}>*</b> are challenge questions.
      </p>
      <Callout kind="key" title="How to write an algorithm">
        <ol style={{ margin: 0 }}>
          <li>What is given? What must be reported at the end?</li>
          <li>Solve one small example by hand. Watch what you do.</li>
          <li>Give names to the values you have to remember, and say how they start.</li>
          <li>Write the steps. Make every condition and every repetition clear.</li>
          <li>Execute it on a few inputs, also on the smallest one, such as n = 1.</li>
        </ol>
      </Callout>
      <p className="muted">There is more than one good way to write an algorithm. Write yours in your notebook first. Then answer the questions here, and compare it with the solution.</p>
      <QuestionList qs={exEnd} />
    </article>
  )
}
