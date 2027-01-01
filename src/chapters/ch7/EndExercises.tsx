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
          <li>What is the sample space?</li>
          <li>Are its outcomes equally likely? If not, use a tree, or number the objects.</li>
          <li>Which outcomes belong to the event?</li>
          <li>Is the opposite event easier to count?</li>
          <li>Is my answer between 0 and 1?</li>
        </ol>
      </Callout>
      <p className="muted">You may type a fraction (5/18), a decimal (0.278) or a percentage (27.8%).</p>
      <QuestionList qs={exEnd} />
    </article>
  )
}
