import { QuestionList } from '../../components/Question'
import { Callout } from '../../components/ui'
import { exEnd } from './questions'
import { ConsecutiveLab } from './Widgets'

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
          <li>Do I add (AP) or multiply (GP) each time?</li>
          <li>What is the first term? Does the sequence begin with place 1, or with stage 0?</li>
          <li>How many <b>steps</b> are between the two places?</li>
          <li>Do I look for a term, for a place n, or for a sum?</li>
          <li>Is my n a natural number?</li>
        </ol>
      </Callout>
      <p className="muted">Type lists with commas: 4, 10, 16. Type powers with ^ and brackets: 2·4^(n−1).</p>
      <QuestionList qs={exEnd} />
      <p>Question 6 asks about 100. What about other numbers?</p>
      <ConsecutiveLab />
    </article>
  )
}
