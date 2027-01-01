import { Callout } from '../../components/ui'
import { Question } from '../../components/Question'
import { exEnd } from './questions'

export default function EndExercises() {
  return (
    <article>
      <span className="pill">Chapter test</span>
      <h1>End-of-chapter exercises</h1>
      <p className="lead">
        These mix everything from the chapter. Questions marked <b style={{ color: 'var(--accent)' }}>*</b> are challenge questions. Try each one before
        opening a hint, and use the solution steps one at a time.
      </p>
      <Callout kind="key" title="Problem-solving checklist">
        <ol style={{ margin: 0 }}>
          <li>Read the question twice. What is unknown? Give it a letter.</li>
          <li>Write what you know as an equation or expression.</li>
          <li>Solve step by step, keeping the equation balanced.</li>
          <li>Check your answer in the original words of the question.</li>
        </ol>
      </Callout>
      {exEnd.map((q) => {
        const m = q.id.match(/^ch2-end-(\d+)$/)
        return <Question key={q.id} q={q} num={m ? `${m[1]}.` : ''} />
      })}
    </article>
  )
}
