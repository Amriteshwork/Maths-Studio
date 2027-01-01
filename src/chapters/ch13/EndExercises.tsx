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
      <Callout kind="key" title="Checklist">
        <ol style={{ margin: 0 }}>
          <li>What is unknown? Call it x and y, and write the units.</li>
          <li>Which two facts are given? Write one equation for each.</li>
          <li>Choose: substitution, elimination, or a graph.</li>
          <li>Check your answer in the words of the problem.</li>
        </ol>
      </Callout>
      <QuestionList qs={exEnd} />
    </article>
  )
}
