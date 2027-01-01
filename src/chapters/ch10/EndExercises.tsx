import { Callout } from '../../components/ui'
import { QuestionList } from '../../components/Question'
import { exEnd } from './questions'

export default function EndExercises() {
  return (
    <article>
      <span className="pill">Chapter test</span>
      <h1>End-of-chapter exercises</h1>
      <p className="lead">
        These mix everything from the chapter. Questions marked <b style={{ color: 'var(--accent)' }}>*</b> are challenge questions. Questions 12 to 14 are projects.
      </p>
      <Callout kind="key" title="Before you calculate">
        <ol style={{ margin: 0 }}>
          <li>What are the values? What are the weights?</li>
          <li>Estimate: which value will pull the answer towards it?</li>
          <li>For a chart: does it show amounts or shares?</li>
          <li>For an inference: could it be false for other totals? Then you cannot be sure.</li>
        </ol>
      </Callout>
      <QuestionList qs={exEnd} />
    </article>
  )
}
