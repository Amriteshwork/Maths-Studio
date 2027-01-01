import { Callout } from '../../components/ui'
import { QuestionList } from '../../components/Question'
import { exEnd } from './questions'
import { PolygonLab } from './Widgets'

export default function EndExercises() {
  return (
    <article>
      <span className="pill">Chapter test</span>
      <h1>End-of-chapter exercises</h1>
      <p className="lead">
        There are 24 questions. Those marked <b style={{ color: 'var(--accent)' }}>*</b> are challenge questions.
      </p>
      <Callout kind="key" title="How to find a proof">
        <ol style={{ margin: 0 }}>
          <li>Draw a large figure. Mark what is given in one colour and what you want in another.</li>
          <li>Do you see midpoints? Think of Theorems 6 and 7. Draw a diagonal to get triangles.</li>
          <li>Do you want to show that lines are parallel? Look for a parallelogram or for equal angles.</li>
          <li>Write a reason for every step.</li>
        </ol>
      </Callout>
      <p className="muted">The site checks the key steps. Write the full proof in your notebook first. Then open the solution: every proof question ends with the complete written proof, with a reason for each line.</p>
      <QuestionList qs={exEnd.slice(0, 19)} />
      <PolygonLab />
      <QuestionList qs={exEnd.slice(19)} from={20} />
    </article>
  )
}
