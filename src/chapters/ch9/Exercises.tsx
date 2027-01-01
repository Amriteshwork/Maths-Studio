import { Callout } from '../../components/ui'
import { QuestionList } from '../../components/Question'
import { ex91 } from './questions'

export default function Exercises() {
  return (
    <article>
      <span className="pill">Exercises</span>
      <h1>Exercise Set 9.1</h1>
      <p className="lead">
        For Questions 1–12, frame the converse. Then decide whether each of the two statements is true, and give a counterexample if one is false. The question marked <b style={{ color: 'var(--accent)' }}>*</b> is a challenge.
      </p>
      <Callout kind="key" title="A method that always works">
        <ol style={{ margin: 0 }}>
          <li>Mark X (the “if” part) and Y (the “then” part). Swap them to get the converse.</li>
          <li>Test each statement with a few cases. Try small, large, negative and unusual ones.</li>
          <li>If a case has the “if” part true and the “then” part false, you have a counterexample. Stop: the statement is false.</li>
          <li>If nothing breaks it, look for a reason that covers every case.</li>
        </ol>
      </Callout>
      <p className="muted">The site checks the key steps. Write your reasons in your notebook first. Then open the solution: it ends with the complete written proof, with a reason for each line.</p>
      <QuestionList qs={ex91} />
    </article>
  )
}
