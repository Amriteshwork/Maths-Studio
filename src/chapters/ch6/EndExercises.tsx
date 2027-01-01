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
          <li>Do I need a length (cm) or an area (cm²)?</li>
          <li>Is the radius given, or the diameter?</li>
          <li>Triangle: do I know a height? If not, use Heron’s formula.</li>
          <li>Strange shape: add parts, or subtract what is too much.</li>
        </ol>
      </Callout>
      <p className="muted">Use π ≈ 22/7, if nothing else is given. Rounded answers, roots like 50√2, and 4π are accepted. For proof questions, first write the proof on paper, and then compare with the full solution.</p>
      <QuestionList qs={exEnd} />
    </article>
  )
}
